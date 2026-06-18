const pool = require("../config/db");

/* =====================================
   DASHBOARD CONTROLLER
===================================== */

const getDashboard = async (req, res) => {

    try {

        const [[projects]] = await pool.query(
            "SELECT COUNT(*) AS totalProjects FROM projects"
        );

        const [[documents]] = await pool.query(
            "SELECT COUNT(*) AS totalDocuments FROM documents"
        );

        const [[queries]] = await pool.query(
            "SELECT COUNT(*) AS totalQueries FROM rfp_queries"
        );

        const [[submissions]] = await pool.query(
            "SELECT COUNT(*) AS totalSubmissions FROM projects"
        );

        const [[approved]] = await pool.query(
            "SELECT COUNT(*) AS approvedCount FROM approvals WHERE status = 'approved'"
        );

        const [[rejected]] = await pool.query(
            "SELECT COUNT(*) AS rejectedCount FROM approvals WHERE status = 'rejected'"
        );

        const [[pending]] = await pool.query(
            "SELECT COUNT(*) AS pendingCount FROM approvals WHERE status = 'pending'"
        );

        return res.status(200).json({
            success: true,

            dashboard: {
                totalProjects: Number(projects.totalProjects || 0),
                totalDocuments: Number(documents.totalDocuments || 0),
                totalQueries: Number(queries.totalQueries || 0),
                totalSubmissions: Number(submissions.totalSubmissions || 0),
                approved: Number(approved.approvedCount || 0),
                rejected: Number(rejected.rejectedCount || 0),
                pending: Number(pending.pendingCount || 0)
            }
        });

    } catch (error) {

        console.error(
            "Dashboard Controller Error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    getDashboard
};