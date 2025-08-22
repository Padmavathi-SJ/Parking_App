import express from "express";
import { 
  login, 
  getProfile, 
} from "../../Controllers/admin/login.js";
import { registerAdmin, getAdmins } from "../../Controllers/admin/register.js";
import { authenticateToken, requireAdmin } from "../../Middleware/auth.js";

const router = express.Router();

// Auth routes
router.post("/register", registerAdmin);
router.post("/login", login);

// Protected routes
router.get("/profile", authenticateToken, requireAdmin, getProfile);
router.get("/admins", authenticateToken, requireAdmin, getAdmins);

export default router;