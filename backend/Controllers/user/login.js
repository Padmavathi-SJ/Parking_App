// controllers/signupController.js
import { findUserByEmail } from "../../Models/user/login.js";

/*
export const signup = (req, res) => {
  const { email, password, name } = req.body;

  if (!email || !password || !name) {
    return res.status(400).json({ message: "All fields are required" });
  }

  findUserByEmail(email)
    .then((existingUser) => {
      if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
      }
      return createUser({ email, password, name });
    })
    .then(() => res.status(201).json({ message: "User registered successfully" }))
    .catch((err) => {
      console.error("Signup Error:", err);
      res.status(500).json({ message: "Server error", error: err.message });
    });
};
*/


export const login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  findUserByEmail(email)
    .then((user) => {
      if (!user || user.password !== password) {
        return res.status(401).json({ message: "Invalid email or password" });
      }
      res.status(200).json({ message: "Login successful", user });
    })
    .catch((err) => {
      console.error("Login Error:", err);
      res.status(500).json({ message: "Server error", error: err.message });
    });
};
