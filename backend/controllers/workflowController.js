const pool = require("../config/db");

/* =====================================
   GET WORKFLOW STATUS
===================================== */

const getWorkflowStatus = async (req, res) => {

    try {

        const [workflow] = await pool.query(
            `
            SELECT
                a.id,
                a.submission_id,
                a.approval_level,
                a.status,
                a.remarks,
                a.approved_at,

                s.document_id,

                d.file_name,
                d.title,

                p.project_name

            FROM approvals a

            LEFT JOIN submissions s
                ON a.submission_id = s.id

            LEFT JOIN documents d
                ON s.document_id = d.id

            LEFT JOIN projects p
                ON d.project_id = p.id

            ORDER BY a.id DESC
            `
        );

        const total =
            workflow.length;

        const approved =
            workflow.filter(
                w => w.status === "approved"
            ).length;

        const rejected =
            workflow.filter(
                w => w.status === "rejected"
            ).length;

        const pending =
            workflow.filter(
                w =>
                    w.status === "pending" ||
                    w.status === "submitted"
            ).length;

        return res.status(200).json({
            success: true,

            stats: {
                total,
                approved,
                rejected,
                pending
            },

            workflow
        });

    } catch (error) {

        console.error(
            "Workflow Error:",
            error
        );

        return res.status(500).json({
            success: false,
            message:
                "Failed to load workflow",
            error:
                error.message
        });

    }

};

module.exports = {
    getWorkflowStatus
};