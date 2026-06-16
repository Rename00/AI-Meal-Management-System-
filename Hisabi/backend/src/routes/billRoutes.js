const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const billController = require('../controllers/billController');
const { USER_ROLES } = require('../config/constants');

// Generate monthly bills (manager only)
router.post('/:messId/generate', authenticate, authorize(USER_ROLES.MANAGER), billController.generateMonthlyBills);

// Get current bill
router.get('/:messId/current', authenticate, billController.getCurrentBill);

// Get bill history
router.get('/:messId/history', authenticate, billController.getBillHistory);

// Get all bills for month (manager only)
router.get('/:messId/month', authenticate, authorize(USER_ROLES.MANAGER), billController.getMessBillsForMonth);

// Update bill
router.put('/:messId/:billId', authenticate, authorize(USER_ROLES.MANAGER), billController.updateBill);

module.exports = router;
