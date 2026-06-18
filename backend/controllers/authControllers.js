const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');

const login = async (req, res) => {
    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email and password are required'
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
                message: 'Invalid email or password'
            });
        }

        const user = rows[0];

        const isPasswordValid =
            await bcrypt.compare(
                password,
                user.password
            );

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                email: user.email,
                role: user.role_name,
                department_id: user.department_id
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '7d'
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
                role: user.role_name,
                role_id: user.role_id,
                department_id: user.department_id
            }
        });

    } catch (error) {

        console.error(
            'Login error:',
            error.message
        );

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });

    }
};

module.exports = {
    login
};