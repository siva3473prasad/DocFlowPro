const express = require("express");

const {
    verifyToken
} = require("../middleware/authMiddleware");

const checkRole =
    require("../middleware/roleMiddleware");

const {
    getAuditLogs
} = require("../controllers/auditController");

const router = express.Router();

/* =====================================
   HEALTH CHECK
===================================== */

router.get(
    "/test",
    (req, res) => {

        return res.status(200).json({
            success: true,
            message:
                "Audit Route Working"
        });

    }
);

/* =====================================
   GET AUDIT LOGS
===================================== */

router.get(
    "/",
    verifyToken,
    checkRole(
        "super_admin",
        "project_admin",
        "department_admin"
    ),
    getAuditLogs
);

module.exports = router;