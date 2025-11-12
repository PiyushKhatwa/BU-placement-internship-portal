import express from "express";
import {
  getDashboardAnalytics,
  approveCompany,
  approveInternship,
  getPendingApprovals,
  manageUserStatus,
  getSystemStats,
  getAllUsers,
} from "../controllers/adminController.js";
import { verifyToken, authorizeAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// All routes require admin authentication
router.use(verifyToken, authorizeAdmin);

// Dashboard & Analytics
router.get("/analytics/dashboard", getDashboardAnalytics);
router.get("/analytics/stats", getSystemStats);

// Approval Management
router.get("/approvals/pending", getPendingApprovals);
router.patch("/companies/:userId/approve", approveCompany);
router.patch("/internships/:internshipId/approve", approveInternship);

// User Management
router.get("/users", getAllUsers);
router.patch("/users/:userId/status", manageUserStatus);

export default router;
