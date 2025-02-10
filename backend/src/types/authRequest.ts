import { Request } from "express";
import User from "../features/auth/userEntity.js";

interface AuthRequest extends Request {
  user?: User;
}

export default AuthRequest;
