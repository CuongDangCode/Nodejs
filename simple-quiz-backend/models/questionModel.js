const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  text: { type: String, required: true },
  options: [{ type: String, required: true }],
  keywords: [String],
  correctAnswerIndex: { type: Number, required: true },
});

module.exports = mongoose.model('Question', questionSchema);
