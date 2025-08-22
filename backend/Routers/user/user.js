// routes/signupRoutes.js
import express from "express";
import { login } from "../../Controllers/user/login.js";

const router = express.Router();


router.post("/login", login);

export default router;
