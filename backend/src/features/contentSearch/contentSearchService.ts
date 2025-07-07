import { BaseService } from "../../utils/bases.js";
import { generateEmbedding, answerQuery } from "../../utils/ai.js";
import Card from "../card/cardEntity.js";

class ContentSearchService extends BaseService {
  async search(
    ownerId: string,
    query: string
  ): Promise<{ cards: Card[]; quickAnswer: string }> {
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
      6,
    ];
    const rawCards = await em.getConnection().execute(sql, params);

    const cardIds = rawCards.map((rawCard: any) => rawCard.id);
    const cards = await em.find(
      Card,
      { id: { $in: cardIds } },
      { populate: ["set"] }
    );

    const cardMap = new Map(cards.map((card) => [card.id, card]));
    const orderedCards = rawCards
      .map((rawCard: any) => cardMap.get(rawCard.id)!)
      .filter(Boolean);

    let quickAnswer = "";
    if (orderedCards.length > 0) {
      quickAnswer = await answerQuery(query, orderedCards);
    }

    return {
      cards: orderedCards,
      quickAnswer,
    };
  }
}

export default ContentSearchService;
