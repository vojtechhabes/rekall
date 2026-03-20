import { wrap } from "@mikro-orm/core";
import { AppNotFoundError, AppOutOfRangeError } from "../../utils/errors.js";
import { BaseService } from "../../utils/bases.js";
import { generateEmbedding } from "../../utils/ai.js";
import { htmlToText } from "html-to-text";

import Card from "./cardEntity.js";
import Set from "../set/setEntity.js";
import LearningState from "../set/learningStateEntity.js";
import { learningStateService } from "../services.js";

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

    const frontText = htmlToText(data.front || "", {
      wordwrap: false,
    });
    const backText = htmlToText(data.back || "", {
      wordwrap: false,
    });
    data.embedding = await generateEmbedding(
      `${data.set!.name}:\n${frontText}\n${backText}`
    );

    const card = new Card();
    wrap(card).assign(data);
    await em.persistAndFlush(card);

    if (data.set?.id) {
      const states = await em.find(LearningState, { set: data.set.id });
      for (const state of states) {
        state.queue.push(card.id);
      }
      if (states.length > 0) {
        await em.flush();
      }
    }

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
    let orderChanged = false;

    if (data.order !== undefined && data.order !== currentOrder) {
      orderChanged = true;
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
      const frontText = htmlToText(data.front || card.front, {
        wordwrap: false,
      });
      const backText = htmlToText(data.back || card.back, {
        wordwrap: false,
      });
      data.embedding = await generateEmbedding(
        `${card.set.name}:\n${frontText}\n${backText}`
      );
    }

    wrap(card).assign(data);
    await em.persistAndFlush(card);

    if (orderChanged) {
      const states = await em.find(
        LearningState,
        { set: card.set.id },
        { populate: ["user", "set"] }
      );
      for (const state of states) {
        await learningStateService.reset(state.user, state.set);
      }
    }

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

    const setId = card.set.id;
    const cardId = card.id;

    await em.removeAndFlush(card);

    const states = await em.find(LearningState, { set: setId });
    for (const state of states) {
      const queueIndex = state.queue.indexOf(cardId);
      if (queueIndex !== -1 && queueIndex < state.currentCardIndex) {
        state.currentCardIndex = Math.max(0, state.currentCardIndex - 1);
      }
      
      state.queue = state.queue.filter((id) => id !== cardId);
      state.stillLearning = state.stillLearning.filter((id) => id !== cardId);
      state.learned = state.learned.filter((id) => id !== cardId);
    }
    if (states.length > 0) {
      await em.flush();
    }
  }
}

export default CardService;
