// server.js
import express from "express";
import LoginRoutes from "./Routers/user.js";
import "./DB/db.js"; // just to trigger DB connection logs

const app = express();
app.use(express.json());

// Routes
app.use("/api/auth", LoginRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
