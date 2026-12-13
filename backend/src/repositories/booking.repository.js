import BookingModel from "../models/booking.model.js";

export const createBooking = async (data) => {
  const booking = await BookingModel.create(data);

  console.log("booking", booking);

  return booking;
};

export const findById = async (bookingId) => {
  return BookingModel.findById(bookingId);
};

// Atomic "pending -> confirmed". The status is part of the filter, so when two
// drivers confirm at the same time only one update matches; the other gets null.
export const confirmPendingBooking = async (bookingId, driverId) => {
  return BookingModel.findOneAndUpdate(
    { _id: bookingId, status: "pending" },
    { status: "confirmed", driver: driverId },
    { new: true },
  );
};
