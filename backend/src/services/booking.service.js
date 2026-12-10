import {
  BASIC_FARE,
  BOOKING_STATUS,
  RATE_PER_KM,
} from "../config/constants.js";

import * as bookingRepository from "../repositories/booking.repository.js";
import { getHaversineDistance } from "../utils/distance.js";
import * as locationService from "../services/location.service.js";
import { contentSecurityPolicy } from "helmet";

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
