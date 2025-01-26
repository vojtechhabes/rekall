import { Request, Response, NextFunction } from "express";

const wrapAsync = <T extends Record<string, Function>>(controller: T): T => {
  const wrappedController: Record<string, Function> = {};

  for (const [key, handler] of Object.entries(controller)) {
    wrappedController[key] = async (
      req: Request,
      res: Response,
      next: NextFunction
    ) => {
      try {
        await handler(req, res);
      } catch (err) {
        next(err);
      }
    };
  }

  return wrappedController as T;
};

export default wrapAsync;
