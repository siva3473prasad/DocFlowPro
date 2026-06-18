const express = require('express');

const {
    verifyToken
} = require('../middleware/authMiddleware');

const {
    searchDocuments
} = require('../controllers/searchController');

const router = express.Router();

router.get(
    '/',
    verifyToken,
    searchDocuments
);

module.exports = router;