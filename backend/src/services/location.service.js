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

export const serDriverSocket = async (driverId, socketId) => {
  await redisClient.set(`driver:${driverId}`, socketId);
};

export const getDriverSet = async (driverId) => {
  await redisClient.get(`driver:${driverId}`);
};

export const deleteDriverSocket = async (driverId) => {
  await redisClient.del(`driver:${driverId}`);
};

export const deleteBySocket = async (socketId) => {
  const driverId = await redisClient.get(socketId);

  deleteDriverSocket(driverId);
};

export const storeNotifiedDrivers = async (bookingId, driverIds) => {
  console.log("BookingId: ", bookingId);
  console.log("Driver Ids: ", driverIds);

  for (const driverId of driverIds) {
    const addedCount = await redisClient.sAdd(
      `notifiedDrivers:${bookingId}`,
      driverId,
    );
    console.log(`Added driver ${driverId} to the set for booking ${bookingId}`);
  }
};

export const isDriverNotified = async (bookingId, driverId) => {
  return redisClient.sIsMember(
    `notifiedDrivers:${bookingId}`,
    driverId.toString(),
  );
};

export const getNotifiedDrivers = async (bookingId) => {
  return redisClient.sMembers(`notifiedDrivers:${bookingId}`);
};

export const deleteNotifiedDrivers = async (bookingId) => {
  await redisClient.del(`notifiedDrivers:${bookingId}`);
};
