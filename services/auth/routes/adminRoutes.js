import express from "express";
import User from "../models/User.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// Admin middleware
const authorizeAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({
      status: "error",
      message: "Access denied. Admin role required.",
    });
  }
  next();
};

// Apply admin authorization to all routes
router.use(verifyToken, authorizeAdmin);

// Get pending company approvals
router.get("/companies/pending", async (req, res) => {
  try {
    const pendingCompanies = await User.find({
      role: "company",
      isApproved: false,
      isActive: true,
    }).select("email createdAt");

    res.status(200).json({
      status: "success",
      data: pendingCompanies.map(company => ({
        userId: company._id,
        email: company.email,
        submittedAt: company.createdAt,
      })),
    });
  } catch (error) {
    console.error("Get Pending Companies Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to fetch pending companies",
    });
  }
});

// Approve/reject company
router.patch("/companies/:userId/approve", async (req, res) => {
  try {
    const { userId } = req.params;
    const { isApproved } = req.body;

    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({
        status: "error",
        message: "User not found",
      });
    }

    if (user.role !== "company") {
      return res.status(400).json({
        status: "error",
        message: "User is not a company",
      });
    }

    user.isApproved = isApproved;
    await user.save();

    res.status(200).json({
      status: "success",
      message: `Company ${isApproved ? "approved" : "rejected"} successfully`,
      data: {
        userId: user._id,
        email: user.email,
        isApproved: user.isApproved,
      },
    });
  } catch (error) {
    console.error("Approve Company Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to update company status",
    });
  }
});

export default router;
