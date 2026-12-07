require("dotenv").config();
const mysql = require("mysql2/promise");

if(!process.env.DB_HOST || !process.env.DB_PORT 
    || !process.env.DB_NAME || !process.env.DB_USER 
    || !process.env.DB_PASSWORD) {
    console.error("Database configuration is missing. Please set the required environment variables.");
    process.exit(1);
}
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,  
    waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0
});

function getPoolConnection(staffUser, staffPassword) {
    if(!staffUser) return pool; 
    return mysql.createPool({
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        database: process.env.DB_NAME,
        user: staffUser || process.env.DB_USER,
        password: staffPassword || process.env.DB_PASSWORD, 
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0
    });
}
module.exports = { pool, getPoolConnection };