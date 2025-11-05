const express = require('express');
const router = express.Router();
const articles = require('../articles'); // Đảm bảo đường dẫn đúng

// Lấy tất cả bài viết
router.get('/', (req, res) => {
    res.json(articles);
});

// Lấy bài viết theo ID
router.get('/:id', (req, res) => {
    const article = articles.find(a => a.id === parseInt(req.params.id));
    if (!article) return res.status(404).send('Article not found');
    res.json(article);
});

// Thêm bài viết mới
router.post('/', (req, res) => {
    const newArticle = {
        id: articles.length + 1,
        title: req.body.title,
        content: req.body.content,
    };
    articles.push(newArticle);
    res.status(201).json(newArticle);
});

// Cập nhật bài viết
router.put('/:id', (req, res) => {
    const article = articles.find(a => a.id === parseInt(req.params.id));
    if (!article) return res.status(404).send('Article not found');
    article.title = req.body.title;
    article.content = req.body.content;
    res.json(article);
});

// Xóa bài viết
router.delete('/:id', (req, res) => {
    const articleIndex = articles.findIndex(a => a.id === parseInt(req.params.id));
    if (articleIndex === -1) return res.status(404).send('Article not found');
    articles.splice(articleIndex, 1);
    res.status(204).send();
});

module.exports = router;