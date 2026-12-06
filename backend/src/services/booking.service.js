import {
  BASIC_FARE,
  BOOKING_STATUS,
  RATE_PER_KM,
} from "../config/constants.js";

import * as bookingRepository from "../repositories/booking.repository.js";

export const createBooking = async ({ passengerId, source, destination }) => {
  const fare = BASIC_FARE * (distance + RATE_PER_KM);
  const bookingData = {
    passenger: passengerId,
    source,
    destination,
    status: BOOKING_STATUS.PENDING,
    fare,
  };

  const booking = bookingRepository.createBooking(bookingData);

  return booking;
};
