import { app, io, server } from "./config/app-config.js";
import notificationRouter from "./routes/notification.routes.js";
import { setDriverSocket } from "./services/driver.services.js";

app.use("/api", notificationRouter);

io.on("connection", (socket) => {
  console.log("new connection", socket.id);

  // handle driver login

  socket.on("driver-login", async (data) => {
    try {
      const { driverId } = data;

      await setDriverSocket(driverId, socket.id);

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

  socket.on("disconnect", async (data) => {
    console.log("disconnected");
  });
});

const PORT = process.env.PORT || 3005;

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
