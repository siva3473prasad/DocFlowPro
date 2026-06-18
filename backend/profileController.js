const pool = require("../config/db");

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
`,
[req.user.id]
);

    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Profile not found"
      });
    }

    return res.status(200).json({
      success: true,
      profile: users[0]
    });

  } catch (error) {

    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

module.exports = {
  getProfile
};