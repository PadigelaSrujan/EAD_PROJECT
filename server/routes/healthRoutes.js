const express = require('express');
const router = express.Router();
const { saveHealthData, getHealthData, getHealthHistory, getDietPlan, getWorkoutPlan } = require('../controllers/healthController');
const { protect } = require('../middleware/auth');

router.post('/', protect, saveHealthData);
router.get('/', protect, getHealthData);
router.get('/history', protect, getHealthHistory);
router.get('/diet/:goal', protect, getDietPlan);
router.get('/workout/:level', protect, getWorkoutPlan);

module.exports = router;
