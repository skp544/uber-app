import "dotenv/config";

export const ENV_CONFIG = {
  PORT: process.env.PORT || 5005,
  MONGO_URI: process.env.MONGO_URI || "mongodb://localhost:27017/uber_app",
  REDIS_URI: process.env.REDIS_URI || "",
};
