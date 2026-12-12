import redisClient from "../utils/redis-client.js";

export const setDriverSocket = async (driverId, socketId) => {
  try {
    await redisClient.hSet("driverSockets", driverId, socketId);
  } catch (err) {
    throw err;
  }
};

export const getDriverSocket = async (driverId) => {
  try {
    return await redisClient.hGet("driverSockets", driverId);
  } catch (err) {
    throw err;
  }
};
