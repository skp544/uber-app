import redisClient from "../utils/redis-client.js";

export const setPassengerSocket = async (passengerId, socketId) => {
  await redisClient.hSet("passengerSockets", passengerId, socketId);
};

export const getPassengerSocket = async (passengerId) => {
  return redisClient.hGet("passengerSockets", passengerId);
};

// Remove the passenger's socket only if it is still the one stored, so a stale
// disconnect does not wipe out a newer login from the same passenger.
export const removePassengerSocket = async (passengerId, socketId) => {
  const current = await redisClient.hGet("passengerSockets", passengerId);
  if (current === socketId) {
    await redisClient.hDel("passengerSockets", passengerId);
  }
};
