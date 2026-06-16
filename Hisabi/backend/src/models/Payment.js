const mongoose = require('mongoose');
const { PAYMENT_STATUS, PAYMENT_METHODS } = require('../config/constants');

const paymentSchema = new mongoose.Schema(
  {
    mess: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Mess',
      required: true,
      index: true,
    },
    member: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    bill: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Bill',
      default: null,
    },
    amount: {
      type: Number,
      required: [true, 'Payment amount is required'],
      min: 0,
    },
    method: {
      type: String,
      enum: Object.values(PAYMENT_METHODS),
      required: true,
    },
    status: {
      type: String,
      enum: Object.values(PAYMENT_STATUS),
      default: PAYMENT_STATUS.PENDING,
      index: true,
    },
    transactionId: {
      type: String,
      unique: true,
      sparse: true,
      index: true,
    },
    externalTransactionId: String, // From payment gateway
    paymentGatewayResponse: mongoose.Schema.Types.Mixed,
    currency: {
      type: String,
      default: 'BDT',
    },
    description: String,
    phoneNumber: String,
    notes: String,
    initiatedAt: {
      type: Date,
      default: Date.now,
    },
    completedAt: Date,
    failureReason: String,
    refundedAmount: {
      type: Number,
      default: 0,
    },
    refundedAt: Date,
    refundReason: String,
  },
  {
    timestamps: true,
    indexes: [
      { mess: 1, createdAt: -1 },
      { member: 1, createdAt: -1 },
      { transactionId: 1 },
      { status: 1 },
      { bill: 1 },
    ],
  }
);

module.exports = mongoose.model('Payment', paymentSchema);
