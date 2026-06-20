const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add product name'],
    trim: true
  },
  type: {
    type: String,
    required: [true, 'Please add product type'],
    enum: ['milk', 'curd', 'ghee']
  },
  price: {
    type: Number,
    required: [true, 'Please add price']
  },
  quantity: {
    type: String, // e.g. "1 Litre", "500g"
    required: [true, 'Please add quantity unit']
  },
  stock: {
    type: Number,
    required: [true, 'Please add stock level'],
    default: 0
  },
  image: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Product', productSchema);
