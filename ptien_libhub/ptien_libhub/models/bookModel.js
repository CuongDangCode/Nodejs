  const mongoose = require("mongoose");

  const bookSchema = new mongoose.Schema(
    {
      title: {
        type: String,
        required: true,
        minlength: [1, "Title must be at least 1 character"],
        trim: true,
      },
      author: {
        type: String,
        required: true,
        minlength: [1, "Author must be at least 1 character"],
        trim: true,
      },
      stock: {
        type: Number,
        required: true,
        min: 0,
      },
      publishedDate: {
        type: Date,
        required: true,
      },
    },
    { timestamps: true }
  );

  module.exports = mongoose.model("Book", bookSchema);
