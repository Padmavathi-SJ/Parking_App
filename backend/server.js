import express from "express";
import { errorHandler } from "./Middleware/errorMiddleware.js";
import AdminLoginRoutes from "./Routers/admin/login.js";
import AdminRegisterRoutes from "./Routers/admin/register.js"; // Add this
import "./DB/db.js"; 

const app = express();
app.use(express.json());

// Admin Routes
app.use("/api/admin", AdminLoginRoutes);
app.use("/api/admin", AdminRegisterRoutes); // Add this
app.use(errorHandler);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});