const Order = require('../models/Order');
const Product = require('../models/Product');

// @desc    Create a new order
// @route   POST /api/orders
// @access  Private
const createOrder = async (req, res, next) => {
  try {
    const { products } = req.body;

    if (!products || products.length === 0) {
      res.status(400);
      throw new Error('No products in order');
    }

    let totalPrice = 0;
    const orderItems = [];

    // Verify stock and calculate total price
    for (const item of products) {
      const dbProduct = await Product.findById(item.productId);

      if (!dbProduct) {
        res.status(404);
        throw new Error(`Product not found with id: ${item.productId}`);
      }

      if (dbProduct.stock < item.quantity) {
        res.status(400);
        throw new Error(`Insufficient stock for product: ${dbProduct.name}. Available: ${dbProduct.stock}`);
      }

      // Deduct stock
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

    res.status(201).json({
      success: true,
      data: order
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged in user orders
// @route   GET /api/orders
// @access  Private
const getUserOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: orders.length,
      data: orders
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrder,
  getUserOrders
};
