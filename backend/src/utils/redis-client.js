import redis from "redis";
import { ENV_CONFIG } from "../config/env-config.js";
import { logger } from "../config/logger.js";

const redisClient = redis.createClient({
  url: ENV_CONFIG.REDIS_URI,
});

redisClient.on("connect", () => {
  logger.info("Redis client connected");
});

redisClient.on("error", (err) => {
  logger.error("Redis client error", err);
});

export default redisClient;
