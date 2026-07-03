// AI-based recommendation engine (rule-based)

const getRecommendations = (data) => {
  const { bmi, bmiCategory, goal, sleepHours, waterIntake, activityLevel, age, gender, dailyCalories } = data;
  const recommendations = { diet: [], sleep: [], water: [], exercise: [], general: [] };

  // ── Diet Recommendations ──
  if (goal === 'lose') {
    recommendations.diet.push('Focus on a calorie deficit of 300-500 calories below maintenance');
    recommendations.diet.push('Eat high-protein foods: chicken breast, fish, eggs, Greek yogurt');
    recommendations.diet.push('Include plenty of vegetables: broccoli, spinach, kale, bell peppers');
    recommendations.diet.push('Choose complex carbs: oats, brown rice, sweet potatoes');
    recommendations.diet.push('Avoid sugary drinks, fried foods, and processed snacks');
    recommendations.diet.push('Eat fruits like berries, apples, and watermelon for low-calorie snacks');
    recommendations.diet.push(`Target daily intake: ~${Math.round(dailyCalories - 400)} calories`);
  } else if (goal === 'gain') {
    recommendations.diet.push('Aim for a calorie surplus of 300-500 calories above maintenance');
    recommendations.diet.push('Eat calorie-dense foods: rice, nuts, peanut butter, whole milk');
    recommendations.diet.push('Include protein-rich foods: eggs, chicken, paneer, lentils (dal)');
    recommendations.diet.push('Add healthy fats: avocados, olive oil, cheese, dry fruits');
    recommendations.diet.push('Eat bananas, mangoes, and dates for extra calories');
    recommendations.diet.push('Have protein shakes with milk and banana post-workout');
    recommendations.diet.push(`Target daily intake: ~${Math.round(dailyCalories + 400)} calories`);
  } else {
    recommendations.diet.push('Maintain a balanced diet with proper macro distribution');
    recommendations.diet.push('Follow the 50-30-20 rule: 50% carbs, 30% protein, 20% fats');
    recommendations.diet.push('Eat a variety of fruits, vegetables, lean proteins, and whole grains');
    recommendations.diet.push(`Target daily intake: ~${Math.round(dailyCalories)} calories`);
  }

  // ── Sleep Recommendations ──
  if (sleepHours < 6) {
    recommendations.sleep.push('⚠️ You are severely sleep deprived! Aim for 7-9 hours');
    recommendations.sleep.push('Avoid screens 1 hour before bedtime');
    recommendations.sleep.push('Try relaxation techniques like deep breathing or meditation');
    recommendations.sleep.push('Maintain a consistent sleep schedule, even on weekends');
  } else if (sleepHours < 7) {
    recommendations.sleep.push('You need slightly more sleep. Try to get at least 7 hours');
    recommendations.sleep.push('Avoid caffeine after 2 PM');
    recommendations.sleep.push('Keep your bedroom cool, dark, and quiet');
  } else if (sleepHours > 9) {
    recommendations.sleep.push('You may be oversleeping. 7-9 hours is optimal');
    recommendations.sleep.push('Set a consistent wake-up time');
    recommendations.sleep.push('Regular exercise can help regulate your sleep cycle');
  } else {
    recommendations.sleep.push('✅ Great! Your sleep duration is within the optimal range');
    recommendations.sleep.push('Maintain your current sleep schedule for best results');
  }

  // ── Water Recommendations ──
  const recommendedWater = Math.round((data.weight || 70) * 0.033 * 10) / 10;
  if (waterIntake < recommendedWater * 0.7) {
    recommendations.water.push(`⚠️ You should drink at least ${recommendedWater}L of water daily`);
    recommendations.water.push('Set hourly reminders to drink water');
    recommendations.water.push('Carry a water bottle with you throughout the day');
    recommendations.water.push('Start your day with a glass of warm water with lemon');
  } else if (waterIntake < recommendedWater) {
    recommendations.water.push(`Increase your water intake slightly to ${recommendedWater}L per day`);
    recommendations.water.push('Drink a glass of water before each meal');
  } else {
    recommendations.water.push('✅ Your water intake is good! Keep it up');
  }

  // ── Exercise Recommendations ──
  if (activityLevel === 'sedentary') {
    recommendations.exercise.push('⚠️ You need to increase your physical activity significantly');
    recommendations.exercise.push('Start with 30 minutes of walking daily');
    recommendations.exercise.push('Try beginner yoga or light stretching');
    recommendations.exercise.push('Take the stairs instead of the elevator');
  } else if (activityLevel === 'light') {
    recommendations.exercise.push('Good start! Try to increase workout frequency to 3-4 times per week');
    recommendations.exercise.push('Add strength training 2 times per week');
    recommendations.exercise.push('Try brisk walking or cycling for 30-45 minutes');
  } else if (activityLevel === 'moderate') {
    recommendations.exercise.push('You are moderately active. Consider adding variety to your routine');
    recommendations.exercise.push('Mix cardio and strength training for best results');
    recommendations.exercise.push('Try HIIT workouts for efficient fat burning');
  } else {
    recommendations.exercise.push('✅ Excellent activity level! Focus on recovery and proper nutrition');
    recommendations.exercise.push('Ensure you are getting enough protein for muscle recovery');
    recommendations.exercise.push('Include rest days to prevent overtraining');
  }

  // ── General / BMI-based Recommendations ──
  if (bmi < 18.5) {
    recommendations.general.push('Your BMI indicates you are underweight');
    recommendations.general.push('Focus on nutrient-dense foods to gain healthy weight');
    recommendations.general.push('Consult a healthcare professional for personalized advice');
  } else if (bmi >= 18.5 && bmi < 25) {
    recommendations.general.push('✅ Your BMI is in the healthy range!');
    recommendations.general.push('Keep maintaining your current lifestyle');
  } else if (bmi >= 25 && bmi < 30) {
    recommendations.general.push('Your BMI indicates you are overweight');
    recommendations.general.push('Moderate dietary changes and regular exercise can help');
    recommendations.general.push('Aim to lose 0.5-1 kg per week for sustainable results');
  } else {
    recommendations.general.push('Your BMI indicates obesity. Please consider professional guidance');
    recommendations.general.push('Focus on gradual lifestyle changes rather than extreme diets');
    recommendations.general.push('Regular physical activity is crucial — start slowly and build up');
  }

  return recommendations;
};

const calculateHealthScore = (data) => {
  const { bmi, sleepHours, waterIntake, activityLevel, weight } = data;
  let score = 0;

  // BMI score (max 30 points)
  if (bmi >= 18.5 && bmi < 25) score += 30;
  else if (bmi >= 16 && bmi < 18.5) score += 20;
  else if (bmi >= 25 && bmi < 30) score += 15;
  else score += 5;

  // Sleep score (max 25 points)
  if (sleepHours >= 7 && sleepHours <= 9) score += 25;
  else if (sleepHours >= 6 && sleepHours < 7) score += 15;
  else if (sleepHours > 9) score += 12;
  else score += 5;

  // Water score (max 20 points)
  const recommendedWater = (weight || 70) * 0.033;
  const waterRatio = waterIntake / recommendedWater;
  if (waterRatio >= 0.9) score += 20;
  else if (waterRatio >= 0.7) score += 14;
  else if (waterRatio >= 0.5) score += 8;
  else score += 3;

  // Activity score (max 25 points)
  const activityScores = { sedentary: 5, light: 10, moderate: 18, active: 23, very_active: 25 };
  score += activityScores[activityLevel] || 10;

  return Math.min(100, Math.max(0, score));
};

module.exports = { getRecommendations, calculateHealthScore };
