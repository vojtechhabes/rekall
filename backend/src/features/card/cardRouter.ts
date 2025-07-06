import express from "express";
import authMiddleware from "../../middlewares/authMiddleware.js";

import cardController from "./cardController.js";

const cardRouter = express.Router();

cardRouter.patch("/:cardId", authMiddleware, cardController.update);
cardRouter.delete("/:cardId", authMiddleware, cardController.delete);
cardRouter.get("/search", authMiddleware, cardController.search);

export default cardRouter;
