import express from "express";
import { Request, Response } from "express";
import Stripe from "stripe";
import { stripe } from "../config/stripe.js";
import { authService } from "./services.js";
import { RequestContext } from "@mikro-orm/core";
import orm from "../config/db.js";

const webhookRouter = express.Router();

webhookRouter.use((req, res, next) => {
  RequestContext.create(orm.em, next);
});

webhookRouter.post(
  "/stripe",
  express.raw({ type: "application/json" }),
  async (req: Request, res: Response): Promise<void> => {
    const sig = req.headers["stripe-signature"] as string;

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(
        req.body,
        sig,
        process.env.STRIPE_WEBHOOK_SECRET!
      );
    } catch (err: any) {
      console.log(`Webhook signature verification failed.`, err.message);
      res.status(400).send(`Webhook Error: ${err.message}`);
      return;
    }

    try {
      switch (event.type) {
        case "checkout.session.completed":
          const session = event.data.object as Stripe.Checkout.Session;
          const user = await authService.findUserByStripeCustomerId(
            session.customer as string
          );
          const paymentType =
            session.mode === "subscription" ? "subscription" : "one-time";
          await authService.changePaymentType(user, paymentType);
          break;
        case "customer.subscription.deleted":
          const subscription = event.data.object as Stripe.Subscription;
          const cancelledUser = await authService.findUserByStripeCustomerId(
            subscription.customer as string
          );
          await authService.changePaymentType(cancelledUser, "none");
          break;
        default:
          console.log(`Unhandled event type ${event.type}`);
      }

      res.json({ received: true });
    } catch (error) {
      console.error("Error handling webhook:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }
);

export default webhookRouter;
