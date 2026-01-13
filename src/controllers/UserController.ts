import { Response } from "express";
import { UserService } from "../services/UserService";
import { AuthRequest } from "../types";

export class UserController {
  private userService = new UserService();

  getUserById = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const { id } = req.params;

      // check access rights
      if (!req.user) {
        res.status(401).json({
          success: false,
          error: "not authorized",
        });
        return;
      }

      const canAccess = await this.userService.canAccessUser(
        req.user.id,
        req.user.role,
        id
      );

      if (!canAccess) {
        res.status(403).json({
          success: false,
          error: "access denied",
        });
        return;
      }

      const user = await this.userService.getUserById(id);

      res.status(200).json({
        success: true,
        data: user,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "user not found";
      res.status(404).json({
        success: false,
        error: message,
      });
    }
  };

  getAllUsers = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const users = await this.userService.getAllUsers();

      res.status(200).json({
        success: true,
        data: users,
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "error getting users";
      res.status(500).json({
        success: false,
        error: message,
      });
    }
  };

  blockUser = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const { id } = req.params;

      // check access rights
      if (!req.user) {
        res.status(401).json({
          success: false,
          error: "not authorized",
        });
        return;
      }

      const canAccess = await this.userService.canAccessUser(
        req.user.id,
        req.user.role,
        id
      );

      if (!canAccess) {
        res.status(403).json({
          success: false,
          error: "access denied",
        });
        return;
      }

      const user = await this.userService.blockUser(id);

      res.status(200).json({
        success: true,
        message: "user blocked",
        data: user,
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "error in blocking user";
      res.status(404).json({
        success: false,
        error: message,
      });
    }
  };
}
