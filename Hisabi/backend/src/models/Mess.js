const mongoose = require('mongoose');
const { MESS_STATUS, SUBSCRIPTION_PLANS } = require('../config/constants');

const messSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Mess name is required'],
      trim: true,
    },
    description: {
      type: String,
      default: null,
    },
    location: {
      address: String,
      city: String,
      country: {
        type: String,
        default: 'Bangladesh',
      },
    },
    manager: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    accountant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    memberCount: {
      type: Number,
      default: 0,
    },
    inviteCode: {
      type: String,
      unique: true,
      required: true,
      index: true,
    },
    mealSubmissionDeadline: {
      type: Number, // Hour in 24-hour format (0-23)
      default: 23, // 11 PM
    },
    mealCutOffTime: {
      type: Number, // Hour in 24-hour format
      default: 6, // 6 AM
    },
    status: {
      type: String,
      enum: Object.values(MESS_STATUS),
      default: MESS_STATUS.ACTIVE,
    },
    subscriptionPlan: {
      type: String,
      enum: Object.values(SUBSCRIPTION_PLANS),
      default: SUBSCRIPTION_PLANS.STARTER,
    },
    subscriptionExpiry: {
      type: Date,
      default: () => new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
    },
    logo: {
      type: String,
      default: null,
    },
    phone: String,
    email: String,
    bankAccount: {
      accountHolder: String,
      accountNumber: String,
      bankName: String,
      branchCode: String,
    },
    settings: {
      allowPartialMeal: {
        type: Boolean,
        default: true,
      },
      mealBreakfast: {
        type: Boolean,
        default: true,
      },
      mealLunch: {
        type: Boolean,
        default: true,
      },
      mealDinner: {
        type: Boolean,
        default: true,
      },
      autoMealClose: {
        type: Boolean,
        default: true,
      },
      autoBillGeneration: {
        type: Boolean,
        default: true,
      },
    },
    stats: {
      totalMeals: {
        type: Number,
        default: 0,
      },
      totalExpense: {
        type: Number,
        default: 0,
      },
      currentMealRate: {
        type: Number,
        default: 0,
      },
      totalRevenue: {
        type: Number,
        default: 0,
      },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    indexes: [
      { manager: 1 },
      { inviteCode: 1 },
      { status: 1 },
      { createdAt: -1 },
    ],
  }
);

// Generate unique invite code
messSchema.pre('save', async function (next) {
  if (!this.inviteCode) {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    const Mess = this.constructor;
    const existing = await Mess.findOne({ inviteCode: code });
    if (existing) {
      return messSchema.pre('save', next).call(this);
    }
    this.inviteCode = code;
  }
  next();
});

module.exports = mongoose.model('Mess', messSchema);
