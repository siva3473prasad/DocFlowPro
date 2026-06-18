const pool = require('../config/db');

const approveSubmission = async (req, res) => {
    try {

        const {
            submission_id,
            status,
            remarks
        } = req.body;

        if (
            !submission_id ||
            !status
        ) {
            return res.status(400).json({
                success: false,
                message:
                    'submission_id and status are required'
            });
        }

        if (
            status !== 'approved' &&
            status !== 'rejected'
        ) {
            return res.status(400).json({
                success: false,
                message:
                    'Status must be approved or rejected'
            });
        }

        const [submissions] =
            await pool.query(
                `
                SELECT *
                FROM submissions
                WHERE id = ?
                `,
                [submission_id]
            );

        if (
            submissions.length === 0
        ) {
            return res.status(404).json({
                success: false,
                message:
                    'Submission not found'
            });
        }

        const submission =
            submissions[0];

        await pool.query(
            `
            INSERT INTO approvals
            (
                submission_id,
                approved_by,
                approval_level,
                status,
                remarks,
                approved_at,
                workflow_status
            )
            VALUES
            (
                ?, ?, ?, ?, ?, NOW(), ?
            )
            `,
            [
                submission_id,
                req.user.id,
                req.user.role,
                status,
                remarks || null,
                status
            ]
        );

        await pool.query(
            `
            INSERT INTO notifications
            (
                user_id,
                title,
                message
            )
            VALUES (?, ?, ?)
            `,
            [
                submission.user_id,
                'Document Approval Update',
                `Your submission has been ${status}`
            ]
        );

        return res.status(200).json({
            success: true,
            message:
                `Submission ${status} successfully`
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message:
                error.message
        });

    }
};

const getApprovals = async (req, res) => {

    try {

        const [approvals] =
            await pool.query(
                `
                SELECT
                    a.*,
                    u.email
                FROM approvals a
                LEFT JOIN users u
                    ON a.approved_by = u.id
                ORDER BY a.id DESC
                `
            );

        return res.status(200).json({
            success: true,
            count: approvals.length,
            approvals
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message:
                error.message
        });

    }
};

module.exports = {
    approveSubmission,
    getApprovals
};