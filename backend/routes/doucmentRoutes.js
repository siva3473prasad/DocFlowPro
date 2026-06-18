const express = require('express');

const upload =
    require('../middleware/uploadMiddleware');

const {
    uploadDocument,
    getDocuments,
    downloadDocument
} = require('../controllers/documentController');

const router = express.Router();

router.post(
    '/upload',
    upload.single('file'),
    uploadDocument
);

router.get(
    '/',
    getDocuments
);

router.get(
    '/download/:id',
    downloadDocument
);

module.exports = router;