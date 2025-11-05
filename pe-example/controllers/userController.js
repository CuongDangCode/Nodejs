// // controllers/userController.js
// const User = require('../models/userModel');
// const Order = require('../models/orderModel');

// exports.getAllUsers = async (req, res) => {
//   const users = await User.find();
//   res.json(users);
// };

// exports.deleteUser = async (req, res) => {
//   const { userId } = req.params;

//   const order = await Order.findOne({ userId });
//   if (order) {
//     return res.status(400).send('Cannot delete users with existing orders.');
//   }

//   await User.findByIdAndDelete(userId);
//   res.status(200).send('User deleted successfully');
// };// controllers/userController.js
const User = require('../models/userModel');
const Order = require('../models/orderModel');

exports.getAllUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};

exports.deleteUser = async (req, res) => {
  const { userId } = req.params;

  const order = await Order.findOne({ userId });
  if (order) {
    return res.status(400).send('Cannot delete users with existing orders.');
  }

  await User.findByIdAndDelete(userId);
  res.status(200).send('User deleted successfully');
};