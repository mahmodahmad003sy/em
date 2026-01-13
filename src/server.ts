import "reflect-metadata";
import dotenv from "dotenv";
import { AppDataSource } from "./config/database";
import { createApp } from "./app";

dotenv.config();

const PORT = process.env.PORT || 3000;

const initializeServer = async () => {
  try {
    console.log("connecting to database...");
    await AppDataSource.initialize();
    console.log("Database connected");

    const app = createApp();

    app.listen(PORT, () => {
      console.log(`server works on port: ${PORT}`);
      console.log(`Swagger: http://localhost:${PORT}/api-docs`);
      console.log(`Health check: http://localhost:${PORT}/health`);
      console.log(`env: ${process.env.NODE_ENV || "development"}`);
    });
  } catch (error) {
    console.error("error:", error);
    process.exit(1);
  }
};

process.on("unhandledRejection", (reason: Error) => {
  console.error("Unhandeled Rejecteion:", reason);
  process.exit(1);
});

process.on("uncaughtException", (error: Error) => {
  console.error("Uncaught Exception:", error);
  process.exit(1);
});

process.on("SIGTERM", async () => {
  console.log("gracefull shutdown...");
  if (AppDataSource.isInitialized) {
    await AppDataSource.destroy();
  }
  process.exit(0);
});

process.on("SIGINT", async () => {
  console.log("SIGINT happened...");
  if (AppDataSource.isInitialized) {
    await AppDataSource.destroy();
  }
  process.exit(0);
});

initializeServer();
