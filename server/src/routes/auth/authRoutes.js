const express = require("express");
const authMiddleware = require("../../middleware/authMiddleware");
const adminMiddleware = require("../../middleware/adminMiddleware");
const UserController = require("../../controllers/authControllers/userController");

const router = express.Router();

/* =======================
   Auth Routes
======================= */
router.post("/register", UserController.register);
router.post("/login", UserController.login);

/* =======================
   Admin User Routes
======================= */
router.get("/display", authMiddleware, adminMiddleware, UserController.getAll);
router.delete("/delete/:id", authMiddleware, adminMiddleware, UserController.delete);

module.exports = router;
