import { AppNotFoundError } from "../../utils/errors.js";
import { wrap } from "@mikro-orm/core";

import Set from "./setEntity.js";
import User from "../auth/userEntity.js";
import { BaseService } from "../../utils/bases.js";
import Folder from "../folder/folderEntity.js";

class SetService extends BaseService {
  async create(data: Partial<Set>): Promise<Set> {
    const em = this.getEntityManager();
    const set = new Set();
    wrap(set).assign(data);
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

  async findAllByFolder(folder: Folder | null): Promise<Set[]> {
    const em = this.getEntityManager();
    const sets = await em.find(
      Set,
      {
        parentFolder: folder ? folder.id : null,
      },
      {
        orderBy: { name: "asc" },
      }
    );
    return sets;
  }

  async findAllRootByOwner(owner: User): Promise<Set[]> {
    const em = this.getEntityManager();
    const sets = await em.find(
      Set,
      {
        owner: owner.id,
        parentFolder: null,
      },
      {
        orderBy: { name: "asc" },
      }
    );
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
    await em.removeAndFlush(set);
  }
}

export default SetService;
