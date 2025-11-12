import express from "express";
import {
  getProfile,
  updateStudentProfile,
  updateCompanyProfile,
  getProfileByUserId,
  getAllStudents,
  getAllCompanies,
} from "../controllers/userController.js";
import { verifyToken, authorize } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

// Get current user profile
router.get("/profile", verifyToken, getProfile);

// Update student profile with file uploads
router.put(
  "/profile/student",
  verifyToken,
  authorize("student"),
  upload.fields([
    { name: "resume", maxCount: 1 },
    { name: "profilePicture", maxCount: 1 },
  ]),
  updateStudentProfile
);

// Update company profile with logo upload
router.put(
  "/profile/company",
  verifyToken,
  authorize("company"),
  upload.single("logo"),
  updateCompanyProfile
);

// Get profile by userId (for admin/company)
router.get("/profile/:userId", verifyToken, getProfileByUserId);

// Get all students (for admin/company)
router.get(
  "/students",
  verifyToken,
  authorize("admin", "company"),
  getAllStudents
);

// Get all companies (for admin)
router.get("/companies", verifyToken, authorize("admin"), getAllCompanies);

export default router;
