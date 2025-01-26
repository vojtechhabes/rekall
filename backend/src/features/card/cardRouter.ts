import express from "express";

import cardController from "./cardController.js";

const cardRouter = express.Router({ mergeParams: true });

cardRouter.patch("/:cardId", cardController.update);
cardRouter.delete("/:cardId", cardController.delete);

export default cardRouter;
