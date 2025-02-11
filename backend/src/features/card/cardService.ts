import { wrap } from "@mikro-orm/core";
import { AppNotFoundError, AppOutOfRangeError } from "../../utils/errors.js";
import { BaseService } from "../../utils/bases.js";

import Card from "./cardEntity.js";
import { CreateCardDto } from "./cardDtos.js";
import Set from "../set/setEntity.js";
import User from "../auth/userEntity.js";

class CardService extends BaseService {
  async create(user: User, set: Set, data: CreateCardDto): Promise<Card> {
    const em = this.getEntityManager();
    const totalCards = await em.count(Card, { set: set.id });
    const newOrder = data.order !== undefined ? data.order : totalCards;

    if (newOrder < 0 || newOrder > totalCards) {
      throw new AppOutOfRangeError("order", 0, totalCards);
    }

    const cards = await em.find(Card, { set: set.id });

    for (const c of cards) {
      if (c.order >= newOrder) {
        c.order += 1;
      }
    }

    const card = new Card();
    wrap(card).assign(data);
    card.order = newOrder;
    card.user = user;
    card.set = set;
    await em.persistAndFlush(card);
    return card;
  }

  async find(cardId: string): Promise<Card> {
    const em = this.getEntityManager();
    const card = await em.findOne(Card, { id: cardId });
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
      { orderBy: { order: "ASC" } }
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

    wrap(card).assign(data);
    await em.persistAndFlush(card);
    return card;
  }

  async delete(card: Card): Promise<void> {
    const em = this.getEntityManager();
    em.remove(card);
    await em.flush();
  }
}

export default CardService;
