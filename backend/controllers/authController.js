const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("../config/db");

/* =====================================
   LOGIN
===================================== */

const login = async (req, res) => {
    try {
        const {
            email,
            password
        } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const [rows] = await pool.query(
            `
            SELECT
                u.id,
                u.employee_id,
                u.name,
                u.email,
                u.password,
                u.department_id,
                u.role_id,
                u.status,
                r.role_name
            FROM users u
            LEFT JOIN roles r
                ON u.role_id = r.id
            WHERE u.email = ?
            `,
            [email]
        );

        if (rows.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            });
        }

        const user = rows[0];

        /* =====================================
           CHECK PROJECT ASSIGNMENT ROLE
        ===================================== */

        const [assignment] = await pool.query(
            `
            SELECT assignment_role
            FROM project_assignments
            WHERE user_id = ?
            LIMIT 1
            `,
            [user.id]
        );

        let effectiveRole = user.role_name;
        let effectiveRoleId = user.role_id;

        if (assignment.length > 0) {
            if (assignment[0].assignment_role === "project_manager") {
                effectiveRole = "project_admin";
                effectiveRoleId = 2;
            } else if (assignment[0].assignment_role === "department_admin") {
                effectiveRole = "department_admin";
                effectiveRoleId = 3;
            }
        }

        if (user.status !== "active") {
            return res.status(403).json({
                success: false,
                message: "Account inactive"
            });
        }

        const validPassword = await bcrypt.compare(
            password,
            user.password
        );

        if (!validPassword) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                employee_id: user.employee_id,
                email: user.email,
                role: effectiveRole,
                role_name: effectiveRole,
                role_id: effectiveRoleId,
                department_id: user.department_id
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );

        return res.status(200).json({
            success: true,
            token,
            user: {
                id: user.id,
                employee_id: user.employee_id,
                name: user.name,
                email: user.email,
                role: effectiveRole,
                role_name: effectiveRole,
                role_id: effectiveRoleId,
                department_id: user.department_id
            }
        });

    } catch (error) {
        console.error(
            "LOGIN ERROR:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};

module.exports = {
    login
};