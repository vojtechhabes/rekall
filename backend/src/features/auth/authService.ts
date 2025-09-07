import {
  AppAlreadyPaidError,
  AppInvalidCredentialsError,
  AppUnauthorizedError,
} from "../../utils/errors.js";
import { wrap } from "@mikro-orm/core";
import bcrypt from "bcrypt";
import crypto from "crypto";
import jwt from "jsonwebtoken";
import { stripe } from "../../config/stripe.js";

import User from "./userEntity.js";
import RefreshToken from "./refreshTokenEntity.js";
import { RegisterDto } from "./authDtos.js";
import { BaseService } from "../../utils/bases.js";

class AuthService extends BaseService {
  static saltRounds = Number(process.env.AUTH_SALT_ROUNDS) || 12;
  static accessTokenSecret =
    process.env.ACCESS_TOKEN_SECRET || "access-token-secret";
  static accessTokenExpirySeconds =
    Number(process.env.ACCESS_TOKEN_EXPIRY_SECONDS) || 15 * 60;
  static oneTimePriceId = process.env.STRIPE_ONE_TIME_PRICE_ID || "";
  static subscriptionPriceId = process.env.STRIPE_SUBSCRIPTION_PRICE_ID || "";

  // PASSWORDS

  async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, AuthService.saltRounds);
  }

  async checkPassword(
    password: string,
    passwordHash: string
  ): Promise<boolean> {
    const result = await bcrypt.compare(password, passwordHash);
    if (!result) {
      throw new AppInvalidCredentialsError();
    }
    return true;
  }

  // TOKENS

  async createRefreshToken(user: User): Promise<string> {
    const token = crypto.randomBytes(64).toString("hex");
    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

    const em = this.getEntityManager();
    const refreshToken = new RefreshToken();
    wrap(refreshToken).assign({ tokenHash, user });
    await em.persistAndFlush(refreshToken);

    return token;
  }

  async verifyDeleteRefreshToken(token: string): Promise<RefreshToken> {
    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

    const em = this.getEntityManager();
    const refreshToken = await em.findOne(
      RefreshToken,
      { tokenHash },
      { populate: ["user"] }
    );
    if (!refreshToken) {
      throw new AppUnauthorizedError();
    }

    em.remove(refreshToken);
    await em.flush();

    if (refreshToken.expiresAt < new Date()) {
      throw new AppUnauthorizedError();
    }

    return refreshToken;
  }

  async createAccessToken(user: User): Promise<string> {
    return jwt.sign({ userId: user.id }, AuthService.accessTokenSecret, {
      expiresIn: AuthService.accessTokenExpirySeconds,
    });
  }

  async verifyAccessToken(accessToken: string): Promise<string> {
    let payload;
    try {
      payload = jwt.verify(accessToken, AuthService.accessTokenSecret) as {
        userId: string;
      };
    } catch (error) {
      throw new AppUnauthorizedError();
    }
    return payload.userId;
  }

  async createTokenPair(user: User): Promise<{
    accessToken: string;
    refreshToken: string;
  }> {
    const accessToken = await this.createAccessToken(user);
    const refreshToken = await this.createRefreshToken(user);
    return { accessToken, refreshToken };
  }

  // USERS

  async findUserByEmail(email: string): Promise<User> {
    const em = this.getEntityManager();
    const user = await em.findOne(User, { email });
    if (!user) {
      throw new AppInvalidCredentialsError();
    }
    return user;
  }

  async findUserById(id: string): Promise<User> {
    const em = this.getEntityManager();
    const user = await em.findOne(User, { id });
    if (!user) {
      throw new AppInvalidCredentialsError();
    }
    return user;
  }

  async findUserByStripeCustomerId(stripeCustomerId: string): Promise<User> {
    const em = this.getEntityManager();
    const user = await em.findOne(User, { stripeCustomerId });
    if (!user) {
      throw new AppInvalidCredentialsError();
    }
    return user;
  }

  async createUser(data: RegisterDto): Promise<User> {
    const passwordHash = await this.hashPassword(data.password);
    const { password, ...rest } = data;

    const customer = await stripe.customers.create({
      email: data.email,
    });

    const em = this.getEntityManager();
    const user = new User();
    wrap(user).assign({ ...rest, passwordHash, stripeCustomerId: customer.id });
    await em.persistAndFlush(user);

    return user;
  }

  async updatePassword(user: User, newPassword: string): Promise<User> {
    const passwordHash = await this.hashPassword(newPassword);
    const em = this.getEntityManager();
    wrap(user).assign({ passwordHash });
    const refreshTokens = await em.find(RefreshToken, { user });
    for (const token of refreshTokens) {
      em.remove(token);
    }
    await em.persistAndFlush(user);
    return user;
  }

  async updateEmail(user: User, newEmail: string): Promise<User> {
    const em = this.getEntityManager();
    wrap(user).assign({ email: newEmail });
    await em.persistAndFlush(user);
    await stripe.customers.update(user.stripeCustomerId, {
      email: newEmail,
    });
    return user;
  }

  // PAYMENTS

  async changePaymentType(
    user: User,
    newPaymentType: "none" | "subscription" | "one-time"
  ): Promise<void> {
    const em = this.getEntityManager();
    wrap(user).assign({ paymentType: newPaymentType });
    await em.persistAndFlush(user);
  }

  async createCheckoutSession(
    user: User,
    type: "one-time" | "subscription"
  ): Promise<string> {
    if (user.paymentType !== "none") {
      throw new AppAlreadyPaidError();
    }
    const priceId =
      type === "one-time"
        ? AuthService.oneTimePriceId
        : AuthService.subscriptionPriceId;

    const session = await stripe.checkout.sessions.create({
      customer: user.stripeCustomerId,
      billing_address_collection: "required",
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      allow_promotion_codes: true,
      mode: type === "one-time" ? "payment" : "subscription",
      success_url: `${process.env.FRONTEND_URL}`,
      cancel_url: `${process.env.FRONTEND_URL}`,
    });

    return session.url!;
  }

  async createPortalSession(user: User): Promise<string> {
    const session = await stripe.billingPortal.sessions.create({
      customer: user.stripeCustomerId,
      return_url: `${process.env.FRONTEND_URL}/account`,
    });

    return session.url;
  }
}

export default AuthService;
