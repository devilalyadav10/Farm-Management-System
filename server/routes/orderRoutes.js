const express = require('express');
const router = express.Router();
const {
    createOrder,
    getUserOrders,
    getAllOrders,
    updateOrderStatus
} = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

router.post('/', createOrder);                                       // customer: place order
router.get('/', getUserOrders);                                     // customer: own orders only
router.get('/all', authorize('farmer'), getAllOrders);                 // farmer: ALL orders
router.put('/:id/status', authorize('farmer'), updateOrderStatus);      // farmer: update status

module.exports = router;