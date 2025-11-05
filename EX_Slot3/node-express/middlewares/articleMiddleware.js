function validateArticle(req, res, next) {
  const { title, date, text } = req.body;
  if (!title || !date || !text) {
    return res
      .status(400)
      .json({ error: "Missing required article fields (title, date, text)" });
  }
  next();
}

function validateDateFormat(req, res, next) {
  const { date } = req.body;
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(date)) {
    return res.status(400).json({ error: "Date must be in YYYY-MM-DD format" });
  }
  next();
}

function validateTextLength(req, res, next) {
  const { text } = req.body;
  if (typeof text !== "string" || text.length < 10) {
    return res
      .status(400)
      .json({ error: "Text field must be at least 10 characters long" });
  }
  next();
}

module.exports = {
  validateArticle,
  validateDateFormat,
  validateTextLength,
};
