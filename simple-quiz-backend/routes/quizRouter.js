const express = require('express');
const router = express.Router();
const quizController = require('../controllers/quizController');

// Get all quizzes
router.get('/quizzes', quizController.getAllQuizzes);
// Get a specific quiz by ID
router.get('/quizzes/:id', quizController.getQuizById);
router.post('/quizzes', quizController.createQuiz);
router.put('/quizzes/:id', quizController.updateQuiz);
router.delete('/quizzes/:id', quizController.deleteQuiz);

router.get('/quizzes/:quizId/populate', quizController.getQuizWithCapitalQuestions);
router.post('/quizzes/:quizId/question', quizController.addQuestionToQuiz);
router.post('/quizzes/:quizId/questions', quizController.addQuestionsToQuiz);
router.delete('/quizzes/:quizId/question/:questionId', quizController.removeQuestionFromQuiz);

// Quiz taking routes
router.get('/quizzes/:id/start', quizController.startQuiz);
router.post('/quizzes/:id/submit', quizController.submitQuiz);

module.exports = router;
