import dotenv from "dotenv";
import mongoose from "mongoose";
import User from "./models/User.js";

// Load environment variables
dotenv.config({ path: "../../.env" });

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI_AUTH)
  .then(async () => {
    console.log("✅ MongoDB Connected - Auth Database");
    
    try {
      // Delete existing admin user
      const deleted = await User.deleteOne({ email: "admin@buportal.com" });
      console.log("🗑️ Deleted existing admin:", deleted.deletedCount > 0 ? "YES" : "NO");
      
      // Create fresh admin user
      const adminUser = await User.create({
        email: "admin@buportal.com",
        password: "admin123", // Will be hashed by pre-save hook
        role: "admin",
        isActive: true,
        isApproved: true
      });
      
      console.log("🎉 Fresh admin user created successfully!");
      console.log("   Email:", adminUser.email);
      console.log("   Role:", adminUser.role);
      console.log("   isActive:", adminUser.isActive);
      console.log("   isApproved:", adminUser.isApproved);
      
    } catch (error) {
      console.error("❌ Error:", error.message);
    } finally {
      await mongoose.disconnect();
      console.log("✅ MongoDB Disconnected");
      process.exit(0);
    }
  })
  .catch((err) => {
    console.error("❌ MongoDB Connection Error:", err.message);
    process.exit(1);
  });
