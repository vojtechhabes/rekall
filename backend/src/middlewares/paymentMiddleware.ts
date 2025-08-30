import { Response, NextFunction } from "express";
import { AppPaymentRequiredError } from "../utils/errors.js";
import AuthRequest from "../types/authRequest.js";

const paymentMiddleware = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = req.user;
    if (!user) {
      throw new AppPaymentRequiredError();
    }

    const now = new Date();
    const fourteenDaysAgo = new Date(now);
    fourteenDaysAgo.setDate(now.getDate() - 14);

    if (user.createdAt > fourteenDaysAgo) {
      return next();
    }

    if (user.paymentType === "none") {
      throw new AppPaymentRequiredError();
    }

    next();
  } catch (error) {
    next(error);
  }
};

export default paymentMiddleware;
