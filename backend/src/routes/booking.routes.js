import { Router } from "express";
import { confirmBooking } from "../controllers/booking.controller.js";
import { isAuth, isDriver } from "../middlewares/auth.middlewares.js";

const bookingRouter = Router();

// create booking

// confirm booking
bookingRouter.post("/:bookingId/confirm", isAuth, isDriver, confirmBooking);

// cancel booking

export default bookingRouter;
