import { Request, Response } from "express";
import useDto from "../../utils/useDto.js";
import wrapAsync from "../../utils/wrapAsync.js";

import {
  LoginDto,
  RegisterDto,
  RefreshTokenDto,
  ResponseAuthDto,
  UpdatePasswordDto,
  UpdateEmailDto,
  CreateCheckoutSessionDto,
  CreateCheckoutSessionResponseDto,
  CreatePortalSessionResponseDto,
} from "./authDtos.js";
import { authService } from "../services.js";
import AuthRequest from "../../types/authRequest.js";

const authController = {
  register: async (req: Request, res: Response) => {
    const body = await useDto(RegisterDto, req.body);

    const user = await authService.createUser(body);
    const tokens = await authService.createTokenPair(user);

    res.json(await useDto(ResponseAuthDto, { user, ...tokens }));
  },

  login: async (req: Request, res: Response) => {
    const body = await useDto(LoginDto, req.body);

    const user = await authService.findUserByEmail(body.email);
    await authService.checkPassword(body.password, user.passwordHash);
    const tokens = await authService.createTokenPair(user);

    res.json(await useDto(ResponseAuthDto, { user, ...tokens }));
  },

  refresh: async (req: Request, res: Response) => {
    const body = await useDto(RefreshTokenDto, req.body);

    const refreshToken = await authService.verifyDeleteRefreshToken(
      body.refreshToken
    );
    const user = await authService.findUserById(refreshToken.user.id);
    const tokens = await authService.createTokenPair(user);

    res.json(await useDto(ResponseAuthDto, { user, ...tokens }));
  },

  logout: async (req: Request, res: Response) => {
    const body = await useDto(RefreshTokenDto, req.body);

    await authService.verifyDeleteRefreshToken(body.refreshToken);

    res.status(204).end();
  },

  updatePassword: async (req: AuthRequest, res: Response) => {
    const body = await useDto(UpdatePasswordDto, req.body);
    const user = req.user!;

    await authService.checkPassword(body.password, user.passwordHash);
    await authService.updatePassword(user, body.newPassword);

    res.status(204).end();
  },

  updateEmail: async (req: AuthRequest, res: Response) => {
    const body = await useDto(UpdateEmailDto, req.body);
    const user = req.user!;

    await authService.checkPassword(body.password, user.passwordHash);
    await authService.updateEmail(user, body.newEmail);

    res.status(204).end();
  },

  createCheckoutSession: async (req: AuthRequest, res: Response) => {
    const body = await useDto(CreateCheckoutSessionDto, req.body);
    const user = req.user!;

    const sessionUrl = await authService.createCheckoutSession(user, body.type);

    res.json(await useDto(CreateCheckoutSessionResponseDto, { sessionUrl }));
  },

  createPortalSession: async (req: AuthRequest, res: Response) => {
    const user = req.user!;

    const sessionUrl = await authService.createPortalSession(user);

    res.json(await useDto(CreatePortalSessionResponseDto, { sessionUrl }));
  },
};

export default wrapAsync(authController);
