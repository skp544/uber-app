import { successResponse } from "../utils/api-response.js";
import * as bookingService from "../services/booking.service.js";
import * as locationService from "../services/location.service.js";
import axios from "axios";

export const createBooking = async (req, res) => {
  const { source, destination } = req.body;

  // create a booking -> persist a booking object in mongodb

  const booking = await bookingService.createBooking({
    passengerId: req.user.id,
    source,
    destination,
  });

  // find nearby drivers -> using redis db

  const nearbyDrivers = await bookingService.findNearByDrivers(source);

  const driverIds = nearbyDrivers.map((driver) => driver[0]);

  const rideInfo = {
    source,
    destination,
    passengerId: req.user.id,
    estimatedFare: booking.fare,
    distance: booking.distance,
    pickupTime: new Date().toISOString(),
  };

  // notify the nearby drivers
  try {
    const notificationResponse = await axios.post(
      "http://localhost:3005/api/notify-drivers",
      {
        rideId: booking._id.toString(),
        rideInfo,
        driverIds,
      },
    );

    await locationService.storeNotifiedDrivers(booking._id, driverIds);

    console.log("notification sent successfully: ", notificationResponse.data);
  } catch (err) {
    console.error("failed to notify: ", err.message);
  }

  return successResponse({ res, data: { booking, nearbyDrivers } });
};
