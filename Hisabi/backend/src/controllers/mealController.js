const Meal = require('../models/Meal');
const Mess = require('../models/Mess');

// Submit Meal
const submitMeal = async (req, res, next) => {
  try {
    const { messId } = req.params;
    const { date, breakfast, lunch, dinner, notes } = req.body;

    const mess = await Mess.findById(messId);
    if (!mess) {
      return res.status(404).json({ success: false, message: 'Mess not found' });
    }

    const mealDate = new Date(date);
    mealDate.setHours(0, 0, 0, 0);

    let meal = await Meal.findOne({
      mess: messId,
      member: req.user._id,
      date: mealDate,
    });

    if (!meal) {
      meal = new Meal({
        mess: messId,
        member: req.user._id,
        date: mealDate,
        notes,
      });
    }

    if (breakfast !== undefined && mess.settings.mealBreakfast) {
      meal.breakfast.count = breakfast;
      meal.breakfast.submitted = true;
      meal.breakfast.submittedAt = new Date();
    }

    if (lunch !== undefined && mess.settings.mealLunch) {
      meal.lunch.count = lunch;
      meal.lunch.submitted = true;
      meal.lunch.submittedAt = new Date();
    }

    if (dinner !== undefined && mess.settings.mealDinner) {
      meal.dinner.count = dinner;
      meal.dinner.submitted = true;
      meal.dinner.submittedAt = new Date();
    }

    meal.submittedAt = new Date();
    await meal.save();

    res.status(200).json({
      success: true,
      message: 'Meal submitted successfully',
      data: meal,
    });
  } catch (error) {
    next(error);
  }
};

// Get Meal History
const getMealHistory = async (req, res, next) => {
  try {
    const { messId } = req.params;
    const { startDate, endDate, limit = 30, skip = 0 } = req.query;

    const query = {
      mess: messId,
      member: req.user._id,
    };

    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    }

    const meals = await Meal.find(query)
      .sort({ date: -1 })
      .limit(parseInt(limit))
      .skip(parseInt(skip));

    const total = await Meal.countDocuments(query);

    res.status(200).json({
      success: true,
      data: meals,
      pagination: { total, limit: parseInt(limit), skip: parseInt(skip) },
    });
  } catch (error) {
    next(error);
  }
};

// Get Daily Meals for Mess
const getDailyMessMeals = async (req, res, next) => {
  try {
    const { messId } = req.params;
    const { date } = req.query;

    const mealDate = new Date(date || new Date());
    mealDate.setHours(0, 0, 0, 0);

    const meals = await Meal.find({
      mess: messId,
      date: mealDate,
    }).populate('member', 'firstName lastName email phone');

    const summary = {
      totalMembers: meals.length,
      totalBreakfast: meals.reduce((sum, m) => sum + (m.breakfast.count || 0), 0),
      totalLunch: meals.reduce((sum, m) => sum + (m.lunch.count || 0), 0),
      totalDinner: meals.reduce((sum, m) => sum + (m.dinner.count || 0), 0),
      totalMeals: meals.reduce((sum, m) => sum + (m.totalMealCount || 0), 0),
    };

    res.status(200).json({
      success: true,
      data: { meals, summary },
    });
  } catch (error) {
    next(error);
  }
};

// Turn Off Meal
const turnOffMeal = async (req, res, next) => {
  try {
    const { messId } = req.params;
    const { date, mealType } = req.body;

    const mealDate = new Date(date);
    mealDate.setHours(0, 0, 0, 0);

    let meal = await Meal.findOne({
      mess: messId,
      member: req.user._id,
      date: mealDate,
    });

    if (!meal) {
      meal = new Meal({
        mess: messId,
        member: req.user._id,
        date: mealDate,
      });
    }

    if (mealType === 'breakfast') {
      meal.breakfast.count = 0;
      meal.breakfast.submitted = true;
    } else if (mealType === 'lunch') {
      meal.lunch.count = 0;
      meal.lunch.submitted = true;
    } else if (mealType === 'dinner') {
      meal.dinner.count = 0;
      meal.dinner.submitted = true;
    }

    meal.status = 'modified';
    await meal.save();

    res.status(200).json({
      success: true,
      message: `${mealType} turned off successfully`,
      data: meal,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  submitMeal,
  getMealHistory,
  getDailyMessMeals,
  turnOffMeal,
};
