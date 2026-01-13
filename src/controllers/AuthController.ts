import { Request, Response } from "express";
import { AuthService } from "../services/AuthService";
import { RegisterDTO, LoginDTO } from "../types";

export class AuthController {
  private authService = new AuthService();

  register = async (req: Request, res: Response): Promise<void> => {
    try {
      const data: RegisterDTO = req.body;
      const result = await this.authService.register(data);

      res.status(201).json({
        success: true,
        message: "registration successful",
        data: result,
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "registration error";
      res.status(400).json({
        success: false,
        error: message,
      });
    }
  };

  login = async (req: Request, res: Response): Promise<void> => {
    try {
      const data: LoginDTO = req.body;
      const result = await this.authService.login(data);

      res.status(200).json({
        success: true,
        message: "authorization successful",
        data: result,
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "authorization error";
      res.status(401).json({
        success: false,
        error: message,
      });
    }
  };
}
