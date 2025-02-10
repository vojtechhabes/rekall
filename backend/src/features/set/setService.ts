import { AppNotFoundError } from "../../utils/errors.js";
import { wrap } from "@mikro-orm/core";

import Set from "./setEntity.js";
import { CreateSetDto } from "./setDtos.js";
import { BaseService } from "../../utils/bases.js";
import User from "../auth/userEntity.js";

class SetService extends BaseService {
  async create(user: User, data: CreateSetDto): Promise<Set> {
    const em = this.getEntityManager();
    const set = new Set();
    wrap(set).assign(data);
    set.user = user;
    await em.persistAndFlush(set);
    return set;
  }

  async find(setId: string): Promise<Set> {
    const em = this.getEntityManager();
    const set = await em.findOne(Set, { id: setId });
    if (!set) {
      throw new AppNotFoundError("set");
    }
    return set;
  }

  async findAllByUser(user: User): Promise<Set[]> {
    const em = this.getEntityManager();
    const sets = await em.find(Set, { user: user.id });
    return sets;
  }

  async update(set: Set, data: Partial<Set>): Promise<Set> {
    const em = this.getEntityManager();
    wrap(set).assign(data);
    await em.persistAndFlush(set);
    return set;
  }

  async delete(set: Set): Promise<void> {
    const em = this.getEntityManager();
    em.remove(set);
    await em.flush();
  }
}

export default SetService;
