import express from "express";
import authMiddleware from "../../middlewares/authMiddleware.js";
import paymentMiddleware from "../../middlewares/paymentMiddleware.js";

import setController from "./setController.js";
import cardController from "../card/cardController.js";
import learningStateController from "./learningStateController.js";

const setRouter = express.Router();

setRouter.post("/", authMiddleware, paymentMiddleware, setController.create);
setRouter.get("/:setId", authMiddleware, setController.find);
setRouter.patch(
  "/:setId",
  authMiddleware,
  paymentMiddleware,
  setController.update
);
setRouter.delete(
  "/:setId",
  authMiddleware,
  paymentMiddleware,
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
  paymentMiddleware,
  cardController.create
);
setRouter.get("/:setId/card", authMiddleware, cardController.findAll);
setRouter.get(
  "/:setId/export",
  authMiddleware,
  paymentMiddleware,
  setController.export
);
setRouter.post(
  "/import",
  authMiddleware,
  paymentMiddleware,
  setController.import
);
setRouter.post(
  "/import-text",
  authMiddleware,
  paymentMiddleware,
  setController.importByText
);

export default setRouter;
