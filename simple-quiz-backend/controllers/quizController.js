const Quiz = require('../models/quizzModel');
const Question = require('../models/questionModel');

exports.getAllQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find().populate('questions');
    res.json(quizzes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getQuizById = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id).populate('questions');
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    res.json(quiz);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createQuiz = async (req, res) => {
  try {
    const { title, description, difficulty, category } = req.body;
    
    // Validate required fields
    if (!title || !description || !difficulty || !category) {
      return res.status(400).json({ 
        message: 'Missing required fields: title, description, difficulty, and category are required' 
      });
    }

    // Validate difficulty and category values
    const validDifficulties = ['easy', 'medium', 'hard'];
    const validCategories = ['general', 'science', 'history'];

    if (!validDifficulties.includes(difficulty)) {
      return res.status(400).json({ 
        message: 'Invalid difficulty level. Must be one of: easy, medium, hard' 
      });
    }

    if (!validCategories.includes(category)) {
      return res.status(400).json({ 
        message: 'Invalid category. Must be one of: general, science, history' 
      });
    }

    const quiz = new Quiz({ title, description, difficulty, category });
    await quiz.save();
    res.status(201).json(quiz);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateQuiz = async (req, res) => {
  try {
    const { title, description, difficulty, category } = req.body;
    
    // Validate required fields
    if (!title || !description || !difficulty || !category) {
      return res.status(400).json({ 
        message: 'Missing required fields: title, description, difficulty, and category are required' 
      });
    }

    // Validate difficulty and category values
    const validDifficulties = ['easy', 'medium', 'hard'];
    const validCategories = ['general', 'science', 'history'];

    if (!validDifficulties.includes(difficulty)) {
      return res.status(400).json({ 
        message: 'Invalid difficulty level. Must be one of: easy, medium, hard' 
      });
    }

    if (!validCategories.includes(category)) {
      return res.status(400).json({ 
        message: 'Invalid category. Must be one of: general, science, history' 
      });
    }

    const quiz = await Quiz.findByIdAndUpdate(
      req.params.id, 
      { title, description, difficulty, category },
      { new: true }
    );
    
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    res.json(quiz);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findByIdAndDelete(req.params.id);
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    res.json({ message: 'Quiz deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getQuizWithCapitalQuestions = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.quizId).populate({
      path: 'questions',
      match: { keywords: 'capital' },
    });
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    res.json(quiz);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.addQuestionToQuiz = async (req, res) => {
  try {
    const question = new Question(req.body);
    await question.save();

    const quiz = await Quiz.findById(req.params.quizId);
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });

    quiz.questions.push(question._id);
    await quiz.save();

    res.status(201).json(question);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.addQuestionsToQuiz = async (req, res) => {
  try {
    const { questionIds } = req.body;
    
    if (!questionIds || !Array.isArray(questionIds)) {
      return res.status(400).json({ message: 'questionIds array is required' });
    }

    const quiz = await Quiz.findById(req.params.quizId);
    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    // Verify all questions exist
    const questions = await Question.find({ _id: { $in: questionIds } });
    if (questions.length !== questionIds.length) {
      return res.status(400).json({ message: 'One or more questions not found' });
    }

    // Add new question IDs to the quiz if they don't already exist
    const existingQuestionIds = new Set(quiz.questions.map(id => id.toString()));
    const newQuestionIds = questionIds.filter(id => !existingQuestionIds.has(id));
    
    if (newQuestionIds.length > 0) {
      quiz.questions.push(...newQuestionIds);
      await quiz.save();
    }

    // Get the updated quiz with populated questions
    const updatedQuiz = await Quiz.findById(quiz._id).populate('questions');
    res.status(200).json(updatedQuiz);
  } catch (err) {
    console.error('Error adding questions to quiz:', err);
    res.status(500).json({ message: err.message });
  }
};

exports.removeQuestionFromQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.quizId);
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });

    const questionIndex = quiz.questions.indexOf(req.params.questionId);
    if (questionIndex === -1) return res.status(404).json({ message: 'Question not found in quiz' });

    quiz.questions.splice(questionIndex, 1);
    await quiz.save();

    res.json({ message: 'Question removed from quiz' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

exports.startQuiz = async (req, res) => {
    try {
        const quiz = await Quiz.findById(req.params.id).populate('questions');
        if (!quiz) {
            return res.status(404).json({ message: 'Quiz not found' });
        }

        if (!quiz.questions || quiz.questions.length === 0) {
            return res.status(400).json({ message: 'Quiz has no questions' });
        }

        res.render('start-quiz', { quiz });
    } catch (err) {
        console.error('Error starting quiz:', err);
        res.status(500).json({ message: err.message });
    }
};

exports.submitQuiz = async (req, res) => {
    try {
        const quiz = await Quiz.findById(req.params.id).populate('questions');
        if (!quiz) {
            return res.status(404).json({ message: 'Quiz not found' });
        }

        const { answers } = req.body;
        if (!answers || !Array.isArray(answers)) {
            return res.status(400).json({ message: 'Invalid answers format' });
        }

        // Calculate score
        let score = 0;
        quiz.questions.forEach((question, index) => {
            if (answers[index] === question.correctAnswerIndex) {
                score++;
            }
        });

        res.json({
            score,
            totalQuestions: quiz.questions.length,
            correctAnswers: score,
            wrongAnswers: quiz.questions.length - score
        });
    } catch (err) {
        console.error('Error submitting quiz:', err);
        res.status(500).json({ message: err.message });
    }
};
