import * as driverService from "../services/driver.services.js";
import * as passengerService from "../services/passenger.services.js";
import { io } from "../config/app-config.js";

export const notifyDrivers = async (req, res) => {
  try {
    const { rideId, rideInfo, driverIds } = req.body ?? {};

    if (!rideId || !Array.isArray(driverIds)) {
      return res.status(400).json({
        success: false,
        message: "rideId and driverIds (array) are required",
      });
    }

    const notificationData = {
      rideId,
      rideInfo,
      timestamp: new Date().toISOString(),
    };

    const notifiedDrivers = [];

    const failedDrivers = [];

    for (const driverId of driverIds) {
      const socketId = await driverService.getDriverSocket(driverId);

      if (socketId) {
        io.to(socketId).emit("new-ride-notification", notificationData);
        notifiedDrivers.push(driverId);
      } else {
        failedDrivers.push(driverId);
      }
    }

    const result = {
      notifiedDrivers,
      failedDrivers,
      totalNotified: notifiedDrivers.length,
    };

    return res.status(200).json({
      success: true,
      data: {
        rideId,
        ...result,
      },
      message: "successfully notified drivers",
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message,
      message: "Failed to notify drivers",
    });
  }
};

// Tell drivers to drop a ride notification (e.g. another driver accepted it).
export const removeRiderNotification = async (req, res) => {
  try {
    const { rideId, driverIds } = req.body ?? {};

    if (!rideId || !Array.isArray(driverIds)) {
      return res.status(400).json({
        success: false,
        message: "rideId and driverIds (array) are required",
      });
    }

    const removedFrom = [];

    for (const driverId of driverIds) {
      const socketId = await driverService.getDriverSocket(driverId);

      if (socketId) {
        io.to(socketId).emit("remove-ride-notification", { rideId });
        removedFrom.push(driverId);
      }
    }

    return res.status(200).json({
      success: true,
      data: { rideId, removedFrom },
      message: "successfully removed ride notification",
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message,
      message: "Failed to remove ride notification",
    });
  }
};

// Tell a passenger that a driver confirmed their ride.
export const notifyPassenger = async (req, res) => {
  try {
    const { passengerId, rideId, driver } = req.body ?? {};

    if (!passengerId || !rideId) {
      return res.status(400).json({
        success: false,
        message: "passengerId and rideId are required",
      });
    }

    const socketId = await passengerService.getPassengerSocket(passengerId);

    if (socketId) {
      io.to(socketId).emit("ride-confirmed", {
        rideId,
        driver,
        timestamp: new Date().toISOString(),
      });
    }

    // 200 even when the passenger is offline: the booking is already saved
    return res.status(200).json({
      success: true,
      data: { rideId, delivered: Boolean(socketId) },
      message: socketId
        ? "successfully notified passenger"
        : "passenger is not connected",
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message,
      message: "Failed to notify passenger",
    });
  }
};
