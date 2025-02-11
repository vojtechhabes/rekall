import { Request, Response, NextFunction } from "express";
import { AppError, AppValidationError } from "../utils/errors.js";
import { UniqueConstraintViolationException } from "@mikro-orm/core";

const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  if (
    err instanceof SyntaxError &&
    "status" in err &&
    err.status === 400 &&
    "body" in err
  ) {
    res.status(400).json({
      code: "BAD_REQUEST",
      message: "Invalid JSON payload.",
    });
    return;
  } else if (err instanceof AppValidationError) {
    const { status, code, message, details } = err;
    const errorResponse = { code, message, details };
    res.status(status).json(errorResponse);
    return;
  } else if (err instanceof AppError) {
    const { status, code, message } = err;
    const errorResponse = { code, message };
    res.status(status).json(errorResponse);
    return;
  } else if (err instanceof UniqueConstraintViolationException) {
    res.status(409).json({
      code: "CONFLICT",
      message: "This resource already exists.",
    });
    return;
  }
  console.error(err);
  res.status(500).json({
    code: "INTERNAL_SERVER_ERROR",
    message: "Internal server error.",
  });
};

export default errorHandler;
