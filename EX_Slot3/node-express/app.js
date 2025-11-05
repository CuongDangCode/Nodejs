const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

const articleRouter = require("./routes/articleRouter");
const videoRouter = require("./routes/videoRouter");

const {
  validateArticle,
  validateDateFormat,
  validateTextLength,
} = require("./middlewares/articleMiddleware");

app.use("/articles", articleRouter);

app.use("/videos", videoRouter);

// Use custom middleware for POST /articles
app.post(
  "/articles",
  validateArticle,
  validateDateFormat,
  validateTextLength,
  async (req, res, next) => {
    try {
      // If all middleware pass, simulate article saving
      res.status(201).json({ message: "Article saved successfully" });
    } catch (err) {
      next(err);
    }
  }
);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "An error occurred, please try again later." });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
