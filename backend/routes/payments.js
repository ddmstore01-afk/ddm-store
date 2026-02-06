const express = require('express');
const router = express.Router();
const {
  processPayment,
  processPostalPayment,
  processCOD,
  getPaymentStatus
} = require('../controllers/paymentController');
const auth = require('../middleware/auth');

// Payment routes
router.post('/card', auth, processPayment);
router.post('/postal', auth, processPostalPayment);
router.post('/cod', auth, processCOD);
router.get('/status/:orderId', auth, getPaymentStatus);

module.exports = router;
