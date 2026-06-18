const pool = require('../config/db');

const getDepartments = async (req, res) => {
    try {

        const [departments] = await pool.query(
            `SELECT * FROM departments
             ORDER BY department_name`
        );

        return res.status(200).json({
            success: true,
            departments
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

module.exports = {
    getDepartments
};