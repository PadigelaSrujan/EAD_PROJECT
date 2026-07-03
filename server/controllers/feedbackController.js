const Feedback = require('../models/Feedback');

// @desc    Submit feedback
// @route   POST /api/feedback
exports.submitFeedback = async (req, res) => {
  try {
    const { rating, message } = req.body;

    const feedback = await Feedback.create({
      user: req.user.id,
      rating,
      message,
      userName: req.user.name
    });

    res.status(201).json({ success: true, data: feedback });
  } catch (error) {
    res.status(500).json({ message: 'Failed to submit feedback', error: error.message });
  }
};

// @desc    Get all feedback
// @route   GET /api/feedback
exports.getFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.find().sort({ createdAt: -1 }).limit(50);
    res.json({ success: true, data: feedback });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch feedback', error: error.message });
  }
};
