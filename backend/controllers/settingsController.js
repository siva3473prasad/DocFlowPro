const pool = require("../config/db");

const systemReset = async (req, res) => {
  try {

    await pool.query("SET FOREIGN_KEY_CHECKS = 0");

    await pool.query("DELETE FROM documents");
    await pool.query("DELETE FROM rfp_queries");
    await pool.query("DELETE FROM notifications");
    await pool.query("DELETE FROM audit_logs");
    await pool.query("DELETE FROM project_assignments");
    await pool.query("DELETE FROM projects");

    await pool.query("SET FOREIGN_KEY_CHECKS = 1");

    return res.status(200).json({
      success: true,
      message: "System Reset Completed Successfully"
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
  systemReset
};