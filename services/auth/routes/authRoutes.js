import express from "express";
import { body } from "express-validator";
import {
  register,
  login,
  refreshAccessToken,
  logout,
  verifyToken as verifyTokenController,
} from "../controllers/authController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// Validation rules
const registerValidation = [
  body("email").isEmail().normalizeEmail().withMessage("Valid email is required"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
  body("role")
    .optional()
    .isIn(["student", "company", "admin"])
    .withMessage("Invalid role"),
];

const loginValidation = [
  body("email").isEmail().normalizeEmail().withMessage("Valid email is required"),
  body("password").notEmpty().withMessage("Password is required"),
];

// Public routes
router.post("/register", registerValidation, register);
router.post("/login", loginValidation, login);
router.post("/refresh", refreshAccessToken);

// Protected routes
router.post("/logout", verifyToken, logout);
router.get("/verify", verifyToken, verifyTokenController);

export default router;
