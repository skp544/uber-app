import "dotenv/config";

import { app, io, server } from "./config/app-config.js";
import notificationRouter from "./routes/notification.routes.js";
import {
  setDriverSocket,
  removeDriverSocket,
} from "./services/driver.services.js";
import {
  setPassengerSocket,
  removePassengerSocket,
} from "./services/passenger.services.js";

app.use("/api", notificationRouter);

// serve the driver test page at http://localhost:<PORT>/
app.get("/", (req, res) => {
  res.sendFile("public.html", { root: import.meta.dirname });
});

// serve the passenger test page at http://localhost:<PORT>/passenger
app.get("/passenger", (req, res) => {
  res.sendFile("passenger.html", { root: import.meta.dirname });
});

io.on("connection", (socket) => {
  console.log("new connection", socket.id);

  // handle driver login

  socket.on("driver-login", async (data) => {
    try {
      const { driverId } = data;

      await setDriverSocket(driverId, socket.id);
      socket.data.driverId = driverId;

      socket.emit("login-success", {
        message: "successfully connected",
        driverId,
      });
    } catch (err) {
      socket.emit("error", {
        message: "connection failed",
      });
    }
  });

  // handle passenger login

  socket.on("passenger-login", async (data) => {
    try {
      const { passengerId } = data ?? {};

      if (!passengerId) throw new Error("passengerId is required");

      await setPassengerSocket(passengerId, socket.id);
      socket.data.passengerId = passengerId;

      socket.emit("passenger-login-success", {
        message: "successfully connected",
        passengerId,
      });
    } catch (err) {
      socket.emit("error", {
        message: "connection failed",
      });
    }
  });

  // handle disconnection

  socket.on("disconnect", async () => {
    console.log("disconnected", socket.id);

    const { driverId, passengerId } = socket.data;

    try {
      if (driverId) await removeDriverSocket(driverId, socket.id);
      if (passengerId) await removePassengerSocket(passengerId, socket.id);
    } catch (err) {
      console.log("failed to remove socket", err);
    }
  });
});

const PORT = process.env.PORT || 3005;

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
