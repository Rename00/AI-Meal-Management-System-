const User = require('../models/User');
const Mess = require('../models/Mess');
const Bill = require('../models/Bill');
const Payment = require('../models/Payment');
const Meal = require('../models/Meal');
const Expense = require('../models/Expense');
const Notification = require('../models/Notification');
const { USER_ROLES, PAYMENT_STATUS, BILL_STATUS } = require('../config/constants');

// Get Dashboard Stats
const getDashboardStats = async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalMesses = await Mess.countDocuments();
    const totalMembers = await User.countDocuments({ role: USER_ROLES.MEMBER });

    const completedPayments = await Payment.countDocuments({ status: PAYMENT_STATUS.COMPLETED });
    const totalRevenue = await Payment.aggregate([
      { $match: { status: PAYMENT_STATUS.COMPLETED } },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]);

    const activeSubscriptions = await Mess.countDocuments({ 'subscriptionExpiry': { $gt: new Date() } });

    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        totalMesses,
        totalMembers,
        completedPayments,
        totalRevenue: totalRevenue[0]?.total || 0,
        activeSubscriptions,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get Admin Revenue Dashboard
const getRevenueAnalytics = async (req, res, next) => {
  try {
    const { months = 6 } = req.query;

    const monthsData = [];
    for (let i = months - 1; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const month = date.toISOString().substring(0, 7);

      const payments = await Payment.aggregate([
        {
          $match: {
            status: PAYMENT_STATUS.COMPLETED,
            createdAt: {
              $gte: new Date(month + '-01'),
              $lte: new Date(month + '-31'),
            },
          },
        },
        {
          $group: {
            _id: null,
            total: { $sum: '$amount' },
            count: { $sum: 1 },
          },
        },
      ]);

      monthsData.push({
        month,
        revenue: payments[0]?.total || 0,
        transactions: payments[0]?.count || 0,
      });
    }

    res.status(200).json({
      success: true,
      data: monthsData,
    });
  } catch (error) {
    next(error);
  }
};

// Get User Analytics
const getUserAnalytics = async (req, res, next) => {
  try {
    const roleDistribution = await User.aggregate([
      { $group: { _id: '$role', count: { $sum: 1 } } },
    ]);

    const registrationsThisMonth = await User.countDocuments({
      createdAt: {
        $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
      },
    });

    const activeUsers = await User.countDocuments({
      lastLogin: {
        $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      },
    });

    res.status(200).json({
      success: true,
      data: {
        roleDistribution,
        registrationsThisMonth,
        activeUsers,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get All Users (Super Admin)
const getAllUsers = async (req, res, next) => {
  try {
    const { role, search, limit = 20, skip = 0 } = req.query;

    const query = {};
    if (role) query.role = role;
    if (search) {
      query.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
      ];
    }

    const users = await User.find(query)
      .limit(parseInt(limit))
      .skip(parseInt(skip))
      .sort({ createdAt: -1 });

    const total = await User.countDocuments(query);

    res.status(200).json({
      success: true,
      data: users,
      pagination: { total, limit: parseInt(limit), skip: parseInt(skip) },
    });
  } catch (error) {
    next(error);
  }
};

// Get All Messes (Super Admin)
const getAllMesses = async (req, res, next) => {
  try {
    const { status, search, limit = 20, skip = 0 } = req.query;

    const query = {};
    if (status) query.status = status;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const messes = await Mess.find(query)
      .populate('manager', 'firstName lastName email')
      .limit(parseInt(limit))
      .skip(parseInt(skip))
      .sort({ createdAt: -1 });

    const total = await Mess.countDocuments(query);

    res.status(200).json({
      success: true,
      data: messes,
      pagination: { total, limit: parseInt(limit), skip: parseInt(skip) },
    });
  } catch (error) {
    next(error);
  }
};

// Deactivate User
const deactivateUser = async (req, res, next) => {
  try {
    const { userId } = req.params;

    const user = await User.findByIdAndUpdate(userId, { isActive: false }, { new: true });

    res.status(200).json({
      success: true,
      message: 'User deactivated successfully',
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

// Suspend Mess
const suspendMess = async (req, res, next) => {
  try {
    const { messId } = req.params;
    const { reason } = req.body;

    const mess = await Mess.findByIdAndUpdate(
      messId,
      { status: 'suspended', isActive: false },
      { new: true }
    );

    // TODO: Send notification to manager

    res.status(200).json({
      success: true,
      message: 'Mess suspended successfully',
      data: mess,
    });
  } catch (error) {
    next(error);
  }
};

// Get Pending Approvals
const getPendingApprovals = async (req, res, next) => {
  try {
    const pendingExpenses = await Expense.find({ isApproved: false })
      .populate('mess', 'name')
      .populate('addedBy', 'firstName lastName')
      .limit(50);

    res.status(200).json({
      success: true,
      data: {
        pendingExpenses,
        count: pendingExpenses.length,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get Support Tickets (placeholder)
const getSupportTickets = async (req, res, next) => {
  try {
    const { status = 'open', limit = 20, skip = 0 } = req.query;

    // Placeholder - implement full support ticket model later
    res.status(200).json({
      success: true,
      data: [],
      pagination: { total: 0, limit: parseInt(limit), skip: parseInt(skip) },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardStats,
  getRevenueAnalytics,
  getUserAnalytics,
  getAllUsers,
  getAllMesses,
  deactivateUser,
  suspendMess,
  getPendingApprovals,
  getSupportTickets,
};
