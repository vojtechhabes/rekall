import { AppInvalidCredentialsError } from "../../utils/errors.js";
import { wrap } from "@mikro-orm/core";
import bcrypt from "bcrypt";
import crypto from "crypto";
import jwt from "jsonwebtoken";

import User from "./userEntity.js";
import RefreshToken from "./refreshTokenEntity.js";
import { LoginDto, RegisterDto } from "./authDtos.js";
import { BaseService } from "../../utils/bases.js";

class AuthService extends BaseService {
  static saltRounds = 12;
  static accessTokenSecret = "access-token-secret";
  static accessTokenExpirySeconds = 15 * 60;

  // PASSWORDS

  async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, AuthService.saltRounds);
  }

  async comparePasswords(
    password: string,
    passwordHash: string
  ): Promise<boolean> {
    return bcrypt.compare(password, passwordHash);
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

  async findDeleteRefreshToken(token: string): Promise<RefreshToken> {
    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

    const em = this.getEntityManager();
    const refreshToken = await em.findOne(
      RefreshToken,
      { tokenHash },
      { populate: ["user"] }
    );
    if (!refreshToken) {
      throw new AppInvalidCredentialsError();
    }

    em.remove(refreshToken);
    await em.flush();

    if (refreshToken.expiresAt < new Date()) {
      throw new AppInvalidCredentialsError();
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
      throw new AppInvalidCredentialsError();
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

  // AUTHENTICATION

  async refresh(refreshToken: string): Promise<{
    user: User;
    accessToken: string;
    refreshToken: string;
  }> {
    const refreshTokenEntity = await this.findDeleteRefreshToken(refreshToken);
    const user = refreshTokenEntity.user;

    const { accessToken, refreshToken: newRefreshToken } =
      await this.createTokenPair(user);

    return { user, accessToken, refreshToken: newRefreshToken };
  }

  async register(data: RegisterDto): Promise<{
    user: User;
    accessToken: string;
    refreshToken: string;
  }> {
    const passwordHash = await this.hashPassword(data.password);
    const { password, ...rest } = data;

    const em = this.getEntityManager();
    const user = new User();
    wrap(user).assign({ ...rest, passwordHash });
    await em.persistAndFlush(user);

    const { accessToken, refreshToken } = await this.createTokenPair(user);

    return { user, accessToken, refreshToken };
  }

  async login(data: LoginDto): Promise<{
    user: User;
    accessToken: string;
    refreshToken: string;
  }> {
    const user = await this.findUserByEmail(data.email);

    const isPasswordCorrect = await this.comparePasswords(
      data.password,
      user.passwordHash
    );
    if (!isPasswordCorrect) {
      throw new AppInvalidCredentialsError();
    }

    const { accessToken, refreshToken } = await this.createTokenPair(user);

    return { user, accessToken, refreshToken };
  }
}

export default AuthService;
