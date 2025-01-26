import express from "express";
import { RequestContext } from "@mikro-orm/core";
import orm from "../config/db.js";

import setRouter from "./set/setRouter.js";

const apiRouter = express.Router();

apiRouter.use((req, res, next) => {
  RequestContext.create(orm.em, next);
});

apiRouter.use("/set", setRouter);

export default apiRouter;
