import express from "express";
import { login, getProfile } from "../../Controllers/admin/login.js";
import { authenticateToken, requireAdmin } from "../../Middleware/auth.js";

const router = express.Router();

router.post("/login", login);
router.get("/profile", authenticateToken, requireAdmin, getProfile);

export default router;