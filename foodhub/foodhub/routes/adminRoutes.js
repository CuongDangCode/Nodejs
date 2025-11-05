const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const { authenticate, authorize } = require("../middleware/authMiddleware");

// Yêu cầu đăng nhập
router.use(authenticate);

// Yêu cầu đăng nhập + quyền admin
router.get("/users", authorize("admin"), userController.getAllUsers);
// Yêu cầu đăng nhập + quyền admin
router.delete("/users/:userId", authorize("admin"), userController.deleteUser);

module.exports = router;
