const express = require("express");
const router = express.Router();
const bookController = require("../controllers/bookController");
const { authenticate, authorize } = require("../middleware/authMiddleware");

router.use(authenticate);

router.get("/", authorize("librarian"), bookController.getAllBooks);
router.post("/", authorize("librarian"), bookController.addBook);
router.delete("/:bookId", authorize("librarian"), bookController.deleteBook);

module.exports = router;
