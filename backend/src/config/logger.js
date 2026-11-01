import winston from "winston";
import morgan from "morgan";
import DailyRotateFile from "winston-daily-rotate-file";

const { combine, timestamp, printf, colorize, errors } = winston.format;

// ── Custom log format ───────────────────────────────────────────────
const logFormat = printf(({ level, message, timestamp, stack }) => {
  return `${timestamp} [${level}]: ${stack || message}`;
});

// ── Daily rotate transports ─────────────────────────────────────────
const combinedRotateTransport = new DailyRotateFile({
  filename: "logs/%DATE%-combined.log",
  datePattern: "YYYY-MM-DD",
  maxSize: "20m",
  maxFiles: "14d",
});

const errorRotateTransport = new DailyRotateFile({
  filename: "logs/%DATE%-error.log",
  datePattern: "YYYY-MM-DD",
  level: "error",
  maxSize: "20m",
  maxFiles: "30d",
});

const exceptionRotateTransport = new DailyRotateFile({
  filename: "logs/%DATE%-exceptions.log",
  datePattern: "YYYY-MM-DD",
  maxSize: "20m",
  maxFiles: "30d",
});

const rejectionRotateTransport = new DailyRotateFile({
  filename: "logs/%DATE%-rejections.log",
  datePattern: "YYYY-MM-DD",
  maxSize: "20m",
  maxFiles: "30d",
});

// ── Winston logger ──────────────────────────────────────────────────
const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || "http",
  format: combine(
    timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    errors({ stack: true }),
    logFormat
  ),
  defaultMeta: { service: "uber-app" },
  transports: [
    // Console (colorized in development)
    new winston.transports.Console({
      format: combine(colorize(), logFormat),
    }),

    // Daily rotated files
    combinedRotateTransport,
    errorRotateTransport,
  ],
  exceptionHandlers: [exceptionRotateTransport],
  rejectionHandlers: [rejectionRotateTransport],
});

// ── Morgan middleware (streams HTTP logs into Winston) ───────────────
const morganMiddleware = morgan(
  ":method :url :status :res[content-length] - :response-time ms",
  {
    stream: {
      write: (message) => logger.http(message.trim()),
    },
  }
);

export { logger, morganMiddleware };
