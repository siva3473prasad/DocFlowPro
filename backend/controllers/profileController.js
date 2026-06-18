const pool = require("../config/db");
const bcrypt = require("bcryptjs");

/* =====================================
   GET PROFILE
===================================== */

const getProfile = async (req, res) => {
    try {

        const [users] = await pool.query(
            `
            SELECT
                u.id,
                u.employee_id,
                u.name,
                u.email,
                u.phone,
                u.status,
                u.created_at,
                u.role_id,
                u.department_id,
                u.manager_id,
                d.department_name,
                r.role_name,
                m.name AS manager_name
            FROM users u
            LEFT JOIN departments d
                ON u.department_id = d.id
            LEFT JOIN roles r
                ON u.role_id = r.id
            LEFT JOIN users m
                ON u.manager_id = m.id
            WHERE u.id = ?
            LIMIT 1
            `,
            [req.user.id]
        );

        if (!users.length) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            profile: users[0]
        });

    } catch (error) {

        console.error("GET PROFILE ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch profile"
        });

    }
};

/* =====================================
   UPDATE PROFILE
===================================== */

const updateProfile = async (req, res) => {

    try {

        const {
            name,
            phone,
            manager_id
        } = req.body;

        await pool.query(
            `
            UPDATE users
            SET
                name = ?,
                phone = ?,
                manager_id = ?
            WHERE id = ?
            `,
            [
                name,
                phone,
                manager_id || null,
                req.user.id
            ]
        );

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully"
        });

    } catch (error) {

        console.error("UPDATE PROFILE ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update profile"
        });

    }

};

/* =====================================
   CHANGE PASSWORD
===================================== */

const changePassword = async (req, res) => {

    try {

        const { password } = req.body;

        if (!password || password.length < 4) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 4 characters"
            });
        }

        const hashedPassword =
            await bcrypt.hash(password, 10);

        await pool.query(
            `
            UPDATE users
            SET password = ?
            WHERE id = ?
            `,
            [
                hashedPassword,
                req.user.id
            ]
        );

        return res.status(200).json({
            success: true,
            message: "Password changed successfully"
        });

    } catch (error) {

        console.error("CHANGE PASSWORD ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to change password"
        });

    }

};

module.exports = {
    getProfile,
    updateProfile,
    changePassword
};