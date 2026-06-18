const pool = require('../config/db');
const path = require('path');

const uploadDocument = async (req, res) => {
    try {

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'No file uploaded'
            });
        }

        const file_name = req.file.originalname;
        const stored_name = req.file.filename;
        const file_path = req.file.path;
        const file_size = req.file.size;

        const uploaded_by = req.user.id;
        const department_id = req.user.department_id;

        await pool.query(
            `INSERT INTO documents
            (
                file_name,
                stored_name,
                file_path,
                uploaded_by,
                department_id,
                file_size
            )
            VALUES (?, ?, ?, ?, ?, ?)`,
            [
                file_name,
                stored_name,
                file_path,
                uploaded_by,
                department_id,
                file_size
            ]
        );

        return res.status(200).json({
            success: true,
            message: 'Document uploaded successfully',
            file_name,
            stored_name
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const getDocuments = async (req, res) => {
    try {

        const [documents] = await pool.query(
            `SELECT *
             FROM documents
             ORDER BY uploaded_at DESC`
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

const downloadDocument = async (req, res) => {
    try {

        const [rows] = await pool.query(
            'SELECT * FROM documents WHERE id = ?',
            [req.params.id]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Document not found'
            });
        }

        const document = rows[0];

        return res.download(
            path.resolve(document.file_path),
            document.file_name
        );

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

module.exports = {
    uploadDocument,
    getDocuments,
    downloadDocument
};