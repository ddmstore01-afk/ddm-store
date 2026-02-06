const express = require('express');
const router = express.Router();
const {
  addToCart,
  getCart,
  removeFromCart,
  updateCartItem,
  clearCart
} = require('../controllers/cartController');
const auth = require('../middleware/auth');

// All cart operations need authentication
router.post('/', auth, addToCart);
router.get('/', auth, getCart);
router.delete('/:productId', auth, removeFromCart);
router.put('/:productId', auth, updateCartItem);
router.delete('/', auth, clearCart);

module.exports = router;
