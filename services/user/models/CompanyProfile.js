import mongoose from "mongoose";

const companyProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      unique: true,
      ref: "User",
    },
    email: {
      type: String,
      required: true,
    },
    companyName: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
    },
    industry: {
      type: String,
      trim: true,
    },
    size: {
      type: String,
      enum: ["1-10", "11-50", "51-200", "201-500", "501-1000", "1000+"],
    },
    founded: {
      type: Number,
    },
    website: {
      type: String,
      trim: true,
    },
    description: {
      type: String,
      maxlength: 1000,
    },
    logo: {
      filename: String,
      path: String,
    },
    headquarters: {
      address: String,
      city: String,
      state: String,
      country: String,
      pincode: String,
    },
    contactPerson: {
      name: {
        type: String,
        required: [true, "Contact person name is required"],
      },
      designation: String,
      email: String,
      phone: String,
    },
    linkedin: {
      type: String,
      trim: true,
    },
    twitter: {
      type: String,
      trim: true,
    },
    facebook: {
      type: String,
      trim: true,
    },
    benefits: [
      {
        type: String,
        trim: true,
      },
    ],
    culture: {
      type: String,
      maxlength: 500,
    },
    techStack: [
      {
        type: String,
        trim: true,
      },
    ],
    isVerified: {
      type: Boolean,
      default: false,
    },
    isProfileComplete: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Calculate profile completeness
companyProfileSchema.pre("save", function (next) {
  const requiredFields = [
    "companyName",
    "industry",
    "description",
    "contactPerson.name",
    "contactPerson.email",
  ];
  
  const isComplete =
    this.companyName &&
    this.industry &&
    this.description &&
    this.contactPerson?.name &&
    this.contactPerson?.email;
  
  this.isProfileComplete = isComplete;
  
  next();
});

const CompanyProfile = mongoose.model("CompanyProfile", companyProfileSchema);

export default CompanyProfile;
