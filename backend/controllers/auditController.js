const pool = require("../config/db");

/* =====================================
   CREATE AUDIT LOG
===================================== */

const createAuditLog = async (
    userId,
    action,
    module,
    details,
    ipAddress = null
) => {
    try {
        await pool.query(
            `
            INSERT INTO audit_logs
            (
                user_id,
                action,
                module,
                details,
                ip_address
            )
            VALUES (?, ?, ?, ?, ?)
            `,
            [
                userId,
                action,
                module,
                details,
                ipAddress
            ]
        );
    } catch (error) {
        console.error(
            "Create Audit Error:",
            error
        );
    }
};

/* =====================================
   GET AUDIT LOGS
===================================== */

const getAuditLogs = async (req, res) => {
    try {
        const [logs] = await pool.query(
            `
            SELECT
                a.id,
                a.user_id,
                a.action,
                a.module,
                a.details,
                a.ip_address,
                a.timestamp,
                u.employee_id,
                u.name,
                u.email
            FROM audit_logs a
            LEFT JOIN users u
                ON a.user_id = u.id
            ORDER BY a.timestamp DESC
            `
        );

        return res.status(200).json({
            success: true,
            count: logs.length,
            logs
        });
    } catch (error) {
        console.error(
            "Audit Log Error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Failed to load audit logs"
        });
    }
};

/* =====================================
   CLEAR AUDIT LOGS
===================================== */

const clearAuditLogs = async (req, res) => {
    try {
        await pool.query(`
            DELETE FROM audit_logs
        `);

        res.json({
            success: true,
            message: "Audit logs cleared"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createAuditLog,
    getAuditLogs,
    clearAuditLogs
};