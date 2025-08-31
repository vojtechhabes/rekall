import express from "express";
import authController from "./authController.js";
import authMiddleware from "../../middlewares/authMiddleware.js";

const authRouter = express.Router();

authRouter.post("/register", authController.register);
authRouter.post("/login", authController.login);
authRouter.post("/refresh", authController.refresh);
authRouter.post("/logout", authController.logout);
authRouter.put("/password", authMiddleware, authController.updatePassword);
authRouter.put("/email", authMiddleware, authController.updateEmail);
authRouter.post(
  "/checkout-session",
  authMiddleware,
  authController.createCheckoutSession
);

authRouter.post(
  "/portal-session",
  authMiddleware,
  authController.createPortalSession
);

export default authRouter;
