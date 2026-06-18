const express = require("express");

const {
    verifyToken
} = require("../middleware/authMiddleware");

const {
    getProjects,
    createProject,
    closeProject,
    assignDepartment,
    completeProject,
    getProjectTeam,
    assignUserToProject
} = require("../controllers/projectController");

const router = express.Router();

/* =====================================
   GET ALL PROJECTS
===================================== */

router.get(
    "/",
    verifyToken,
    getProjects
);

/* =====================================
   GET PROJECT TEAM
===================================== */

router.get(
    "/:id/team",
    verifyToken, // Added verifyToken for security consistency
    getProjectTeam
);

/* =====================================
   CREATE PROJECT
===================================== */

router.post(
    "/",
    verifyToken,
    createProject
);

/* =====================================
   CLOSE PROJECT
===================================== */

router.put(
    "/close/:id",
    verifyToken,
    closeProject
);

/* =====================================
   COMPLETE PROJECT
===================================== */

router.put(
    "/:id/complete",
    verifyToken,
    completeProject
);

/* =====================================
   ASSIGN DEPARTMENT
===================================== */

router.post(
    "/assign-department/:projectId",
    verifyToken,
    assignDepartment
);

/* =====================================
   ASSIGN USER TO PROJECT
===================================== */

router.post(
    "/:projectId/assign-user",
    verifyToken,
    assignUserToProject
);

module.exports = router;