import express from "express";
import authMiddleware from "../../middlewares/authMiddleware.js";
import paymentMiddleware from "../../middlewares/paymentMiddleware.js";

import folderController from "./folderController.js";

const folderRouter = express.Router();

folderRouter.post(
  "/",
  authMiddleware,
  paymentMiddleware,
  folderController.create
);
folderRouter.get("/:folderId", authMiddleware, folderController.find);
folderRouter.get(
  "/root/content",
  authMiddleware,
  folderController.findRootContent
);
folderRouter.get(
  "/:folderId/content",
  authMiddleware,
  folderController.findContent
);
folderRouter.patch(
  "/:folderId",
  authMiddleware,
  paymentMiddleware,
  folderController.update
);
folderRouter.delete(
  "/:folderId",
  authMiddleware,
  paymentMiddleware,
  folderController.delete
);

export default folderRouter;
