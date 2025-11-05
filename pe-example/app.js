// // app.js
// const express = require('express');
// const mongoose = require('mongoose');
// const authRoutes = require('./routes/authRoutes');
// const userRoutes = require('./routes/userRoutes');
// const orderRoutes = require('./routes/orderRoutes');

// const app = express();
// app.use(express.json());

// mongoose.connect('mongodb://localhost:27017/medibook', { useNewUrlParser: true, useUnifiedTopology: true })
//     .then(() => console.log('Connected to MongoDB'))
//     .catch(err => console.log('Error connecting to MongoDB:', err));

// app.use(authRoutes);
// app.use(userRoutes);
// app.use(orderRoutes);

// app.listen(3000, () => {
//     console.log('Server is running on port 3000');
// });
// app.js
const express = require('express');
const mongoose = require('mongoose');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/medibook', { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.log('Error connecting to MongoDB:', err));

app.use(authRoutes);
app.use(userRoutes);
app.use(orderRoutes);

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
