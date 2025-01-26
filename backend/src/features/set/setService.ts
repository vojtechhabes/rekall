import { AppNotFoundError } from "../../utils/errors.js";
import { wrap, RequestContext } from "@mikro-orm/core";

import Set from "./setEntity.js";
import { CreateSetDto } from "./setDtos.js";
import { BaseService } from "../../utils/bases.js";

class SetService extends BaseService {
  async create(data: CreateSetDto): Promise<Set> {
    const em = this.getEntityManager();
    const set = new Set();
    wrap(set).assign(data);
    await em.persistAndFlush(set);
    return set;
  }

  async find(id: string): Promise<Set> {
    const em = this.getEntityManager();
    const set = await em.findOne(Set, { id });
    if (!set) {
      throw new AppNotFoundError("set");
    }
    return set;
  }

  async findAll(): Promise<Set[]> {
    const em = this.getEntityManager();
    const sets = await em.find(Set, {});
    return sets;
  }

  async update(id: string, data: Partial<Set>): Promise<Set> {
    const em = this.getEntityManager();
    const set = await this.find(id);
    wrap(set).assign(data);
    await em.persistAndFlush(set);
    return set;
  }

  async delete(id: string): Promise<void> {
    const em = this.getEntityManager();
    const set = await this.find(id);
    em.remove(set);
    await em.flush();
  }
}

export default SetService;
