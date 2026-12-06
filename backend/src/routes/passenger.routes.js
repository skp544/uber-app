import { Router } from "express";
import { createBooking } from "../controllers/passenger.controller.js";
import { isAuth, isPassenger } from "../middlewares/auth.middlewares.js";

const passengerRouter = Router();

passengerRouter.post("/ride", isAuth, isPassenger, createBooking);

export default passengerRouter;
