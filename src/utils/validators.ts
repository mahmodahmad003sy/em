import { body, param } from "express-validator";

export const registerValidation = [
  body("fullName")
    .trim()
    .notEmpty()
    .withMessage("full name is required")
    .isLength({ min: 2, max: 255 })
    .withMessage("full name must be between 2 and 255 characters"),

  body("birthDate")
    .notEmpty()
    .withMessage("birth date is required")
    .isISO8601()
    .withMessage("invalid date format (YYYY-MM-DD is required)")
    .custom((value) => {
      const birthDate = new Date(value);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      if (age < 18 || age > 100) {
        throw new Error("age must be between 18 and 100");
      }
      return true;
    }),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("email is required")
    .isEmail()
    .withMessage("invalid email format")
    .normalizeEmail(),

  body("password")
    .notEmpty()
    .withMessage("password is required")
    .isLength({ min: 6 })
    .withMessage("password must be at least 6 characters"),
];

export const loginValidation = [
  body("email")
    .trim()
    .notEmpty()
    .withMessage("email is required")
    .isEmail()
    .withMessage("invalid email format")
    .normalizeEmail(),

  body("password").notEmpty().withMessage("password is required"),
];

export const userIdValidation = [
  param("id")
    .notEmpty()
    .withMessage("user id is required")
    .isUUID()
    .withMessage("invalid id format (must be UUID)"),
];
