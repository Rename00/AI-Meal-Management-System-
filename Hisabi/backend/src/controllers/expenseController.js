const Expense = require('../models/Expense');
const Mess = require('../models/Mess');

// Add Expense
const addExpense = async (req, res, next) => {
  try {
    const { messId } = req.params;
    const { category, description, amount, date, vendor, notes, receipt } = req.body;

    const mess = await Mess.findById(messId);
    if (!mess) {
      return res.status(404).json({ success: false, message: 'Mess not found' });
    }

    const expenseDate = new Date(date);
    const month = expenseDate.toISOString().substring(0, 7); // YYYY-MM

    const expense = new Expense({
      mess: messId,
      addedBy: req.user._id,
      category,
      description,
      amount,
      date: expenseDate,
      month,
      vendor,
      notes,
      receipt,
      isApproved: req.user._id.toString() === mess.manager.toString(),
    });

    await expense.save();

    // Update mess stats
    mess.stats.totalExpense += amount;
    await mess.save();

    res.status(201).json({
      success: true,
      message: 'Expense added successfully',
      data: expense,
    });
  } catch (error) {
    next(error);
  }
};

// Get Expenses
const getExpenses = async (req, res, next) => {
  try {
    const { messId } = req.params;
    const { month, category, limit = 50, skip = 0 } = req.query;

    const query = { mess: messId };

    if (month) {
      query.month = month;
    }

    if (category) {
      query.category = category;
    }

    const expenses = await Expense.find(query)
      .populate('addedBy', 'firstName lastName email')
      .sort({ date: -1 })
      .limit(parseInt(limit))
      .skip(parseInt(skip));

    const total = await Expense.countDocuments(query);

    res.status(200).json({
      success: true,
      data: expenses,
      pagination: { total, limit: parseInt(limit), skip: parseInt(skip) },
    });
  } catch (error) {
    next(error);
  }
};

// Get Monthly Expenses Summary
const getMonthlyExpensesSummary = async (req, res, next) => {
  try {
    const { messId } = req.params;
    const { month } = req.query;

    const expenses = await Expense.find({
      mess: messId,
      month,
    });

    const summary = {
      market: 0,
      utilities: 0,
      supplies: 0,
      maintenance: 0,
      staff: 0,
      other: 0,
      total: 0,
    };

    expenses.forEach((expense) => {
      summary[expense.category] += expense.amount;
      summary.total += expense.amount;
    });

    res.status(200).json({
      success: true,
      data: summary,
      expenseCount: expenses.length,
    });
  } catch (error) {
    next(error);
  }
};

// Update Expense
const updateExpense = async (req, res, next) => {
  try {
    const { messId, expenseId } = req.params;
    const { category, description, amount, vendor, notes } = req.body;

    const expense = await Expense.findById(expenseId);
    if (!expense) {
      return res.status(404).json({ success: false, message: 'Expense not found' });
    }

    if (expense.mess.toString() !== messId) {
      return res.status(400).json({ success: false, message: 'Invalid mess' });
    }

    const oldAmount = expense.amount;

    if (category) expense.category = category;
    if (description) expense.description = description;
    if (amount) expense.amount = amount;
    if (vendor) expense.vendor = vendor;
    if (notes) expense.notes = notes;

    await expense.save();

    // Update mess stats
    const mess = await Mess.findById(messId);
    mess.stats.totalExpense = mess.stats.totalExpense - oldAmount + (amount || oldAmount);
    await mess.save();

    res.status(200).json({
      success: true,
      message: 'Expense updated successfully',
      data: expense,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Expense
const deleteExpense = async (req, res, next) => {
  try {
    const { messId, expenseId } = req.params;

    const expense = await Expense.findById(expenseId);
    if (!expense) {
      return res.status(404).json({ success: false, message: 'Expense not found' });
    }

    if (expense.mess.toString() !== messId) {
      return res.status(400).json({ success: false, message: 'Invalid mess' });
    }

    await Expense.deleteOne({ _id: expenseId });

    // Update mess stats
    const mess = await Mess.findById(messId);
    mess.stats.totalExpense -= expense.amount;
    await mess.save();

    res.status(200).json({
      success: true,
      message: 'Expense deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// Approve Expense
const approveExpense = async (req, res, next) => {
  try {
    const { messId, expenseId } = req.params;

    const expense = await Expense.findById(expenseId);
    if (!expense) {
      return res.status(404).json({ success: false, message: 'Expense not found' });
    }

    const mess = await Mess.findById(messId);
    if (mess.manager.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Unauthorized' });
    }

    expense.isApproved = true;
    expense.approvedBy = req.user._id;
    await expense.save();

    res.status(200).json({
      success: true,
      message: 'Expense approved successfully',
      data: expense,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addExpense,
  getExpenses,
  getMonthlyExpensesSummary,
  updateExpense,
  deleteExpense,
  approveExpense,
};
