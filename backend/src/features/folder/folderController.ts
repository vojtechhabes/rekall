import { Request, Response } from "express";
import useDto from "../../utils/useDto.js";
import wrapAsync from "../../utils/wrapAsync.js";

import {
  CreateFolderDto,
  UpdateFolderDto,
  ResponseFolderDto,
  ReducedFolderDto,
  FolderContentDto,
} from "./folderDtos.js";
import { folderService, setService } from "../services.js";
import AuthRequest from "../../types/authRequest.js";
import { AppNotFoundError } from "../../utils/errors.js";

const folderController = {
  create: async (req: AuthRequest, res: Response) => {
    const body = await useDto(CreateFolderDto, req.body);
    const { parentFolderId, ...rest } = body;

    let parentFolder = null;
    if (parentFolderId) {
      parentFolder = await folderService.findById(parentFolderId);
    }
    const folder = await folderService.create({
      ...rest,
      owner: req.user!,
      parentFolder,
    });

    res.json(await useDto(ResponseFolderDto, { ...folder, parentFolderId }));
  },

  find: async (req: AuthRequest, res: Response) => {
    const folder = await folderService.findById(req.params.folderId);
    if (folder.owner.id !== req.user!.id) {
      throw new AppNotFoundError("Folder");
    }

    res.json(
      await useDto(ResponseFolderDto, {
        ...folder,
        parentFolderId: folder.parentFolder ? folder.parentFolder.id : null,
      })
    );
  },

  findContent: async (req: AuthRequest, res: Response) => {
    const folder = await folderService.findById(req.params.folderId);
    if (folder.owner.id !== req.user!.id) {
      throw new AppNotFoundError("Folder");
    }

    const sets = await setService.findAllByFolder(folder);
    const folders = await folderService.findAllByFolder(folder);

    res.json(await useDto(FolderContentDto, { sets, folders }));
  },

  findRootContent: async (req: AuthRequest, res: Response) => {
    const folders = await folderService.findAllRootByOwner(req.user!);
    const sets = await setService.findAllRootByOwner(req.user!);

    res.json(await useDto(FolderContentDto, { sets, folders }));
  },

  update: async (req: AuthRequest, res: Response) => {
    const body = await useDto(UpdateFolderDto, req.body);
    const { parentFolderId, ...rest } = body;

    const folder = await folderService.findById(req.params.folderId);
    if (folder.owner.id !== req.user!.id) {
      throw new AppNotFoundError("Folder");
    }

    let updatedFolder;
    if (parentFolderId) {
      const newParentFolder = await folderService.findById(parentFolderId);
      if (newParentFolder.owner.id !== req.user!.id) {
        throw new AppNotFoundError("Folder");
      }
      updatedFolder = await folderService.update(folder, {
        ...rest,
        parentFolder: newParentFolder,
      });
    } else if (parentFolderId === null) {
      updatedFolder = await folderService.update(folder, {
        ...rest,
        parentFolder: null,
      });
    } else {
      updatedFolder = await folderService.update(folder, rest);
    }

    res.json(
      await useDto(ResponseFolderDto, {
        ...updatedFolder,
        parentFolderId: updatedFolder.parentFolder
          ? updatedFolder.parentFolder.id
          : null,
      })
    );
  },

  delete: async (req: AuthRequest, res: Response) => {
    const folder = await folderService.findById(req.params.folderId);
    if (folder.owner.id !== req.user!.id) {
      throw new AppNotFoundError("Folder");
    }

    await folderService.delete(folder);

    res.sendStatus(204);
  },
};

export default wrapAsync(folderController);
