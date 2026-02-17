const express = require('express');
const router = express.Router();
const { getAssignments, getMyAssignments, submitTestResult } = require('../controllers/assignmentController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getAssignments);
router.get('/my', protect, getMyAssignments);
router.put('/:id/result', protect, submitTestResult);

module.exports = router;
