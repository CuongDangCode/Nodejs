const mongoose = require("mongoose");

const laptopSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      minlength: [1, "Title must be at least 1 character"],
      trim: true,
    },
    brand: {
      type: String,
      required: true,
      minlength: [1, "Author must be at least 1 character"],
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    stockQuantity: {
      type: Number,
      required: true,
      min: 0,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Laptop", laptopSchema);
