import dotenv from "dotenv";
dotenv.config();

export const ENV = {
    PORT: process.env.PORT,
    RABBITMQ_URL: process.env.RABBITMQ_URL
}