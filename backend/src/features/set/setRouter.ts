import express from "express";

import setController from "./setController.js";
import cardController from "../card/cardController.js";

const setRouter = express.Router();

setRouter.post("/", setController.create);
setRouter.get("/", setController.findAll);
setRouter.get("/:setId", setController.find);
setRouter.patch("/:setId", setController.update);
setRouter.delete("/:setId", setController.delete);
setRouter.post("/:setId/card", cardController.create);
setRouter.get("/:setId/card", cardController.findAll);

export default setRouter;
