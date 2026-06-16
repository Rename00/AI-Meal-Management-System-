const Bill = require('../models/Bill');
const Meal = require('../models/Meal');
const Expense = require('../models/Expense');
const Mess = require('../models/Mess');

// Generate Monthly Bills
const generateMonthlyBills = async (req, res, next) => {
  try {
    const { messId } = req.params;
    const { month } = req.body; // YYYY-MM format

    const mess = await Mess.findById(messId);
    if (!mess) {
      return res.status(404).json({ success: false, message: 'Mess not found' });
    }

    // Get all meals for the month
    const meals = await Meal.find({
      mess: messId,
      date: {
        $gte: new Date(month + '-01'),
        $lte: new Date(month + '-31'),
      },
    });

    // Group meals by member
    const mealsByMember = {};
    meals.forEach((meal) => {
      const memberId = meal.member.toString();
      if (!mealsByMember[memberId]) {
        mealsByMember[memberId] = {
          breakfast: 0,
          lunch: 0,
          dinner: 0,
          total: 0,
        };
      }
      mealsByMember[memberId].breakfast += meal.breakfast.count || 0;
      mealsByMember[memberId].lunch += meal.lunch.count || 0;
      mealsByMember[memberId].dinner += meal.dinner.count || 0;
      mealsByMember[memberId].total += meal.totalMealCount || 0;
    });

    // Calculate meal rate
    const expenses = await Expense.find({
      mess: messId,
      month,
      isApproved: true,
    });

    const totalExpense = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const totalMeals = Object.values(mealsByMember).reduce((sum, m) => sum + m.total, 0) || 1;
    const mealRate = totalMeals > 0 ? totalExpense / totalMeals : 0;

    // Create bills for each member
    const bills = [];
    const year = parseInt(month.split('-')[0]);

    for (const memberId in mealsByMember) {
      const memberMeals = mealsByMember[memberId];

      let bill = await Bill.findOne({
        mess: messId,
        member: memberId,
        month,
      });

      if (!bill) {
        bill = new Bill({
          mess: messId,
          member: memberId,
          month,
          year,
          billNumber: `BILL-${messId.toString().slice(-6)}-${month}-${memberId.toString().slice(-4)}`,
        });
      }

      bill.mealBreakfast = memberMeals.breakfast;
      bill.mealLunch = memberMeals.lunch;
      bill.mealDinner = memberMeals.dinner;
      bill.totalMeals = memberMeals.total;
      bill.mealRate = mealRate;

      bill.breakdown = {};
      expenses.forEach((exp) => {
        bill.breakdown[exp.category] = (bill.breakdown[exp.category] || 0) + exp.amount;
      });

      await bill.save();
      bills.push(bill);
    }

    // Update mess stats
    mess.stats.totalMeals = totalMeals;
    mess.stats.currentMealRate = mealRate;
    await mess.save();

    res.status(200).json({
      success: true,
      message: 'Bills generated successfully',
      data: {
        bills,
        summary: {
          totalBills: bills.length,
          totalMeals,
          mealRate,
          totalExpense,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get Current Bill
const getCurrentBill = async (req, res, next) => {
  try {
    const { messId } = req.params;

    const currentMonth = new Date().toISOString().substring(0, 7);

    const bill = await Bill.findOne({
      mess: messId,
      member: req.user._id,
      month: currentMonth,
    });

    if (!bill) {
      return res.status(404).json({
        success: false,
        message: 'No bill found for current month',
      });
    }

    res.status(200).json({
      success: true,
      data: bill,
    });
  } catch (error) {
    next(error);
  }
};

// Get Bill History
const getBillHistory = async (req, res, next) => {
  try {
    const { messId } = req.params;
    const { limit = 12, skip = 0 } = req.query;

    const bills = await Bill.find({
      mess: messId,
      member: req.user._id,
    })
      .sort({ month: -1 })
      .limit(parseInt(limit))
      .skip(parseInt(skip));

    const total = await Bill.countDocuments({
      mess: messId,
      member: req.user._id,
    });

    res.status(200).json({
      success: true,
      data: bills,
      pagination: { total, limit: parseInt(limit), skip: parseInt(skip) },
    });
  } catch (error) {
    next(error);
  }
};

// Get Mess Bills for Month
const getMessBillsForMonth = async (req, res, next) => {
  try {
    const { messId } = req.params;
    const { month } = req.query;

    const bills = await Bill.find({
      mess: messId,
      month,
    }).populate('member', 'firstName lastName email phone');

    const summary = {
      totalBills: bills.length,
      totalAmount: bills.reduce((sum, b) => sum + b.finalAmount, 0),
      totalPaid: bills.reduce((sum, b) => sum + b.paidAmount, 0),
      totalDue: bills.reduce((sum, b) => sum + b.dueAmount, 0),
    };

    res.status(200).json({
      success: true,
      data: { bills, summary },
    });
  } catch (error) {
    next(error);
  }
};

// Update Bill
const updateBill = async (req, res, next) => {
  try {
    const { messId, billId } = req.params;
    const { discount, adjustments } = req.body;

    const bill = await Bill.findById(billId);
    if (!bill) {
      return res.status(404).json({ success: false, message: 'Bill not found' });
    }

    if (discount !== undefined) bill.discount = discount;
    if (adjustments !== undefined) bill.adjustments = adjustments;

    await bill.save();

    res.status(200).json({
      success: true,
      message: 'Bill updated successfully',
      data: bill,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  generateMonthlyBills,
  getCurrentBill,
  getBillHistory,
  getMessBillsForMonth,
  updateBill,
};
