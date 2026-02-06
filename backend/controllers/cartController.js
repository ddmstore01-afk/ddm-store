const Cart = require('../models/Cart');
const Product = require('../models/Product');

// Add to Cart
exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: '❌ Product not found' });
    }

    if (product.stock < quantity) {
      return res.status(400).json({ message: '❌ Not enough stock' });
    }

    let cart = await Cart.findOne({ user: req.userId });

    if (!cart) {
      cart = await Cart.create({
        user: req.userId,
        items: [{
          product: productId,
          quantity,
          price: product.price
        }],
        totalPrice: product.price * quantity
      });
    } else {
      const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);

      if (itemIndex > -1) {
        cart.items[itemIndex].quantity += quantity;
      } else {
        cart.items.push({
          product: productId,
          quantity,
          price: product.price
        });
      }

      cart.totalPrice = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      await cart.save();
    }

    res.json({
      message: '✅ Added to cart',
      cart
    });
  } catch (error) {
    res.status(500).json({ message: '❌ Error adding to cart', error: error.message });
  }
};

// Get Cart
exports.getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.userId }).populate('items.product');

    if (!cart) {
      return res.json({
        items: [],
        totalPrice: 0
      });
    }

    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: '❌ Error fetching cart', error: error.message });
  }
};

// Remove from Cart
exports.removeFromCart = async (req, res) => {
  try {
    const { productId } = req.params;

    const cart = await Cart.findOne({ user: req.userId });

    if (!cart) {
      return res.status(404).json({ message: '❌ Cart not found' });
    }

    cart.items = cart.items.filter(item => item.product.toString() !== productId);
    cart.totalPrice = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    await cart.save();

    res.json({
      message: '✅ Item removed from cart',
      cart
    });
  } catch (error) {
    res.status(500).json({ message: '❌ Error removing from cart', error: error.message });
  }
};

// Update Cart Item Quantity
exports.updateCartItem = async (req, res) => {
  try {
    const { productId } = req.params;
    const { quantity } = req.body;

    if (quantity < 1) {
      return res.status(400).json({ message: '❌ Quantity must be at least 1' });
    }

    const cart = await Cart.findOne({ user: req.userId });

    if (!cart) {
      return res.status(404).json({ message: '❌ Cart not found' });
    }

    const item = cart.items.find(item => item.product.toString() === productId);

    if (!item) {
      return res.status(404).json({ message: '❌ Item not in cart' });
    }

    item.quantity = quantity;
    cart.totalPrice = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    await cart.save();

    res.json({
      message: '✅ Cart updated',
      cart
    });
  } catch (error) {
    res.status(500).json({ message: '❌ Error updating cart', error: error.message });
  }
};

// Clear Cart
exports.clearCart = async (req, res) => {
  try {
    await Cart.findOneAndUpdate(
      { user: req.userId },
      { items: [], totalPrice: 0 }
    );

    res.json({ message: '✅ Cart cleared' });
  } catch (error) {
    res.status(500).json({ message: '❌ Error clearing cart', error: error.message });
  }
};
