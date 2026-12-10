import * as locationService from "../services/location.service.js";

export function initSocket(io) {
  io.on("connection", (socket) => {
    console.log("new socket connected: ", socket.id);

    // register driver with socket id

    socket.on("registerDriver", async ({ driverId }) => {
      if (!driverId) return;

      await locationService.serDriverSocket(driverId, socket.id);

      console.log(`Registered driver: ${driverId} with socket ${socket.id}`);
    });

    socket.on("disconnect", async () => {
      const driverId = await locationService.deleteBySocket(socket.id);

      console.log(`Socket ${socket.id} disconnected from driver: ${driverId}`);
    });
  });
}
