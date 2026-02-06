const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const Order = require('../models/Order');

// Process Payment with Stripe (Card)
exports.processPayment = async (req, res) => {
  try {
    const { orderId, token } = req.body;

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({ message: '❌ Order not found' });
    }

    if (order.paymentStatus !== 'pending') {
      return res.status(400).json({ message: '❌ Order already paid' });
    }

    try {
      const charge = await stripe.charges.create({
        amount: Math.round(order.totalAmount * 100), // Convert to cents
        currency: 'dzd', // Algerian Dinar
        source: token,
        description: `Order ${order.orderNumber}`
      });

      order.paymentStatus = 'completed';
      order.orderStatus = 'processing';
      await order.save();

      res.json({
        message: '✅ Payment successful',
        orderId: order._id,
        chargeId: charge.id
      });
    } catch (error) {
      order.paymentStatus = 'failed';
      await order.save();

      res.status(400).json({
        message: '❌ Payment failed',
        error: error.message
      });
    }
  } catch (error) {
    res.status(500).json({ message: '❌ Error processing payment', error: error.message });
  }
};

// Postal Payment (Bpost Algeria) - Mark as Pending
exports.processPostalPayment = async (req, res) => {
  try {
    const { orderId } = req.body;

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({ message: '❌ Order not found' });
    }

    order.paymentStatus = 'pending';
    order.orderStatus = 'processing';
    await order.save();

    res.json({
      message: '✅ Postal payment registered - Payment awaiting via postal',
      orderId: order._id,
      orderNumber: order.orderNumber,
      instructions: 'You will receive payment instructions via email'
    });
  } catch (error) {
    res.status(500).json({ message: '❌ Error processing postal payment', error: error.message });
  }
};

// Cash on Delivery (COD)
exports.processCOD = async (req, res) => {
  try {
    const { orderId } = req.body;

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({ message: '❌ Order not found' });
    }

    order.paymentStatus = 'pending';
    order.orderStatus = 'pending';
    await order.save();

    res.json({
      message: '✅ Cash on delivery confirmed',
      orderId: order._id,
      orderNumber: order.orderNumber,
      instructions: 'You will pay upon delivery'
    });
  } catch (error) {
    res.status(500).json({ message: '❌ Error processing COD', error: error.message });
  }
};

// Get Payment Status
exports.getPaymentStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.orderId);

    if (!order) {
      return res.status(404).json({ message: '❌ Order not found' });
    }

    res.json({
      orderId: order._id,
      orderNumber: order.orderNumber,
      paymentStatus: order.paymentStatus,
      totalAmount: order.totalAmount,
      paymentMethod: order.paymentMethod
    });
  } catch (error) {
    res.status(500).json({ message: '❌ Error fetching payment status', error: error.message });
  }
};
