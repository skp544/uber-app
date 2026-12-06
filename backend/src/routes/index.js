import { Router } from "express";
import authRouter from "./auth.routes.js";
import driverRouter from "./driver.routes.js";
import bookingRouter from "./booking.routes.js";
import passengerRouter from "./passenger.routes.js";

const router = Router();

router.use("/auth", authRouter);
router.use("/drivers", driverRouter);
router.use("/booking", bookingRouter);

router.use("/passenger", passengerRouter);

export default router;
