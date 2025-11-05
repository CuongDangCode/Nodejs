// const express = require('express');
// const bodyParser = require('body-parser');
// const articles = require('./articles'); // Đảm bảo file articles.js tồn tại
// const app = express();
// const PORT = 3000;

// app.use(bodyParser.json()); // Middleware để parse JSON

// // Lấy tất cả bài viết
// app.get('/articles', (req, res) => {
//     res.json(articles);
// });

// // Lấy bài viết theo ID
// app.get('/articles/:id', (req, res) => {
//     const article = articles.find(a => a.id === parseInt(req.params.id));
//     if (!article) return res.status(404).send('Article not found');
//     res.json(article);
// });

// // Thêm bài viết mới
// app.post('/articles', (req, res) => {
//     const newArticle = {
//         id: articles.length + 1,
//         title: req.body.title,
//         content: req.body.content,
//     };
//     articles.push(newArticle);
//     res.status(201).json(newArticle);
// });

// // Cập nhật bài viết
// app.put('/articles/:id', (req, res) => {
//     const article = articles.find(a => a.id === parseInt(req.params.id));
//     if (!article) return res.status(404).send('Article not found');
//     article.title = req.body.title;
//     article.content = req.body.content;
//     res.json(article);
// });

// // Xóa bài viết
// app.delete('/articles/:id', (req, res) => {
//     const articleIndex = articles.findIndex(a => a.id === parseInt(req.params.id));
//     if (articleIndex === -1) return res.status(404).send('Article not found');
//     articles.splice(articleIndex, 1);
//     res.status(204).send();
// });

// app.listen(PORT, () => {
//     console.log(`Server is running on http://localhost:${PORT}`);
// });

// //articlaRouter.js
// const express = require('express');
// const bodyParser = require('body-parser');
// const articlesRouter = require('./routers/articleRouter'); // Nhập router

// const app = express();
// const PORT = 3000;

// app.use(bodyParser.json()); // Middleware để parse JSON

// app.use('/articles', articlesRouter); // Sử dụng router cho '/articles'

// app.listen(PORT, () => {
//     console.log(`Server is running on http://localhost:${PORT}`);
// });

//videoRouter.js
const express = require('express');
const bodyParser = require('body-parser');
const articlesRouter = require('./routers/articleRouter');
const videosRouter = require('./routers/videoRouter'); // Nhập router video

const app = express();
const PORT = 3000;

app.use(bodyParser.json()); // Middleware để parse JSON

app.use('/articles', articlesRouter); // Sử dụng router cho '/articles'
app.use('/videos', videosRouter); // Sử dụng router cho '/videos'

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});