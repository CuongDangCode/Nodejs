const express = require('express');
const router = express.Router();
const Article = require('../models/Article');
const Comment = require('../models/Comment');

// Thêm comment cho một article
router.post('/:articleId/comments', async (req, res) => {
  try {
    const comment = await Comment.create(req.body);
    const article = await Article.findById(req.params.articleId);
    article.comments.push(comment._id);
    await article.save();
    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Lấy article và populate comments
router.get('/:articleId', async (req, res) => {
  try {
    const article = await Article.findById(req.params.articleId).populate('comments');
    res.json(article);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
// Gửi POST /:articleId/comments với body { "text": "Great!", "author": "John" }
// Gửi GET /:articleId để xem toàn bộ comment đã được populate.