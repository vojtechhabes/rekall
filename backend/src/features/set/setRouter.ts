import express from "express";

import setController from "./setController.js";

const setRouter = express.Router();

setRouter.post("/", setController.create);
setRouter.get("/", setController.findAll);
setRouter.get("/:id", setController.find);
setRouter.patch("/:id", setController.update);
setRouter.delete("/:id", setController.delete);

export default setRouter;
