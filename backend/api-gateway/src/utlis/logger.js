// src/config/logger.js

import winston from "winston";
import LokiTransport from "winston-loki";

const logger = winston.createLogger({
  level: process.env.NODE_ENV === "production" ? "info" : "debug",
  format: winston.format.json(),

  transports: [
    new winston.transports.Console(),

    new LokiTransport({
      host: process.env.LOKI_HOST || "http://localhost:3100",

      labels: {
        service: process.env.SERVICE_NAME || "auth-service",
        env: process.env.NODE_ENV || "development",
        version: "1.0.0",
      },

      json: true,
      replaceTimestamp: true,
    }),
  ],
});

export default logger;