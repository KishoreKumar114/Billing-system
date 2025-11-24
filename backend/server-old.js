const express = require('express');
const cors = require('cors');
const db = require('./config/database');  // Add this line

const app = express();
const PORT = 3000;

// Test database connection
app.get('/api/db-test', async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM students');
        res.json({ 
            success: true, 
            message: `✅ Database connected! Found ${rows.length} students`,
            data: rows 
        });
    } catch (error) {
        res.json({ 
            success: false, 
            message: '❌ Database connection failed!',
            error: error.message 
        });
    }
});

// Existing routes...
app.listen(PORT, () => {
    console.log('🚀 Server started: http://localhost:3000');
    console.log('🗄️  DB Test: http://localhost:3000/api/db-test');
});