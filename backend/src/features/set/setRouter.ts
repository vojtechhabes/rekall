import express from "express";
import authMiddleware from "../../middlewares/authMiddleware.js";

import setController from "./setController.js";
import cardController from "../card/cardController.js";
import learningStateController from "./learningStateController.js";

const setRouter = express.Router();

setRouter.post("/", authMiddleware, setController.create);
setRouter.get("/:setId", authMiddleware, setController.find);
setRouter.patch(
  "/:setId",
  authMiddleware,
  setController.update
);
setRouter.delete(
  "/:setId",
  authMiddleware,
  setController.delete
);

setRouter.get(
  "/:setId/learning-state",
  authMiddleware,
  learningStateController.get
);
setRouter.put(
  "/:setId/learning-state",
  authMiddleware,
  learningStateController.update
);
setRouter.delete(
  "/:setId/learning-state",
  authMiddleware,
  learningStateController.delete
);
setRouter.post(
  "/:setId/card",
  authMiddleware,
  cardController.create
);
setRouter.get("/:setId/card", authMiddleware, cardController.findAll);
setRouter.get(
  "/:setId/export",
  authMiddleware,
  setController.export
);
setRouter.post(
  "/import",
  authMiddleware,
  setController.import
);
setRouter.post(
  "/import-text",
  authMiddleware,
  setController.importByText
);

export default setRouter;
