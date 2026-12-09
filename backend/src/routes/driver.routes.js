import { Router } from "express";
import { updateLocation } from "../controllers/driver.controller.js";
import { isAuth, isDriver } from "../middlewares/auth.middlewares.js";

const driverRouter = Router();

// Route to get previous bookings
// driverRouter.get("/bookings", getDriverBookings);

// Route to get updated driver locations
driverRouter.post("/location", isAuth, isDriver, updateLocation);

export default driverRouter;
