import { Request, Response } from "express";
import useDto from "../../utils/useDto.js";
import wrapAsync from "../../utils/wrapAsync.js";

import { CreateSetDto, UpdateSetDto, ResponseSetDto } from "./setDtos.js";
import { setService } from "../services.js";
import AuthRequest from "../../types/authRequest.js";
import { AppNotFoundError } from "../../utils/errors.js";

const setController = {
  create: async (req: AuthRequest, res: Response) => {
    const body = await useDto(CreateSetDto, req.body);

    const set = await setService.create(req.user!, body);

    res.json(await useDto(ResponseSetDto, set));
  },

  findAll: async (req: AuthRequest, res: Response) => {
    const sets = await setService.findAllByUser(req.user!);

    const mappedSets = await Promise.all(
      sets.map(async (set) => await useDto(ResponseSetDto, set))
    );
    res.json(mappedSets);
  },

  find: async (req: AuthRequest, res: Response) => {
    const set = await setService.find(req.params.setId);
    if (set.user.id !== req.user!.id) {
      throw new AppNotFoundError("Set");
    }

    res.json(await useDto(ResponseSetDto, set));
  },

  update: async (req: AuthRequest, res: Response) => {
    const body = await useDto(UpdateSetDto, req.body);

    const set = await setService.find(req.params.setId);
    if (set.user.id !== req.user!.id) {
      throw new AppNotFoundError("Set");
    }
    const updatedSet = await setService.update(set, body);

    res.json(await useDto(ResponseSetDto, updatedSet));
  },

  delete: async (req: AuthRequest, res: Response) => {
    const set = await setService.find(req.params.setId);
    if (set.user.id !== req.user!.id) {
      throw new AppNotFoundError("Set");
    }
    await setService.delete(set);

    res.status(204).end();
  },
};

export default wrapAsync(setController);
