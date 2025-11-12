import express from "express";
import {
  createApplication,
  getStudentApplications,
  getInternshipApplications,
  getCompanyApplications,
  getApplicationById,
  updateApplicationStatus,
  withdrawApplication,
  getApplicationStats,
} from "../controllers/applicationController.js";
import { verifyToken, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

// Student routes
router.post(
  "/applications",
  verifyToken,
  authorize("student"),
  createApplication
);
router.get(
  "/applications/student/my",
  verifyToken,
  authorize("student"),
  getStudentApplications
);
router.patch(
  "/applications/:id/withdraw",
  verifyToken,
  authorize("student"),
  withdrawApplication
);

// Company routes
router.get(
  "/applications/company/my",
  verifyToken,
  authorize("company"),
  getCompanyApplications
);
router.get(
  "/applications/internship/:internshipId",
  verifyToken,
  authorize("company"),
  getInternshipApplications
);
router.patch(
  "/applications/:id/status",
  verifyToken,
  authorize("company"),
  updateApplicationStatus
);

// Common routes
router.get(
  "/applications/stats",
  verifyToken,
  authorize("student", "company"),
  getApplicationStats
);
router.get(
  "/applications/:id",
  verifyToken,
  authorize("student", "company"),
  getApplicationById
);

export default router;
