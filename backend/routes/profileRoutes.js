const express = require("express");

const router = express.Router();

const {
    verifyToken
} = require("../middleware/authMiddleware");

const {
    getProfile,
    updateProfile,
    changePassword
} = require("../controllers/profileController");

/* =====================================
   GET PROFILE
===================================== */

router.get(
    "/",
    verifyToken,
    getProfile
);

/* =====================================
   UPDATE PROFILE
===================================== */

router.put(
    "/",
    verifyToken,
    updateProfile
);

/* =====================================
   CHANGE PASSWORD
===================================== */

router.put(
    "/change-password",
    verifyToken,
    changePassword
);

module.exports = router;