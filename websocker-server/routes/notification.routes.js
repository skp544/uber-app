import { Router } from "express";
import {
  notifyDrivers,
  removeRiderNotification,
} from "../controllers/notification.controller.js";

const notificationRouter = Router();

notificationRouter.post("/notify-drivers", notifyDrivers);
notificationRouter.post("/remove-ride-notification", removeRiderNotification);

export default notificationRouter;
