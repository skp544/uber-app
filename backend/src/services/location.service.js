import redisClient from "../utils/redis-client";

export const addDriverLocation = async (driverId, latitude, longitude) => {
  await redisClient.sendCommand([
    "GEOADD",
    "drivers",
    latitude.toString(),
    longitude.toString(),
    driverId.toString(),
  ]);
};
