import app from "./app.js";
import { ENV_CONFIG } from "./config/env-config.js";
import { logger } from "./config/logger.js";
import connectDB from "./config/db.js";
import redisClient from "./utils/redis-client.js";

const startServer = async () => {
  try {
    await connectDB();
    redisClient.connect().catch((err) => {
      logger.error("Redis connection error", err);
    });
    app.listen(ENV_CONFIG.PORT, () => {
      logger.info(`Server is running on http://localhost:${ENV_CONFIG.PORT}`);
    });
  } catch (err) {
    logger.error("Server startup failed", err);
    process.exit(1);
  }
};

startServer();
