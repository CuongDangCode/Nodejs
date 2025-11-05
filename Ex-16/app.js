const express = require('express');
const bodyParser = require('body-parser');
const connectDB = require('./config/database');
const articleRoutes = require('./routes/articleRoutes');
const studentRoutes = require('./routes/studentRoutes');
const staffRoutes = require('./routes/staffRoutes');
require('dotenv').config();

const app = express();
app.use(bodyParser.json());

// Kết nối MongoDB
connectDB();

// Routes
app.use('/api', articleRoutes);
app.use('/api', studentRoutes);
app.use('/api', staffRoutes);

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
