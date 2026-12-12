import redisClient from "../utils/redis-client.js";

const setDriverSocket = async (driverId, socketId) => {
  try {
    await redisClient.hSet("driverSockets", driverId, socketId);
  } catch (err) {
    throw err;
  }
};

const getDriverSocket = async (driverId) => {
  try {
    return await redisClient.hGet("driverSockets", driverId);
  } catch (err) {
    throw err;
  }
};
