import express from "express";
import authMiddleware from "../../middlewares/authMiddleware.js";
import paymentMiddleware from "../../middlewares/paymentMiddleware.js";

import cardController from "./cardController.js";

const cardRouter = express.Router();

cardRouter.patch(
  "/:cardId",
  authMiddleware,
  paymentMiddleware,
  cardController.update
);
cardRouter.delete(
  "/:cardId",
  authMiddleware,
  paymentMiddleware,
  cardController.delete
);

export default cardRouter;
