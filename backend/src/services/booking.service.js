import {
  BASIC_FARE,
  BOOKING_STATUS,
  RATE_PER_KM,
} from "../config/constants.js";

import * as bookingRepository from "../repositories/booking.repository.js";
import { userRepository } from "../repositories/user.repository.js";
import { getHaversineDistance } from "../utils/distance.js";
import * as locationService from "../services/location.service.js";
import mongoose from "mongoose";
import axios from "axios";
import { ENV_CONFIG } from "../config/env-config.js";
import { logger } from "../config/logger.js";
import {
  badRequestError,
  conflictError,
  forbiddenError,
  notFoundError,
} from "../utils/api-error.js";

export const createBooking = async ({ passengerId, source, destination }) => {
  const distance = getHaversineDistance({
    lat1: source.latitude,
    lon1: source.longitude,
    lat2: destination.latitude,
    lon2: destination.longitude,
  });

  console.log("distance", distance);

  const fare = BASIC_FARE * (distance + RATE_PER_KM); //

  console.log("fare", fare);
  const bookingData = {
    passenger: passengerId,
    source,
    destination,
    status: BOOKING_STATUS.PENDING,
    fare,
    distance,
  };

  const booking = bookingRepository.createBooking(bookingData);

  return booking;
};

export const findNearByDrivers = async (location, radius = 5) => {
  const longitude = parseFloat(location.longitude);
  const latitude = parseFloat(location.latitude);

  const radiusKm = parseFloat(radius);

  const nearbyDrivers = await locationService.findNearByDrivers(
    longitude,
    latitude,
    radiusKm,
  );

  console.log("nearby drivers: ", nearbyDrivers);

  return nearbyDrivers;
};

export const confirmBooking = async ({ bookingId, driverId }) => {
  if (!mongoose.isValidObjectId(bookingId)) {
    throw badRequestError("Invalid booking id");
  }

  // only drivers that were sent this ride may accept it
  const wasNotified = await locationService.isDriverNotified(
    bookingId,
    driverId,
  );

  if (!wasNotified) {
    // the set is deleted once a driver wins, so a late driver also lands here:
    // tell them the ride is taken instead of "not offered to you"
    const existing = await bookingRepository.findById(bookingId);

    if (existing && existing.status !== BOOKING_STATUS.PENDING) {
      throw conflictError(`Booking is already ${existing.status}`);
    }

    throw forbiddenError("This ride was not offered to you");
  }

  // atomic: only one driver can move the booking from pending to confirmed
  const booking = await bookingRepository.confirmPendingBooking(
    bookingId,
    driverId,
  );

  if (!booking) {
    const existing = await bookingRepository.findById(bookingId);

    if (!existing) throw notFoundError("Booking not found");

    throw conflictError(`Booking is already ${existing.status}`);
  }

  await removeNotificationFromOtherDrivers(bookingId, driverId);
  await notifyPassengerOfConfirmation(booking, driverId);

  return booking;
};

// Best effort: the booking is already confirmed, so a failure here must not
// turn the driver's successful confirm into an error.
const removeNotificationFromOtherDrivers = async (bookingId, winnerId) => {
  try {
    const notifiedDrivers = await locationService.getNotifiedDrivers(bookingId);

    const otherDrivers = notifiedDrivers.filter(
      (id) => id !== winnerId.toString(),
    );

    if (otherDrivers.length > 0) {
      await axios.post(
        `${ENV_CONFIG.WEBSOCKET_SERVER_URL}/api/remove-ride-notification`,
        { rideId: bookingId.toString(), driverIds: otherDrivers },
      );
    }

    await locationService.deleteNotifiedDrivers(bookingId);
  } catch (err) {
    logger.error(`failed to clear notifications for ${bookingId}`, err);
  }
};

// Best effort, like the clean-up above: the passenger can still see the
// confirmed booking later even if the live notification does not get through.
const notifyPassengerOfConfirmation = async (booking, driverId) => {
  try {
    const driver = await userRepository.findById(driverId);

    await axios.post(`${ENV_CONFIG.WEBSOCKET_SERVER_URL}/api/notify-passenger`, {
      passengerId: booking.passenger.toString(),
      rideId: booking._id.toString(),
      driver: driver
        ? { id: driver._id.toString(), name: driver.name, phone: driver.phone }
        : { id: driverId.toString() },
    });
  } catch (err) {
    logger.error(`failed to notify passenger for ${booking._id}`, err);
  }
};
