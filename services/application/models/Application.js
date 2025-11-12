import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    studentEmail: {
      type: String,
      required: true,
    },
    studentName: {
      type: String,
      required: true,
    },
    internshipId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "Internship",
    },
    internshipTitle: {
      type: String,
      required: true,
    },
    companyId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    companyName: {
      type: String,
      required: true,
    },
    coverLetter: {
      type: String,
      maxlength: 2000,
    },
    resumePath: {
      type: String,
    },
    status: {
      type: String,
      enum: ["applied", "under-review", "shortlisted", "rejected", "accepted", "withdrawn"],
      default: "applied",
    },
    statusHistory: [
      {
        status: {
          type: String,
          enum: ["applied", "under-review", "shortlisted", "rejected", "accepted", "withdrawn"],
        },
        changedBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        changedAt: {
          type: Date,
          default: Date.now,
        },
        notes: String,
      },
    ],
    applicationAnswers: {
      type: Map,
      of: String,
    },
    companyNotes: {
      type: String,
      maxlength: 1000,
    },
    interviewSchedule: {
      date: Date,
      time: String,
      location: String,
      type: {
        type: String,
        enum: ["in-person", "online", "phone"],
      },
      meetingLink: String,
    },
    feedback: {
      type: String,
      maxlength: 1000,
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index to prevent duplicate applications
applicationSchema.index({ studentId: 1, internshipId: 1 }, { unique: true });

// Index for queries
applicationSchema.index({ companyId: 1, status: 1 });
applicationSchema.index({ studentId: 1, status: 1 });
applicationSchema.index({ internshipId: 1 });
applicationSchema.index({ createdAt: -1 });

// Add status to history when status changes
applicationSchema.pre("save", function (next) {
  if (this.isModified("status")) {
    this.statusHistory.push({
      status: this.status,
      changedAt: new Date(),
    });
  }
  next();
});

const Application = mongoose.model("Application", applicationSchema);

export default Application;
