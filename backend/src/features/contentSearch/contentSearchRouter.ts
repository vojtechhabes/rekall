import express from "express";
import authMiddleware from "../../middlewares/authMiddleware.js";
import contentSearchController from "./contentSearchController.js";

const contentSearchRouter = express.Router();

contentSearchRouter.get(
  "/",
  authMiddleware,
  contentSearchController.search
);

export default contentSearchRouter;
