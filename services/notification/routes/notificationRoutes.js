import express from "express";
import {
  createNotification,
  getUserNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  sendEmailNotification,
} from "../controllers/notificationController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// Create notification (for internal service communication)
router.post("/notifications", createNotification);

// User notification routes (require authentication)
router.get("/notifications", verifyToken, getUserNotifications);
router.patch("/notifications/:id/read", verifyToken, markAsRead);
router.patch("/notifications/read-all", verifyToken, markAllAsRead);
router.delete("/notifications/:id", verifyToken, deleteNotification);

// Email notification
router.post("/notifications/send-email", sendEmailNotification);

export default router;
