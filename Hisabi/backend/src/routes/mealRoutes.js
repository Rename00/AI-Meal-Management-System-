const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const mealController = require('../controllers/mealController');

// Submit meal
router.post('/:messId/submit', authenticate, mealController.submitMeal);

// Turn off meal
router.post('/:messId/turn-off', authenticate, mealController.turnOffMeal);

// Get meal history for user
router.get('/:messId/history', authenticate, mealController.getMealHistory);

// Get daily meals for mess (manager only)
router.get('/:messId/daily', authenticate, mealController.getDailyMessMeals);

module.exports = router;
