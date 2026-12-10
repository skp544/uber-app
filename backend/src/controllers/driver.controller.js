import { validationError } from "../utils/api-error.js";
import * as driverService from "../services/driver.service.js";
import { successResponse } from "../utils/api-response.js";

export const updateLocation = async (req, res) => {
  const { latitude, longitude } = req.body;

  if (typeof latitude != "number" || typeof longitude != "number") {
    throw new validationError("Latitude and longitude must be number");
  }

  await driverService.updateLocation(req.user.id, { latitude, longitude });

  successResponse({ message: "Location updated for driver", res });
};
