import express from "express";
import authRoutes from "./auth/authRoutes.js";

const router = express.Router();

/* =======================
   All API Routes
======================= */
router.use("/", authRoutes);

export default router;
