import express from "express";
import { registerAdmin, getAdmins } from "../../Controllers/admin/register.js";
import { authenticateToken, requireAdmin } from "../../Middleware/auth.js";

const router = express.Router();

router.post("/register", registerAdmin);
router.get("/admins", authenticateToken, requireAdmin, getAdmins);

export default router;