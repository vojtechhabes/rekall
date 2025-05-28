import { AppNotFoundError } from "../../utils/errors.js";
import { wrap } from "@mikro-orm/core";

import Folder from "./folderEntity.js";
import User from "../auth/userEntity.js";
import { BaseService } from "../../utils/bases.js";

class FolderService extends BaseService {
  async create(data: Partial<Folder>): Promise<Folder> {
    const em = this.getEntityManager();
    const folder = new Folder();
    wrap(folder).assign({ ...data, parentFolderId: undefined });
    await em.persistAndFlush(folder);
    return folder;
  }

  async findById(folderId: string): Promise<Folder> {
    const em = this.getEntityManager();
    const folder = await em.findOne(Folder, { id: folderId });
    if (!folder) {
      throw new AppNotFoundError("folder");
    }
    return folder;
  }

  async findAllByFolder(parentFolder: Folder | null): Promise<Folder[]> {
    const em = this.getEntityManager();
    const folders = await em.find(
      Folder,
      {
        parentFolder: parentFolder ? parentFolder.id : null,
      },
      {
        orderBy: { name: "asc" },
      }
    );
    return folders;
  }

  async findAllRootByOwner(owner: User): Promise<Folder[]> {
    const em = this.getEntityManager();
    const folders = await em.find(
      Folder,
      {
        owner: owner.id,
        parentFolder: null,
      },
      {
        orderBy: { name: "asc" },
      }
    );
    return folders;
  }

  async update(folder: Folder, data: Partial<Folder>): Promise<Folder> {
    const em = this.getEntityManager();
    wrap(folder).assign(data);
    await em.persistAndFlush(folder);
    return folder;
  }

  async delete(folder: Folder): Promise<void> {
    const em = this.getEntityManager();
    await em.removeAndFlush(folder);
  }
}

export default FolderService;
