const HealthData = require('../models/HealthData');
const { getRecommendations, calculateHealthScore } = require('../utils/recommendations');
const { dietPlans, getRecommendedFoods } = require('../utils/dietPlans');
const { workoutPlans } = require('../utils/workoutPlans');

// Calculate BMI
const calcBMI = (weight, heightCm) => {
  const heightM = heightCm / 100;
  return Math.round((weight / (heightM * heightM)) * 10) / 10;
};

// Get BMI Category
const getBMICategory = (bmi) => {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
};

// Calculate BMR using Mifflin-St Jeor Equation
const calcBMR = (weight, heightCm, age, gender) => {
  if (gender === 'female') {
    return Math.round(10 * weight + 6.25 * heightCm - 5 * age - 161);
  }
  return Math.round(10 * weight + 6.25 * heightCm - 5 * age + 5);
};

// Calculate daily calorie needs based on activity level
const calcDailyCalories = (bmr, activityLevel) => {
  const multipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9
  };
  return Math.round(bmr * (multipliers[activityLevel] || 1.55));
};

// @desc    Create/Update health data
// @route   POST /api/health
exports.saveHealthData = async (req, res) => {
  try {
    const { age, gender, height, weight, activityLevel, sleepHours, waterIntake, goal } = req.body;

    // Perform calculations
    const bmi = calcBMI(weight, height);
    const bmiCategory = getBMICategory(bmi);
    const bmr = calcBMR(weight, height, age, gender);
    const dailyCalories = calcDailyCalories(bmr, activityLevel);
    const healthScore = calculateHealthScore({ bmi, sleepHours, waterIntake, activityLevel, weight });

    // Get AI recommendations
    const recommendations = getRecommendations({
      bmi, bmiCategory, goal, sleepHours, waterIntake, activityLevel, age, gender, dailyCalories, weight
    });

    // Determine if user is on a controlled diet
    const isControlledDiet = (goal === 'lose' && dailyCalories < 2000) || (goal === 'gain' && dailyCalories > 2500);

    const healthData = await HealthData.create({
      user: req.user.id,
      age, gender, height, weight, activityLevel, sleepHours, waterIntake, goal,
      bmi, bmiCategory, bmr, dailyCalories, healthScore, recommendations, isControlledDiet
    });

    res.status(201).json({
      success: true,
      data: healthData
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to save health data', error: error.message });
  }
};

// @desc    Get latest health data for user
// @route   GET /api/health
exports.getHealthData = async (req, res) => {
  try {
    const healthData = await HealthData.findOne({ user: req.user.id }).sort({ createdAt: -1 });
    if (!healthData) {
      return res.status(404).json({ message: 'No health data found. Please complete the health form.' });
    }
    res.json({ success: true, data: healthData });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch health data', error: error.message });
  }
};

// @desc    Get health data history
// @route   GET /api/health/history
exports.getHealthHistory = async (req, res) => {
  try {
    const history = await HealthData.find({ user: req.user.id }).sort({ createdAt: -1 }).limit(20);
    res.json({ success: true, data: history });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch history', error: error.message });
  }
};

// @desc    Get diet plans
// @route   GET /api/health/diet/:goal
exports.getDietPlan = async (req, res) => {
  try {
    const goal = req.params.goal || 'maintain';
    const plan = dietPlans[goal] || dietPlans.maintain;
    const foods = getRecommendedFoods(goal);
    res.json({ success: true, data: { meals: plan, foods } });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch diet plan', error: error.message });
  }
};

// @desc    Get workout plans by goal
// @route   GET /api/health/workout/:goal
exports.getWorkoutPlan = async (req, res) => {
  try {
    const goal = req.params.goal || 'maintain';
    const plan = workoutPlans[goal] || workoutPlans.maintain;
    res.json({ success: true, data: plan });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch workout plan', error: error.message });
  }
};
