const express = require('express');

const {
    getWorkflowStatus
} = require('../controllers/workflowController');

const router = express.Router();

router.get(
    '/',
    getWorkflowStatus
);

module.exports = router;