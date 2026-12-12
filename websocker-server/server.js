import "dotenv/config";

import { app, io, server } from "./config/app-config.js";
import notificationRouter from "./routes/notification.routes.js";
import {
  setDriverSocket,
  removeDriverSocket,
} from "./services/driver.services.js";

app.use("/api", notificationRouter);

// serve the driver test page at http://localhost:<PORT>/
app.get("/", (req, res) => {
  res.sendFile("public.html", { root: import.meta.dirname });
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

  // handle disconnection

  socket.on("disconnect", async () => {
    console.log("disconnected", socket.id);

    const { driverId } = socket.data;
    if (!driverId) return;

    try {
      await removeDriverSocket(driverId, socket.id);
    } catch (err) {
      console.log("failed to remove driver socket", err);
    }
  });
});

const PORT = process.env.PORT || 3005;

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
