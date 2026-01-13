import express, { Application, Request, Response } from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger";
import authRoutes from "./routes/auth.routes";
import userRoutes from "./routes/user.routes";

export const createApp = (): Application => {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Swagger
  const swaggerOptions = {
    customCss: ".swagger-ui .topbar { display: none }",
    customSiteTitle: "User Management API Documentation",
  };
  app.use(
    "/api-docs",
    swaggerUi.serve as any,
    swaggerUi.setup(swaggerSpec, swaggerOptions) as any
  );

  // health check
  app.get("/health", (req: Request, res: Response) => {
    res.status(200).json({
      success: true,
      message: "server is working",
      timestamp: new Date().toISOString(),
    });
  });

  // routes
  app.use("/api/auth", authRoutes);
  app.use("/api/users", userRoutes);

  // 404 handler
  app.use((req: Request, res: Response) => {
    res.status(404).json({
      success: false,
      error: "endpoint not found",
      path: req.path,
    });
  });

  // error handling
  app.use((err: Error, req: Request, res: Response) => {
    console.error("err:", err);
    res.status(500).json({
      success: false,
      error: "internal server error",
      message: process.env.NODE_ENV === "development" ? err.message : undefined,
    });
  });

  return app;
};
