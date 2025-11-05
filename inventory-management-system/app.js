// require("dotenv").config();
// const express = require("express");
// const mongoose = require("mongoose");
// const app = express();

// app.use(express.json());

// const authRoutes = require("./routes/authRoutes");
// app.use("/auth", authRoutes);

// const userRoutes = require("./routes/userRoutes");
// app.use("/users", userRoutes);

// const orderRoutes = require("./routes/orderRoutes");
// app.use("/orders", orderRoutes);

// const PORT = process.env.PORT || 3000;

// mongoose
//   .connect(process.env.MONGO_URI || "mongodb://localhost:27017/order", {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
//   })
//   .then(() => {
//     console.log("MongoDB connected");
//     app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
//   })
//   .catch((err) => console.error(err));
// app.js
const express = require('express');
const mongoose = require('mongoose');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/order', { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.log('Error connecting to MongoDB:', err));

app.use(authRoutes);
app.use(userRoutes);
app.use(orderRoutes);

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
