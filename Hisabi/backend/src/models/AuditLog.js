const mongoose = require('mongoose');

const auditLogSchema = new mongoose.Schema(
  {
    mess: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Mess',
      index: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    action: {
      type: String,
      required: true, // e.g., 'CREATE_MEAL', 'UPDATE_EXPENSE', 'GENERATE_BILL', etc.
      index: true,
    },
    entityType: {
      type: String,
      required: true, // e.g., 'Meal', 'Expense', 'Bill', 'User', etc.
    },
    entityId: mongoose.Schema.Types.ObjectId,
    changes: {
      before: mongoose.Schema.Types.Mixed,
      after: mongoose.Schema.Types.Mixed,
    },
    ipAddress: String,
    userAgent: String,
    status: {
      type: String,
      enum: ['success', 'failed'],
      default: 'success',
    },
    errorMessage: String,
    metadata: mongoose.Schema.Types.Mixed,
  },
  {
    timestamps: true,
    indexes: [
      { user: 1, createdAt: -1 },
      { mess: 1, createdAt: -1 },
      { action: 1 },
      { createdAt: -1 },
    ],
  }
);

module.exports = mongoose.model('AuditLog', auditLogSchema);
