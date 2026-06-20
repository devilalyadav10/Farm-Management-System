const express = require('express');
const router = express.Router();
const { createOrder, getUserOrders } = require('../controllers/orderController');
const { protect } = require('../middleware/auth');

// All order routes are protected
router.use(protect);

router.post('/', createOrder);
router.get('/', getUserOrders);

module.exports = router;
