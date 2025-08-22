import { findAdminByEmail, comparePassword } from "../../Models/admin/login.js";
import { generateToken } from "../../utils/jwt.js";

export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    const admin = await findAdminByEmail(email);
    
    if (!admin) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isPasswordValid = await comparePassword(password, admin.password);
    
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = generateToken({
      id: admin.id,
      email: admin.email,
      name: admin.name
    });

    res.status(200).json({ 
      message: "Login successful", 
      token,
      admin: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        mobile_num: admin.mobile_num
      }
    });
  } catch (err) {
    console.error("Admin Login Error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export const getProfile = (req, res) => {
  res.status(200).json({
    message: "Profile retrieved successfully",
    admin: req.admin
  });
};