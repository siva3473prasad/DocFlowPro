const pool = require("../config/db");
const crypto = require("crypto");
const bcrypt = require("bcryptjs");

/* =====================================
   FORGOT PASSWORD
===================================== */

const forgotPassword = async (req, res) => {

    try {

        const { email } = req.body;

        const [users] = await pool.query(
            `
            SELECT *
            FROM users
            WHERE email = ?
            `,
            [email]
        );

        if (users.length === 0) {

            return res.status(404).json({
                success: false,
                message: "User not found"
            });

        }

        const token =
            crypto.randomBytes(32)
                .toString("hex");

        const expiry =
            new Date(
                Date.now() + 3600000
            );

        await pool.query(
            `
            UPDATE users
            SET
                reset_token = ?,
                reset_token_expiry = ?
            WHERE email = ?
            `,
            [
                token,
                expiry,
                email
            ]
        );

        return res.status(200).json({
            success: true,
            message: "Reset token generated",
            token
        });

    } catch (error) {

        console.error(
            "Forgot Password Error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

/* =====================================
   RESET PASSWORD
===================================== */

const resetPassword = async (req, res) => {

    try {

        const {
            token,
            newPassword
        } = req.body;

        const [users] = await pool.query(
            `
            SELECT *
            FROM users
            WHERE reset_token = ?
            AND reset_token_expiry > NOW()
            `,
            [token]
        );

        if (users.length === 0) {

            return res.status(400).json({
                success: false,
                message:
                    "Invalid or expired token"
            });

        }

        const hashedPassword =
            await bcrypt.hash(
                newPassword,
                10
            );

        await pool.query(
            `
            UPDATE users
            SET
                password = ?,
                reset_token = NULL,
                reset_token_expiry = NULL
            WHERE id = ?
            `,
            [
                hashedPassword,
                users[0].id
            ]
        );

        return res.status(200).json({
            success: true,
            message:
                "Password reset successful"
        });

    } catch (error) {

        console.error(
            "Reset Password Error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

/* =====================================
   CHANGE PASSWORD
===================================== */

const changePassword = async (req, res) => {

    try {

        const {
            password
        } = req.body;

        if (
            !password ||
            password.length < 4
        ) {

            return res.status(400).json({
                success: false,
                message:
                    "Password must be at least 4 characters"
            });

        }

        const hashedPassword =
            await bcrypt.hash(
                password,
                10
            );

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
            message:
                "Password changed successfully"
        });

    } catch (error) {

        console.error(
            "Change Password Error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    forgotPassword,
    resetPassword,
    changePassword
};