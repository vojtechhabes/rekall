import { wrap } from "@mikro-orm/core";
import { AppNotFoundError } from "../../utils/errors.js";
import { BaseService } from "../../utils/bases.js";

import Card from "./cardEntity.js";
import { CreateCardDto } from "./cardDtos.js";
import Set from "../set/setEntity.js";
import User from "../auth/userEntity.js";

class CardService extends BaseService {
  async create(user: User, set: Set, data: CreateCardDto): Promise<Card> {
    const em = this.getEntityManager();
    const card = new Card();
    wrap(card).assign(data);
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
    const cards = await em.find(Card, { set: set.id });
    return cards;
  }

  async update(card: Card, data: Partial<Card>): Promise<Card> {
    const em = this.getEntityManager();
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
