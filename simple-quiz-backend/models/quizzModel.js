const mongoose = require('mongoose');
const quizzSchema = new mongoose.Schema({
  title: {type :String, required: true},
  description: {type: String, required: true},
  difficulty: { 
    type: String, 
    required: true,
    enum: ['easy', 'medium', 'hard']
  },
  category: { 
    type: String, 
    required: true,
    enum: ['general', 'science', 'history']
  },
  questions: [{type: mongoose.Schema.Types.ObjectId, ref: 'Question'}],
});
module.exports = mongoose.model('Quizz', quizzSchema);