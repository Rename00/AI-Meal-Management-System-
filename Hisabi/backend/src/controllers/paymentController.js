const Payment = require('../models/Payment');
const Bill = require('../models/Bill');
const Mess = require('../models/Mess');
const { generateTransactionId } = require('../utils/jwt');
const { PAYMENT_STATUS } = require('../config/constants');

// Initiate Payment
const initiatePayment = async (req, res, next) => {
  try {
    const { messId } = req.params;
    const { amount, method, billId, description, phoneNumber } = req.body;

    const mess = await Mess.findById(messId);
    if (!mess) {
      return res.status(404).json({ success: false, message: 'Mess not found' });
    }

    const transactionId = generateTransactionId();

    const payment = new Payment({
      mess: messId,
      member: req.user._id,
      bill: billId || null,
      amount,
      method,
      transactionId,
      status: PAYMENT_STATUS.PENDING,
      description,
      phoneNumber,
    });

    await payment.save();

    // Here, integrate with payment gateway (bKash, Nagad, Stripe)
    // For now, we'll return success
    // In production, you would call the payment gateway API here

    res.status(201).json({
      success: true,
      message: 'Payment initiated successfully',
      data: payment,
      // In production, include payment gateway redirect URL
    });
  } catch (error) {
    next(error);
  }
};

// Handle Payment Webhook
const handlePaymentWebhook = async (req, res, next) => {
  try {
    const { transactionId, status, externalTransactionId, method } = req.body;

    const payment = await Payment.findOne({ transactionId });
    if (!payment) {
      return res.status(404).json({ success: false, message: 'Payment not found' });
    }

    if (status === 'success' || status === 'completed') {
      payment.status = PAYMENT_STATUS.COMPLETED;
      payment.completedAt = new Date();
      payment.externalTransactionId = externalTransactionId;

      // Update bill status if exists
      if (payment.bill) {
        const bill = await Bill.findById(payment.bill);
        bill.paidAmount += payment.amount;
        await bill.save();
      }

      // Update mess stats
      const mess = await Mess.findById(payment.mess);
      mess.stats.totalRevenue += payment.amount;
      await mess.save();
    } else if (status === 'failed') {
      payment.status = PAYMENT_STATUS.FAILED;
      payment.failureReason = req.body.failureReason || 'Payment failed';
    }

    payment.paymentGatewayResponse = req.body;
    await payment.save();

    res.status(200).json({
      success: true,
      message: 'Webhook processed successfully',
    });
  } catch (error) {
    next(error);
  }
};

// Get Payment History
const getPaymentHistory = async (req, res, next) => {
  try {
    const { messId } = req.params;
    const { limit = 20, skip = 0 } = req.query;

    const payments = await Payment.find({
      mess: messId,
      member: req.user._id,
    })
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(parseInt(skip));

    const total = await Payment.countDocuments({
      mess: messId,
      member: req.user._id,
    });

    res.status(200).json({
      success: true,
      data: payments,
      pagination: { total, limit: parseInt(limit), skip: parseInt(skip) },
    });
  } catch (error) {
    next(error);
  }
};

// Get Payment Status
const getPaymentStatus = async (req, res, next) => {
  try {
    const { transactionId } = req.params;

    const payment = await Payment.findOne({ transactionId });
    if (!payment) {
      return res.status(404).json({ success: false, message: 'Payment not found' });
    }

    res.status(200).json({
      success: true,
      data: payment,
    });
  } catch (error) {
    next(error);
  }
};

// Refund Payment
const refundPayment = async (req, res, next) => {
  try {
    const { paymentId } = req.params;
    const { reason } = req.body;

    const payment = await Payment.findById(paymentId);
    if (!payment) {
      return res.status(404).json({ success: false, message: 'Payment not found' });
    }

    if (payment.status !== PAYMENT_STATUS.COMPLETED) {
      return res.status(400).json({ success: false, message: 'Only completed payments can be refunded' });
    }

    payment.status = PAYMENT_STATUS.REFUNDED;
    payment.refundedAmount = payment.amount;
    payment.refundedAt = new Date();
    payment.refundReason = reason;
    await payment.save();

    // Update bill if exists
    if (payment.bill) {
      const bill = await Bill.findById(payment.bill);
      bill.paidAmount -= payment.amount;
      await bill.save();
    }

    res.status(200).json({
      success: true,
      message: 'Payment refunded successfully',
      data: payment,
    });
  } catch (error) {
    next(error);
  }
};

// Get Monthly Payment Summary
const getMonthlyPaymentSummary = async (req, res, next) => {
  try {
    const { messId } = req.params;
    const { month } = req.query;

    const startDate = new Date(month + '-01');
    const endDate = new Date(month + '-31');

    const payments = await Payment.find({
      mess: messId,
      createdAt: { $gte: startDate, $lte: endDate },
      status: PAYMENT_STATUS.COMPLETED,
    });

    const summary = {
      totalPayments: payments.length,
      totalAmount: payments.reduce((sum, p) => sum + p.amount, 0),
      byMethod: {},
    };

    payments.forEach((payment) => {
      if (!summary.byMethod[payment.method]) {
        summary.byMethod[payment.method] = 0;
      }
      summary.byMethod[payment.method] += payment.amount;
    });

    res.status(200).json({
      success: true,
      data: summary,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  initiatePayment,
  handlePaymentWebhook,
  getPaymentHistory,
  getPaymentStatus,
  refundPayment,
  getMonthlyPaymentSummary,
};
