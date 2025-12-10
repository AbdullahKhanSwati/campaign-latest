// import cors from "cors";
// import dotenv from "dotenv";
// import express from "express";
// import mongoose from "mongoose";
// import connectDb from "../config/db.js";
// import UserRoutes from "../Routes/UserRoute.js";
// import CampaignRoutes from "../Routes/CampaignRoute.js";
// import VoterRoutes from "../Routes/VoterRoute.js";
// import CanvassingRoutes from "../Routes/CanvassingRoute.js";
// import VolunteerRoutes from "../Routes/VolunteerRoute.js";
// const PORT = process.env.PORT || 5000;
// dotenv.config();
// const app = express();

// // Middleware
// app.use(cors());
// app.use(express.json());

// // Initialize database connection
// connectDb().catch((error) => {
//   console.error("Failed to connect to database:", error);
//   // Server will still start, but database operations will fail
// });

// // Routes
// app.use("/api/v1/user", UserRoutes);
// app.use("/api/v1/campaign", CampaignRoutes);
// app.use("/api/v1/voter", VoterRoutes);
// app.use("/api/v1/canvassing", CanvassingRoutes);
// app.use("/api/v1/volunteer", VolunteerRoutes);

// // Root route
// app.get('/',(req,res)=>{
//     res.send({
//        message:"Welcome to Campaign Helper API",
//        status: "Server is running",
//        database: mongoose.connection.readyState === 1 ? "Connected" : "Disconnected"
//     })
// })

// // Error handling middleware (should be after routes)
// app.use((err, req, res, next) => {
//   console.error("Error:", err);
//   res.status(err.status || 500).json({
//     success: false,
//     message: err.message || "Internal server error",
//     ...(process.env.NODE_ENV === "development" && { stack: err.stack })
//   });
// });

// // 404 handler
// app.use((req, res) => {
//   res.status(404).json({
//     success: false,
//     message: `Route ${req.method} ${req.path} not found`
//   });
// });

// // Start server
// // app.listen(PORT, () => {
// //   console.log(`🚀 Server running on port ${PORT}`);
// //   console.log(`📡 API Base URL: http://localhost:${PORT}/api/v1`);
// //   console.log(`🔗 Test endpoint: http://localhost:${PORT}/`);
// // });

// export const handler = serverless(app);
// export default app;









import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import connectDb from "../config/db.js";

import UserRoutes from "../Routes/UserRoute.js";
import CampaignRoutes from "../Routes/CampaignRoute.js";
import VoterRoutes from "../Routes/VoterRoute.js";
import CanvassingRoutes from "../Routes/CanvassingRoute.js";
import VolunteerRoutes from "../Routes/VolunteerRoute.js";

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
connectDb().catch((error) => {
  console.error("Failed to connect to database:", error);
});

// Routes
app.use("/api/v1/user", UserRoutes);
app.use("/api/v1/campaign", CampaignRoutes);
app.use("/api/v1/voter", VoterRoutes);
app.use("/api/v1/canvassing", CanvassingRoutes);
app.use("/api/v1/volunteer", VolunteerRoutes);

// Root route
app.get("/", (req, res) => {
  res.send({
    message: "Welcome to Campaign Helper API",
    status: "Server is running",
    database: mongoose.connection.readyState === 1 ? "Connected" : "Disconnected",
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error("Error:", err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal server error",
  });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.path} not found`,
  });
});

// Export for Vercel serverless function
// Vercel will automatically handle this as a serverless function
export default app;

// For local development, you can uncomment this:
// const PORT = process.env.PORT || 5000;
// if (process.env.NODE_ENV !== 'production') {
//   app.listen(PORT, () => {
//     console.log(`🚀 Server running on port ${PORT}`);
//     console.log(`📡 API Base URL: http://localhost:${PORT}/api/v1`);
//   });
// }
