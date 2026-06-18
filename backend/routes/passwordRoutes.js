const express = require("express");

const router = express.Router();

const {
    verifyToken
} = require("../middleware/authMiddleware");

const {
    forgotPassword,
    resetPassword,
    changePassword
} = require("../controllers/passwordController");

/* =====================================
   FORGOT PASSWORD
===================================== */

router.post(
    "/forgot-password",
    forgotPassword
);

/* =====================================
   RESET PASSWORD
===================================== */

router.post(
    "/reset-password",
    resetPassword
);

/* =====================================
   CHANGE PASSWORD
   (Logged In User)
===================================== */

router.put(
    "/change",
    verifyToken,
    changePassword
);

module.exports = router;