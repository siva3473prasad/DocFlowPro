const XLSX = require('xlsx');
const bcrypt = require('bcryptjs');
const pool = require('../config/db');
const { createAuditLog } = require('./auditController');
const { createNotification } = require('./notificationController');

/* =====================================
   LOOKUP MAPS
===================================== */

async function getLookupMaps() {

    const [departments] =
        await pool.query(
            'SELECT id, department_name FROM departments'
        );

    const [roles] =
        await pool.query(
            'SELECT id, role_name FROM roles'
        );

    const departmentMap = {};

    departments.forEach((dept) => {
        departmentMap[
            dept.department_name.trim().toLowerCase()
        ] = dept.id;
    });

    const roleMap = {};

    roles.forEach((role) => {
        roleMap[
            role.role_name.trim().toLowerCase()
        ] = role.id;
    });

    return { departmentMap, roleMap };
}

/* =====================================
   EXISTING EMAILS AND EMPLOYEE IDS
===================================== */

async function getExistingData() {

    const [users] =
        await pool.query(
            'SELECT email, employee_id FROM users'
        );

    const existingEmails = new Set(
        users.map(user => user.email.trim().toLowerCase())
    );

    const existingEmployeeIds = new Set(
        users
            .filter(user => user.employee_id)
            .map(user => String(user.employee_id).trim().toLowerCase())
    );

    return { existingEmails, existingEmployeeIds };
}

/* =====================================
   PARSE EXCEL
===================================== */

function parseExcelBuffer(buffer) {

    const workbook = XLSX.read(buffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];

    return XLSX.utils.sheet_to_json(sheet, { defval: '' });
}

/* =====================================
   NORMALIZE USER ROW
===================================== */

function normalizeRow(row) {

    const normalized = {};

    Object.keys(row).forEach((key) => {
        normalized[String(key).trim().toLowerCase()] = row[key];
    });

    return {
        employee_id:
            String(normalized.employee_id || '')
                .replace(/\s+/g, '')
                .trim(),

        name:
            String(normalized.name || '')
                .replace(/\s+/g, ' ')
                .trim(),

        email:
            String(normalized.email || '')
                .replace(/\s+/g, '')
                .trim()
                .toLowerCase(),

        password:
            String(normalized.password || '')
                .replace(/\s+/g, '')
                .trim(),

        phone:
            String(normalized.phone || '')
                .replace(/\s+/g, '')
                .trim(),

        department:
            String(normalized.department || '')
                .replace(/\s+/g, ' ')
                .trim(),

        role:
            String(normalized.role || '')
                .replace(/\s+/g, '')
                .trim()
                .toLowerCase()
    };
}

/* =====================================
   IMPORT USERS
===================================== */

