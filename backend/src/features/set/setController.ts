import { Request, Response } from "express";
import useDto from "../../utils/useDto.js";
import wrapAsync from "../../utils/wrapAsync.js";

import { CreateSetDto, UpdateSetDto, ResponseSetDto } from "./setDtos.js";
import { setService } from "../services.js";

const setController = {
  create: async (req: Request, res: Response) => {
    const body = await useDto(CreateSetDto, req.body);
    const set = await setService.create(body);
    res.json(await useDto(ResponseSetDto, set));
  },

  findAll: async (req: Request, res: Response) => {
    const sets = await setService.findAll();
    const mappedSets = await Promise.all(
      sets.map(async (set) => await useDto(ResponseSetDto, set))
    );
    res.json(mappedSets);
  },

  find: async (req: Request, res: Response) => {
    const set = await setService.find(req.params.setId);
    res.json(await useDto(ResponseSetDto, set));
  },

  update: async (req: Request, res: Response) => {
    const body = await useDto(UpdateSetDto, req.body);
    const set = await setService.update(req.params.setId, body);
    res.json(await useDto(ResponseSetDto, set));
  },

  delete: async (req: Request, res: Response) => {
    await setService.delete(req.params.setId);
    res.status(204).end();
  },
};

export default wrapAsync(setController);
