export const calcBMI = (weight, heightCm) => {
  const heightM = heightCm / 100;
  return Math.round((weight / (heightM * heightM)) * 10) / 10;
};

export const getBMICategory = (bmi) => {
  if (bmi < 18.5) return { label: 'Underweight', color: '#f59e0b', key: 'underweight' };
  if (bmi < 25) return { label: 'Normal', color: '#10b981', key: 'normal' };
  if (bmi < 30) return { label: 'Overweight', color: '#f59e0b', key: 'overweight' };
  return { label: 'Obese', color: '#ef4444', key: 'obese' };
};

export const calcBMR = (weight, heightCm, age, gender) => {
  if (gender === 'female') return Math.round(10 * weight + 6.25 * heightCm - 5 * age - 161);
  return Math.round(10 * weight + 6.25 * heightCm - 5 * age + 5);
};

export const calcDailyCalories = (bmr, activityLevel) => {
  const m = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, very_active: 1.9 };
  return Math.round(bmr * (m[activityLevel] || 1.55));
};

export const getHealthScoreColor = (score) => {
  if (score >= 75) return '#10b981';
  if (score >= 50) return '#3b82f6';
  if (score >= 25) return '#f59e0b';
  return '#ef4444';
};

export const getHealthScoreLabel = (score) => {
  if (score >= 75) return 'Excellent';
  if (score >= 50) return 'Good';
  if (score >= 25) return 'Needs Improvement';
  return 'Poor';
};
