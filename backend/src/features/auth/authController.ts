import { Request, Response } from "express";
import useDto from "../../utils/useDto.js";
import wrapAsync from "../../utils/wrapAsync.js";

import {
  LoginDto,
  RegisterDto,
  RefreshTokenDto,
  ResponseAuthDto,
} from "./authDtos.js";
import { authService } from "../services.js";

const cardController = {
  register: async (req: Request, res: Response) => {
    const body = await useDto(RegisterDto, req.body);
    const card = await authService.register(body);
    res.json(await useDto(ResponseAuthDto, card));
  },

  login: async (req: Request, res: Response) => {
    const body = await useDto(LoginDto, req.body);
    const card = await authService.login(body);
    res.json(await useDto(ResponseAuthDto, card));
  },

  refresh: async (req: Request, res: Response) => {
    const body = await useDto(RefreshTokenDto, req.body);
    const card = await authService.refresh(body.refreshToken);
    res.json(await useDto(ResponseAuthDto, card));
  },

  logout: async (req: Request, res: Response) => {
    const body = await useDto(RefreshTokenDto, req.body);
    await authService.findDeleteRefreshToken(body.refreshToken);
    res.status(204).end();
  },
};

export default wrapAsync(cardController);
