const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const paymentController = require('../controllers/paymentController');

// Initiate payment
router.post('/:messId/initiate', authenticate, paymentController.initiatePayment);

// Payment webhook (public - should be protected with signature verification)
router.post('/webhook/process', paymentController.handlePaymentWebhook);

// Get payment history
router.get('/:messId/history', authenticate, paymentController.getPaymentHistory);

// Get payment status
router.get('/status/:transactionId', paymentController.getPaymentStatus);

// Refund payment
router.post('/:paymentId/refund', authenticate, paymentController.refundPayment);

// Get monthly summary
router.get('/:messId/summary', authenticate, paymentController.getMonthlyPaymentSummary);

module.exports = router;
