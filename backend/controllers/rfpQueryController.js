const pool = require("../config/db");
const XLSX = require("xlsx");

/* =========================
   CREATE QUERY
========================= */

const createQuery = async (req, res) => {
  try {
    const {
      project_id,
      sr_no,
      section_name,
      ref_para_no,
      ref_page_no,
      description,
      para_heading,
      vendor_description,
      hsl_query
    } = req.body;

    if (!project_id) {
      return res.status(400).json({
        success: false,
        message: "Project ID is required"
      });
    }

    const [result] = await pool.query(
      `
      INSERT INTO rfp_queries
      (
        project_id,
        department_id,
        sr_no,
        section_name,
        ref_para_no,
        ref_page_no,
        description,
        para_heading,
        vendor_description,
        hsl_query,
        created_by,
        status
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'draft')
      `,
      [
        project_id,
        req.user.department_id,
        sr_no || null,
        section_name || null,
        ref_para_no || null,
        ref_page_no || null,
        description || null,
        para_heading || null,
        vendor_description || null,
        hsl_query || null,
        req.user.id
      ]
    );

    res.status(201).json({
      success: true,
      query_id: result.insertId,
      message: "Query created successfully"
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* =========================
   UPDATE QUERY
========================= */

const updateQuery = async (req, res) => {
  try {
    console.log("=================================");
    console.log("UPDATE QUERY API HIT");
    console.log("Query ID:", req.params.id);
    console.log("Body:", req.body);
    console.log("=================================");

    const {
      vendor_description,
      hsl_query
    } = req.body;

    const [result] = await pool.query(
      `
      UPDATE rfp_queries
      SET
        vendor_description = ?,
        hsl_query = ?
      WHERE id = ?
      `,
      [
        vendor_description,
        hsl_query,
        req.params.id
      ]
    );

    console.log("Affected Rows:", result.affectedRows);

    res.json({
      success: true,
      message: "Query updated successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* =========================
   SUBMIT QUERY
========================= */

const submitQuery = async (req, res) => {
  try {
    await pool.query(
      `
      UPDATE rfp_queries
      SET status='submitted'
      WHERE id=?
      `,
      [req.params.id]
    );

    res.json({
      success: true,
      message: "Submitted to Department Admin"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* =========================
   APPROVE QUERY
========================= */

const approveQuery = async (req, res) => {
  try {
    const queryId = req.params.id;

    const [rows] = await pool.query(
      `
      SELECT *
      FROM rfp_queries
      WHERE id = ?
      `,
      [queryId]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Query not found"
      });
    }

    const query = rows[0];
    let nextStatus = query.status;

    // Track the approval based on the current status AND user role
    if (req.user.role_id === 3 && query.status === "submitted") {
      await pool.query(
        `
        UPDATE rfp_queries
        SET
          status='dept_reviewed',
          dept_approved_by=?
        WHERE id=?
        `,
        [req.user.id, queryId]
      );
      nextStatus = 'dept_reviewed';
    } 
    else if (req.user.role_id === 2 && query.status === "dept_reviewed") {
      await pool.query(
        `
        UPDATE rfp_queries
        SET
          status='project_reviewed',
          project_approved_by=?
        WHERE id=?
        `,
        [req.user.id, queryId]
      );
      nextStatus = 'project_reviewed';
    } 
    else if (req.user.role_id === 1 && query.status === "project_reviewed") {
      await pool.query(
        `
        UPDATE rfp_queries
        SET
          status='approved',
          super_approved_by=?
        WHERE id=?
        `,
        [req.user.id, queryId]
      );
      nextStatus = 'approved';
    } 
    else {
      return res.status(400).json({
        success: false,
        message: "Not allowed"
      });
    }

    res.json({
      success: true,
      message: `Moved to ${nextStatus}`
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* =========================
   REJECT QUERY
========================= */

const rejectQuery = async (req, res) => {
  try {
    await pool.query(
      `
      UPDATE rfp_queries
      SET status='rejected'
      WHERE id=?
      `,
      [req.params.id]
    );

    res.json({
      success: true,
      message: "Query rejected successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* =========================
   GET QUERIES BY PROJECT
========================= */

const getQueriesByProject = async (req, res) => {
  try {
    const [queries] = await pool.query(
      `
      SELECT
        q.*,
        p.project_name,
        p.project_code,
        u.name AS created_by_name,
        da.name AS dept_admin_name,
        pa.name AS project_admin_name,
        sa.name AS super_admin_name
      FROM rfp_queries q
      LEFT JOIN projects p
        ON q.project_id = p.id
      LEFT JOIN users u
        ON q.created_by = u.id
      LEFT JOIN users da
        ON q.dept_approved_by = da.id
      LEFT JOIN users pa
        ON q.project_approved_by = pa.id
      LEFT JOIN users sa
        ON q.super_approved_by = sa.id
      WHERE q.project_id = ?
      ORDER BY q.id DESC
      `,
      [req.params.projectId]
    );

    res.json({
      success: true,
      count: queries.length,
      queries
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* =========================
   GET ALL QUERIES
========================= */

const getAllQueries = async (req, res) => {
  try {
    let sql = `
      SELECT
        q.*,
        p.project_name,
        p.project_code,
        u.name AS created_by_name,
        d.department_name,
        da.name AS dept_admin_name,
        pa.name AS project_admin_name,
        sa.name AS super_admin_name
      FROM rfp_queries q
      LEFT JOIN projects p
        ON q.project_id = p.id
      LEFT JOIN users u
        ON q.created_by = u.id
      LEFT JOIN departments d
        ON q.department_id = d.id
      LEFT JOIN users da
        ON q.dept_approved_by = da.id
      LEFT JOIN users pa
        ON q.project_approved_by = pa.id
      LEFT JOIN users sa
        ON q.super_approved_by = sa.id
    `;
    let params = [];

    if (req.user.role_id === 4) {
      // User sees only own queries
      sql += ` WHERE q.created_by = ? `;
      params.push(req.user.id);
    } 
    else if (req.user.role_id === 3) {
      // Department admin sees only submitted and department-reviewed queries of their department
      sql += ` WHERE q.department_id = ? `;
      params.push(req.user.department_id);
    } 
    else if (req.user.role_id === 2) {
      // Project Manager sees only department-approved queries
      sql += ` WHERE q.status IN ('dept_reviewed','project_reviewed') `;
    } 
    else if (req.user.role_id === 1) {
      // Super Admin sees only project-approved queries
      sql += ` WHERE q.status IN ('project_reviewed','approved') `;
    }

    sql += ` ORDER BY q.id DESC `;

    const [queries] = await pool.query(sql, params);

    res.json({
      success: true,
      queries
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* =========================
   DELETE QUERY
========================= */

const deleteQuery = async (req, res) => {
  try {
    const [result] = await pool.query(
      `
      DELETE FROM rfp_queries
      WHERE id = ?
      `,
      [req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Query not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Query deleted successfully"
    });

  } catch (error) {
    console.error("Delete Query Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* =========================
   EXPORT QUERIES EXCEL
========================= */

const exportQueries = async (req, res) => {
  try {
    const [queries] = await pool.query(`
      SELECT
        q.id,
        p.project_name,
        q.sr_no,
        q.section_name,
        q.ref_para_no,
        q.para_heading,
        q.description,
        q.hsl_query,
        q.status,
        da.name AS dept_admin_name,
        pa.name AS project_admin_name,
        sa.name AS super_admin_name
      FROM rfp_queries q
      LEFT JOIN projects p
        ON q.project_id = p.id
      LEFT JOIN users da
        ON q.dept_approved_by = da.id
      LEFT JOIN users pa
        ON q.project_approved_by = pa.id
      LEFT JOIN users sa
        ON q.super_approved_by = sa.id
      ORDER BY q.id
    `);

    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.json_to_sheet(queries);

    XLSX.utils.book_append_sheet(workbook, worksheet, "Queries");

    const buffer = XLSX.write(workbook, {
      type: "buffer",
      bookType: "xlsx"
    });

    res.setHeader(
      "Content-Disposition",
      "attachment; filename=rfp_queries.xlsx"
    );
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );

    res.send(buffer);

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* =========================
   SYSTEM RESET
========================= */

const systemReset = async (req, res) => {
  try {
    if (req.user.role_id !== 1) {
      return res.status(403).json({
        success: false,
        message: "Only Super Admin can perform reset"
      });
    }

    await pool.query("DELETE FROM rfp_queries");
    await pool.query("DELETE FROM notifications");
    await pool.query("DELETE FROM audit_logs");
    await pool.query("DELETE FROM documents");

    res.json({
      success: true,
      message: "System Reset Completed"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createQuery,
  updateQuery,
  submitQuery,
  approveQuery,
  rejectQuery,
  getQueriesByProject,
  getAllQueries,
  deleteQuery,
  exportQueries,
  systemReset
};