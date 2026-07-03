const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  weight: { type: Number },
  caloriesConsumed: { type: Number, default: 0 },
  workoutCompleted: { type: Boolean, default: false },
  workoutDuration: { type: Number, default: 0 },
  waterIntake: { type: Number, default: 0 },
  sleepHours: { type: Number, default: 0 },
  healthScore: { type: Number, default: 0 },
  notes: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Progress', progressSchema);
