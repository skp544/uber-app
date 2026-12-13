import { successResponse } from "../utils/api-response.js";
import * as bookingService from "../services/booking.service.js";

export const confirmBooking = async (req, res) => {
  const booking = await bookingService.confirmBooking({
    bookingId: req.params.bookingId,
    driverId: req.user.id,
  });

  return successResponse({
    res,
    message: "Booking confirmed",
    data: { booking },
  });
};
