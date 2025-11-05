const express = require("express");
const router = express.Router();
const { protect, authorize } = require("../middleware/authMiddleware");
const {
  registerForEvent,
  unregisterFromEvent,
  getRegistrations,
  getRegistrationsByDate,
} = require("../controllers/registrationController");

// Student routes
router.post("/", protect, authorize("student"), registerForEvent);
router.delete(
  "/:registrationId",
  protect,
  authorize("student"),
  unregisterFromEvent
);

// Admin routes
router.get("/listRegistrations", protect, authorize("admin"), getRegistrations);
router.get(
  "/getRegistrationsByDate",
  protect,
  authorize("admin"),
  getRegistrationsByDate
);

module.exports = router;
