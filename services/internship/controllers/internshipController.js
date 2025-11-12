import Internship from "../models/Internship.js";
import { validationResult } from "express-validator";

// @desc    Create new internship/placement
// @route   POST /internships
// @access  Private (Company)
export const createInternship = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: "error",
        errors: errors.array(),
      });
    }

    const internshipData = {
      ...req.body,
      companyId: req.user.id,
    };

    const internship = await Internship.create(internshipData);

    res.status(201).json({
      status: "success",
      message: "Internship created successfully. Pending admin approval.",
      data: { internship },
    });
  } catch (error) {
    console.error("Create Internship Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to create internship",
    });
  }
};

// @desc    Get all internships with filters
// @route   GET /internships
// @access  Public
export const getAllInternships = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search,
      type,
      domain,
      location,
      locationType,
      minStipend,
      maxStipend,
      skills,
      sortBy = "createdAt",
      order = "desc",
    } = req.query;

    // Build query
    const query = { isApproved: true, status: "active" };

    // Search by title or company name
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { companyName: { $regex: search, $options: "i" } },
      ];
    }

    // Filter by type
    if (type) {
      query.type = type;
    }

    // Filter by domain
    if (domain) {
      query.domain = { $regex: domain, $options: "i" };
    }

    // Filter by location
    if (location) {
      query.location = { $regex: location, $options: "i" };
    }

    // Filter by location type
    if (locationType) {
      query.locationType = locationType;
    }

    // Filter by stipend range
    if (minStipend || maxStipend) {
      query["stipend.min"] = {};
      if (minStipend) query["stipend.min"].$gte = parseInt(minStipend);
      if (maxStipend) query["stipend.max"].$lte = parseInt(maxStipend);
    }

    // Filter by skills
    if (skills) {
      query.skills = { $in: skills.split(",") };
    }

    // Check if deadline is not passed
    query.applicationDeadline = { $gte: new Date() };

    // Sorting
    const sortOptions = {};
    sortOptions[sortBy] = order === "asc" ? 1 : -1;

    const internships = await Internship.find(query)
      .sort(sortOptions)
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Internship.countDocuments(query);

    res.status(200).json({
      status: "success",
      data: {
        internships,
        pagination: {
          total,
          page: parseInt(page),
          pages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    console.error("Get All Internships Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to fetch internships",
    });
  }
};

// @desc    Get single internship by ID
// @route   GET /internships/:id
// @access  Public
export const getInternshipById = async (req, res) => {
  try {
    const { id } = req.params;

    const internship = await Internship.findById(id);

    if (!internship) {
      return res.status(404).json({
        status: "error",
        message: "Internship not found",
      });
    }

    // Increment views count
    internship.viewsCount += 1;
    await internship.save();

    res.status(200).json({
      status: "success",
      data: { internship },
    });
  } catch (error) {
    console.error("Get Internship Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to fetch internship",
    });
  }
};

// @desc    Update internship
// @route   PUT /internships/:id
// @access  Private (Company - own internships only)
export const updateInternship = async (req, res) => {
  try {
    const { id } = req.params;
    const { id: userId } = req.user;

    const internship = await Internship.findById(id);

    if (!internship) {
      return res.status(404).json({
        status: "error",
        message: "Internship not found",
      });
    }

    // Check ownership
    if (internship.companyId.toString() !== userId) {
      return res.status(403).json({
        status: "error",
        message: "Not authorized to update this internship",
      });
    }

    const updatedInternship = await Internship.findByIdAndUpdate(
      id,
      { ...req.body, isApproved: false }, // Require re-approval after update
      { new: true, runValidators: true }
    );

    res.status(200).json({
      status: "success",
      message: "Internship updated successfully. Pending re-approval.",
      data: { internship: updatedInternship },
    });
  } catch (error) {
    console.error("Update Internship Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to update internship",
    });
  }
};

// @desc    Delete internship
// @route   DELETE /internships/:id
// @access  Private (Company - own internships only)
export const deleteInternship = async (req, res) => {
  try {
    const { id } = req.params;
    const { id: userId } = req.user;

    const internship = await Internship.findById(id);

    if (!internship) {
      return res.status(404).json({
        status: "error",
        message: "Internship not found",
      });
    }

    // Check ownership
    if (internship.companyId.toString() !== userId) {
      return res.status(403).json({
        status: "error",
        message: "Not authorized to delete this internship",
      });
    }

    await Internship.findByIdAndDelete(id);

    res.status(200).json({
      status: "success",
      message: "Internship deleted successfully",
    });
  } catch (error) {
    console.error("Delete Internship Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to delete internship",
    });
  }
};

// @desc    Get company's internships
// @route   GET /internships/company/my
// @access  Private (Company)
export const getCompanyInternships = async (req, res) => {
  try {
    const { id: companyId } = req.user;
    const { page = 1, limit = 10, status } = req.query;

    const query = { companyId };
    if (status) {
      query.status = status;
    }

    const internships = await Internship.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Internship.countDocuments(query);

    res.status(200).json({
      status: "success",
      data: {
        internships,
        pagination: {
          total,
          page: parseInt(page),
          pages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    console.error("Get Company Internships Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to fetch internships",
    });
  }
};

// @desc    Get featured/recommended internships
// @route   GET /internships/featured
// @access  Public
export const getFeaturedInternships = async (req, res) => {
  try {
    const { limit = 6 } = req.query;

    const internships = await Internship.find({
      isApproved: true,
      status: "active",
      applicationDeadline: { $gte: new Date() },
    })
      .sort({ viewsCount: -1, createdAt: -1 })
      .limit(parseInt(limit));

    res.status(200).json({
      status: "success",
      data: { internships },
    });
  } catch (error) {
    console.error("Get Featured Internships Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to fetch featured internships",
    });
  }
};
