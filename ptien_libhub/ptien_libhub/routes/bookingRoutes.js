const express = require("express");
const router = express.Router();
const bookingController = require("../controllers/bookingController");
const { authenticate, authorize } = require("../middleware/authMiddleware");

// All booking routes are protected
router.use(authenticate);

router.post("/", authorize("member"), bookingController.borrowBook);
router.get("/", authorize("librarian"), bookingController.getAllBorrows);
router.get(
  "/overdue",
  authorize("librarian"),
  bookingController.getOverdueBorrows
);

module.exports = router;
