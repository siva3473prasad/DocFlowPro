const express = require("express");

const {
    verifyToken
} = require("../middleware/authMiddleware");

const {
    getNotifications,
    markAsRead,
    markAllRead,
    clearNotifications
} = require("../controllers/notificationController");

const router = express.Router();

/* =====================================
   GET ALL NOTIFICATIONS
===================================== */

router.get(
    "/",
    verifyToken,
    getNotifications
);

/* =====================================
   MARK SINGLE NOTIFICATION READ
===================================== */

router.put(
    "/:id/read",
    verifyToken,
    markAsRead
);

/* =====================================
   MARK ALL NOTIFICATIONS READ
===================================== */

router.put(
    "/read-all",
    verifyToken,
    markAllRead
);

/* =====================================
   CLEAR ALL NOTIFICATIONS
===================================== */

router.delete(
    "/clear",
    verifyToken,
    clearNotifications
);

module.exports = router;