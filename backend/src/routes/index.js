import { Router } from "express";
import authRouter from "./auth.routes.js";
import driverRouter from "./driver.routes.js";
import bookingRouter from "./booking.routes.js";

const router = Router();

router.use("/auth", authRouter);
router.use("/drivers", driverRouter);
router.use("/booking", bookingRouter);

export default router;
