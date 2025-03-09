import { Response, NextFunction } from "express";
import { authService } from "../features/services.js";
import { AppUnauthorizedError } from "../utils/errors.js";
import AuthRequest from "../types/authRequest.js";

const authMiddleware = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new AppUnauthorizedError();
    }
    const token = authHeader.split(" ")[1];

    const userId = await authService.verifyAccessToken(token);
    const user = await authService.findUserById(userId);
    if (!user) {
      throw new AppUnauthorizedError();
    }
    req.user = user;

    next();
  } catch (error) {
    next(error);
  }
};

export default authMiddleware;
