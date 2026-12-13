import { Router } from "express";
import {
  notifyDrivers,
  removeRiderNotification,
  notifyPassenger,
} from "../controllers/notification.controller.js";

const notificationRouter = Router();

notificationRouter.post("/notify-drivers", notifyDrivers);
notificationRouter.post("/remove-ride-notification", removeRiderNotification);
notificationRouter.post("/notify-passenger", notifyPassenger);

export default notificationRouter;
