import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { morganMiddleware } from "./config/logger.js";
import {
  notFoundHandler,
  errorHandler,
} from "./middlewares/error.middleware.js";
import router from "./routes/index.js";
import socketIo, { Server } from "socket.io";

const app = express();

app.use(cors());
app.use(helmet());
app.use(morganMiddleware);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/health", (req, res) => {
  res.json({
    status: "UP",
    uptime: process.uptime(),
  });
});

app.use("/api/v1", router);

app.use(notFoundHandler);
app.use(errorHandler);

const io = socketIo(Server, {
  cors: {},
});

export default app;
