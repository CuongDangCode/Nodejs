const Article = require('../models/Article');

// Lấy tất cả article
exports.getAllArticles = async (req, res) => {
  try {
    const articles = await Article.find().populate('comments');
    res.json(articles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Tạo article mới
exports.createArticle = async (req, res) => {
  try {
    const article = await Article.create(req.body);
    res.status(201).json(article);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
