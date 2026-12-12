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

// Remove the driver's socket only if it is still the one stored, so a stale
// disconnect does not wipe out a newer login from the same driver.
export const removeDriverSocket = async (driverId, socketId) => {
  const current = await redisClient.hGet("driverSockets", driverId);
  if (current === socketId) {
    await redisClient.hDel("driverSockets", driverId);
  }
};
