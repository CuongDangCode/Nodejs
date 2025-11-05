const express = require("express");
const router = express.Router();
const foodController = require("../controllers/foodController");
const { authenticate, authorize } = require("../middleware/authMiddleware");

// Ai cũng truy cập được
router.get("/", foodController.getAllFoods);

// Yêu cầu đăng nhập
router.use(authenticate);
// Yêu cầu đăng nhập + quyền admin
router.post("/", authorize("admin"), foodController.createFood);
// Yêu cầu đăng nhập + quyền admin
router.put("/:foodId", authorize("admin"), foodController.updateFood);

module.exports = router;
