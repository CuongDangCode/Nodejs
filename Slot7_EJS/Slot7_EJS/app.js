const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const articles = require('./data.json');

// Cấu hình EJS
app.set('view engine', 'ejs');
app.set('views', './views');

// Middleware
app.use(bodyParser.json());

// Route chính
app.get('/', (req, res) => {
    res.render('articles', { articles });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
