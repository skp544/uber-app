import BookingModel from "../models/booking.model.js";

export const createBooking = async (data) => {
  const booking = await BookingModel.create(data);

  console.log("booking", booking);

  return booking;
};
