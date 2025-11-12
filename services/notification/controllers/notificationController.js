import Notification from "../models/Notification.js";
import nodemailer from "nodemailer";

// Email transporter configuration (using Gmail as example)
const createEmailTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || "smtp.gmail.com",
    port: process.env.EMAIL_PORT || 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
  });
};

// @desc    Create notification
// @route   POST /notifications
// @access  Private
export const createNotification = async (req, res) => {
  try {
    const { userId, type, title, message, link, metadata, sendEmail } = req.body;

    // Create notification in database
    const notification = await Notification.create({
      userId,
      type,
      title,
      message,
      link,
      metadata,
    });

    // Send email if requested and email is configured
    if (sendEmail && process.env.EMAIL_USER) {
      try {
        const transporter = createEmailTransporter();
        await transporter.sendMail({
          from: `"BU Placement Portal" <${process.env.EMAIL_USER}>`,
          to: metadata?.email || "student@bennett.edu.in",
          subject: title,
          html: `
            <h2>${title}</h2>
            <p>${message}</p>
            ${link ? `<p><a href="${link}">Click here for more details</a></p>` : ""}
            <br>
            <p>Best regards,<br>BU Placement Team</p>
          `,
        });
      } catch (emailError) {
        console.error("Email sending failed:", emailError);
        // Don't fail the request if email fails
      }
    }

    res.status(201).json({
      status: "success",
      message: "Notification created successfully",
      data: { notification },
    });
  } catch (error) {
    console.error("Create Notification Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to create notification",
    });
  }
};

// @desc    Get user notifications
// @route   GET /notifications
// @access  Private
export const getUserNotifications = async (req, res) => {
  try {
    const { id: userId } = req.user;
    const { page = 1, limit = 20, isRead } = req.query;

    const query = { userId };
    if (isRead !== undefined) {
      query.isRead = isRead === "true";
    }

    const notifications = await Notification.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Notification.countDocuments(query);
    const unreadCount = await Notification.countDocuments({
      userId,
      isRead: false,
    });

    res.status(200).json({
      status: "success",
      data: {
        notifications,
        unreadCount,
        pagination: {
          total,
          page: parseInt(page),
          pages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    console.error("Get User Notifications Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to fetch notifications",
    });
  }
};

// @desc    Mark notification as read
// @route   PATCH /notifications/:id/read
// @access  Private
export const markAsRead = async (req, res) => {
  try {
    const { id } = req.params;
    const { id: userId } = req.user;

    const notification = await Notification.findOneAndUpdate(
      { _id: id, userId },
      { isRead: true, readAt: new Date() },
      { new: true }
    );

    if (!notification) {
      return res.status(404).json({
        status: "error",
        message: "Notification not found",
      });
    }

    res.status(200).json({
      status: "success",
      message: "Notification marked as read",
      data: { notification },
    });
  } catch (error) {
    console.error("Mark As Read Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to update notification",
    });
  }
};

// @desc    Mark all notifications as read
// @route   PATCH /notifications/read-all
// @access  Private
export const markAllAsRead = async (req, res) => {
  try {
    const { id: userId } = req.user;

    await Notification.updateMany(
      { userId, isRead: false },
      { isRead: true, readAt: new Date() }
    );

    res.status(200).json({
      status: "success",
      message: "All notifications marked as read",
    });
  } catch (error) {
    console.error("Mark All As Read Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to update notifications",
    });
  }
};

// @desc    Delete notification
// @route   DELETE /notifications/:id
// @access  Private
export const deleteNotification = async (req, res) => {
  try {
    const { id } = req.params;
    const { id: userId } = req.user;

    const notification = await Notification.findOneAndDelete({ _id: id, userId });

    if (!notification) {
      return res.status(404).json({
        status: "error",
        message: "Notification not found",
      });
    }

    res.status(200).json({
      status: "success",
      message: "Notification deleted successfully",
    });
  } catch (error) {
    console.error("Delete Notification Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to delete notification",
    });
  }
};

// @desc    Send email notification (utility endpoint)
// @route   POST /notifications/send-email
// @access  Private (Admin/System)
export const sendEmailNotification = async (req, res) => {
  try {
    const { to, subject, message } = req.body;

    if (!process.env.EMAIL_USER) {
      return res.status(503).json({
        status: "error",
        message: "Email service not configured",
      });
    }

    const transporter = createEmailTransporter();
    await transporter.sendMail({
      from: `"BU Placement Portal" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html: message,
    });

    console.log(`📧 Email sent to ${to}: ${subject}`);

    res.status(200).json({
      status: "success",
      message: "Email sent successfully",
    });
  } catch (error) {
    console.error("Send Email Error:", error);
    res.status(500).json({
      status: "error",
      message: error.message || "Failed to send email",
    });
  }
};
