const Order = require('../models/orderModel');
const LapTop = require('../models/laptopModel');
const jwt = require('jsonwebtoken');

exports.bookOrder = async (req, res) => {
  const { _id: laptopId, quantity } = req.body;
  const token = req.headers['authorization'].split(' ')[1];
  const decoded = jwt.verify(token, 'secretKey');
  const userId = decoded.userId;

  const laptop = await LapTop.findById(laptopId);
  if (!laptop || !laptop.availableTimeSlots.includes(timeSlot)) {
    return res.status(400).send('Invalid time slot');
  }

  const order = new Order({
    userId,
    laptopId,
    quantity
  });
  await order.save();
  res.status(201).send('Order successfully');
};

exports.getAllOrders = async (req, res) => {
  const orders = await Order.find().populate('laptopId').populate('userId');
  res.json(orders);
};

exports.getOrdersByDate = async (req, res) => {
  const { start, end } = req.query;

  if (new Date(start) >= new Date(end)) {
    return res.status(400).send('Invalid date range');
  }

  const orders = await Order.find({
    createdAt: { $gte: new Date(start), $lte: new Date(end) }
  });
  res.json(orders);
};