const Order = require('../models/Order');
const Cart = require('../models/Cart');

// Create Order
exports.createOrder = async (req, res) => {
  try {
    const { paymentMethod, shippingAddress } = req.body;

    const cart = await Cart.findOne({ user: req.userId }).populate('items.product');

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: '❌ Cart is empty' });
    }

    const order = await Order.create({
      user: req.userId,
      items: cart.items,
      totalAmount: cart.totalPrice,
      paymentMethod,
      shippingAddress
    });

    // Clear cart
    await Cart.findOneAndUpdate(
      { user: req.userId },
      { items: [], totalPrice: 0 }
    );

    res.status(201).json({
      message: '✅ Order created successfully',
      order
    });
  } catch (error) {
    res.status(500).json({ message: '❌ Error creating order', error: error.message });
  }
};

// Get User Orders
exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.userId })
      .populate('items.product')
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: '❌ Error fetching orders', error: error.message });
  }
};

// Get Single Order
exports.getOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('items.product');

    if (!order) {
      return res.status(404).json({ message: '❌ Order not found' });
    }

    if (order.user.toString() !== req.userId) {
      return res.status(403).json({ message: '❌ Not authorized to view this order' });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: '❌ Error fetching order', error: error.message });
  }
};

// Update Order Status
exports.updateOrderStatus = async (req, res) => {
  try {
    const { orderStatus } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { orderStatus, updatedAt: Date.now() },
      { new: true }
    );

    res.json({
      message: '✅ Order status updated',
      order
    });
  } catch (error) {
    res.status(500).json({ message: '❌ Error updating order', error: error.message });
  }
};
