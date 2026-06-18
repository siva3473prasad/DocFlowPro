const express = require("express");

const {
    verifyToken,
    authorize
} = require("../middleware/authMiddleware");

const {
    getUsers,
    createUser,
    disableUser,
    enableUser
} = require("../controllers/userController");

const router = express.Router();

/* =====================================
   GET USERS
===================================== */
router.get(
    "/",
    verifyToken,
    authorize(
        "super_admin",
        "project_admin",
        "department_admin"
    ),
    getUsers
);

/* =====================================
   CREATE USER
===================================== */
router.post(
    "/",
    verifyToken,
    authorize(
        "super_admin",
        "project_admin",
        "department_admin"
    ),
    createUser
);

/* =====================================
   DISABLE USER
===================================== */
router.put(
    "/disable/:id",
    verifyToken,
    authorize(
        "super_admin",
        "project_admin",
        "department_admin"
    ),
    disableUser
);

/* =====================================
   ENABLE USER
===================================== */
router.put(
    "/enable/:id",
    verifyToken,
    authorize(
        "super_admin",
        "project_admin",
        "department_admin"
    ),
    enableUser
);

module.exports = router;