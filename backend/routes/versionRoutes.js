const express = require('express');

const {
    verifyToken
} = require('../middleware/authMiddleware');

const {
    getVersions
} = require('../controllers/versionController');

const router = express.Router();

router.get(
    '/:documentId',
    verifyToken,
    getVersions
);

module.exports = router;