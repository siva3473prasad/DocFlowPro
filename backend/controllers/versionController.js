const pool = require('../config/db');

const getVersions = async (req, res) => {
    try {

        const { documentId } = req.params;

        const [versions] = await pool.query(
            `
            SELECT *
            FROM document_versions
            WHERE document_id = ?
            ORDER BY version_no DESC
            `,
            [documentId]
        );

        return res.status(200).json({
            success: true,
            versions
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getVersions
};