const Book = require("../models/bookModel");

exports.deleteBook = async (req, res) => {
  const { bookId } = req.params;
  try {
    await Book.findByIdAndDelete(bookId);
    res.json({ message: "Book deleted successfully" });
  } catch (err) {
    console.error("Delete book error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.getAllBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    console.error("Get all books error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.addBook = async (req, res) => {
  const { title, author, stock, publishedDate } = req.body;
  if (!title || !author || !stock || !publishedDate) {
    return res.status(400).json({ message: "Missing required fields" });
  }
  try {
    const book = await Book.create({
      title,
      author,
      stock,
      publishedDate,
    });
    res.status(201).json(book);
  } catch (err) {
    console.error("Add book error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
