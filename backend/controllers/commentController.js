const pool = require('../config/db');

const addComment = async (req, res) => {
    try {

        const { document_id, comment } = req.body;

        await pool.query(
            `
            INSERT INTO comments
            (
                document_id,
                user_id,
                comment
            )
            VALUES (?, ?, ?)
            `,
            [
                document_id,
                req.user.id,
                comment
            ]
        );

        return res.status(200).json({
            success: true,
            message: 'Comment added'
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const getComments = async (req, res) => {
    try {

        const [comments] = await pool.query(
            `
            SELECT
                c.*,
                u.name
            FROM comments c
            LEFT JOIN users u
                ON c.user_id = u.id
            WHERE c.document_id = ?
            ORDER BY c.created_at DESC
            `,
            [req.params.documentId]
        );

        return res.status(200).json({
            success: true,
            comments
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

module.exports = {
    addComment,
    getComments
};