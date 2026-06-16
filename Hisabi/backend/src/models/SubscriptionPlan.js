const mongoose = require('mongoose');
const { SUBSCRIPTION_PLANS, PLAN_PRICING } = require('../config/constants');

const subscriptionPlanSchema = new mongoose.Schema(
  {
    mess: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Mess',
      required: true,
      unique: true,
      index: true,
    },
    plan: {
      type: String,
      enum: Object.values(SUBSCRIPTION_PLANS),
      required: true,
    },
    monthlyPrice: {
      type: Number,
      required: true,
    },
    maxMembers: {
      type: Number,
      required: true,
    },
    startDate: {
      type: Date,
      required: true,
      default: Date.now,
    },
    endDate: {
      type: Date,
      required: true,
    },
    autoRenew: {
      type: Boolean,
      default: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    paymentStatus: {
      type: String,
      enum: ['paid', 'pending', 'overdue'],
      default: 'pending',
    },
    features: [String],
    customizations: {
      logoUrl: String,
      brandColor: String,
      customDomain: String,
      apiAccessLimit: Number,
    },
  },
  {
    timestamps: true,
    indexes: [
      { mess: 1 },
      { endDate: 1 },
      { isActive: 1 },
    ],
  }
);

module.exports = mongoose.model('SubscriptionPlan', subscriptionPlanSchema);
