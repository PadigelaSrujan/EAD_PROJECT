const Progress = require('../models/Progress');

// @desc    Add progress entry
// @route   POST /api/progress
exports.addProgress = async (req, res) => {
  try {
    const { weight, caloriesConsumed, workoutCompleted, workoutDuration, waterIntake, sleepHours, notes } = req.body;

    const progress = await Progress.create({
      user: req.user.id,
      weight,
      caloriesConsumed,
      workoutCompleted,
      workoutDuration,
      waterIntake,
      sleepHours,
      notes
    });

    res.status(201).json({ success: true, data: progress });
  } catch (error) {
    res.status(500).json({ message: 'Failed to save progress', error: error.message });
  }
};

// @desc    Get weekly progress
// @route   GET /api/progress
exports.getProgress = async (req, res) => {
  try {
    const days = parseInt(req.query.days) || 7;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const progress = await Progress.find({
      user: req.user.id,
      createdAt: { $gte: startDate }
    }).sort({ createdAt: 1 });

    res.json({ success: true, data: progress });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch progress', error: error.message });
  }
};

// @desc    Get all progress
// @route   GET /api/progress/all
exports.getAllProgress = async (req, res) => {
  try {
    const progress = await Progress.find({ user: req.user.id }).sort({ createdAt: -1 }).limit(30);
    res.json({ success: true, data: progress });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch progress', error: error.message });
  }
};
