import express from "express";
import authMiddleware from "../../middlewares/authMiddleware.js";

import setController from "./setController.js";
import cardController from "../card/cardController.js";

const setRouter = express.Router();

setRouter.post("/", authMiddleware, setController.create);
setRouter.get("/", authMiddleware, setController.findAll);
setRouter.get("/:setId", authMiddleware, setController.find);
setRouter.patch("/:setId", authMiddleware, setController.update);
setRouter.delete("/:setId", authMiddleware, setController.delete);
setRouter.post("/:setId/card", authMiddleware, cardController.create);
setRouter.get("/:setId/card", authMiddleware, cardController.findAll);

export default setRouter;
