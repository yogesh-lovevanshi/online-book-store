const express = require('express');
const Order = require('../models/Order');
const User = require('../models/User');
const auth = require('../middleware/auth');
const router = express.Router();

router.post('/checkout', auth, async (req, res) => {
  try {
    const { shippingAddress } = req.body;
    const user = await User.findById(req.userId).populate('cart.book');
    
    if (user.role === 'admin') {
      return res.status(403).json({ message: 'Admins cannot purchase books' });
    }
    
    if (!user.cart.length) return res.status(400).json({ message: 'Cart is empty' });

    const items = user.cart.map(item => ({
      book: item.book._id,
      quantity: item.quantity,
      price: item.book.price
    }));

    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const order = new Order({ user: req.userId, items, total, shippingAddress });
    await order.save();

    user.cart = [];
    await user.save();

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/my-orders', auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.userId }).populate('items.book').sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const orders = await Order.find().populate('user items.book').sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
