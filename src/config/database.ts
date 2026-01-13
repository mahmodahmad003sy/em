import { DataSource } from "typeorm";
import dotenv from "dotenv";
import { User } from "../entities/User";

dotenv.config();

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT || "5432"),
  username: process.env.DB_USERNAME || "em1",
  password: process.env.DB_PASSWORD || "em1",
  database: process.env.DB_DATABASE || "em",
  synchronize: process.env.NODE_ENV === "development",
  logging: false,
  entities: [User],
  subscribers: [],
  migrations: [],
});
