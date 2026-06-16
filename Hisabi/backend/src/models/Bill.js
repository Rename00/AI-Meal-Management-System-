const mongoose = require('mongoose');
const { BILL_STATUS } = require('../config/constants');

const billSchema = new mongoose.Schema(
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
    month: {
      type: String, // YYYY-MM format
      required: true,
      index: true,
    },
    year: {
      type: Number,
      required: true,
    },
    billNumber: {
      type: String,
      unique: true,
      sparse: true,
    },
    totalMeals: {
      type: Number,
      required: true,
      default: 0,
    },
    mealBreakfast: {
      type: Number,
      default: 0,
    },
    mealLunch: {
      type: Number,
      default: 0,
    },
    mealDinner: {
      type: Number,
      default: 0,
    },
    mealRate: {
      type: Number,
      required: true,
      default: 0,
    },
    totalAmount: {
      type: Number,
      required: true,
      default: 0,
    },
    discount: {
      type: Number,
      default: 0,
    },
    adjustments: {
      type: Number,
      default: 0,
    },
    finalAmount: {
      type: Number,
      required: true,
      default: 0,
    },
    paidAmount: {
      type: Number,
      default: 0,
    },
    dueAmount: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: Object.values(BILL_STATUS),
      default: BILL_STATUS.GENERATED,
      index: true,
    },
    generatedAt: {
      type: Date,
      default: Date.now,
    },
    dueDate: {
      type: Date,
      default: () => new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days
    },
    sentAt: Date,
    paidAt: Date,
    notes: String,
    breakdown: {
      marketCost: Number,
      utilities: Number,
      supplies: Number,
      maintenance: Number,
      staff: Number,
    },
  },
  {
    timestamps: true,
    indexes: [
      { mess: 1, month: -1 },
      { member: 1, month: -1 },
      { status: 1 },
      { dueDate: 1 },
    ],
  }
);

// Auto-calculate final amount and due amount
billSchema.pre('save', function (next) {
  this.totalAmount = this.totalMeals * this.mealRate;
  this.finalAmount = this.totalAmount - this.discount + this.adjustments;
  this.dueAmount = this.finalAmount - this.paidAmount;

  if (this.dueAmount <= 0) {
    this.status = BILL_STATUS.PAID;
  }

  next();
});

module.exports = mongoose.model('Bill', billSchema);
