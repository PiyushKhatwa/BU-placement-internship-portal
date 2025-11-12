import dotenv from "dotenv";
import mongoose from "mongoose";
import User from "./models/User.js";

// Load environment variables
dotenv.config({ path: "../../.env" });

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI_AUTH)
  .then(async () => {
    console.log("✅ MongoDB Connected - Auth Database for Seeding");
    
    try {
      // Check if admin user exists
      const adminExists = await User.findOne({ email: "admin@buportal.com" });
      
      if (!adminExists) {
        // Create admin user
        const adminUser = await User.create({
          email: "admin@buportal.com",
          // Plaintext here; it will be hashed by the User pre-save hook
          password: "admin123",
          role: "admin",
          isActive: true,
          isApproved: true
        });
        
        console.log("✅ Admin user created:", adminUser.email);
      } else {
        console.log("✅ Admin user already exists");
      }
      
      console.log("✅ Seeding completed successfully");
    } catch (error) {
      console.error("❌ Seeding Error:", error);
    } finally {
      // Disconnect from MongoDB
      await mongoose.disconnect();
      console.log("✅ MongoDB Disconnected");
      process.exit(0);
    }
  })
  .catch((err) => {
    console.error("❌ MongoDB Connection Error:", err.message);
    process.exit(1);
  });
