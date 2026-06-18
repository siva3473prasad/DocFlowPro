const pool = require("../config/db");
const path = require("path");
const fs = require("fs");

const {
    createNotification
} = require("./notificationController");

/* =====================================
   UPLOAD DOCUMENT
===================================== */

const uploadDocument = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "No file uploaded"
            });
        }

        const {
            title,
            description,
            project_id
        } = req.body;

        const file_name = req.file.originalname;
        const stored_name = req.file.filename;
        const file_path = req.file.path;
        const file_size = req.file.size;

        const file_type = path.extname(req.file.originalname);

        const uploaded_by = req.user.id;
        const department_id = req.user.department_id;

        const [result] = await pool.query(
            `
            INSERT INTO documents
            (
                title,
                description,
                file_name,
                stored_name,
                file_path,
                uploaded_by,
                department_id,
                file_size,
                project_id
            )
            VALUES
            (?, ?, ?, ?, ?, ?, ?, ?, ?)
            `,
            [
                title || file_name,
                description || null,
                file_name,
                stored_name,
                file_path,
                uploaded_by,
                department_id,
                file_size,
                project_id || null
            ]
        );

        /* CREATE NOTIFICATION */

        try {
            await createNotification(
                uploaded_by,
                "Document Uploaded",
                `${file_name} uploaded successfully`
            );
        } catch (e) {
            console.log(
                "Notification Error:",
                e.message
            );
        }

        return res.status(201).json({
            success: true,
            document_id: result.insertId,
            file_name,
            file_type,
            message: "Document uploaded successfully"
        });
    } catch (error) {
        console.error(
            "Upload Error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

/* =====================================
   GET ALL DOCUMENTS
===================================== */

const getDocuments = async (req, res) => {
    try {
        const [documents] = await pool.query(
            `
            SELECT
                d.*,
                p.project_name,
                p.project_code,
                u.name AS uploaded_by_name
            FROM documents d
            LEFT JOIN projects p
                ON d.project_id = p.id
            LEFT JOIN users u
                ON d.uploaded_by = u.id
            ORDER BY d.uploaded_at DESC
            `
        );

        return res.status(200).json({
            success: true,
            count: documents.length,
            documents
        });
    } catch (error) {
        console.error(
            "Get Documents Error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

/* =====================================
   GET PROJECT DOCUMENTS
===================================== */

const getProjectDocuments = async (req, res) => {
    try {
        const [documents] = await pool.query(
            `
            SELECT
                d.*,
                p.project_name,
                p.project_code
            FROM documents d
            INNER JOIN projects p
                ON d.project_id = p.id
            WHERE p.id = ?
            ORDER BY d.uploaded_at DESC
            `,
            [req.params.projectId]
        );

        return res.status(200).json({
            success: true,
            count: documents.length,
            documents
        });
    } catch (error) {
        console.error(
            "Project Documents Error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

/* =====================================
   DOWNLOAD DOCUMENT
===================================== */

const downloadDocument = async (req, res) => {
    try {
        const [rows] = await pool.query(
            `
            SELECT *
            FROM documents
            WHERE id = ?
            `,
            [req.params.id]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Document not found"
            });
        }

        const document = rows[0];

        if (!fs.existsSync(document.file_path)) {
            return res.status(404).json({
                success: false,
                message: "Physical file not found"
            });
        }

        return res.download(
            path.resolve(document.file_path),
            document.file_name
        );
    } catch (error) {
        console.error(
            "Download Error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

/* =====================================
   CLEAR DOCUMENTS
===================================== */

const clearDocuments = async (req, res) => {
    try {
        await pool.query(`
            DELETE FROM documents
        `);

        res.json({
            success: true,
            message: "All documents removed"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    uploadDocument,
    getDocuments,
    getProjectDocuments,
    downloadDocument,
    clearDocuments
};