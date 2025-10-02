// backend/logger.js
const { createLogger, format, transports } = require("winston");

const logger = createLogger({
  level: "info", // default level
  format: format.combine(
    format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    format.errors({ stack: true }), // capture stack trace
    format.json()
  ),
  defaultMeta: { service: "user-service" },
  transports: [
    new transports.Console(), // logs to console
    new transports.File({ filename: "logs/error.log", level: "error" }),
    new transports.File({ filename: "logs/combined.log" }),
  ],
});

// In production, only log errors to console
if (process.env.NODE_ENV === "production") {
  logger.remove(new transports.Console());
  logger.add(new transports.Console({ format: format.simple() }));
}

module.exports = logger;
