const mysql = require('mysql2');
require('dotenv').config();

// Database connection with proper error handling
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root', 
    password: process.env.DB_PASS || '',
    database: process.env.DB_NAME || 'institute_management',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    reconnect: true,
    timezone: '+05:30' // India timezone
});

// Test connection immediately
pool.getConnection((err, connection) => {
    if (err) {
        console.error('❌ Database connection failed:', err.message);
    } else {
        console.log('✅ Connected to MySQL Database successfully!');
        connection.release();
    }
});

// Handle connection errors
pool.on('error', (err) => {
    console.error('Database error:', err);
    if (err.code === 'PROTOCOL_CONNECTION_LOST') {
        console.log('Reconnecting to database...');
    } else {
        throw err;
    }
});

module.exports = pool.promise();