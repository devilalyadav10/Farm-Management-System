const Order = require('../models/Order');
const Product = require('../models/Product');

// POST /api/orders — customer places an order
const createOrder = async (req, res, next) => {
  try {
    const { products } = req.body;

    if (!products || products.length === 0) {
      return res.status(400).json({ success: false, message: 'No products in order' });
    }

    let totalPrice = 0;
    const orderItems = [];

    for (const item of products) {
      const dbProduct = await Product.findById(item.productId);

      if (!dbProduct) {
        return res.status(404).json({ success: false, message: `Product not found: ${item.productId}` });
      }

      if (dbProduct.stock < item.quantity) {
        return res.status(400).json({ success: false, message: `Not enough stock for: ${dbProduct.name}. Available: ${dbProduct.stock}` });
      }

      dbProduct.stock -= item.quantity;
      await dbProduct.save();

      totalPrice += dbProduct.price * item.quantity;
      orderItems.push({
        productId: dbProduct._id,
        name: dbProduct.name,
        price: dbProduct.price,
        quantity: item.quantity
      });
    }

    const order = await Order.create({
      userId: req.user._id,
      products: orderItems,
      totalPrice,
      status: 'pending'
    });

    res.status(201).json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

// GET /api/orders — customer sees their own orders only
const getUserOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: orders.length, data: orders });
  } catch (error) {
    next(error);
  }
};

// GET /api/orders/all — farmer sees every customer's orders
const getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find()
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: orders.length, data: orders });
  } catch (error) {
    next(error);
  }
};

// PUT /api/orders/:id/status — farmer updates order status
const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    if (!['pending', 'processing', 'completed', 'cancelled'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value' });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate('userId', 'name email');

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    res.status(200).json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

module.exports = { createOrder, getUserOrders, getAllOrders, updateOrderStatus };