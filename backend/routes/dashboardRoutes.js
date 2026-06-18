const express = require("express");

const {
    verifyToken
} = require("../middleware/authMiddleware");

const {
    getDashboard
} = require("../controllers/dashboardController");

const router = express.Router();

/* =====================================
   TEST ROUTE
===================================== */

router.get(
    "/test",
    (req, res) => {
        res.json({
            success: true,
            message: "Dashboard Route Working"
        });
    }
);

/* =====================================
   DASHBOARD
===================================== */

router.get(
    "/",
    verifyToken,
    getDashboard
);

module.exports = router;