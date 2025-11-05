const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const { authenticate, authorize } = require("../middleware/authMiddleware");

// Yêu cầu đăng nhập cho tất cả các route bên dưới
router.use(authenticate);

// Chỉ khách hàng mới xem được thông tin cá nhân
router.get("/me", authorize("customer"), userController.getUserById);

module.exports = router;
