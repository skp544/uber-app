import { userRepository } from "../repositories/user.repository.js";
import redisClient from "../utils/redis-client.js";

export const addDriverLocation = async (driverId, latitude, longitude) => {
  await redisClient.sendCommand([
    "GEOADD",
    "drivers",
    longitude.toString(),
    latitude.toString(),
    driverId.toString(),
  ]); // GEOADD key longitude latitude member

  await userRepository.updateLocation(driverId, {
    type: "Point",
    coordinates: [longitude, latitude],
  });
};

export const findNearByDrivers = async (longitude, latitude, radiusKm) => {
  const nearbyDrivers = await redisClient.sendCommand([
    "GEORADIUS",
    "drivers",
    longitude.toString(), // GEORADIUS key longitude latitude radius unit
    latitude.toString(),
    radiusKm.toString(),
    "km",
    "WITHCOORD",
  ]);

  console.log("nearby drivers", nearbyDrivers);

  return nearbyDrivers;
};
