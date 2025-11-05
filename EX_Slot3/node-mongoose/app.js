const express = require("express");
const mongoose = require("mongoose");
const articleRouter = require("./routes/articleRouter");
const app = express();

app.use(express.json());

mongoose.set("strictQuery", true);
const url = "mongodb://localhost:27017";
const connect = mongoose.connect(url, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
  
connect.then(() => {
  console.log("MongoDB connected");
  // Test: Validation error missing title, short text, empty tags
  // The following test code is commented out because the app now provides a RESTful API for articles.
  // If you want to test validation, use Postman to POST to /articles with invalid data.
  //
  // const newArticle1 = new Article({
  //   text: "Short",
  //   comments: [{ body: "Great article!" }],
  //   tags: [],
  // });
  // newArticle1.save()
  //   .then(doc => {
  //     console.log('Article saved:', doc);
  //   })
  //   .catch(err => {
  //     console.error('Validation error:', err.message);
  //     mongoose.connection.close();
  //   });
});

app.use("/articles", articleRouter);

const port = 3000;
app.listen(port, () =>
  console.log(`Server running on http://localhost:${port}`)
);
