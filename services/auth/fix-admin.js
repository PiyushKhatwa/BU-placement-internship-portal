import dotenv from "dotenv";
import mongoose from "mongoose";
import User from "./models/User.js";

// Load environment variables
dotenv.config({ path: "../../.env" });

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI_AUTH)
  .then(async () => {
    console.log("✅ MongoDB Connected - Fixing Admin User");
    
    try {
      // First, delete any existing admin users
      const deleteResult = await User.deleteMany({ 
        $or: [
          { email: "admin@buportal.com" },
          { role: "admin" }
        ]
      });
      console.log(`🗑️ Deleted ${deleteResult.deletedCount} existing admin user(s)`);
      
      // Create a fresh admin user
      const adminUser = new User({
        email: "admin@buportal.com",
        password: "admin123", // This will be hashed by the pre-save hook
        role: "admin",
        isActive: true,
        isApproved: true
      });
      
      // Save the user (triggers password hashing)
      await adminUser.save();
      
      console.log("🎉 Fresh admin user created successfully!");
      console.log("   Email:", adminUser.email);
      console.log("   Role:", adminUser.role);
      console.log("   isActive:", adminUser.isActive);
      console.log("   isApproved:", adminUser.isApproved);
      console.log("   Password hashed:", !!adminUser.password);
      
      // Test password comparison
      const isValid = await adminUser.comparePassword("admin123");
      console.log("   Password test:", isValid ? "✅ VALID" : "❌ INVALID");
      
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
