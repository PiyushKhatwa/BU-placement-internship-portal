import mongoose from "mongoose";

const internshipSchema = new mongoose.Schema(
  {
    companyId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    companyName: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
    },
    title: {
      type: String,
      required: [true, "Job title is required"],
      trim: true,
    },
    type: {
      type: String,
      enum: ["internship", "placement", "both"],
      required: [true, "Type is required"],
      default: "internship",
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      maxlength: 5000,
    },
    requirements: {
      type: String,
      maxlength: 2000,
    },
    responsibilities: {
      type: String,
      maxlength: 2000,
    },
    domain: {
      type: String,
      required: [true, "Domain is required"],
      trim: true,
    },
    skills: [
      {
        type: String,
        trim: true,
      },
    ],
    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
    },
    locationType: {
      type: String,
      enum: ["on-site", "remote", "hybrid"],
      default: "on-site",
    },
    stipend: {
      min: {
        type: Number,
        default: 0,
      },
      max: {
        type: Number,
      },
      currency: {
        type: String,
        default: "INR",
      },
    },
    ctc: {
      // For placements
      amount: Number,
      currency: {
        type: String,
        default: "INR",
      },
    },
    duration: {
      value: {
        type: Number,
      },
      unit: {
        type: String,
        enum: ["months", "weeks"],
        default: "months",
      },
    },
    eligibility: {
      branches: [String],
      minCGPA: {
        type: Number,
        min: 0,
        max: 10,
      },
      graduationYear: [Number],
    },
    openings: {
      type: Number,
      required: [true, "Number of openings is required"],
      min: 1,
    },
    applicationDeadline: {
      type: Date,
      required: [true, "Application deadline is required"],
    },
    startDate: {
      type: Date,
    },
    status: {
      type: String,
      enum: ["draft", "active", "closed", "on-hold"],
      default: "active",
    },
    isApproved: {
      type: Boolean,
      default: false,
    },
    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    approvedAt: {
      type: Date,
    },
    applicationsCount: {
      type: Number,
      default: 0,
    },
    viewsCount: {
      type: Number,
      default: 0,
    },
    perks: [
      {
        type: String,
        trim: true,
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Indexes for better query performance
internshipSchema.index({ companyId: 1, status: 1 });
internshipSchema.index({ domain: 1, type: 1 });
internshipSchema.index({ location: 1 });
internshipSchema.index({ applicationDeadline: 1 });
internshipSchema.index({ createdAt: -1 });

// Check if deadline has passed
internshipSchema.methods.isExpired = function () {
  return this.applicationDeadline < new Date();
};

const Internship = mongoose.model("Internship", internshipSchema);

export default Internship;
