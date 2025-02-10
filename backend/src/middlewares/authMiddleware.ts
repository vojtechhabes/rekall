import { Response, NextFunction } from "express";
import { authService } from "../features/services.js";
import { AppInvalidCredentialsError } from "../utils/errors.js";
import AuthRequest from "../types/authRequest.js";

const authMiddleware = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new AppInvalidCredentialsError();
    }
    const token = authHeader.split(" ")[1];

    const userId = await authService.verifyAccessToken(token);
    const user = await authService.findUserById(userId);
    if (!user) {
      throw new AppInvalidCredentialsError();
    }
    req.user = user;

    next();
  } catch (error) {
    next(error);
  }
};

export default authMiddleware;
