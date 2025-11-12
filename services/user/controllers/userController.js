import StudentProfile from "../models/StudentProfile.js";
import CompanyProfile from "../models/CompanyProfile.js";
import fs from "fs";
import path from "path";

// @desc    Get user profile
// @route   GET /profile
// @access  Private
export const getProfile = async (req, res) => {
  try {
    const { id: userId, role } = req.user;

    let profile;
    if (role === "student") {
      profile = await StudentProfile.findOne({ userId });
    } else if (role === "company") {
      profile = await CompanyProfile.findOne({ userId });
    } else {
      return res.status(400).json({
        status: "error",
        message: "Invalid role",
      });
    }

    if (!profile) {
      return res.status(404).json({
        status: "error",
        message: "Profile not found",
      });
    }

    res.status(200).json({
      status: "success",
      data: { profile },
    });
  } catch (error) {
    console.error("Get Profile Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to fetch profile",
    });
  }
};

// @desc    Create/Update student profile
// @route   PUT /profile/student
// @access  Private (Student)
export const updateStudentProfile = async (req, res) => {
  try {
    const { id: userId } = req.user;
    const profileData = { ...req.body, userId, email: req.user.email };

    // Handle file uploads
    if (req.files) {
      if (req.files.resume) {
        profileData.resume = {
          filename: req.files.resume[0].filename,
          path: `/uploads/${req.files.resume[0].filename}`,
          uploadedAt: new Date(),
        };
      }
      if (req.files.profilePicture) {
        profileData.profilePicture = {
          filename: req.files.profilePicture[0].filename,
          path: `/uploads/${req.files.profilePicture[0].filename}`,
        };
      }
    }

    const profile = await StudentProfile.findOneAndUpdate(
      { userId },
      profileData,
      { new: true, upsert: true, runValidators: true }
    );

    res.status(200).json({
      status: "success",
      message: "Student profile updated successfully",
      data: { profile },
    });
  } catch (error) {
    console.error("Update Student Profile Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to update profile",
    });
  }
};

// @desc    Create/Update company profile
// @route   PUT /profile/company
// @access  Private (Company)
export const updateCompanyProfile = async (req, res) => {
  try {
    const { id: userId } = req.user;
    const profileData = { ...req.body, userId, email: req.user.email };

    // Handle logo upload
    if (req.file) {
      profileData.logo = {
        filename: req.file.filename,
        path: `/uploads/${req.file.filename}`,
      };
    }

    const profile = await CompanyProfile.findOneAndUpdate(
      { userId },
      profileData,
      { new: true, upsert: true, runValidators: true }
    );

    res.status(200).json({
      status: "success",
      message: "Company profile updated successfully",
      data: { profile },
    });
  } catch (error) {
    console.error("Update Company Profile Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to update profile",
    });
  }
};

// @desc    Get profile by userId
// @route   GET /profile/:userId
// @access  Private
export const getProfileByUserId = async (req, res) => {
  try {
    const { userId } = req.params;
    const { role } = req.query;

    let profile;
    if (role === "student") {
      profile = await StudentProfile.findOne({ userId });
    } else if (role === "company") {
      profile = await CompanyProfile.findOne({ userId });
    } else {
      return res.status(400).json({
        status: "error",
        message: "Role parameter is required",
      });
    }

    if (!profile) {
      return res.status(404).json({
        status: "error",
        message: "Profile not found",
      });
    }

    res.status(200).json({
      status: "success",
      data: { profile },
    });
  } catch (error) {
    console.error("Get Profile By UserId Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to fetch profile",
    });
  }
};

// @desc    Get all students (for admin/company)
// @route   GET /students
// @access  Private (Admin/Company)
export const getAllStudents = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, skills, branch } = req.query;

    const query = {};
    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: "i" } },
        { enrollmentNumber: { $regex: search, $options: "i" } },
      ];
    }
    if (skills) {
      query.skills = { $in: skills.split(",") };
    }
    if (branch) {
      query.branch = branch;
    }

    const students = await StudentProfile.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await StudentProfile.countDocuments(query);

    res.status(200).json({
      status: "success",
      data: {
        students,
        pagination: {
          total,
          page: parseInt(page),
          pages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    console.error("Get All Students Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to fetch students",
    });
  }
};

// @desc    Get all companies (for admin)
// @route   GET /companies
// @access  Private (Admin)
export const getAllCompanies = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, industry } = req.query;

    const query = {};
    if (search) {
      query.companyName = { $regex: search, $options: "i" };
    }
    if (industry) {
      query.industry = industry;
    }

    const companies = await CompanyProfile.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await CompanyProfile.countDocuments(query);

    res.status(200).json({
      status: "success",
      data: {
        companies,
        pagination: {
          total,
          page: parseInt(page),
          pages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    console.error("Get All Companies Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to fetch companies",
    });
  }
};
