const express = require('express');
const User = require('../models/User');
const auth = require('../middleware/auth');
const router = express.Router();

router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).populate('cart.book');
    res.json(user.cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const { bookId, quantity } = req.body;
    const user = await User.findById(req.userId);
    
    if (user.role === 'admin') {
      return res.status(403).json({ message: 'Admins cannot purchase books' });
    }

    const existingItem = user.cart.find(item => item.book.toString() === bookId);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      user.cart.push({ book: bookId, quantity });
    }

    await user.save();
    await user.populate('cart.book');
    res.json(user.cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.delete('/:bookId', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    user.cart = user.cart.filter(item => item.book.toString() !== req.params.bookId);
    await user.save();
    res.json(user.cart);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
