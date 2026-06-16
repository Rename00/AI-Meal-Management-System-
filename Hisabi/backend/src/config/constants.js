// User Roles
const USER_ROLES = {
  MEMBER: 'member',
  MANAGER: 'manager',
  ACCOUNTANT: 'accountant',
  ADMIN: 'admin',
  SUPER_ADMIN: 'super_admin',
};

// Mess Status
const MESS_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  SUSPENDED: 'suspended',
};

// Meal Types
const MEAL_TYPES = {
  BREAKFAST: 'breakfast',
  LUNCH: 'lunch',
  DINNER: 'dinner',
};

// Meal Values
const MEAL_VALUES = {
  BREAKFAST: 0.5,
  LUNCH: 1,
  DINNER: 1,
};

// Payment Status
const PAYMENT_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  COMPLETED: 'completed',
  FAILED: 'failed',
  REFUNDED: 'refunded',
};

// Payment Methods
const PAYMENT_METHODS = {
  BKASH: 'bkash',
  NAGAD: 'nagad',
  STRIPE: 'stripe',
  CASH: 'cash',
};

// Bill Status
const BILL_STATUS = {
  GENERATED: 'generated',
  SENT: 'sent',
  PARTIALLY_PAID: 'partially_paid',
  PAID: 'paid',
  OVERDUE: 'overdue',
};

// Subscription Plans
const SUBSCRIPTION_PLANS = {
  STARTER: 'starter',
  GROWTH: 'growth',
  ENTERPRISE: 'enterprise',
};

// Plan Features
const PLAN_PRICING = {
  starter: {
    name: 'Starter',
    monthlyPrice: 500, // BDT
    members: 50,
    features: ['Basic meal tracking', 'Manual billing'],
  },
  growth: {
    name: 'Growth',
    monthlyPrice: 1500,
    members: 200,
    features: ['Auto meal tracking', 'Auto billing', 'Analytics', 'Notifications'],
  },
  enterprise: {
    name: 'Enterprise',
    monthlyPrice: 5000,
    members: 1000,
    features: ['Everything in Growth', 'Custom branding', 'API access', 'Priority support'],
  },
};

// Notification Types
const NOTIFICATION_TYPES = {
  MEAL_REMINDER: 'meal_reminder',
  PAYMENT_REMINDER: 'payment_reminder',
  BILL_GENERATED: 'bill_generated',
  PAYMENT_SUCCESS: 'payment_success',
  MEMBER_JOINED: 'member_joined',
  MEMBER_LEFT: 'member_left',
  EXPENSE_ADDED: 'expense_added',
  NOTICE: 'notice',
};

module.exports = {
  USER_ROLES,
  MESS_STATUS,
  MEAL_TYPES,
  MEAL_VALUES,
  PAYMENT_STATUS,
  PAYMENT_METHODS,
  BILL_STATUS,
  SUBSCRIPTION_PLANS,
  PLAN_PRICING,
  NOTIFICATION_TYPES,
};
