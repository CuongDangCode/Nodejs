const express = require("express");
const router = express.Router();
const borrowController = require("../controllers/borrowController");
const { authenticate, authorize } = require("../middleware/authMiddleware");

// All borrow routes are protected
router.use(authenticate);

router.post("/", authorize("member"), borrowController.borrowBook);
router.get("/", authorize("librarian"), borrowController.getAllBorrows);
router.get(
  "/overdue",
  authorize("librarian"),
  borrowController.getOverdueBorrows
);

module.exports = router;
