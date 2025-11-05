const express = require("express");
const router = express.Router();
const articles = require("../articles");

// GET all articles
router.get("/", (req, res, next) => {
  try {
    res.json(articles);
  } catch (err) {
    next(err);
  }
});

// GET article by ID
router.get("/:id", (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const article = articles.find((a) => a.id === id);
    if (!article) {
      return res.status(404).json({ error: "Article not found" });
    }
    res.json(article);
  } catch (err) {
    next(err);
  }
});

// POST new article
router.post("/", (req, res, next) => {
  try {
    const newArticle = req.body;
    newArticle.id = articles.length + 1;
    articles.push(newArticle);
    res.status(201).json(newArticle);
  } catch (err) {
    next(err);
  }
});

// PUT update article
router.put("/:id", (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const index = articles.findIndex((a) => a.id === id);
    if (index === -1) {
      return res.status(404).json({ error: "Article not found" });
    }
    articles[index] = { ...articles[index], ...req.body };
    res.json(articles[index]);
  } catch (err) {
    next(err);
  }
});

// DELETE article
router.delete("/:id", (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const index = articles.findIndex((a) => a.id === id);
    if (index === -1) {
      return res.status(404).json({ error: "Article not found" });
    }
    articles.splice(index, 1);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
