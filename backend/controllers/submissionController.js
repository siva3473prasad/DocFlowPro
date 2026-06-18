const pool = require('../config/db');
const logAudit = require('../utils/auditLogger');

const createSubmission = async (req, res) => {
    try {

        const { document_id } = req.body;

        if (!document_id) {
            return res.status(400).json({
                success: false,
                message: 'document_id is required'
            });
        }

        const [documents] = await pool.query(
            `
            SELECT *
            FROM documents
            WHERE id = ?
            `,
            [document_id]
        );

        if (documents.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Document not found'
            });
        }

        const document = documents[0];

        const [result] = await pool.query(
            `
            INSERT INTO submissions
            (
                document_id,
                user_id,
                file_path
            )
            VALUES (?, ?, ?)
            `,
            [
                document.id,
                req.user.id,
                document.file_path
            ]
        );

        await logAudit(
            req.user.id,
            `Submitted document ID ${document.id}`
        );

        return res.status(201).json({
            success: true,
            submission_id: result.insertId,
            message: 'Document submitted successfully'
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const getSubmissions = async (req, res) => {
    try {

        const [submissions] = await pool.query(
            `
            SELECT
                s.*,
                d.file_name,
                d.project_id,
                u.email
            FROM submissions s
            LEFT JOIN documents d
                ON s.document_id = d.id
            LEFT JOIN users u
                ON s.user_id = u.id
            ORDER BY s.submitted_at DESC
            `
        );

        return res.status(200).json({
            success: true,
            count: submissions.length,
            submissions
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

module.exports = {
    createSubmission,
    getSubmissions
};