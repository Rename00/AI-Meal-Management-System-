const mongoose = require('mongoose');

const mealSchema = new mongoose.Schema(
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
    date: {
      type: Date,
      required: true,
      index: true,
    },
    breakfast: {
      submitted: {
        type: Boolean,
        default: false,
      },
      count: {
        type: Number,
        enum: [0, 0.5, 1],
        default: 0,
      },
      submittedAt: Date,
      value: {
        type: Number,
        default: 0.5,
      },
    },
    lunch: {
      submitted: {
        type: Boolean,
        default: false,
      },
      count: {
        type: Number,
        enum: [0, 0.5, 1],
        default: 0,
      },
      submittedAt: Date,
      value: {
        type: Number,
        default: 1,
      },
    },
    dinner: {
      submitted: {
        type: Boolean,
        default: false,
      },
      count: {
        type: Number,
        enum: [0, 0.5, 1],
        default: 0,
      },
      submittedAt: Date,
      value: {
        type: Number,
        default: 1,
      },
    },
    totalMealCount: {
      type: Number,
      default: 0,
    },
    submittedAt: {
      type: Date,
      default: Date.now,
    },
    status: {
      type: String,
      enum: ['submitted', 'modified', 'cancelled'],
      default: 'submitted',
    },
    notes: String,
  },
  {
    timestamps: true,
    indexes: [
      { mess: 1, date: -1 },
      { member: 1, date: -1 },
      { date: -1 },
    ],
  }
);

// Calculate total meal count
mealSchema.pre('save', function (next) {
  this.totalMealCount = (this.breakfast.count || 0) + (this.lunch.count || 0) + (this.dinner.count || 0);
  next();
});

module.exports = mongoose.model('Meal', mealSchema);
