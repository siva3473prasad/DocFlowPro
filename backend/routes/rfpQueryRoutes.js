const express = require("express");

const {
    verifyToken
} = require("../middleware/authMiddleware");

const {
    createQuery,
    getQueriesByProject,
    getAllQueries,
    updateQuery,
    submitQuery,
    approveQuery,
    rejectQuery,
    deleteQuery,
    exportQueries
} = require("../controllers/rfpQueryController");

const router = express.Router();

/* =====================================
   CREATE QUERY
===================================== */
router.post(
    "/",
    verifyToken,
    createQuery
);

/* =====================================
   GET ALL QUERIES
===================================== */
router.get(
    "/",
    verifyToken,
    getAllQueries
);

/* =====================================
   EXPORT QUERIES TO EXCEL
===================================== */
router.get(
    "/export/excel",
    verifyToken,
    exportQueries
);

/* =====================================
   GET QUERIES BY PROJECT
===================================== */
router.get(
    "/project/:projectId",
    verifyToken,
    getQueriesByProject
);

/* =====================================
   UPDATE QUERY
===================================== */
router.put(
    "/:id",
    verifyToken,
    updateQuery
);

/* =====================================
   SUBMIT QUERY
===================================== */
router.put(
    "/:id/submit",
    verifyToken,
    submitQuery
);

/* =====================================
   APPROVE QUERY
===================================== */
router.put(
    "/:id/approve",
    verifyToken,
    approveQuery
);

/* =====================================
   REJECT QUERY
===================================== */
router.put(
    "/:id/reject",
    verifyToken,
    rejectQuery
);

/* =====================================
   DELETE QUERY
===================================== */
router.delete(
    "/:id",
    verifyToken,
    deleteQuery
);

/* =====================================
   TEST ROUTE
===================================== */
router.get(
    "/test",
    (req, res) => {
        res.status(200).json({
            success: true,
            message: "RFP Query Routes Working"
        });
    }
);

module.exports = router;