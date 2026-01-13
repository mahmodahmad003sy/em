import { Router } from "express";
import { AuthController } from "../controllers/AuthController";
import { validate } from "../middlewares/validation.middleware";
import { registerValidation, loginValidation } from "../utils/validators";

const router = Router();
const authController = new AuthController();

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: registration of a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - fullName
 *               - birthDate
 *               - email
 *               - password
 *             properties:
 *               fullName:
 *                 type: string
 *                 example: ivan last first
 *               birthDate:
 *                 type: string
 *                 format: date
 *                 example: 1994-01-15
 *               email:
 *                 type: string
 *                 format: email
 *                 example: user@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: password123
 *     responses:
 *       201:
 *         description: successful registration
 *       400:
 *         description: validation error or user already exists
 */
router.post("/register", validate(registerValidation), authController.register);

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: authorization of a user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: user@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: password123
 *     responses:
 *       200:
 *         description: successful authorization
 *       401:
 *         description: invalid credentials
 */
router.post("/login", validate(loginValidation), authController.login);

export default router;
