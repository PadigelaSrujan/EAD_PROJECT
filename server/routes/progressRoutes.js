const express = require('express');
const router = express.Router();
const { addProgress, getProgress, getAllProgress } = require('../controllers/progressController');
const { protect } = require('../middleware/auth');

router.post('/', protect, addProgress);
router.get('/', protect, getProgress);
router.get('/all', protect, getAllProgress);

module.exports = router;
