import { Request, Response } from "express";
import useDto from "../../utils/useDto.js";
import wrapAsync from "../../utils/wrapAsync.js";

import {
  CreateSetDto,
  UpdateSetDto,
  ResponseSetDto,
  ExportSetDto,
  ImportSetDto,
} from "./setDtos.js";
import { setService, folderService, cardService } from "../services.js";
import AuthRequest from "../../types/authRequest.js";
import { AppNotFoundError } from "../../utils/errors.js";

const setController = {
  create: async (req: AuthRequest, res: Response) => {
    const body = await useDto(CreateSetDto, req.body);
    const { parentFolderId, ...rest } = body;

    let parentFolder = null;
    if (parentFolderId) {
      parentFolder = await folderService.findById(parentFolderId);
      if (parentFolder.owner.id !== req.user!.id) {
        throw new AppNotFoundError("Folder");
      }
    }
    const set = await setService.create({
      ...rest,
      owner: req.user!,
      parentFolder,
    });

    res.json(await useDto(ResponseSetDto, { ...set, parentFolderId }));
  },

  find: async (req: AuthRequest, res: Response) => {
    const set = await setService.find(req.params.setId);
    if (set.owner.id !== req.user!.id) {
      throw new AppNotFoundError("Set");
    }

    res.json(
      await useDto(ResponseSetDto, {
        ...set,
        parentFolderId: set.parentFolder ? set.parentFolder.id : null,
      })
    );
  },

  update: async (req: AuthRequest, res: Response) => {
    const body = await useDto(UpdateSetDto, req.body);
    const { parentFolderId, ...rest } = body;

    const set = await setService.find(req.params.setId);
    if (set.owner.id !== req.user!.id) {
      throw new AppNotFoundError("Set");
    }

    let updatedSet;
    if (parentFolderId) {
      const newParentFolder = await folderService.findById(parentFolderId);
      if (newParentFolder.owner.id !== req.user!.id) {
        throw new AppNotFoundError("Folder");
      }
      updatedSet = await setService.update(set, {
        ...rest,
        parentFolder: newParentFolder,
      });
    } else if (parentFolderId === null) {
      updatedSet = await setService.update(set, {
        ...rest,
        parentFolder: null,
      });
    } else {
      updatedSet = await setService.update(set, rest);
    }

    res.json(
      await useDto(ResponseSetDto, {
        ...updatedSet,
        parentFolderId: updatedSet.parentFolder
          ? updatedSet.parentFolder.id
          : null,
      })
    );
  },

  delete: async (req: AuthRequest, res: Response) => {
    const set = await setService.find(req.params.setId);
    if (set.owner.id !== req.user!.id) {
      throw new AppNotFoundError("Set");
    }

    await setService.delete(set);
    res.sendStatus(204);
  },

  export: async (req: AuthRequest, res: Response) => {
    const set = await setService.find(req.params.setId);
    if (set.owner.id !== req.user!.id) {
      throw new AppNotFoundError("Set");
    }

    const cards = await cardService.findAllBySet(set);

    res.json(
      await useDto(ExportSetDto, {
        name: set.name,
        color: set.color,
        cards: cards.map((card) => ({
          front: card.front,
          back: card.back,
        })),
      })
    );
  },

  import: async (req: AuthRequest, res: Response) => {
    const body = await useDto(ImportSetDto, req.body);
    const { cards, ...setData } = body;

    let parentFolder = null;
    if (setData.parentFolderId) {
      parentFolder = await folderService.findById(setData.parentFolderId);
      if (parentFolder.owner.id !== req.user!.id) {
        throw new AppNotFoundError("Folder");
      }
    }

    const set = await setService.create({
      ...setData,
      owner: req.user!,
      parentFolder,
    });

    for (const cardData of cards) {
      await cardService.create({
        ...cardData,
        set,
        owner: req.user!,
      });
    }

    res.json(
      await useDto(ResponseSetDto, {
        ...set,
        parentFolderId: set.parentFolder ? set.parentFolder.id : null,
      })
    );
  },
};

export default wrapAsync(setController);
