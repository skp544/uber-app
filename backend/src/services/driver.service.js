import * as locationService from "./location.service.js";

export const updateLocation = async (driverId, { latitude, longitude }) => {
  const lat = parseFloat(latitude);
  const long = parseFloat(longitude);

  // update the driver location to redis

  const res = await locationService.addDriverLocation(driverId, lat, long);

  // update the driver location in mongodb
};
