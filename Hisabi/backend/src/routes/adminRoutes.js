const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const adminController = require('../controllers/adminController');
const { USER_ROLES } = require('../config/constants');

// All admin routes require admin or super_admin role
router.use(authenticate, authorize(USER_ROLES.ADMIN, USER_ROLES.SUPER_ADMIN));

// Dashboard
router.get('/dashboard/stats', adminController.getDashboardStats);
router.get('/dashboard/revenue', adminController.getRevenueAnalytics);
router.get('/dashboard/users-analytics', adminController.getUserAnalytics);

// Users Management
router.get('/users', adminController.getAllUsers);
router.patch('/users/:userId/deactivate', adminController.deactivateUser);

// Messes Management
router.get('/messes', adminController.getAllMesses);
router.patch('/messes/:messId/suspend', adminController.suspendMess);

// Approvals
router.get('/approvals/pending', adminController.getPendingApprovals);

// Support
router.get('/support/tickets', adminController.getSupportTickets);

module.exports = router;
