const express = require('express');

const {
    createSubmission,
    getSubmissions
} = require('../controllers/submissionController');

const {
    verifyToken
} = require('../middleware/authMiddleware');

const router = express.Router();

router.post(
    '/',
    verifyToken,
    createSubmission
);

router.get(
    '/',
    verifyToken,
    getSubmissions
);

module.exports = router;