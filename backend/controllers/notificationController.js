const pool = require("../config/db");

/* =====================================
   CREATE NOTIFICATION (HELPER)
===================================== */

const createNotification = async (
    userId,
    title,
    message
) => {

    try {

        await pool.query(
            `
            INSERT INTO notifications
            (
                user_id,
                title,
                message,
                is_read
            )
            VALUES (?, ?, ?, 0)
            `,
            [
                userId,
                title,
                message
            ]
        );

    } catch (error) {

        console.error(
            "Create Notification Error:",
            error
        );

    }

};

/* =====================================
   GET NOTIFICATIONS
===================================== */

const getNotifications = async (req, res) => {

    try {

        const userId = req.user.id;

        const [notifications] =
            await pool.query(
                `
                SELECT *
                FROM notifications
                WHERE user_id = ?
                ORDER BY created_at DESC
                `,
                [userId]
            );

        const unreadCount =
            notifications.filter(
                n => Number(n.is_read) === 0
            ).length;

        return res.status(200).json({
            success: true,
            count: notifications.length,
            unreadCount,
            notifications
        });

    } catch (error) {

        console.error(
            "Notification Error:",
            error
        );

        return res.status(500).json({
            success: false,
            message:
                "Failed to fetch notifications"
        });

    }

};

/* =====================================
   MARK SINGLE READ
===================================== */

const markAsRead = async (req, res) => {

    try {

        const notificationId =
            req.params.id;

        const userId =
            req.user.id;

        const [rows] =
            await pool.query(
                `
                SELECT id
                FROM notifications
                WHERE id = ?
                AND user_id = ?
                `,
                [
                    notificationId,
                    userId
                ]
            );

        if (rows.length === 0) {

            return res.status(404).json({
                success: false,
                message:
                    "Notification not found"
            });

        }

        await pool.query(
            `
            UPDATE notifications
            SET is_read = 1
            WHERE id = ?
            `,
            [notificationId]
        );

        return res.status(200).json({
            success: true,
            message:
                "Notification marked as read"
        });

    } catch (error) {

        console.error(
            "Mark Read Error:",
            error
        );

        return res.status(500).json({
            success: false,
            message:
                "Failed to update notification"
        });

    }

};

/* =====================================
   MARK ALL READ
===================================== */

const markAllRead = async (req, res) => {

    try {

        await pool.query(
            `
            UPDATE notifications
            SET is_read = 1
            WHERE user_id = ?
            `,
            [req.user.id]
        );

        return res.status(200).json({
            success: true,
            message:
                "All notifications marked as read"
        });

    } catch (error) {

        console.error(
            "Mark All Read Error:",
            error
        );

        return res.status(500).json({
            success: false,
            message:
                "Failed to update notifications"
        });

    }

};

/* =====================================
   CLEAR NOTIFICATIONS
===================================== */

const clearNotifications = async (req, res) => {
    try {

        await pool.query(`
            DELETE FROM notifications
        `);

        res.json({
            success: true,
            message: "Notifications cleared"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

module.exports = {
    createNotification,
    getNotifications,
    markAsRead,
    markAllRead,
    clearNotifications
};