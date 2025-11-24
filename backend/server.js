const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Database connection
const db = require('./config/database');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend/public')));

// API Routes
app.get('/api/students', async (req, res) => {
    try {
        const { search, course, status } = req.query;
        let query = `SELECT * FROM students WHERE 1=1`;
        const params = [];

        if (search) {
            query += ` AND (full_name LIKE ? OR admission_no LIKE ? OR phone LIKE ?)`;
            params.push(`%${search}%`, `%${search}%`, `%${search}%`);
        }

        if (course && course !== 'all') {
            query += ` AND course_enrolled = ?`;
            params.push(course);
        }

        if (status && status !== 'all') {
            query += ` AND status = ?`;
            params.push(status);
        }

        query += ` ORDER BY created_at DESC`;

        const [rows] = await db.execute(query, params);
        res.json({ success: true, data: rows });
    } catch (error) {
        console.error('Error fetching students:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

app.post('/api/students', async (req, res) => {
    try {
        const { full_name, email, phone, guardian_name, guardian_phone, course_enrolled } = req.body;
        
        // Generate admission number
        const [count] = await db.execute('SELECT COUNT(*) as total FROM students WHERE YEAR(created_at) = YEAR(CURDATE())');
        const admission_no = `STJ/${new Date().getFullYear()}/${String(count[0].total + 1).padStart(3, '0')}`;

        const [result] = await db.execute(
            'INSERT INTO students (admission_no, full_name, email, phone, guardian_name, guardian_phone, course_enrolled) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [admission_no, full_name, email, phone, guardian_name, guardian_phone, course_enrolled]
        );

        res.json({ 
            success: true, 
            message: 'Student added successfully',
            student: { id: result.insertId, admission_no, ...req.body }
        });
    } catch (error) {
        console.error('Error adding student:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

app.put('/api/students/:id', async (req, res) => {
    try {
        const { full_name, email, phone, guardian_name, guardian_phone, course_enrolled, status } = req.body;
        
        await db.execute(
            'UPDATE students SET full_name=?, email=?, phone=?, guardian_name=?, guardian_phone=?, course_enrolled=?, status=? WHERE id=?',
            [full_name, email, phone, guardian_name, guardian_phone, course_enrolled, status, req.params.id]
        );

        res.json({ success: true, message: 'Student updated successfully' });
    } catch (error) {
        console.error('Error updating student:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

app.delete('/api/students/:id', async (req, res) => {
    try {
        await db.execute('DELETE FROM students WHERE id=?', [req.params.id]);
        res.json({ success: true, message: 'Student deleted successfully' });
    } catch (error) {
        console.error('Error deleting student:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

app.get('/api/courses', async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM courses ORDER BY name');
        res.json({ success: true, data: rows });
    } catch (error) {
        console.error('Error fetching courses:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

app.get('/api/invoices', async (req, res) => {
    try {
        const { status, search } = req.query;
        let query = `SELECT * FROM invoices WHERE 1=1`;
        const params = [];

        if (status && status !== 'all') {
            query += ` AND status = ?`;
            params.push(status);
        }

        if (search) {
            query += ` AND (student_name LIKE ? OR invoice_no LIKE ?)`;
            params.push(`%${search}%`, `%${search}%`);
        }

        query += ` ORDER BY created_at DESC`;

        const [rows] = await db.execute(query, params);
        res.json({ success: true, data: rows });
    } catch (error) {
        console.error('Error fetching invoices:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

app.post('/api/invoices', async (req, res) => {
    try {
        const { student_id, student_name, course_name, amount, due_date } = req.body;
        
        // Generate invoice number
        const [count] = await db.execute('SELECT COUNT(*) as total FROM invoices WHERE YEAR(created_at) = YEAR(CURDATE())');
        const invoice_no = `STJ-INV-${new Date().getFullYear()}-${String(count[0].total + 1).padStart(3, '0')}`;

        const [result] = await db.execute(
            'INSERT INTO invoices (invoice_no, student_id, student_name, course_name, amount, balance, due_date) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [invoice_no, student_id, student_name, course_name, amount, amount, due_date]
        );

        res.json({ 
            success: true, 
            message: 'Invoice created successfully',
            invoice: { id: result.insertId, invoice_no, ...req.body, balance: amount, paid_amount: 0, status: 'Pending' }
        });
    } catch (error) {
        console.error('Error creating invoice:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

app.post('/api/invoices/:id/payment', async (req, res) => {
    try {
        const { amount, payment_mode } = req.body;
        
        const [invoice] = await db.execute('SELECT * FROM invoices WHERE id=?', [req.params.id]);
        if (!invoice[0]) {
            return res.status(404).json({ success: false, error: 'Invoice not found' });
        }

        const newPaidAmount = parseFloat(invoice[0].paid_amount) + parseFloat(amount);
        const newBalance = parseFloat(invoice[0].amount) - newPaidAmount;
        const newStatus = newBalance <= 0 ? 'Paid' : newPaidAmount > 0 ? 'Partial' : 'Pending';

        await db.execute(
            'UPDATE invoices SET paid_amount=?, balance=?, status=?, payment_mode=?, payment_date=NOW() WHERE id=?',
            [newPaidAmount, newBalance, newStatus, payment_mode, req.params.id]
        );

        res.json({ 
            success: true, 
            message: 'Payment recorded successfully',
            payment: { amount, payment_mode, newStatus, newBalance }
        });
    } catch (error) {
        console.error('Error recording payment:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Test database connection
app.get('/api/test', async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT 1 + 1 AS result');
        res.json({ 
            success: true, 
            message: 'Database connected successfully!',
            data: rows 
        });
    } catch (error) {
        res.json({ 
            success: false, 
            message: 'Database connection failed!',
            error: error.message 
        });
    }
});
// Expenses API Routes
app.get('/api/expenses', async (req, res) => {
    try {
        const { category, month, year } = req.query;
        let query = `SELECT * FROM expenses WHERE 1=1`;
        const params = [];

        if (category && category !== 'all') {
            query += ` AND category = ?`;
            params.push(category);
        }

        if (month && year) {
            query += ` AND MONTH(expense_date) = ? AND YEAR(expense_date) = ?`;
            params.push(month, year);
        }

        query += ` ORDER BY expense_date DESC`;

        const [rows] = await db.execute(query, params);
        res.json({ success: true, data: rows });
    } catch (error) {
        console.error('Error fetching expenses:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

app.post('/api/expenses', async (req, res) => {
    try {
        const { description, category, amount, expense_date, payment_mode, receipt_no, notes } = req.body;
        
        const [result] = await db.execute(
            'INSERT INTO expenses (description, category, amount, expense_date, payment_mode, receipt_no, notes) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [description, category, amount, expense_date, payment_mode, receipt_no, notes]
        );

        res.json({ 
            success: true, 
            message: 'Expense added successfully',
            expense: { id: result.insertId, ...req.body }
        });
    } catch (error) {
        console.error('Error adding expense:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

app.put('/api/expenses/:id', async (req, res) => {
    try {
        const { description, category, amount, expense_date, payment_mode, receipt_no, notes } = req.body;
        
        await db.execute(
            'UPDATE expenses SET description=?, category=?, amount=?, expense_date=?, payment_mode=?, receipt_no=?, notes=? WHERE id=?',
            [description, category, amount, expense_date, payment_mode, receipt_no, notes, req.params.id]
        );

        res.json({ success: true, message: 'Expense updated successfully' });
    } catch (error) {
        console.error('Error updating expense:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

app.delete('/api/expenses/:id', async (req, res) => {
    try {
        await db.execute('DELETE FROM expenses WHERE id=?', [req.params.id]);
        res.json({ success: true, message: 'Expense deleted successfully' });
    } catch (error) {
        console.error('Error deleting expense:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});
// Serve frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/public/index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log('🚀 ==================================');
    console.log('🎓 ST JAMES EDU - Management System');
    console.log('📱 Backend: http://localhost:' + PORT);
    console.log('🗄️  API Test: http://localhost:' + PORT + '/api/test');
    console.log('👨‍🎓 Students API: http://localhost:' + PORT + '/api/students');
    console.log('💰 Invoices API: http://localhost:' + PORT + '/api/invoices');
    console.log('🚀 ==================================');
});