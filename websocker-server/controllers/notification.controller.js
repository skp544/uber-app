import * as driverService from "../services/driver.services.js";
import { io } from "../config/app-config.js";

export const notifyDrivers = async (req, res) => {
  try {
    const { rideId, rideInfo, driverIds } = req.body;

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
    return res
      .status(500)
      .json({
        success: false,
        error: err,
        message: "Failed to notify drivers ",
      });
  }
};

export const removeRiderNotification = async (req, res) => {};
