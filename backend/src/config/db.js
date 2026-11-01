import mongoose from "mongoose";
import { logger } from "./logger.js";
import { ENV_CONFIG } from "./env-config.js";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(ENV_CONFIG.MONGO_URI);
    logger.info(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    logger.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
