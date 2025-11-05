const express = require("express");
const router = express.Router();
const { protect, authorize } = require("../middleware/authMiddleware");
const eventController = require("../controllers/eventController");

// Public: Xem danh sách sự kiện
router.get("/", protect, eventController.getAllEvents);

// Public: Xem chi tiết sự kiện
router.get("/:id", protect, eventController.getEventDetails);

// Admin: Thêm sự kiện
router.post("/", protect, authorize("admin"), eventController.createEvent);

// Admin: Xóa sự kiện
router.delete("/:id", protect, authorize("admin"), eventController.deleteEvent);

module.exports = router;