const importUsers = async (req, res) => {

    try {

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Excel file is required'
            });
        }

        const rows = parseExcelBuffer(req.file.buffer);

        if (rows.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Excel file contains no records'
            });
        }

        const { departmentMap, roleMap } = await getLookupMaps();

        const {
            existingEmails,
            existingEmployeeIds
        } = await getExistingData();

        const processedEmails = new Set();
        const processedEmployeeIds = new Set();

        let successfulImports = 0;
        const failedRecords = [];

        for (let index = 0; index < rows.length; index++) {

            const rowNumber = index + 2;
            const record = normalizeRow(rows[index]);

            // Validate required fields
            if (
                !record.name ||
                !record.email ||
                !record.password ||
                !record.department ||
                !record.role
            ) {
                failedRecords.push({
                    row: rowNumber,
                    email: record.email || null,
                    reason: 'Missing required fields'
                });
                continue;
            }

            // Check duplicate email
            if (
                existingEmails.has(record.email) ||
                processedEmails.has(record.email)
            ) {
                failedRecords.push({
                    row: rowNumber,
                    email: record.email,
                    reason: 'Duplicate email'
                });
                continue;
            }

            // Check duplicate employee ID
            const employeeId =
                record.employee_id ||
                `EMP${Date.now()}${index}`;

            if (
                record.employee_id &&
                (
                    existingEmployeeIds.has(
                        record.employee_id.toLowerCase()
                    ) ||
                    processedEmployeeIds.has(
                        record.employee_id.toLowerCase()
                    )
                )
            ) {
                failedRecords.push({
                    row: rowNumber,
                    email: record.email,
                    reason: `Duplicate employee ID: ${record.employee_id}`
                });
                continue;
            }

            // Validate department
            const departmentId =
                departmentMap[record.department.toLowerCase()];

            if (!departmentId) {
                failedRecords.push({
                    row: rowNumber,
                    email: record.email,
                    reason: `Department not found: ${record.department}`
                });
                continue;
            }

            // Validate role
            const roleId = roleMap[record.role.toLowerCase()];

            if (!roleId) {
                failedRecords.push({
                    row: rowNumber,
                    email: record.email,
                    reason: `Role not found: ${record.role}`
                });
                continue;
            }

            try {

                const hashedPassword =
                    await bcrypt.hash(record.password, 10);

                await pool.query(
                    `
                    INSERT INTO users
                    (
                        employee_id,
                        name,
                        email,
                        password,
                        phone,
                        department_id,
                        role_id,
                        status
                    )
                    VALUES (?, ?, ?, ?, ?, ?, ?, 'active')
                    `,
                    [
                        employeeId,
                        record.name,
                        record.email,
                        hashedPassword,
                        record.phone || null,
                        departmentId,
                        roleId
                    ]
                );

                processedEmails.add(record.email);
                existingEmails.add(record.email);

                processedEmployeeIds.add(employeeId.toLowerCase());
                existingEmployeeIds.add(employeeId.toLowerCase());

                successfulImports++;

            } catch (error) {

                failedRecords.push({
                    row: rowNumber,
                    email: record.email,
                    reason: error.message
                });
            }
        }

        const totalRecords = rows.length;
        const failedCount = failedRecords.length;

        // Log import
        await pool.query(
            `
            INSERT INTO excel_import_logs
            (
                file_name,
                total_records,
                successful_imports,
                failed_records,
                details
            )
            VALUES (?, ?, ?, ?, ?)
            `,
            [
                req.file.originalname,
                totalRecords,
                successfulImports,
                failedCount,
                JSON.stringify(failedRecords)
            ]
        );

        // Audit log
        await createAuditLog(
            req.user.id,
            'IMPORT',
            'USERS',
            `Imported ${successfulImports} users`,
            req.ip
        );

        // Notification
        await createNotification(
            req.user.id,
            'Users Imported',
            `${successfulImports} users imported successfully`
        );

        return res.status(200).json({
            success: true,
            totalRecords,
            successfulImports,
            failedRecords
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

/* =====================================
   IMPORT RFP QUERIES
===================================== */

const importRfpQueries = async (req, res) => {

    const connection = await pool.getConnection();

    try {

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Excel file is required'
            });
        }

        const { project_id } = req.body;

        if (!project_id) {
            return res.status(400).json({
                success: false,
                message: 'project_id is required'
            });
        }

        const workbook = XLSX.read(req.file.buffer, { type: 'buffer' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const rawRows = XLSX.utils.sheet_to_json(worksheet, { defval: '' });

        if (rawRows.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Excel contains no records'
            });
        }

        /* ── Normalize all header keys to lowercase ── */
        const rows = rawRows.map((row) => {
            const obj = {};
            Object.keys(row).forEach((key) => {
                obj[key.trim().toLowerCase()] = row[key];
            });
            return obj;
        });

        await connection.beginTransaction();

        let imported = 0;
        const failedRecords = [];

        for (let index = 0; index < rows.length; index++) {

            const row = rows[index];

            /* ── Read columns — works for both snake_case and legacy headers ── */

            const srNo =
                row['sr_no']   ||   // exported Excel / snake_case
                row['sr.no']   ||   // legacy: Sr.No  → lowercased
                row['sr.no.']  ||   // legacy: Sr.NO  → lowercased
                row['sr no']   ||   // legacy: Sr No  → lowercased
                null;

            const sectionName =
                row['section_name'] ||  // snake_case
                row['section']      ||  // legacy
                null;

            const refParaNo =
                row['ref_para_no']  ||  // snake_case
                row['ref. para.no'] ||  // legacy
                row['ref para no']  ||  // legacy
                null;

            const refPageNo =
                row['ref_page_no']  ||  // snake_case
                row['ref.page.no']  ||  // legacy
                row['ref page no']  ||  // legacy
                null;

            const paraHeading =
                row['para_heading']  ||  // snake_case
                row['para.heading']  ||  // legacy
                row['para heading']  ||  // legacy
                null;

            const description =
                row['description'] ||  // snake_case / legacy (same key)
                null;

            const vendorDescription =
                row['vendor_description'] ||  // snake_case
                row['vendor description']  ||  // legacy
                null;

            const hslQuery =
                row['hsl_query'] ||  // snake_case
                row['hsl query'] ||  // legacy
                null;

            /* ── Skip completely empty rows ── */
            if (!sectionName && !description) {
                failedRecords.push({
                    row:    index + 2,
                    reason: 'Empty row — no section_name or description'
                });
                continue;
            }

            /* ── Skip duplicate SR No within the same project ── */
            if (srNo) {
                const [existing] = await connection.query(
                    `
                    SELECT id FROM rfp_queries
                    WHERE project_id = ? AND sr_no = ?
                    `,
                    [project_id, srNo]
                );

                if (existing.length > 0) {
                    failedRecords.push({
                        row:    index + 2,
                        reason: `Duplicate SR No: ${srNo}`
                    });
                    continue;
                }
            }

            await connection.query(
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
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                `,
                [
                    project_id,
                    req.user ? req.user.department_id : 1,
                    srNo,
                    sectionName,
                    refParaNo,
                    refPageNo,
                    description,
                    paraHeading,
                    vendorDescription,
                    hslQuery,
                    req.user ? req.user.id : 1,
                    'draft'
                ]
            );

            imported++;
        }

        /* ── Log import ── */
        await connection.query(
            `
            INSERT INTO excel_import_logs
            (
                file_name,
                total_records,
                successful_imports,
                failed_records,
                details
            )
            VALUES (?, ?, ?, ?, ?)
            `,
            [
                req.file.originalname,
                rows.length,
                imported,
                failedRecords.length,
                JSON.stringify(failedRecords)
            ]
        );

        await connection.commit();

        // Audit log
        await createAuditLog(
            req.user.id,
            'IMPORT',
            'RFP_QUERIES',
            `Imported ${imported} RFP Queries`,
            req.ip
        );

        // Notification
        await createNotification(
            req.user.id,
            'RFP Import',
            `${imported} RFP queries imported successfully`
        );

        return res.status(200).json({
            success:      true,
            totalRecords: rows.length,
            imported,
            failedRecords,
            message:      `${imported} RFP Queries Imported Successfully`
        });

    } catch (error) {

        await connection.rollback();
        console.error(error);

        return res.status(500).json({
            success: false,
            message: error.message
        });

    } finally {

        connection.release();
    }
};

module.exports = {
    importUsers,
    importRfpQueries
};