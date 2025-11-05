const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const quizRouter = require('./routes/quizRouter');
const questionRouter = require('./routes/questionRouter');
const Quiz = require('./models/quizzModel');
const Question = require('./models/questionModel');

const app = express();

mongoose.connect('mongodb://localhost:27017/SimpleQuiz', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// View routes
app.get('/', (req, res) => {
  res.render('index', { title: 'Simple Quiz App' });
});

// Quiz routes
app.get('/quizzes', (req, res) => {
  res.render('quizzes', { title: 'All Quizzes' });
});

app.get('/quizzes/new', (req, res) => {
  res.render('quiz-form', { quiz: null });
});

app.get('/quizzes/:id/edit', async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) {
      return res.status(404).send('Quiz not found');
    }
    res.render('quiz-form', { quiz });
  } catch (error) {
    res.status(500).send('Error loading quiz');
  }
});

// Quiz Questions Management
app.get('/quizzes/:id/questions', async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id).populate('questions');
    if (!quiz) {
      return res.status(404).send('Quiz not found');
    }
    res.render('quiz-questions', { quiz });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).send('Error loading quiz questions');
  }
});

// Start Quiz route
app.get('/quizzes/:id/start', async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id).populate('questions');
    if (!quiz) {
      return res.status(404).send('Quiz not found');
    }
    if (!quiz.questions || quiz.questions.length === 0) {
      return res.status(400).send('Quiz has no questions');
    }
    res.render('start-quiz', { quiz });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).send('Error loading quiz');
  }
});

// Question routes
app.get('/questions', (req, res) => {
  res.render('questions', { title: 'Browse Questions' });
});

app.get('/questions/new', (req, res) => {
  res.render('question-form', { question: null });
});

app.get('/questions/:id/edit', async (req, res) => {
  try {
    const question = await Question.findById(req.params.id);
    if (!question) {
      return res.status(404).send('Question not found');
    }
    res.render('question-form', { question });
  } catch (error) {
    res.status(500).send('Error loading question');
  }
});

// API routes
app.use('/api', quizRouter);
app.use('/api', questionRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
