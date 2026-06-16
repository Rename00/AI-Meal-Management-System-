const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema(
  {
    mess: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Mess',
      required: true,
      index: true,
    },
    addedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    category: {
      type: String,
      enum: ['market', 'utilities', 'supplies', 'maintenance', 'staff', 'other'],
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    amount: {
      type: Number,
      required: [true, 'Expense amount is required'],
      min: 0,
    },
    date: {
      type: Date,
      required: true,
      default: Date.now,
      index: true,
    },
    month: {
      type: String, // YYYY-MM format
      required: true,
      index: true,
    },
    receipt: {
      type: String, // URL to receipt image
      default: null,
    },
    notes: String,
    vendor: String,
    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    isApproved: {
      type: Boolean,
      default: false,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    indexes: [
      { mess: 1, month: -1 },
      { mess: 1, date: -1 },
      { category: 1 },
      { date: -1 },
    ],
  }
);

module.exports = mongoose.model('Expense', expenseSchema);
