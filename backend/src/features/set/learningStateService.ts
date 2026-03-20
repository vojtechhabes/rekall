import { wrap } from "@mikro-orm/core";
import { BaseService } from "../../utils/bases.js";
import LearningState from "./learningStateEntity.js";
import SetEntity from "./setEntity.js";
import User from "../auth/userEntity.js";
import Card from "../card/cardEntity.js";

class LearningStateService extends BaseService {
  async get(user: User, set: SetEntity): Promise<LearningState> {
    const em = this.getEntityManager();
    let state = await em.findOne(LearningState, { user: user.id, set: set.id });

    if (!state) {
      state = await this.reset(user, set);
    }

    return state;
  }

  async update(
    user: User,
    set: SetEntity,
    data: Partial<LearningState>
  ): Promise<LearningState> {
    const em = this.getEntityManager();
    let state = await em.findOne(LearningState, { user: user.id, set: set.id });

    if (!state) {
      state = new LearningState();
      state.user = user;
      state.set = set;
      em.persist(state);
    }

    wrap(state).assign(data);
    await em.flush();
    return state;
  }

  async reset(user: User, set: SetEntity): Promise<LearningState> {
    const em = this.getEntityManager();
    let state = await em.findOne(LearningState, { user: user.id, set: set.id });

    if (!state) {
      state = new LearningState();
      state.user = user;
      state.set = set;
      em.persist(state);
    }

    const cards = await em.find(
      Card,
      { set: set.id },
      { orderBy: { order: "ASC" } }
    );

    state.queue = cards.map((c) => c.id);
    state.currentCardIndex = 0;
    state.stillLearning = [];
    state.learned = [];
    state.actionsHistory = [];
    state.learningMode = 0;

    await em.flush();
    return state;
  }
}

export default LearningStateService;
