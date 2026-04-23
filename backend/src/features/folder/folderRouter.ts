import express from "express";
import authMiddleware from "../../middlewares/authMiddleware.js";

import folderController from "./folderController.js";

const folderRouter = express.Router();

folderRouter.post(
  "/",
  authMiddleware,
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
  folderController.update
);
folderRouter.delete(
  "/:folderId",
  authMiddleware,
  folderController.delete
);

export default folderRouter;
