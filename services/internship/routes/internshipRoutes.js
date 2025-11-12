import express from "express";
import { body } from "express-validator";
import {
  createInternship,
  getAllInternships,
  getInternshipById,
  updateInternship,
  deleteInternship,
  getCompanyInternships,
  getFeaturedInternships,
} from "../controllers/internshipController.js";
import { verifyToken, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

// Validation rules
const internshipValidation = [
  body("companyName").notEmpty().withMessage("Company name is required"),
  body("title").notEmpty().withMessage("Title is required"),
  body("description").notEmpty().withMessage("Description is required"),
  body("domain").notEmpty().withMessage("Domain is required"),
  body("location").notEmpty().withMessage("Location is required"),
  body("openings")
    .isInt({ min: 1 })
    .withMessage("Openings must be at least 1"),
  body("applicationDeadline")
    .isISO8601()
    .withMessage("Valid deadline date is required"),
];

// Public routes
router.get("/internships", getAllInternships);
router.get("/internships/featured", getFeaturedInternships);
router.get("/internships/:id", getInternshipById);

// Protected routes - Company
router.post(
  "/internships",
  verifyToken,
  authorize("company"),
  internshipValidation,
  createInternship
);
router.get(
  "/internships/company/my",
  verifyToken,
  authorize("company"),
  getCompanyInternships
);
router.put(
  "/internships/:id",
  verifyToken,
  authorize("company"),
  updateInternship
);
router.delete(
  "/internships/:id",
  verifyToken,
  authorize("company"),
  deleteInternship
);

export default router;
