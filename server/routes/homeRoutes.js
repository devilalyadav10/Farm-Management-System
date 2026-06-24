// routes/homeRoutes.js
// Public home/info endpoint — no authentication required

const express = require('express');
const router = express.Router();

/**
 * GET /api/home
 * Returns public info about the farm management system.
 * Used by the landing page to load dynamic stats or announcements.
 */
router.get('/', (req, res) => {
  res.json({
    success: true,
    data: {
      appName: 'FarmDesk',
      tagline: 'Dairy Farm Management System',
      version: '1.0.0',
      features: [
        'Product Management',
        'Order Tracking',
        'Live Dashboard',
        'Role-Based Access Control',
      ],
      contact: {
        email: 'support@farmdesk.local',
        phone: '+977-1-XXXXXXX',
      },
    },
  });
});

/**
 * GET /api/home/stats
 * Returns public-facing aggregate stats shown on the landing page.
 * Replace the hardcoded values with real DB queries as needed.
 */
router.get('/stats', async (req, res) => {
  try {
    // TODO: replace with real DB aggregates, e.g.
    // const productCount = await Product.countDocuments();
    // const orderCount   = await Order.countDocuments();

    const stats = {
      totalProducts: 0,   // replace with DB count
      totalOrders: 0,     // replace with DB count
      totalUsers: 0,      // replace with DB count
    };

    res.json({ success: true, data: stats });
  } catch (err) {
    console.error('Home stats error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;