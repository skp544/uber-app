import jwt from "jsonwebtoken";
import { ENV_CONFIG } from "../config/env-config.js";

export const jwt = {
  sign: (payload) =>
    jwt.sign(payload, ENV_CONFIG.JWT_SECRET, {
      expiresIn: ENV_CONFIG.JWT_EXPIRES_IN,
    }),

  verify: (token) => jwt.verify(token, ENV_CONFIG.JWT_SECRET),

  decode: (token) => jwt.decode(token),
};
