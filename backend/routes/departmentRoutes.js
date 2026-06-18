const express = require('express');

const {
    verifyToken
} = require('../middleware/authMiddleware');

const {
    getDepartments
} = require('../controllers/departmentController');

const router = express.Router();

router.get(
    '/',
    verifyToken,
    getDepartments
);

module.exports = router;