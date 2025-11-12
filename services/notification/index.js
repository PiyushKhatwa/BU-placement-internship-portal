import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import notificationRoutes from "./routes/notificationRoutes.js";

// Load environment variables
dotenv.config({ path: "../../.env" });

const app = express();
const PORT = process.env.PORT_NOTIFICATION || 4005;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check route
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Notification Service is running",
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use("/", notificationRoutes);

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI_NOTIFICATION)
  .then(() => {
    console.log("✅ MongoDB Connected - Notification Database");
    app.listen(PORT, () => {
      console.log(`🚀 Notification Service running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB Connection Error:", err.message);
    process.exit(1);
  });

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    status: "error",
    message: err.message || "Internal Server Error",
  });
});
