import { Router } from "express";
import { UserController } from "../controllers/UserController";
import { authenticate, requireAdmin } from "../middlewares/auth.middleware";
import { validate } from "../middlewares/validation.middleware";
import { userIdValidation } from "../utils/validators";

const router = Router();
const userController = new UserController();

/**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     summary: getting a user by ID
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: user ID
 *     responses:
 *       200:
 *         description: user data
 *       401:
 *         description: not authorized
 *       403:
 *         description: access denied
 *       404:
 *         description: user not found
 */
router.get(
  "/:id",
  authenticate,
  validate(userIdValidation),
  userController.getUserById
);

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: getting a list of all users (for admins only)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: list of users
 *       401:
 *         description: not authorized
 *       403:
 *         description: access denied
 */
router.get("/", authenticate, requireAdmin, userController.getAllUsers);

/**
 * @swagger
 * /api/users/{id}/block:
 *   patch:
 *     summary: blocking a user (only the user by hisself or the admin)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: user ID
 *     responses:
 *       200:
 *         description: user blocked
 *       401:
 *         description: not authorized
 *       403:
 *         description: access denied
 *       404:
 *         description: user not found
 */
router.patch(
  "/:id/block",
  authenticate,
  validate(userIdValidation),
  userController.blockUser
);

export default router;
