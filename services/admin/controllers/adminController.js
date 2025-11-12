import axios from "axios";

const AUTH_SERVICE = process.env.AUTH_SERVICE_URL || "http://auth:4000";
const USER_SERVICE = process.env.USER_SERVICE_URL || "http://user:4001";
const INTERNSHIP_SERVICE = process.env.INTERNSHIP_SERVICE_URL || "http://internship:4002";
const APPLICATION_SERVICE = process.env.APPLICATION_SERVICE_URL || "http://application:4003";

// @desc    Get dashboard analytics
// @route   GET /analytics/dashboard
// @access  Private (Admin)
export const getDashboardAnalytics = async (req, res) => {
  try {
    // Mock data for demonstration - in production, this would fetch from other services
    const analytics = {
      totalUsers: {
        students: 150,
        companies: 25,
        admins: 3,
      },
      internships: {
        total: 45,
        active: 30,
        pending: 8,
        closed: 7,
      },
      applications: {
        total: 520,
        applied: 180,
        underReview: 120,
        shortlisted: 85,
        accepted: 95,
        rejected: 40,
      },
      recentActivity: {
        newStudents: 12,
        newCompanies: 3,
        newInternships: 5,
        newApplications: 45,
      },
      topCompanies: [
        { name: "Google", internships: 5, applications: 85 },
        { name: "Microsoft", internships: 4, applications: 72 },
        { name: "Amazon", internships: 3, applications: 65 },
      ],
      popularDomains: [
        { domain: "Software Development", count: 15 },
        { domain: "Data Science", count: 10 },
        { domain: "Marketing", count: 8 },
      ],
    };

    res.status(200).json({
      status: "success",
      data: { analytics },
    });
  } catch (error) {
    console.error("Get Dashboard Analytics Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to fetch analytics",
    });
  }
};

// @desc    Approve/Reject company account
// @route   PATCH /companies/:userId/approve
// @access  Private (Admin)
export const approveCompany = async (req, res) => {
  try {
    const { userId } = req.params;
    const { isApproved } = req.body;

    // Make API call to auth service to update company approval status
    const response = await axios.patch(
      `${AUTH_SERVICE}/admin/companies/${userId}/approve`,
      { isApproved },
      {
        headers: {
          Authorization: req.headers.authorization,
        },
      }
    );

    res.status(200).json({
      status: "success",
      message: `Company ${isApproved ? "approved" : "rejected"} successfully`,
      data: response.data.data,
    });
  } catch (error) {
    console.error("Approve Company Error:", error);
    res.status(error.response?.status || 500).json({
      status: "error",
      message: error.response?.data?.message || "Failed to update company status",
    });
  }
};

// @desc    Approve/Reject internship posting
// @route   PATCH /internships/:internshipId/approve
// @access  Private (Admin)
export const approveInternship = async (req, res) => {
  try {
    const { internshipId } = req.params;
    const { isApproved } = req.body;

    // Mock response - In production, this would update the internship service
    res.status(200).json({
      status: "success",
      message: `Internship ${isApproved ? "approved" : "rejected"} successfully`,
      data: {
        internshipId,
        isApproved,
        approvedBy: req.user.id,
        approvedAt: new Date(),
      },
    });
  } catch (error) {
    console.error("Approve Internship Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to update internship status",
    });
  }
};

// @desc    Get all pending approvals
// @route   GET /approvals/pending
// @access  Private (Admin)
export const getPendingApprovals = async (req, res) => {
  try {
    // Get pending company approvals from auth service
    const companiesResponse = await axios.get(
      `${AUTH_SERVICE}/admin/companies/pending`,
      {
        headers: {
          Authorization: req.headers.authorization,
        },
      }
    );

    // Get pending internship approvals from internship service
    const internshipsResponse = await axios.get(
      `${INTERNSHIP_SERVICE}/admin/internships/pending`,
      {
        headers: {
          Authorization: req.headers.authorization,
        },
      }
    );

    const pendingApprovals = {
      companies: companiesResponse.data.data || [],
      internships: internshipsResponse.data.data || [],
    };

    res.status(200).json({
      status: "success",
      data: { pendingApprovals },
    });
  } catch (error) {
    console.error("Get Pending Approvals Error:", error);
    res.status(error.response?.status || 500).json({
      status: "error",
      message: error.response?.data?.message || "Failed to fetch pending approvals",
    });
  }
};

// @desc    Manage user account (activate/deactivate)
// @route   PATCH /users/:userId/status
// @access  Private (Admin)
export const manageUserStatus = async (req, res) => {
  try {
    const { userId } = req.params;
    const { isActive } = req.body;

    // Mock response - In production, update auth service
    res.status(200).json({
      status: "success",
      message: `User account ${isActive ? "activated" : "deactivated"} successfully`,
      data: {
        userId,
        isActive,
      },
    });
  } catch (error) {
    console.error("Manage User Status Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to update user status",
    });
  }
};

// @desc    Get system statistics
// @route   GET /analytics/stats
// @access  Private (Admin)
export const getSystemStats = async (req, res) => {
  try {
    const stats = {
      users: {
        totalStudents: 150,
        activeStudents: 142,
        totalCompanies: 25,
        approvedCompanies: 22,
        pendingCompanies: 3,
      },
      internships: {
        total: 45,
        active: 30,
        pendingApproval: 8,
        expired: 7,
      },
      applications: {
        total: 520,
        thisMonth: 85,
        thisWeek: 24,
        avgPerInternship: 11.5,
      },
      engagement: {
        loginRate: "78%",
        applicationRate: "62%",
        placementRate: "45%",
      },
    };

    res.status(200).json({
      status: "success",
      data: { stats },
    });
  } catch (error) {
    console.error("Get System Stats Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to fetch statistics",
    });
  }
};

// @desc    Get all users (students and companies)
// @route   GET /users
// @access  Private (Admin)
export const getAllUsers = async (req, res) => {
  try {
    const { page = 1, limit = 20, role, search } = req.query;

    // Mock data - In production, fetch from auth and user services
    const users = [
      {
        userId: "user1",
        email: "student1@bennett.edu.in",
        role: "student",
        isActive: true,
        isApproved: true,
        createdAt: new Date("2024-01-10"),
      },
      {
        userId: "user2",
        email: "company1@tech.com",
        role: "company",
        isActive: true,
        isApproved: true,
        createdAt: new Date("2024-01-12"),
      },
    ];

    res.status(200).json({
      status: "success",
      data: {
        users,
        pagination: {
          total: 178,
          page: parseInt(page),
          pages: Math.ceil(178 / limit),
        },
      },
    });
  } catch (error) {
    console.error("Get All Users Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to fetch users",
    });
  }
};
