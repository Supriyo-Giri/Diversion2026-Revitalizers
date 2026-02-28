import amqp from "amqplib";
import { ENV } from "../utlis/env.js"
import logger from "../utlis/logger.js"

let channel;
let connection;

export const connectRabbitMQ = async (exchangeName) => {
  try {
    connection = await amqp.connect(ENV.RABBITMQ_URL);

    connection.on("error", (err) => {
      logger.error("RabbitMQ connection error:", err);
    });

    connection.on("close", () => {
      logger.error("RabbitMQ connection closed");
    });

    channel = await connection.createChannel();

    await channel.assertExchange(exchangeName, "topic", {
      durable: true,
    });

    logger.log("Connected to CloudAMQP");
    logger.log("Exchange asserted:", exchangeName);

  } catch (error) {
    console.error("Failed to connect to RabbitMQ:", error);
    process.exit(1);
  }
};

export const publishEvent = async (exchangeName, routingKey, message) => {
  if (!channel) {
    throw new Error("Channel not initialized");
  }

  const published = channel.publish(
    exchangeName,
    routingKey,
    Buffer.from(JSON.stringify(message)),
    {
      persistent: true,
    }
  );

  if (published) {
    console.log(`Published event: ${routingKey}`);
  } else {
    console.error("Failed to publish message");
  }
};