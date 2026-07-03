const mongoose = require('mongoose');

const healthDataSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  age: { type: Number, required: true },
  gender: { type: String, required: true, enum: ['male', 'female', 'other'] },
  height: { type: Number, required: true },
  weight: { type: Number, required: true },
  activityLevel: {
    type: String,
    required: true,
    enum: ['sedentary', 'light', 'moderate', 'active', 'very_active']
  },
  sleepHours: { type: Number, required: true },
  waterIntake: { type: Number, required: true },
  goal: {
    type: String,
    required: true,
    enum: ['lose', 'gain', 'maintain']
  },
  // Calculated fields
  bmi: { type: Number },
  bmiCategory: { type: String },
  bmr: { type: Number },
  dailyCalories: { type: Number },
  healthScore: { type: Number },
  recommendations: {
    diet: [String],
    sleep: [String],
    water: [String],
    exercise: [String],
    general: [String]
  },
  isControlledDiet: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('HealthData', healthDataSchema);
