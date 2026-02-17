const Assignment = require('../models/Assignment');

// @desc    Get assignments (For Medical Authorizer)
// @route   GET /api/assignments
// @access  Private (Medical Auth Only)
const getAssignments = async (req, res) => {
    try {
        // Can filter by status if needed query param exists
        const assignments = await Assignment.find().populate('userId', 'fullName employeeId email designation');
        res.status(200).json(assignments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get my assignments (For Pilot)
// @route   GET /api/assignments/my
// @access  Private
const getMyAssignments = async (req, res) => {
    try {
        const assignments = await Assignment.find({ userId: req.user.id });
        res.status(200).json(assignments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Submit Test Results
// @route   PUT /api/assignments/:id/result
// @access  Private (Medical Auth Only)
const submitTestResult = async (req, res) => {
    try {
        const assignment = await Assignment.findById(req.params.id);

        if (!assignment) {
            res.status(404).json({ message: 'Assignment not found' });
            return;
        }

        assignment.status = 'completed';
        assignment.testNotes = req.body.testNotes;
        assignment.resultFile = req.body.resultFile;
        assignment.testDate = Date.now(); // Or specific date

        const updatedAssignment = await assignment.save();
        res.status(200).json(updatedAssignment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAssignments,
    getMyAssignments,
    submitTestResult,
};
