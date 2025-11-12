import Application from "../models/Application.js";
import axios from "axios";

// @desc    Apply for internship
// @route   POST /applications
// @access  Private (Student)
export const createApplication = async (req, res) => {
  try {
    const { id: studentId } = req.user;
    const {
      internshipId,
      internshipTitle,
      companyId,
      companyName,
      studentName,
      studentEmail,
      coverLetter,
      resumePath,
      applicationAnswers,
    } = req.body;

    // Check if already applied
    const existingApplication = await Application.findOne({
      studentId,
      internshipId,
    });

    if (existingApplication) {
      return res.status(409).json({
        status: "error",
        message: "You have already applied for this internship",
      });
    }

    // Create application
    const application = await Application.create({
      studentId,
      studentEmail,
      studentName,
      internshipId,
      internshipTitle,
      companyId,
      companyName,
      coverLetter,
      resumePath,
      applicationAnswers,
      status: "applied",
    });

    // TODO: Send notification to company (via notification service)
    // TODO: Update internship applicationsCount

    res.status(201).json({
      status: "success",
      message: "Application submitted successfully",
      data: { application },
    });
  } catch (error) {
    console.error("Create Application Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to submit application",
    });
  }
};

// @desc    Get student's applications
// @route   GET /applications/student/my
// @access  Private (Student)
export const getStudentApplications = async (req, res) => {
  try {
    const { id: studentId } = req.user;
    const { page = 1, limit = 10, status } = req.query;

    const query = { studentId };
    if (status) {
      query.status = status;
    }

    const applications = await Application.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Application.countDocuments(query);

    res.status(200).json({
      status: "success",
      data: {
        applications,
        pagination: {
          total,
          page: parseInt(page),
          pages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    console.error("Get Student Applications Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to fetch applications",
    });
  }
};

// @desc    Get applications for a specific internship
// @route   GET /applications/internship/:internshipId
// @access  Private (Company - own internships only)
export const getInternshipApplications = async (req, res) => {
  try {
    const { id: companyId } = req.user;
    const { internshipId } = req.params;
    const { page = 1, limit = 10, status } = req.query;

    const query = { internshipId, companyId };
    if (status) {
      query.status = status;
    }

    const applications = await Application.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Application.countDocuments(query);

    res.status(200).json({
      status: "success",
      data: {
        applications,
        pagination: {
          total,
          page: parseInt(page),
          pages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    console.error("Get Internship Applications Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to fetch applications",
    });
  }
};

// @desc    Get all applications for company
// @route   GET /applications/company/my
// @access  Private (Company)
export const getCompanyApplications = async (req, res) => {
  try {
    const { id: companyId } = req.user;
    const { page = 1, limit = 10, status } = req.query;

    const query = { companyId };
    if (status) {
      query.status = status;
    }

    const applications = await Application.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Application.countDocuments(query);

    res.status(200).json({
      status: "success",
      data: {
        applications,
        pagination: {
          total,
          page: parseInt(page),
          pages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    console.error("Get Company Applications Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to fetch applications",
    });
  }
};

// @desc    Get single application
// @route   GET /applications/:id
// @access  Private (Student or Company)
export const getApplicationById = async (req, res) => {
  try {
    const { id } = req.params;
    const { id: userId, role } = req.user;

    const application = await Application.findById(id);

    if (!application) {
      return res.status(404).json({
        status: "error",
        message: "Application not found",
      });
    }

    // Authorization check
    if (role === "student" && application.studentId.toString() !== userId) {
      return res.status(403).json({
        status: "error",
        message: "Not authorized to view this application",
      });
    }

    if (role === "company" && application.companyId.toString() !== userId) {
      return res.status(403).json({
        status: "error",
        message: "Not authorized to view this application",
      });
    }

    res.status(200).json({
      status: "success",
      data: { application },
    });
  } catch (error) {
    console.error("Get Application Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to fetch application",
    });
  }
};

// @desc    Update application status
// @route   PATCH /applications/:id/status
// @access  Private (Company)
export const updateApplicationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { id: companyId } = req.user;
    const { status, notes, interviewSchedule, feedback, rating } = req.body;

    const application = await Application.findById(id);

    if (!application) {
      return res.status(404).json({
        status: "error",
        message: "Application not found",
      });
    }

    // Check ownership
    if (application.companyId.toString() !== companyId) {
      return res.status(403).json({
        status: "error",
        message: "Not authorized to update this application",
      });
    }

    // Update application
    if (status) application.status = status;
    if (notes) application.companyNotes = notes;
    if (interviewSchedule) application.interviewSchedule = interviewSchedule;
    if (feedback) application.feedback = feedback;
    if (rating) application.rating = rating;

    // Add to status history
    if (status) {
      application.statusHistory.push({
        status,
        changedBy: companyId,
        changedAt: new Date(),
        notes,
      });
    }

    await application.save();

    // TODO: Send notification to student

    res.status(200).json({
      status: "success",
      message: "Application updated successfully",
      data: { application },
    });
  } catch (error) {
    console.error("Update Application Status Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to update application",
    });
  }
};

// @desc    Withdraw application
// @route   PATCH /applications/:id/withdraw
// @access  Private (Student)
export const withdrawApplication = async (req, res) => {
  try {
    const { id } = req.params;
    const { id: studentId } = req.user;

    const application = await Application.findById(id);

    if (!application) {
      return res.status(404).json({
        status: "error",
        message: "Application not found",
      });
    }

    // Check ownership
    if (application.studentId.toString() !== studentId) {
      return res.status(403).json({
        status: "error",
        message: "Not authorized to withdraw this application",
      });
    }

    // Check if already processed
    if (["accepted", "rejected"].includes(application.status)) {
      return res.status(400).json({
        status: "error",
        message: "Cannot withdraw an application that has been processed",
      });
    }

    application.status = "withdrawn";
    await application.save();

    res.status(200).json({
      status: "success",
      message: "Application withdrawn successfully",
      data: { application },
    });
  } catch (error) {
    console.error("Withdraw Application Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to withdraw application",
    });
  }
};

// @desc    Get application statistics
// @route   GET /applications/stats
// @access  Private (Student/Company)
export const getApplicationStats = async (req, res) => {
  try {
    const { id: userId, role } = req.user;

    let stats;

    if (role === "student") {
      const total = await Application.countDocuments({ studentId: userId });
      const applied = await Application.countDocuments({
        studentId: userId,
        status: "applied",
      });
      const underReview = await Application.countDocuments({
        studentId: userId,
        status: "under-review",
      });
      const shortlisted = await Application.countDocuments({
        studentId: userId,
        status: "shortlisted",
      });
      const accepted = await Application.countDocuments({
        studentId: userId,
        status: "accepted",
      });
      const rejected = await Application.countDocuments({
        studentId: userId,
        status: "rejected",
      });

      stats = {
        total,
        applied,
        underReview,
        shortlisted,
        accepted,
        rejected,
      };
    } else if (role === "company") {
      const total = await Application.countDocuments({ companyId: userId });
      const applied = await Application.countDocuments({
        companyId: userId,
        status: "applied",
      });
      const underReview = await Application.countDocuments({
        companyId: userId,
        status: "under-review",
      });
      const shortlisted = await Application.countDocuments({
        companyId: userId,
        status: "shortlisted",
      });
      const accepted = await Application.countDocuments({
        companyId: userId,
        status: "accepted",
      });
      const rejected = await Application.countDocuments({
        companyId: userId,
        status: "rejected",
      });

      stats = {
        total,
        applied,
        underReview,
        shortlisted,
        accepted,
        rejected,
      };
    }

    res.status(200).json({
      status: "success",
      data: { stats },
    });
  } catch (error) {
    console.error("Get Application Stats Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to fetch statistics",
    });
  }
};
