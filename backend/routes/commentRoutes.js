const express = require('express');

const {
    verifyToken
} = require('../middleware/authMiddleware');

const {
    addComment,
    getComments
} = require('../controllers/commentController');

const router = express.Router();

router.post(
    '/',
    verifyToken,
    addComment
);

router.get(
    '/:documentId',
    verifyToken,
    getComments
);

module.exports = router;