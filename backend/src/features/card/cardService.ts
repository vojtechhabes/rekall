import { wrap } from "@mikro-orm/core";
import { AppNotFoundError } from "../../utils/errors.js";
import { BaseService } from "../../utils/bases.js";

import Card from "./cardEntity.js";
import { CreateCardDto } from "./cardDtos.js";
import Set from "../set/setEntity.js";

class CardService extends BaseService {
  async create(setId: string, data: CreateCardDto): Promise<Card> {
    const em = this.getEntityManager();
    const set = await em.findOne(Set, { id: setId });
    if (!set) {
      throw new AppNotFoundError("set");
    }
    const card = new Card();
    wrap(card).assign(data);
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

  async findAll(setId: string): Promise<Card[]> {
    const em = this.getEntityManager();

    const set = await em.findOne(Set, { id: setId });
    if (!set) {
      throw new AppNotFoundError("set");
    }
    const cards = await em.find(Card, { set: setId }, { populate: false });
    return cards;
  }

  async update(cardId: string, data: Partial<Card>): Promise<Card> {
    const em = this.getEntityManager();
    const card = await this.find(cardId);
    wrap(card).assign(data);
    await em.persistAndFlush(card);
    return card;
  }

  async delete(cardId: string): Promise<void> {
    const em = this.getEntityManager();
    const card = await this.find(cardId);
    em.remove(card);
    await em.flush();
  }
}

export default CardService;
