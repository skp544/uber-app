import "dotenv/config";

export const ENV_CONFIG = {
  PORT: process.env.PORT || 5005,
  MONGO_URI: process.env.MONGO_URI || "mongodb://localhost:27017/uber_app",
  REDIS_URI: process.env.REDIS_URI || "",

  WEBSOCKET_SERVER_URL:
    process.env.WEBSOCKET_SERVER_URL || "http://localhost:3005",

  JWT_SECRET: process.env.JWT_SECRET || "secret",
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "1h",

  JWT_ISSUER: process.env.JWT_ISSUER || "uber-backend",
  JWT_AUDIENCE: process.env.JWT_AUDIENCE || "uber-clients",
};
