import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./src/config/db.js";
import apiRoutes from "./src/routes/indexRoutes.js";

dotenv.config();

// =======================
// Database Connection
// =======================
connectDB();

const app = express();

// =======================
// Middlewares
// =======================
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:3000",
  credentials: true,
}));

app.use(express.json());

// =======================
// Routes
// =======================
app.use("/api", apiRoutes);

// =======================
// Test Route (optional)
// =======================
app.get("/", (req, res) => {
  res.send("API running 🚀");
});

// =======================
// Server
// =======================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} 🚀`);
});
