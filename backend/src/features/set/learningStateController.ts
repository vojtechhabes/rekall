import { Response } from "express";
import useDto from "../../utils/useDto.js";
import wrapAsync from "../../utils/wrapAsync.js";
import {
  UpdateLearningStateDto,
  ResponseLearningStateDto,
} from "./learningStateDtos.js";
import { setService, learningStateService } from "../services.js";
import AuthRequest from "../../types/authRequest.js";
import { AppNotFoundError } from "../../utils/errors.js";

const learningStateController = {
  get: async (req: AuthRequest, res: Response) => {
    const set = await setService.find(req.params.setId);
    if (set.owner.id !== req.user!.id) {
      throw new AppNotFoundError("Set");
    }

    const state = await learningStateService.get(req.user!, set);
    res.json(await useDto(ResponseLearningStateDto, state));
  },

  update: async (req: AuthRequest, res: Response) => {
    const body = await useDto(UpdateLearningStateDto, req.body);
    const set = await setService.find(req.params.setId);
    if (set.owner.id !== req.user!.id) {
      throw new AppNotFoundError("Set");
    }

    const state = await learningStateService.update(req.user!, set, body);
    res.json(await useDto(ResponseLearningStateDto, state));
  },

  delete: async (req: AuthRequest, res: Response) => {
    const set = await setService.find(req.params.setId);
    if (set.owner.id !== req.user!.id) {
      throw new AppNotFoundError("Set");
    }

    const state = await learningStateService.reset(req.user!, set);
    res.json(await useDto(ResponseLearningStateDto, state));
  },
};

export default wrapAsync(learningStateController);
