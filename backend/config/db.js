const mysql = require('mysql2/promise');
require('dotenv').config();
console.log("HOST:", process.env.DB_HOST);
console.log("USER:", process.env.DB_USER);
console.log("DB:", process.env.DB_NAME);
console.log("PASS:", process.env.DB_PASSWORD ? "FOUND" : "MISSING");

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

async function testConnection() {
    try {
        const connection = await pool.getConnection();
        console.log('Database Connected Successfully');
        connection.release();
    } catch (error) {
        console.error('Database Connection Failed:', error.message);
    }
}

testConnection();

module.exports = pool;