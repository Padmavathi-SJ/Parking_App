import { findAdminByEmail } from "../../Models/admin/login.js";
import { createAdmin, getAllAdmins } from "../../Models/admin/register.js";

export const registerAdmin = async (req, res) => {
  const { name, email, password, mobile_num } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ 
      message: "Name, email, and password are required" 
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ 
      message: "Please provide a valid email address" 
    });
  }

  if (password.length < 6) {
    return res.status(400).json({ 
      message: "Password must be at least 6 characters long" 
    });
  }

  try {
    const existingAdmin = await findAdminByEmail(email);
    if (existingAdmin) {
      return res.status(409).json({ 
        message: "Admin with this email already exists" 
      });
    }

    const newAdmin = await createAdmin({
      name,
      email,
      password,
      mobile_num
    });

    res.status(201).json({
      message: "Admin created successfully",
      admin: {
        id: newAdmin.id,
        name: newAdmin.name,
        email: newAdmin.email,
        mobile_num: newAdmin.mobile_num
      }
    });

  } catch (error) {
    console.error("Admin Registration Error:", error);
    res.status(500).json({ 
      message: "Server error", 
      error: error.message 
    });
  }
};

export const getAdmins = async (req, res) => {
  try {
    const admins = await getAllAdmins();
    res.status(200).json({
      message: "Admins retrieved successfully",
      admins,
      count: admins.length
    });
  } catch (error) {
    console.error("Get Admins Error:", error);
    res.status(500).json({ 
      message: "Server error", 
      error: error.message 
    });
  }
};