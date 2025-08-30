import express from "express";
import authMiddleware from "../../middlewares/authMiddleware.js";
import paymentMiddleware from "../../middlewares/paymentMiddleware.js";
import contentSearchController from "./contentSearchController.js";

const contentSearchRouter = express.Router();

contentSearchRouter.get(
  "/",
  authMiddleware,
  paymentMiddleware,
  contentSearchController.search
);

export default contentSearchRouter;
