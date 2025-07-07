import { wrap } from "@mikro-orm/core";
import { AppNotFoundError, AppOutOfRangeError } from "../../utils/errors.js";
import { BaseService } from "../../utils/bases.js";
import { generateEmbedding } from "../../utils/embeddings.js";

import Card from "./cardEntity.js";
import Set from "../set/setEntity.js";

class CardService extends BaseService {
  async create(data: Partial<Card>): Promise<Card> {
    const em = this.getEntityManager();
    const totalCards = await em.count(Card, { set: data.set!.id });
    const newOrder = data.order !== undefined ? data.order : totalCards;

    if (newOrder < 0 || newOrder > totalCards) {
      throw new AppOutOfRangeError("order", 0, totalCards);
    }

    const cards = await em.find(Card, { set: data.set!.id });

    for (const c of cards) {
      if (c.order >= newOrder) {
        c.order += 1;
      }
    }

    data.order = newOrder;

    data.embedding = await generateEmbedding(
      `${data.set!.name}:\n${data.front || ""}\n${data.back || ""}`
    );

    const card = new Card();
    wrap(card).assign(data);
    await em.persistAndFlush(card);
    return card;
  }

  async find(cardId: string): Promise<Card> {
    const em = this.getEntityManager();
    const card = await em.findOne(Card, { id: cardId }, { populate: ["set"] });
    if (!card) {
      throw new AppNotFoundError("card");
    }
    return card;
  }

  async findAllBySet(set: Set): Promise<Card[]> {
    const em = this.getEntityManager();
    const cards = await em.find(
      Card,
      { set: set.id },
      { orderBy: { order: "ASC" }, populate: ["set"] }
    );
    return cards;
  }

  async update(card: Card, data: Partial<Card>): Promise<Card> {
    const em = this.getEntityManager();
    const currentOrder = card.order;

    if (data.order !== undefined && data.order !== currentOrder) {
      const totalCards = await em.count(Card, { set: card.set.id });

      if (data.order < 0 || data.order >= totalCards) {
        throw new AppOutOfRangeError("order", 0, totalCards - 1);
      }

      const cards = await em.find(Card, { set: card.set.id });

      if (data.order > currentOrder) {
        for (const c of cards) {
          if (c.order > currentOrder && c.order <= data.order) {
            c.order -= 1;
          }
        }
      } else {
        for (const c of cards) {
          if (c.order < currentOrder && c.order >= data.order) {
            c.order += 1;
          }
        }
      }
    }

    if (data.front || data.back) {
      data.embedding = await generateEmbedding(
        `${card.set.name}:\n${data.front || card.front}\n${
          data.back || card.back
        }`
      );
    }

    wrap(card).assign(data);
    await em.persistAndFlush(card);
    return card;
  }

  async delete(card: Card): Promise<void> {
    const em = this.getEntityManager();
    const cards = await em.find(Card, { set: card.set.id });

    for (const c of cards) {
      if (c.order > card.order) {
        c.order -= 1;
      }
    }

    await em.removeAndFlush(card);
  }

  async search(ownerId: string, query: string, limit = 8): Promise<Card[]> {
    const em = this.getEntityManager();
    const queryEmbedding = await generateEmbedding(query);

    const sql = `
      SELECT *
      FROM card
      WHERE owner_id = ? AND embedding IS NOT NULL
        AND (1 - (embedding <=> ?::vector)) > ?
      ORDER BY embedding <=> ?::vector
      LIMIT ?
    `;
    const params = [
      ownerId,
      `[${queryEmbedding.join(",")}]`,
      0.81,
      `[${queryEmbedding.join(",")}]`,
      limit,
    ];
    const rawCards = await em.getConnection().execute(sql, params);

    const cardIds = rawCards.map((rawCard: any) => rawCard.id);
    const cards = await em.find(
      Card,
      { id: { $in: cardIds } },
      { populate: ["set"] }
    );

    const cardMap = new Map(cards.map((card) => [card.id, card]));
    return rawCards
      .map((rawCard: any) => cardMap.get(rawCard.id)!)
      .filter(Boolean);
  }
}

export default CardService;
