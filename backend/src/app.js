import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import driverRouter from "./routes/driver.routes.js";

const app = express();

app.use(cors());
app.use(helmet());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/health", (req, res) => {
  res.json({
    status: "UP",
    uptime: process.uptime(),
  });
});

app.use("/api/v1/drivers", driverRouter);

export default app;
