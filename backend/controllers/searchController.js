const pool = require('../config/db');

const searchDocuments = async (req, res) => {
    try {

        const { keyword } = req.query;

        const [documents] = await pool.query(
            `
            SELECT *
            FROM documents
            WHERE file_name LIKE ?
            ORDER BY uploaded_at DESC
            `,
            [`%${keyword || ''}%`]
        );

        return res.status(200).json({
            success: true,
            documents
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    searchDocuments
};