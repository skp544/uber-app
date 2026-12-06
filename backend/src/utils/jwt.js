import jsonwebtoken from "jsonwebtoken";
import { ENV_CONFIG } from "../config/env-config.js";

export const jwt = {
  sign: (payload) =>
    jsonwebtoken.sign(payload, ENV_CONFIG.JWT_SECRET, {
      expiresIn: ENV_CONFIG.JWT_EXPIRES_IN,
      issuer: ENV_CONFIG.JWT_ISSUER,
      audience: ENV_CONFIG.JWT_AUDIENCE,
    }),

  verify: (token) => jsonwebtoken.verify(token, ENV_CONFIG.JWT_SECRET),

  decode: (token) => jsonwebtoken.decode(token),
};
