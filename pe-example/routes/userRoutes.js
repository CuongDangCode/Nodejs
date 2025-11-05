// const express = require('express');
// const { getAllUsers } = require('../controllers/userController');
// const { deleteUser } = require('../controllers/userController');
// const router = express.Router();

// router.get('/users', getAllUsers);
// router.delete('/users/:userId', deleteUser);

// module.exports = router;
const express = require('express');
const { getAllUsers } = require('../controllers/userController');
const { deleteUser } = require('../controllers/userController');
const router = express.Router();

router.get('/users', getAllUsers);
router.delete('/users/:userId', deleteUser);

module.exports = router;
