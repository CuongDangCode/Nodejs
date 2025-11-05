const Booking = require("../models/bookingModel");
const Book = require("../models/bookModel");

exports.borrowBook = async (req, res) => {
  const { bookId, borrowDate, dueDate } = req.body;
  const userId = req.user.userId;

  if (!userId || typeof userId !== "string") {
    return res.status(400).json({ message: "Invalid or missing userId" });
  }
  if (!bookId || typeof bookId !== "string") {
    return res.status(400).json({ message: "Invalid or missing bookId" });
  }
  if (!borrowDate || isNaN(new Date(borrowDate))) {
    return res.status(400).json({ message: "Missing borrowDate" });
  }
  if (!dueDate || isNaN(new Date(dueDate))) {
    return res.status(400).json({ message: "Invalid or missing dueDate" });
  }
  try {
    const book = await Book.findById(bookId);
    if (!book) return res.status(404).json({ message: "Book not found" });

    if (book.stock > 0) {
      const booking = await Booking.create({
        userId,
        bookId,
        borrowDate,
        dueDate,
      });
      book.stock -= 1;
      await book.save();
      res.json(booking);
    } else {
      return res.status(400).json({ message: "Book is out of stock" });
    }
  } catch (err) {
    console.error("Borrow book error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.getAllBorrows = async (req, res) => {
  try {
    const borrows = await Booking.find()
      .populate("userId", "email")
      .populate("bookId", "title author");
    res.json(borrows);
  } catch (err) {
    console.error("Get all borrows error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.getOverdueBorrows = async (req, res) => {
  const now = new Date();
  try {
    const overdueBorrows = await Booking.find({ dueDate: { $lt: now } });
    res.json(overdueBorrows);
  } catch (err) {
    console.error("Get bookings by date error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
