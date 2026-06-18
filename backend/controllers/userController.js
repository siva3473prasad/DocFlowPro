const bcrypt = require("bcryptjs");
const pool = require("../config/db");

/* =====================================
GET USERS
===================================== */

const getUsers = async (req, res) => {
    try {

        const [users] = await pool.query(`
            SELECT
                u.id,
                u.employee_id,
                u.name,
                u.email,
                u.phone,
                u.status,
                u.department_id,
                u.role_id,
                r.role_name,
                d.department_name
            FROM users u
            LEFT JOIN roles r
                ON u.role_id = r.id
            LEFT JOIN departments d
                ON u.department_id = d.id
            ORDER BY u.id DESC
        `);

        return res.status(200).json({
            success: true,
            users
        });

    } catch (error) {

        console.error("Get Users Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

/* =====================================
CREATE USER
===================================== */

const createUser = async (req, res) => {

    try {

        const {
            employee_id,
            name,
            email,
            password,
            phone,
            role_id,
            department_id
        } = req.body;

        if (
            !employee_id ||
            !name ||
            !email ||
            !password ||
            !role_id
        ) {
            return res.status(400).json({
                success: false,
                message: "Required fields missing"
            });
        }

        const [existing] = await pool.query(
            `
            SELECT id
            FROM users
            WHERE email = ?
            OR employee_id = ?
            `,
            [email, employee_id]
        );

        if (existing.length > 0) {
            return res.status(400).json({
                success: false,
                message: "Email or Employee ID already exists"
            });
        }

        const hashedPassword =
            await bcrypt.hash(password, 10);

        await pool.query(
            `
            INSERT INTO users
            (
                employee_id,
                name,
                email,
                password,
                phone,
                role_id,
                department_id,
                status
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, 'active')
            `,
            [
                employee_id,
                name,
                email,
                hashedPassword,
                phone || null,
                role_id,
                department_id || null
            ]
        );

        return res.status(201).json({
            success: true,
            message: "User created successfully"
        });

    } catch (error) {

        console.error("Create User Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

/* =====================================
DISABLE USER
===================================== */

const disableUser = async (req, res) => {

    try {

        const userId = req.params.id;

        const [target] = await pool.query(
            `
            SELECT role_id
            FROM users
            WHERE id = ?
            `,
            [userId]
        );

        if (target.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        if (target[0].role_id === 1) {
            return res.status(403).json({
                success: false,
                message: "Super Admin cannot be disabled"
            });
        }

        await pool.query(
            `
            UPDATE users
            SET status = 'inactive'
            WHERE id = ?
            `,
            [userId]
        );

        return res.status(200).json({
            success: true,
            message: "User disabled successfully"
        });

    } catch (error) {

        console.error("Disable User Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

/* =====================================
ENABLE USER
===================================== */

const enableUser = async (req, res) => {

    try {

        const userId = req.params.id;

        const [target] = await pool.query(
            `
            SELECT id
            FROM users
            WHERE id = ?
            `,
            [userId]
        );

        if (target.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        await pool.query(
            `
            UPDATE users
            SET status = 'active'
            WHERE id = ?
            `,
            [userId]
        );

        return res.status(200).json({
            success: true,
            message: "User enabled successfully"
        });

    } catch (error) {

        console.error("Enable User Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

module.exports = {
    getUsers,
    createUser,
    disableUser,
    enableUser
};