// const express = require('express');
// const { bookOrder } = require('../controllers/orderController');
// const { getAllOrders } = require('../controllers/orderController');
// const { getOrdersByDate } = require('../controllers/orderController');
// const router = express.Router();

// router.post('/orders', bookOrder);
// router.get('/orders', getAllOrders);
// router.get('/ordersByDate', getOrdersByDate);

// module.exports = router;
const express = require('express');
const { bookOrder } = require('../controllers/orderController');
const { getAllOrders } = require('../controllers/orderController');
const { getOrdersByDate } = require('../controllers/orderController');
const router = express.Router();

router.post('/orders', bookOrder);
router.get('/orders', getAllOrders);
router.get('/ordersByDate', getOrdersByDate);

module.exports = router;
