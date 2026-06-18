const pool = require("../config/db");

const {
    createNotification
} = require("./notificationController");

/* =====================================
   GET PROJECTS
===================================== */

const getProjects = async (req, res) => {
    try {
        const [projects] = await pool.query(`
            SELECT *
            FROM projects
            ORDER BY id DESC
        `);

        return res.status(200).json({
            success: true,
            count: projects.length,
            projects
        });
    } catch (error) {
        console.error(
            "Get Projects Error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

/* =====================================
   CREATE PROJECT
===================================== */

const createProject = async (req, res) => {
    try {
        const {
            project_name,
            project_code,
            description,
            start_date,
            end_date
        } = req.body;

        if (
            !project_name ||
            !project_code
        ) {
            return res.status(400).json({
                success: false,
                message:
                    "Project name and code are required"
            });
        }

        const [existing] =
            await pool.query(
                `
                SELECT id
                FROM projects
                WHERE project_code = ?
                `,
                [project_code]
            );

        if (existing.length > 0) {
            return res.status(400).json({
                success: false,
                message:
                    "Project code already exists"
            });
        }

        const [result] =
            await pool.query(
                `
                INSERT INTO projects
                (
                    project_name,
                    project_code,
                    description,
                    start_date,
                    end_date,
                    status
                )
                VALUES
                (?, ?, ?, ?, ?, 'active')
                `,
                [
                    project_name,
                    project_code,
                    description || null,
                    start_date || null,
                    end_date || null
                ]
            );

        try {
            await createNotification(
                req.user.id,
                "Project Created",
                `Project ${project_name} created successfully`
            );
        } catch (e) {}

        return res.status(201).json({
            success: true,
            projectId: result.insertId,
            message:
                "Project created successfully"
        });
    } catch (error) {
        console.error(
            "Create Project Error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

/* =====================================
   CLOSE PROJECT
===================================== */

const closeProject = async (req, res) => {
    try {
        const projectId =
            req.params.id;

        const [rows] =
            await pool.query(
                `
                SELECT *
                FROM projects
                WHERE id = ?
                `,
                [projectId]
            );

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message:
                    "Project not found"
            });
        }

        await pool.query(
            `
            UPDATE projects
            SET status = 'closed'
            WHERE id = ?
            `,
            [projectId]
        );

        try {
            await createNotification(
                req.user.id,
                "Project Closed",
                `Project ${rows[0].project_name} closed`
            );
        } catch (e) {}

        return res.status(200).json({
            success: true,
            message:
                "Project closed successfully"
        });
    } catch (error) {
        console.error(
            "Close Project Error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

/* =====================================
   COMPLETE PROJECT
===================================== */

const completeProject = async (req, res) => {
    try {
        // Step 1: Backend protection check for Super Admin (role_id === 1)
        if (req.user.role_id !== 1) {
            return res.status(403).json({
                success: false,
                message: "Only Super Admin can complete projects"
            });
        }

        const projectId = req.params.id;

        await pool.query(
            `
            UPDATE projects
            SET status = 'completed'
            WHERE id = ?
            `,
            [projectId]
        );

        return res.status(200).json({
            success: true,
            message: "Project completed successfully"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

/* =====================================
   ASSIGN DEPARTMENT
===================================== */

const assignDepartment = async (req, res) => {
    try {
        const {
            projectId
        } = req.params;

        const {
            department_id
        } = req.body;

        if (!department_id) {
            return res.status(400).json({
                success: false,
                message:
                    "Department ID required"
            });
        }

        const [project] =
            await pool.query(
                `
                SELECT id
                FROM projects
                WHERE id = ?
                `,
                [projectId]
            );

        if (project.length === 0) {
            return res.status(404).json({
                success: false,
                message:
                    "Project not found"
            });
        }

        const [existing] =
            await pool.query(
                `
                SELECT id
                FROM project_departments
                WHERE project_id = ?
                AND department_id = ?
                `,
                [
                    projectId,
                    department_id
                ]
            );

        if (existing.length > 0) {
            return res.status(400).json({
                success: false,
                message:
                    "Department already assigned"
            });
        }

        await pool.query(
            `
            INSERT INTO project_departments
            (
                project_id,
                department_id
            )
            VALUES (?, ?)
            `,
            [
                projectId,
                department_id
            ]
        );

        return res.status(200).json({
            success: true,
            message:
                "Department assigned successfully"
        });
    } catch (error) {
        console.error(
            "Assign Department Error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

/* =====================================
   GET PROJECT TEAM
===================================== */

const getProjectTeam = async (req, res) => {
    try {
        const projectId = req.params.id;

        const [project] = await pool.query(
            `
            SELECT *
            FROM projects
            WHERE id = ?
            `,
            [projectId]
        );

        if (project.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        const [members] = await pool.query(
            `
            SELECT
                pa.assignment_role,
                u.id,
                u.name,
                u.department_id,
                d.department_name
            FROM project_assignments pa
            JOIN users u
                ON pa.user_id = u.id
            LEFT JOIN departments d
                ON u.department_id = d.id
            WHERE pa.project_id = ?
            ORDER BY d.department_name, u.name
            `,
            [projectId]
        );

        return res.status(200).json({
            success: true,
            project: project[0],
            members
        });
    } catch (error) {
        console.error(
            "Get Project Team Error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

/* =====================================
   ASSIGN USER TO PROJECT
===================================== */

const assignUserToProject = async (req, res) => {
    try {
        const { projectId } = req.params;

        const {
            user_id,
            assignment_role
        } = req.body;

        await pool.query(
            `
            INSERT INTO project_assignments
            (
                project_id,
                user_id,
                assignment_role
            )
            VALUES (?, ?, ?)
            `,
            [
                projectId,
                user_id,
                assignment_role
            ]
        );

        res.json({
            success: true,
            message: "User assigned successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getProjects,
    createProject,
    closeProject,
    completeProject,
    assignDepartment,
    getProjectTeam,
    assignUserToProject
};