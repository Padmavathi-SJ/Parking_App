// server.js
import express from "express";
import cors from "cors"; // Import CORS
import { errorHandler } from "./Middleware/errorMiddleware.js";
import AdminLoginRoutes from "./Routers/admin/login.js";
import "./DB/db.js"; 

const app = express();

// CORS Configuration
app.use(cors({
  origin: "http://localhost:5173", // Your frontend URL
  credentials: true, // Allow cookies if you use them later
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

// Handle preflight requests
app.options('*', cors());

app.use(express.json());

// Admin Routes
app.use("/api/admin", AdminLoginRoutes);
app.use(errorHandler);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});