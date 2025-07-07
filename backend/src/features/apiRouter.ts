import express from "express";
import { RequestContext } from "@mikro-orm/core";
import orm from "../config/db.js";

import authRouter from "./auth/authRouter.js";
import setRouter from "./set/setRouter.js";
import cardRouter from "./card/cardRouter.js";
import folderRouter from "./folder/folderRouter.js";
import contentSearchRouter from "./contentSearch/contentSearchRouter.js";

const apiRouter = express.Router();

apiRouter.use((req, res, next) => {
  RequestContext.create(orm.em, next);
});

apiRouter.use("/auth", authRouter);
apiRouter.use("/set", setRouter);
apiRouter.use("/card", cardRouter);
apiRouter.use("/folder", folderRouter);
apiRouter.use("/content-search", contentSearchRouter);

export default apiRouter;
