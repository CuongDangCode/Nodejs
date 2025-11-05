const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    laptopId: { type: mongoose.Schema.Types.ObjectId, ref: 'LapTop', required: true },
    quantity: { type: Number,required: true,min: 0 },
    orderDate: { type: Date, default: Date.now }
});

const Order = mongoose.model('Order', orderSchema);
module.exports = Order;
