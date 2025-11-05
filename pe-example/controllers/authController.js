// // controllers/authController.js
// const jwt = require('jsonwebtoken');
// const User = require('../models/userModel');

// exports.login = async (req, res) => {
//   const { username, password } = req.body;
//   const user = await User.findOne({ username });

//   if (!user) return res.status(400).send('Invalid credentials');
  
//   const isMatch = await user.comparePassword(password);
//   if (!isMatch) return res.status(400).send('Invalid credentials');

//   const token = jwt.sign({ userId: user._id }, 'secretKey', { expiresIn: '1h' });
//   res.json({ token });
// };

// exports.register = async (req, res) => {
//   const { email, password } = req.body;
//   if (!email || !password ) {
//     return res
//       .status(400)
//       .json({ message: "Email, password are required" });
//   }
//   try {
//     const existing = await User.findOne({ email });
//     if (existing) {
//       return res.status(409).json({ message: "Email already exists" });
//     }
//     const user = new User({ email, password });
//     await user.save();
//     res.status(201).json({ message: "User registered successfully" });
//   } catch (err) {
//     console.error("Register error:", err);
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// };
// controllers/authController.js
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

exports.login = async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });

  if (!user) return res.status(400).send('Invalid credentials');
  
  const isMatch = await user.comparePassword(password);
  if (!isMatch) return res.status(400).send('Invalid credentials');

  const token = jwt.sign({ userId: user._id }, 'secretKey', { expiresIn: '1h' });
  res.json({ token });
};

exports.register = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password ) {
    return res
      .status(400)
      .json({ message: "Email, password are required" });
  }
  try {
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: "Email already exists" });
    }
    const user = new User({ email, password });
    await user.save();
    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};