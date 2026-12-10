import { successResponse } from "../utils/api-response.js";
import * as bookingService from "../services/booking.service.js";

export const createBooking = async (req, res) => {
  const { source, destination } = req.body;

  // create a booking -> persist a booking object in mongodb

  const booking = await bookingService.createBooking({
    passengerId: req.user.id,
    source,
    destination,
  });

  // find nearby drivers -> using redis db

  const driverIds = [];

  const nearbyDrivers = await bookingService.findNearByDrivers(source);

  // notify the nearby drivers

  //

  return successResponse({ res, data: { booking, nearbyDrivers } });
};
