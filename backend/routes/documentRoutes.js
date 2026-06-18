const express = require('express');

const upload =
    require('../middleware/uploadMiddleware');

const {
    verifyToken
} = require('../middleware/authMiddleware');

const {
    uploadDocument,
    getDocuments,
    getProjectDocuments,
    downloadDocument
} = require('../controllers/documentController');

const router = express.Router();

router.post(
    '/upload',
    verifyToken,
    upload.single('file'),
    uploadDocument
);

router.get(
    '/',
    verifyToken,
    getDocuments
);

router.get(
    '/project/:projectId',
    verifyToken,
    getProjectDocuments
);

router.get(
    '/download/:id',
    verifyToken,
    downloadDocument
);

module.exports = router;