const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

// Không cần đăng nhập
router.post("/login", authController.login);
// Không cần đăng nhập
router.post("/register", authController.register);

module.exports = router;
