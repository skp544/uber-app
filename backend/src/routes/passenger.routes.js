import { Router } from "express";
import { createBooking } from "../controllers/passenger.controller";
import { isAuth, isPassenger } from "../middlewares/auth.middlewares";

const passengerRouter = Router();

passengerRouter.post("/ride", isAuth, isPassenger, createBooking);

export default passengerRouter;
