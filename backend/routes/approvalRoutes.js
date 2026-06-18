const express = require('express');

const { verifyToken } =
    require('../middleware/authMiddleware');

const checkRole =
    require('../middleware/roleMiddleware');

const {
    approveSubmission,
    getApprovals
} = require('../controllers/approvalController');

const router = express.Router();

router.get(
    '/',
    verifyToken,
    getApprovals
);

router.post(
    '/approve',
    verifyToken,
    checkRole(
        'department_admin',
        'project_admin',
        'super_admin'
    ),
    approveSubmission
);

module.exports = router;