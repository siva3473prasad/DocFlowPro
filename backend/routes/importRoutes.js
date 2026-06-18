
const express = require("express");
const multer = require("multer");

const {
    verifyToken
} = require("../middleware/authMiddleware");

const {
    importUsers,
    importRfpQueries
} = require("../controllers/importController");

const router = express.Router();

/* =====================================
   MULTER CONFIGURATION
===================================== */

const storage =
    multer.memoryStorage();

const upload = multer({

    storage,

    limits: {
        fileSize:
            20 * 1024 * 1024
    },

    fileFilter: (
        req,
        file,
        cb
    ) => {

        const allowedExtensions = [
            ".xlsx",
            ".xls"
        ];

        const extension =
            file.originalname
                .substring(
                    file.originalname.lastIndexOf(".")
                )
                .toLowerCase();

        if (
            allowedExtensions.includes(
                extension
            )
        ) {

            cb(null, true);

        } else {

            cb(
                new Error(
                    "Only Excel files (.xlsx, .xls) are allowed"
                ),
                false
            );

        }

    }

});

/* =====================================
   USER EXCEL IMPORT
===================================== */

router.post(
    "/users",
    verifyToken,
    upload.single("file"),
    importUsers
);

/* =====================================
   RFP EXCEL IMPORT
===================================== */

router.post(
    "/rfp",
    verifyToken,
    upload.single("file"),
    importRfpQueries
);

/* =====================================
   IMPORT HEALTH CHECK
===================================== */

router.get(
    "/health",
    verifyToken,
    (req, res) => {

        return res.status(200).json({
            success: true,
            message:
                "Import Service Running"
        });

    }
);

/* =====================================
   MULTER ERROR HANDLER
===================================== */

router.use(
    (
        error,
        req,
        res,
        next
    ) => {

        if (
            error instanceof
            multer.MulterError
        ) {

            return res.status(400).json({
                success: false,
                message:
                    error.message
            });

        }

        if (error) {

            return res.status(400).json({
                success: false,
                message:
                    error.message
            });

        }

        next();

    }
);

/* =====================================
   EXPORT ROUTER
===================================== */

module.exports = router;
