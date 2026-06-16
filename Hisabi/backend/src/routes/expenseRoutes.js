const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const expenseController = require('../controllers/expenseController');
const { USER_ROLES } = require('../config/constants');

// Add expense
router.post('/:messId', authenticate, expenseController.addExpense);

// Get expenses
router.get('/:messId', authenticate, expenseController.getExpenses);

// Get monthly summary
router.get('/:messId/summary', authenticate, expenseController.getMonthlyExpensesSummary);

// Update expense
router.put('/:messId/:expenseId', authenticate, expenseController.updateExpense);

// Delete expense
router.delete('/:messId/:expenseId', authenticate, expenseController.deleteExpense);

// Approve expense (manager only)
router.patch('/:messId/:expenseId/approve', authenticate, expenseController.approveExpense);

module.exports = router;
