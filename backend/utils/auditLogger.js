const pool = require('../config/db');

const logAudit = async (
    userId,
    action
) => {
    try {

        await pool.query(
            `
            INSERT INTO audit_logs
            (
                user_id,
                action
            )
            VALUES (?, ?)
            `,
            [
                userId,
                action
            ]
        );

    } catch (error) {

        console.error(
            'Audit Log Error:',
            error.message
        );

    }
};

module.exports = logAudit;