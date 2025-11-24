/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const API_BASE = 'http://localhost:3000/api';

function App() {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [institute, setInstitute] = useState({});
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(false);
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [editingCourse, setEditingCourse] = useState(null);
  const [invoices, setInvoices] = useState([]);
  const [showCreateInvoice, setShowCreateInvoice] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [invoiceFilter, setInvoiceFilter] = useState('all');
  const [showAddCourse, setShowAddCourse] = useState(false);
  
  // Monthly Expenses States
  const [expenses, setExpenses] = useState([]);
  const [showAddExpense, setShowAddExpense] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [expenseFilter, setExpenseFilter] = useState('all');

  // Fetch all data from backend
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch students
      const studentsRes = await fetch(`${API_BASE}/students`);
      const studentsData = await studentsRes.json();
      if (studentsData.success) setStudents(studentsData.data);

      // Fetch courses
      const coursesRes = await fetch(`${API_BASE}/courses`);
      const coursesData = await coursesRes.json();
      if (coursesData.success) setCourses(coursesData.data);

      // Fetch invoices
      const invoicesRes = await fetch(`${API_BASE}/invoices`);
      const invoicesData = await invoicesRes.json();
      if (invoicesData.success) setInvoices(invoicesData.data);

      // Fetch expenses
      const expensesRes = await fetch(`${API_BASE}/expenses`);
      const expensesData = await expensesRes.json();
      if (expensesData.success) setExpenses(expensesData.data);

    } catch (error) {
      console.error('Error fetching data:', error);
      alert('Error connecting to server. Please check if backend is running.');
    } finally {
      setLoading(false);
    }
  };

  // Add Student with API call
  const addStudent = async (studentData) => {
    try {
      const response = await fetch(`${API_BASE}/students`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(studentData),
      });
      
      const result = await response.json();
      
      if (result.success) {
        setStudents(prev => [...prev, result.student]);
        setShowAddStudent(false);
        alert('Student added successfully to St. James Educational Institute!');
        fetchData(); // Refresh data
      } else {
        alert('Error adding student: ' + result.error);
      }
    } catch (error) {
      console.error('Error adding student:', error);
      alert('Error adding student. Please try again.');
    }
  };

  // Update Student with API call
  const updateStudent = async (studentData) => {
    try {
      const response = await fetch(`${API_BASE}/students/${editingStudent.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(studentData),
      });
      
      const result = await response.json();
      
      if (result.success) {
        setStudents(prev => 
          prev.map(student => 
            student.id === editingStudent.id 
              ? { ...student, ...studentData }
              : student
          )
        );
        setEditingStudent(null);
        alert('Student updated successfully!');
        fetchData(); // Refresh data
      } else {
        alert('Error updating student: ' + result.error);
      }
    } catch (error) {
      console.error('Error updating student:', error);
      alert('Error updating student. Please try again.');
    }
  };

  // Delete Student with API call
  const deleteStudent = async (studentId) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        const response = await fetch(`${API_BASE}/students/${studentId}`, {
          method: 'DELETE',
        });
        
        const result = await response.json();
        
        if (result.success) {
          setStudents(prev => prev.filter(student => student.id !== studentId));
          alert('Student deleted successfully!');
          fetchData(); // Refresh data
        } else {
          alert('Error deleting student: ' + result.error);
        }
      } catch (error) {
        console.error('Error deleting student:', error);
        alert('Error deleting student. Please try again.');
      }
    }
  };

  // Add Course with API call
  const addCourse = async (courseData) => {
    try {
      const response = await fetch(`${API_BASE}/courses`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(courseData),
      });
      
      const result = await response.json();
      
      if (result.success) {
        setCourses(prev => [...prev, result.course]);
        setShowAddCourse(false);
        alert('Course added successfully!');
        fetchData(); // Refresh data
      } else {
        alert('Error adding course: ' + result.error);
      }
    } catch (error) {
      console.error('Error adding course:', error);
      alert('Error adding course. Please try again.');
    }
  };

  // Update Course with API call
  const updateCourse = async (courseData) => {
    try {
      const response = await fetch(`${API_BASE}/courses/${editingCourse.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(courseData),
      });
      
      const result = await response.json();
      
      if (result.success) {
        setCourses(prev => 
          prev.map(course => 
            course.id === editingCourse.id 
              ? { ...course, ...courseData }
              : course
          )
        );
        setEditingCourse(null);
        alert('Course updated successfully!');
        fetchData(); // Refresh data
      } else {
        alert('Error updating course: ' + result.error);
      }
    } catch (error) {
      console.error('Error updating course:', error);
      alert('Error updating course. Please try again.');
    }
  };

  // Delete Course with API call
  const deleteCourse = async (courseId) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      try {
        const response = await fetch(`${API_BASE}/courses/${courseId}`, {
          method: 'DELETE',
        });
        
        const result = await response.json();
        
        if (result.success) {
          setCourses(prev => prev.filter(course => course.id !== courseId));
          alert('Course deleted successfully!');
          fetchData(); // Refresh data
        } else {
          alert('Error deleting course: ' + result.error);
        }
      } catch (error) {
        console.error('Error deleting course:', error);
        alert('Error deleting course. Please try again.');
      }
    }
  };

  // Create Invoice with API call
  const createInvoice = async (invoiceData) => {
    try {
      const response = await fetch(`${API_BASE}/invoices`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(invoiceData),
      });
      
      const result = await response.json();
      
      if (result.success) {
        setInvoices(prev => [...prev, result.invoice]);
        setShowCreateInvoice(false);
        alert('Invoice created successfully!');
        fetchData(); // Refresh data
      } else {
        alert('Error creating invoice: ' + result.error);
      }
    } catch (error) {
      console.error('Error creating invoice:', error);
      alert('Error creating invoice. Please try again.');
    }
  };

  // Record Payment with API call
  const recordPayment = async (invoiceId, amount, paymentMode) => {
    try {
      const response = await fetch(`${API_BASE}/invoices/${invoiceId}/payment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ amount, payment_mode: paymentMode }),
      });
      
      const result = await response.json();
      
      if (result.success) {
        setInvoices(prev => 
          prev.map(invoice => {
            if (invoice.id === invoiceId) {
              const newPaidAmount = parseFloat(invoice.paid_amount) + parseFloat(amount);
              const newBalance = parseFloat(invoice.amount) - newPaidAmount;
              const newStatus = newBalance <= 0 ? 'Paid' : newPaidAmount > 0 ? 'Partial' : 'Pending';
              
              return {
                ...invoice,
                paid_amount: newPaidAmount,
                balance: newBalance,
                status: newStatus,
                payment_mode: paymentMode,
                payment_date: new Date().toISOString().split('T')[0]
              };
            }
            return invoice;
          })
        );
        
        setShowPaymentModal(false);
        setSelectedInvoice(null);
        alert(`Payment of ₹${amount} recorded successfully!`);
        fetchData(); // Refresh data
      } else {
        alert('Error recording payment: ' + result.error);
      }
    } catch (error) {
      console.error('Error recording payment:', error);
      alert('Error recording payment. Please try again.');
    }
  };

  // Add Expense with API call
  const addExpense = async (expenseData) => {
    try {
      const response = await fetch(`${API_BASE}/expenses`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(expenseData),
      });
      
      const result = await response.json();
      
      if (result.success) {
        setExpenses(prev => [...prev, result.expense]);
        setShowAddExpense(false);
        alert('Expense added successfully!');
        fetchData(); // Refresh data
      } else {
        alert('Error adding expense: ' + result.error);
      }
    } catch (error) {
      console.error('Error adding expense:', error);
      alert('Error adding expense. Please try again.');
    }
  };

  // Update Expense with API call
  const updateExpense = async (expenseData) => {
    try {
      const response = await fetch(`${API_BASE}/expenses/${editingExpense.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(expenseData),
      });
      
      const result = await response.json();
      
      if (result.success) {
        setExpenses(prev => 
          prev.map(expense => 
            expense.id === editingExpense.id 
              ? { ...expense, ...expenseData }
              : expense
          )
        );
        setEditingExpense(null);
        alert('Expense updated successfully!');
        fetchData(); // Refresh data
      } else {
        alert('Error updating expense: ' + result.error);
      }
    } catch (error) {
      console.error('Error updating expense:', error);
      alert('Error updating expense. Please try again.');
    }
  };

  // Delete Expense with API call
  const deleteExpense = async (expenseId) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      try {
        const response = await fetch(`${API_BASE}/expenses/${expenseId}`, {
          method: 'DELETE',
        });
        
        const result = await response.json();
        
        if (result.success) {
          setExpenses(prev => prev.filter(expense => expense.id !== expenseId));
          alert('Expense deleted successfully!');
          fetchData(); // Refresh data
        } else {
          alert('Error deleting expense: ' + result.error);
        }
      } catch (error) {
        console.error('Error deleting expense:', error);
        alert('Error deleting expense. Please try again.');
      }
    }
  };

  // Filter invoices based on status
  const filteredInvoices = invoices.filter(invoice => {
    switch (invoiceFilter) {
      case 'pending':
        return invoice.status === 'Pending';
      case 'partial':
        return invoice.status === 'Partial';
      case 'paid':
        return invoice.status === 'Paid';
      default:
        return true; // 'all'
    }
  });

  // Filter expenses based on category
  const filteredExpenses = expenses.filter(expense => {
    switch (expenseFilter) {
      case 'salary':
        return expense.category === 'Salary';
      case 'rent':
        return expense.category === 'Rent';
      case 'utilities':
        return expense.category === 'Utilities';
      case 'maintenance':
        return expense.category === 'Maintenance';
      case 'other':
        return expense.category === 'Other';
      default:
        return true; // 'all'
    }
  });

  // Calculate financial summary for dashboard
  const financialSummary = {
    totalRevenue: invoices
      .filter(inv => inv.status === 'Paid')
      .reduce((sum, inv) => sum + parseFloat(inv.paid_amount || 0), 0),
    totalExpenses: expenses.reduce((sum, exp) => sum + parseFloat(exp.amount || 0), 0),
    netProfit: 0
  };
  financialSummary.netProfit = financialSummary.totalRevenue - financialSummary.totalExpenses;

  // Generate Professional PDF Invoice
  const generateInvoicePDF = (invoice) => {
    const invoiceHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Invoice ${invoice.invoice_no}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 0; padding: 20px; color: #333; background: white; }
          .invoice-container { max-width: 800px; margin: 0 auto; border: 2px solid #1e3c72; padding: 30px; background: white; }
          .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #1e3c72; padding-bottom: 20px; }
          .institute-name { color: #1e3c72; font-size: 28px; font-weight: bold; margin: 0; }
          .tagline { color: #666; font-size: 14px; margin: 5px 0; }
          .invoice-title { font-size: 24px; font-weight: bold; color: #333; margin-bottom: 20px; }
          .section { margin: 25px 0; }
          .section-title { background: #f8f9fa; padding: 12px; font-weight: bold; border-left: 4px solid #1e3c72; margin-bottom: 15px; }
          .details-table { width: 100%; border-collapse: collapse; margin: 10px 0; }
          .details-table td { padding: 10px; border-bottom: 1px solid #ddd; vertical-align: top; }
          .details-table .label { font-weight: bold; width: 30%; color: #555; }
          .amount-table { width: 100%; border-collapse: collapse; margin: 20px 0; border: 1px solid #ddd; }
          .amount-table th, .amount-table td { padding: 15px; text-align: left; border-bottom: 1px solid #ddd; }
          .amount-table th { background: #1e3c72; color: white; font-weight: bold; }
          .total-row { background: #e9ecef; font-weight: bold; font-size: 16px; }
          .status-paid { color: #28a745; font-weight: bold; font-size: 16px; }
          .status-pending { color: #dc3545; font-weight: bold; }
          .status-partial { color: #ffc107; font-weight: bold; }
          .footer { margin-top: 50px; text-align: center; font-size: 12px; color: #666; border-top: 1px solid #ddd; padding-top: 20px; }
          .stamp { float: right; margin-top: 20px; padding: 15px; border: 3px solid #28a745; color: #28a745; font-weight: bold; font-size: 18px; transform: rotate(15deg); background: white; }
          .contact-info { text-align: center; margin: 10px 0; font-size: 12px; color: #666; }
          @media print {
            body { margin: 0; padding: 0; }
            .invoice-container { border: none; box-shadow: none; }
          }
        </style>
      </head>
      <body>
        <div class="invoice-container">
          <div class="header">
            <h1 class="institute-name">St. James Educational Institute</h1>
            <p class="tagline">Excellence in Education Since 2018</p>
            <div class="contact-info">
              <p>123 Education Street, Chennai, Tamil Nadu - 600001</p>
              <p>Phone: +91 94449 66886 | Email: stjamesedu2018@gmail.com | GSTIN: 33AAJCS1234M1Z5</p>
            </div>
          </div>

          <h2 class="invoice-title">TAX INVOICE</h2>

          <div style="display: flex; justify-content: space-between; margin-bottom: 30px;">
            <div>
              <table class="details-table">
                <tr><td class="label">Invoice No:</td><td><strong>${invoice.invoice_no}</strong></td></tr>
                <tr><td class="label">Date:</td><td>${invoice.created_date}</td></tr>
                <tr><td class="label">Due Date:</td><td>${invoice.due_date}</td></tr>
              </table>
            </div>
            <div>
              <table class="details-table">
                <tr><td class="label">Payment Status:</td><td>
                  <span class="status-${invoice.status.toLowerCase()}">${invoice.status.toUpperCase()}</span>
                </td></tr>
                <tr><td class="label">Payment Mode:</td><td>${invoice.payment_mode || 'Not Paid'}</td></tr>
                <tr><td class="label">Payment Date:</td><td>${invoice.payment_date || 'Not Paid'}</td></tr>
              </table>
            </div>
          </div>

          <div class="section">
            <div class="section-title">STUDENT DETAILS</div>
            <table class="details-table">
              <tr><td class="label">Student Name:</td><td><strong>${invoice.student_name}</strong></td></tr>
              <tr><td class="label">Course Enrolled:</td><td>${invoice.course_name}</td></tr>
              <tr><td class="label">Admission No:</td><td>${invoice.student_id || 'STJ/2024/001'}</td></tr>
            </table>
          </div>

          <div class="section">
            <div class="section-title">FEE DETAILS</div>
            <table class="amount-table">
              <thead>
                <tr>
                  <th>Description</th>
                  <th style="text-align: right;">Amount (₹)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Course Fee - ${invoice.course_name}</td>
                  <td style="text-align: right;">${invoice.amount.toLocaleString('en-IN')}</td>
                </tr>
                <tr class="total-row">
                  <td><strong>Total Amount</strong></td>
                  <td style="text-align: right;"><strong>₹${invoice.amount.toLocaleString('en-IN')}</strong></td>
                </tr>
                <tr>
                  <td>Paid Amount</td>
                  <td style="text-align: right;">₹${invoice.paid_amount.toLocaleString('en-IN')}</td>
                </tr>
                <tr>
                  <td>Balance Amount</td>
                  <td style="text-align: right; color: ${invoice.balance > 0 ? '#dc3545' : '#28a745'}">
                    <strong>₹${invoice.balance.toLocaleString('en-IN')}</strong>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          ${invoice.status === 'Paid' ? `
            <div class="stamp">
              PAID<br>RECEIPT
            </div>
          ` : ''}

          <div class="footer">
            <p><strong>Thank you for choosing St. James Educational Institute</strong></p>
            <p>We are committed to providing quality education and shaping future leaders</p>
            <p>This is a computer generated invoice. No signature required.</p>
            <p>For any queries, contact: +91 94449 66886 | stjamesedu2018@gmail.com</p>
          </div>
        </div>

        <script>
          window.onload = function() {
            window.print();
            setTimeout(function() {
              window.close();
            }, 1000);
          };
        </script>
      </body>
      </html>
    `;

    const printWindow = window.open('', '_blank');
    printWindow.document.write(invoiceHTML);
    printWindow.document.close();
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Loading St. James Educational Institute System...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <nav className="navbar navbar-dark bg-primary shadow-sm">
        <div className="container-fluid py-4">
          <span className="navbar-brand mb-0 h1">
            🎓 St. James Educational Institute - Management System
          </span>
          <div className="navbar-text text-light">
            <small>Excellence in Education Since 2018</small>
          </div>
        </div>
      </nav>

      <div className="container-fluid py-4">
        <div className="row">
          <div className="col-md-3 col-lg-2 bg-dark text-white min-vh-100 p-0 sidebar">
            <div className="p-3 text-center border-bottom border-secondary">
              <div className="logo-container mb-3">
                <img 
                  src="/St.James-Logo.png" 
                  alt="St. James Logo" 
                  className="institute-logo"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
             
              <small className="text-light">Management Portal</small>
            </div>
            <nav className="nav flex-column p-2">
              <button 
                className={`nav-btn btn btn-dark w-100 text-start mb-1 ${activeTab === 'dashboard' ? 'active' : ''}`}
                onClick={() => setActiveTab('dashboard')}
              >
                📊 Dashboard
              </button>
              <button 
                className={`nav-btn btn btn-dark w-100 text-start mb-1 ${activeTab === 'students' ? 'active' : ''}`}
                onClick={() => setActiveTab('students')}
              >
                👨‍🎓 Students
              </button>
              <button 
                className={`nav-btn btn btn-dark w-100 text-start mb-1 ${activeTab === 'courses' ? 'active' : ''}`}
                onClick={() => setActiveTab('courses')}
              >
                📚 Courses
              </button>
              <button 
                className={`nav-btn btn btn-dark w-100 text-start mb-1 ${activeTab === 'admissions' ? 'active' : ''}`}
                onClick={() => setActiveTab('admissions')}
              >
                📋 Admissions & Fees 
              </button>
              <button 
                className={`nav-btn btn btn-dark w-100 text-start mb-1 ${activeTab === 'billing' ? 'active' : ''}`}
                onClick={() => setActiveTab('billing')}
              >
                💰 Billing
              </button>
              {/* New Monthly Expenses Tab */}
              <button 
                className={`nav-btn btn btn-dark w-100 text-start mb-1 ${activeTab === 'expenses' ? 'active' : ''}`}
                onClick={() => setActiveTab('expenses')}
              >
                💸 Monthly Expenses
              </button>
              <button 
                className={`nav-btn btn btn-dark w-100 text-start mb-1 ${activeTab === 'reports' ? 'active' : ''}`}
                onClick={() => setActiveTab('reports')}
              >
                📈 Financial Reports
              </button>
            </nav>
          </div>

          <div className="col-md-9 col-lg-10 py-4 bg-light min-vh-100">
            {activeTab === 'dashboard' && (
              <Dashboard 
                students={students} 
                courses={courses} 
                invoices={invoices}
                expenses={expenses}
                financialSummary={financialSummary}
                onAddStudent={() => setShowAddStudent(true)}
                onCreateInvoice={() => setShowCreateInvoice(true)}
              />
            )}
            {activeTab === 'students' && (
              <Students 
                students={students} 
                onAddStudent={() => setShowAddStudent(true)}
                onEditStudent={setEditingStudent}
                onDeleteStudent={deleteStudent}
              />
            )}
            {activeTab === 'courses' && (
              <Courses 
                courses={courses} 
                onAddCourse={() => setShowAddCourse(true)}
                onEditCourse={setEditingCourse}
                onDeleteCourse={deleteCourse}
              />
            )}
            {/* New Admissions & Billing Section */}
            {activeTab === 'admissions' && (
              <AdmissionsBillingSection 
                students={students}
                invoices={invoices}
                onAddStudent={() => setShowAddStudent(true)}
                onCreateInvoice={() => setShowCreateInvoice(true)}
                onPayment={(invoice) => { setSelectedInvoice(invoice); setShowPaymentModal(true); }}
                generatePDF={generateInvoicePDF}
              />
            )}
            {activeTab === 'billing' && (
              <Billing 
                invoices={filteredInvoices}
                invoiceFilter={invoiceFilter}
                onFilterChange={setInvoiceFilter}
                onCreateInvoice={() => setShowCreateInvoice(true)}
                onPayment={(invoice) => { setSelectedInvoice(invoice); setShowPaymentModal(true); }}
                generatePDF={generateInvoicePDF}
              />
            )}
            {/* New Monthly Expenses Component */}
            {activeTab === 'expenses' && (
              <MonthlyExpenses 
                expenses={filteredExpenses}
                expenseFilter={expenseFilter}
                onFilterChange={setExpenseFilter}
                onAddExpense={() => setShowAddExpense(true)}
                onEditExpense={setEditingExpense}
                onDeleteExpense={deleteExpense}
              />
            )}
            {/* New Financial Reports Component */}
            {activeTab === 'reports' && (
              <FinancialReports 
                invoices={invoices}
                expenses={expenses}
                financialSummary={financialSummary}
              />
            )}
          </div>
        </div>
      </div>

      {/* Existing Modals */}
      {showAddStudent && (
        <AddStudentModal 
          onClose={() => setShowAddStudent(false)} 
          onSave={addStudent}
          courses={courses}
        />
      )}

      {editingStudent && (
        <EditStudentModal 
          student={editingStudent}
          onClose={() => setEditingStudent(null)} 
          onSave={updateStudent}
          courses={courses}
        />
      )}

      {showAddCourse && (
        <AddCourseModal 
          onClose={() => setShowAddCourse(false)} 
          onSave={addCourse}
        />
      )}

      {editingCourse && (
        <EditCourseModal 
          course={editingCourse}
          onClose={() => setEditingCourse(null)} 
          onSave={updateCourse}
        />
      )}

      {showCreateInvoice && (
        <CreateInvoiceModal 
          onClose={() => setShowCreateInvoice(false)}
          onSave={createInvoice}
          students={students}
          courses={courses}
        />
      )}

      {showPaymentModal && (
        <PaymentModal 
          invoice={selectedInvoice}
          onClose={() => setShowPaymentModal(false)}
          onSave={recordPayment}
        />
      )}

      {/* New Expense Modals */}
      {showAddExpense && (
        <AddExpenseModal 
          onClose={() => setShowAddExpense(false)} 
          onSave={addExpense}
        />
      )}

      {editingExpense && (
        <EditExpenseModal 
          expense={editingExpense}
          onClose={() => setEditingExpense(null)} 
          onSave={updateExpense}
        />
      )}

      {/* Fixed: Remove jsx attribute from style tag */}
      <style dangerouslySetInnerHTML={{
        __html: `
          .sidebar {
            transition: all 0.3s ease;
          }
          
          .nav-btn {
            transition: all 0.3s ease;
            border: none;
            padding: 12px 15px;
            border-radius: 8px;
          }
          
          .nav-btn:hover {
            background: linear-gradient(135deg, #1e3c72, #2a5298) !important;
            transform: translateX(5px);
            box-shadow: 0 4px 12px rgba(30, 60, 114, 0.3);
          }
          
          .nav-btn.active {
            background: linear-gradient(135deg, #1e3c72, #2a5298) !important;
            box-shadow: 0 4px 12px rgba(30, 60, 114, 0.3);
          }
          
          .institute-logo {
            max-width: 80px;
            max-height: 80px;
            border-radius: 50%;
            border: 3px solid #1e3c72;
            padding: 3px;
            background: white;
            transition: all 0.3s ease;
          }
          
          .institute-logo:hover {
            transform: scale(1.1);
            box-shadow: 0 4px 15px rgba(30, 60, 114, 0.4);
          }
          
          .card {
            transition: all 0.3s ease;
            border: none;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          }
          
          .card:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
          }
          
          .btn {
            transition: all 0.3s ease;
          }
          
          .btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
          }
          
          .table-hover tbody tr {
            transition: all 0.3s ease;
          }
          
          .table-hover tbody tr:hover {
            background: linear-gradient(135deg, #f8f9fa, #e9ecef);
            transform: scale(1.01);
          }
          
          .filter-btn {
            transition: all 0.3s ease;
            border: 2px solid transparent;
          }
          
          .filter-btn.active {
            border-color: #1e3c72;
            background: linear-gradient(135deg, #1e3c72, #2a5298);
            color: white;
            transform: scale(1.05);
          }
          
          .filter-btn:hover:not(.active) {
            border-color: #1e3c72;
            transform: translateY(-2px);
          }

          /* Chart Styles */
          .chart-bar {
            display: flex;
            align-items: flex-end;
            justify-content: space-around;
            height: 250px;
            padding: 20px 0;
            border-bottom: 1px solid #eee;
          }

          .chart-bar-item {
            display: flex;
            flex-direction: column;
            align-items: center;
            flex: 1;
            margin: 0 5px;
          }

          .chart-bar-track {
            height: 200px;
            width: 30px;
            background: #f8f9fa;
            border-radius: 4px;
            position: relative;
            overflow: hidden;
          }

          .chart-bar-fill {
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            border-radius: 4px;
            transition: height 0.3s ease;
          }

          .chart-bar-label {
            font-size: 12px;
            margin-bottom: 5px;
            color: #666;
          }

          .chart-bar-value {
            font-size: 11px;
            margin-top: 5px;
            color: #333;
            font-weight: bold;
          }

          .pie-chart-container {
            max-height: 300px;
            overflow-y: auto;
          }
        `
      }} />
    </div>
  );
}

// New Admissions & Billing Section Component
function AdmissionsBillingSection({ students, invoices, onAddStudent, onCreateInvoice, onPayment, generatePDF }) {
  const recentAdmissions = students.slice(0, 6);
  const recentInvoices = invoices.slice(0, 6);

  return (
    <div className="admissions-billing-section">
      {/* Header Only */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-dark">Admissions & Fees Status</h2>
        <div>
          <button className="btn btn-primary me-2" onClick={onAddStudent}>
            👨‍🎓 New Admission
          </button>
          <button className="btn btn-success" onClick={onCreateInvoice}>
            💰 Generate Invoice
          </button>
        </div>
      </div>

      {/* Recent Admissions Table - Full Width */}
      <div className="card shadow mb-4">
        <div className="card-header bg-white d-flex justify-content-between align-items-center">
          <h5 className="m-0">Recent Admissions</h5>
          <button className="btn btn-sm btn-primary" onClick={onAddStudent}>
            + Add New Student
          </button>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead className="bg-dark text-white">
                <tr>
                  <th>Admission No</th>
                  <th>Student Name</th>
                  <th>Email</th>
                  <th>Contact</th>
                  <th>Guardian</th>
                  <th>Course</th>
                  <th>Status</th>
                  <th>Admission Date</th>
                </tr>
              </thead>
              <tbody>
                {recentAdmissions.map(student => (
                  <tr key={student.id}>
                    <td><strong>{student.admission_no}</strong></td>
                    <td>{student.full_name}</td>
                    <td>{student.email}</td>
                    <td>{student.phone}</td>
                    <td>{student.guardian_name}</td>
                    <td><span className="badge bg-info">{student.course_enrolled}</span></td>
                    <td>
                      <span className={`badge ${student.status === 'Active' ? 'bg-success' : 'bg-secondary'}`}>
                        {student.status}
                      </span>
                    </td>
                    <td>{student.admission_date || 'N/A'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {recentAdmissions.length === 0 && (
              <div className="text-center p-4">
                <p className="text-muted">No recent admissions found.</p>
                <button className="btn btn-primary" onClick={onAddStudent}>
                  Add First Student
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Fees Status Table - Full Width */}
      <div className="card shadow">
        <div className="card-header bg-white d-flex justify-content-between align-items-center">
          <h5 className="m-0">Fees Status</h5>
          <button className="btn btn-sm btn-success" onClick={onCreateInvoice}>
            + Create New Invoice
          </button>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead className="bg-dark text-white">
                <tr>
                  <th>Invoice No</th>
                  <th>Student</th>
                  <th>Course</th>
                  <th>Total Amount</th>
                  <th>Paid</th>
                  <th>Balance</th>
                  <th>Status</th>
                  <th>Due Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentInvoices.map(invoice => (
                  <tr key={invoice.id}>
                    <td><strong>{invoice.invoice_no}</strong></td>
                    <td>{invoice.student_name}</td>
                    <td>{invoice.course_name}</td>
                    <td>₹{invoice.amount?.toLocaleString()}</td>
                    <td>₹{invoice.paid_amount?.toLocaleString()}</td>
                    <td>
                      <strong className={invoice.balance > 0 ? 'text-danger' : 'text-success'}>
                        ₹{invoice.balance?.toLocaleString()}
                      </strong>
                    </td>
                    <td>
                      <span className={`badge ${
                        invoice.status === 'Paid' ? 'bg-success' : 
                        invoice.status === 'Partial' ? 'bg-warning' : 'bg-danger'
                      }`}>
                        {invoice.status}
                      </span>
                    </td>
                    <td>
                      <small className={new Date(invoice.due_date) < new Date() && invoice.status !== 'Paid' ? 'text-danger' : 'text-muted'}>
                        {invoice.due_date}
                      </small>
                    </td>
                    <td>
                      <div className="btn-group">
                        <button 
                          className="btn btn-sm btn-primary me-1"
                          onClick={() => generatePDF(invoice)}
                          title="Generate Invoice PDF"
                        >
                          🧾 PDF
                        </button>
                        {invoice.status !== 'Paid' && (
                          <button 
                            className="btn btn-sm btn-success"
                            onClick={() => onPayment(invoice)}
                            title="Record Payment"
                          >
                            💰 Pay
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {recentInvoices.length === 0 && (
              <div className="text-center p-4">
                <p className="text-muted">No invoices found.</p>
                <button className="btn btn-success" onClick={onCreateInvoice}>
                  Create First Invoice
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Students Component - Full Screen
function Students({ students, onAddStudent, onEditStudent, onDeleteStudent }) {
  return (
    <div className="students-container">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-dark">Student Management</h2>
        <button className="btn btn-success" onClick={onAddStudent}>
          👨‍🎓 Add Student
        </button>
      </div>

      <div className="card shadow">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead className="bg-dark text-white">
                <tr>
                  <th>Admission No</th>
                  <th>Student Name</th>
                  <th>Email</th>
                  <th>Contact</th>
                  <th>Guardian</th>
                  <th>Course</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map(student => (
                  <tr key={student.id}>
                    <td><strong>{student.admission_no}</strong></td>
                    <td>{student.full_name}</td>
                    <td>{student.email}</td>
                    <td>{student.phone}</td>
                    <td>{student.guardian_name}</td>
                    <td><span className="badge bg-info">{student.course_enrolled}</span></td>
                    <td>
                      <span className={`badge ${student.status === 'Active' ? 'bg-success' : 'bg-secondary'}`}>
                        {student.status}
                      </span>
                    </td>
                    <td>
                      <button 
                        className="btn btn-sm btn-outline-primary me-1"
                        onClick={() => onEditStudent(student)}
                        title="Edit Student"
                      >
                        ✏️
                      </button>
                      <button 
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => onDeleteStudent(student.id)}
                        title="Delete Student"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {students.length === 0 && (
              <div className="text-center p-4">
                <p className="text-muted">No students found. Add your first student to get started.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Courses Component with Edit Functionality
function Courses({ courses, onAddCourse, onEditCourse, onDeleteCourse }) {
  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-dark">Course Programs</h2>
        <button className="btn btn-success" onClick={onAddCourse}>
          ➕ Add Course
        </button>
      </div>

      <div className="row">
        {courses.map(course => (
          <div key={course.id} className="col-md-6 mb-4">
            <div className="card shadow h-100">
              <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
                <h5 className="mb-0">{course.name}</h5>
                <div>
                  <button 
                    className="btn btn-sm btn-outline-light me-1"
                    onClick={() => onEditCourse(course)}
                    title="Edit Course"
                  >
                    ✏️
                  </button>
                  <button 
                    className="btn btn-sm btn-outline-light"
                    onClick={() => onDeleteCourse(course.id)}
                    title="Delete Course"
                  >
                    🗑️
                  </button>
                </div>
              </div>
              <div className="card-body">
                <p className="card-text">{course.description}</p>
                <div className="row text-center">
                  <div className="col-6 border-end">
                    <strong>₹{course.Fees?.toLocaleString()}</strong>
                    <br/>
                    <small>Fees</small>
                  </div>
                  <div className="col-6">
                    <strong>{course.duration}</strong>
                    <br/>
                    <small>Duration</small>
                  </div>
                </div>
                <div className="mt-3">
                  <span className={`badge ${course.is_active ? 'bg-success' : 'bg-secondary'}`}>
                    {course.is_active ? 'Admissions Open' : 'Closed'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Billing Component with FILTER OPTIONS
function Billing({ invoices, invoiceFilter, onFilterChange, onCreateInvoice, onPayment, generatePDF }) {
  const filterOptions = [
    { value: 'all', label: 'All Invoices', count: invoices.length },
    { value: 'pending', label: 'Pending', count: invoices.filter(inv => inv.status === 'Pending').length },
    { value: 'partial', label: 'Partial', count: invoices.filter(inv => inv.status === 'Partial').length },
    { value: 'paid', label: 'Paid', count: invoices.filter(inv => inv.status === 'Paid').length }
  ];

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-dark">Fee Management</h2>
        <button className="btn btn-success" onClick={onCreateInvoice}>
          💰 Create Invoice
        </button>
      </div>

      {/* Filter Buttons */}
      <div className="card shadow mb-4">
        <div className="card-body">
          <h6 className="card-title mb-3">Filter Invoices by Status:</h6>
          <div className="d-flex flex-wrap gap-2">
            {filterOptions.map(option => (
              <button
                key={option.value}
                className={`btn filter-btn ${invoiceFilter === option.value ? 'active' : 'btn-outline-primary'}`}
                onClick={() => onFilterChange(option.value)}
              >
                {option.label} 
                <span className="badge bg-secondary ms-2">{option.count}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="card shadow">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead className="bg-dark text-white">
                <tr>
                  <th>Invoice No</th>
                  <th>Student</th>
                  <th>Course</th>
                  <th>Total Amount</th>
                  <th>Paid</th>
                  <th>Balance</th>
                  <th>Status</th>
                  <th>Due Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map(invoice => (
                  <tr key={invoice.id}>
                    <td><strong>{invoice.invoice_no}</strong></td>
                    <td>{invoice.student_name}</td>
                    <td>{invoice.course_name}</td>
                    <td>₹{invoice.amount?.toLocaleString()}</td>
                    <td>₹{invoice.paid_amount?.toLocaleString()}</td>
                    <td>
                      <strong className={invoice.balance > 0 ? 'text-danger' : 'text-success'}>
                        ₹{invoice.balance?.toLocaleString()}
                      </strong>
                    </td>
                    <td>
                      <span className={`badge ${
                        invoice.status === 'Paid' ? 'bg-success' : 
                        invoice.status === 'Partial' ? 'bg-warning' : 'bg-danger'
                      }`}>
                        {invoice.status}
                      </span>
                    </td>
                    <td>
                      <small className={new Date(invoice.due_date) < new Date() && invoice.status !== 'Paid' ? 'text-danger' : 'text-muted'}>
                        {invoice.due_date}
                      </small>
                    </td>
                    <td>
                      <div className="btn-group">
                        <button 
                          className="btn btn-sm btn-primary me-1"
                          onClick={() => generatePDF(invoice)}
                          title="Generate Invoice PDF"
                        >
                          🧾 PDF
                        </button>
                        {invoice.status !== 'Paid' && (
                          <button 
                            className="btn btn-sm btn-success"
                            onClick={() => onPayment(invoice)}
                            title="Record Payment"
                          >
                            💰 Pay
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {invoices.length === 0 && (
              <div className="text-center py-4">
                <p className="text-muted">No invoices found for the selected filter.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Updated Dashboard Component with Financial Summary
function Dashboard({ students, courses, invoices, expenses, financialSummary, onAddStudent, onCreateInvoice }) {
  const totalRevenue = invoices
    .filter(inv => inv.status === 'Paid')
    .reduce((sum, inv) => sum + parseFloat(inv.paid_amount || 0), 0);
  
  const pendingInvoices = invoices.filter(inv => inv.status === 'Pending').length;
  const partialPayments = invoices.filter(inv => inv.status === 'Partial').length;
  const totalExpenses = expenses.reduce((sum, exp) => sum + parseFloat(exp.amount || 0), 0);
  const netProfit = totalRevenue - totalExpenses;

  const formatRevenue = (amount) => {
    if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(1)}L`;
    } else if (amount >= 1000) {
      return `₹${(amount / 1000).toFixed(1)}K`;
    }
    return `₹${amount}`;
  };

  return (
    <div className="dashboard-container">
      {/* FIXED HEADER SECTION */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-dark">St. James Educational Institute - Management Portal</h2>
      </div>

      <div className="row">
        <div className="col-md-3 mb-4">
          <div className="card bg-primary text-white shadow">
            <div className="card-body text-center">
              <h3>{students.length}</h3>
              <p>Total Students</p>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-4">
          <div className="card bg-success text-white shadow">
            <div className="card-body text-center">
              <h3>{formatRevenue(totalRevenue)}</h3>
              <p>Revenue Collected</p>
              <small>From Paid Invoices</small>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-4">
          <div className="card bg-warning text-white shadow">
            <div className="card-body text-center">
              <h3>{pendingInvoices}</h3>
              <p>Pending Fees</p>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-4">
          <div className="card bg-info text-white shadow">
            <div className="card-body text-center">
              <h3>{partialPayments}</h3>
              <p>Partial Payments</p>
            </div>
          </div>
        </div>
      </div>

      {/* Financial Summary Row */}
      <div className="row mb-4">
        <div className="col-md-4">
          <div className="card bg-danger text-white shadow">
            <div className="card-body text-center">
              <h3>{formatRevenue(totalExpenses)}</h3>
              <p>Total Expenses</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card bg-dark text-white shadow">
            <div className="card-body text-center">
              <h3 className={netProfit >= 0 ? 'text-success' : 'text-warning'}>
                {formatRevenue(Math.abs(netProfit))} {netProfit >= 0 ? '📈' : '📉'}
              </h3>
              <p>Net {netProfit >= 0 ? 'Profit' : 'Loss'}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card bg-secondary text-white shadow">
            <div className="card-body text-center">
              <h3>{expenses.length}</h3>
              <p>Expense Records</p>
            </div>
          </div>
        </div>
      </div>

      <div className="row mt-4">
        <div className="col-12">
          <div className="card shadow">
            <div className="card-header bg-white">
              <h6 className="m-0">Available Courses</h6>
            </div>
            <div className="card-body">
              <div className="row">
                {courses.slice(0, 4).map(course => (
                  <div key={course.id} className="col-md-3 mb-3">
                    <div className="card border-primary h-100">
                      <div className="card-body text-center">
                        <h6 className="card-title">{course.name}</h6>
                        <p className="card-text text-muted small">{course.description}</p>
                        <div className="mb-2">
                          <strong>₹{course.fees?.toLocaleString()}</strong>
                        </div>
                        <span className={`badge ${course.is_active ? 'bg-success' : 'bg-secondary'}`}>
                          {course.is_active ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// New Monthly Expenses Component
function MonthlyExpenses({ expenses, expenseFilter, onFilterChange, onAddExpense, onEditExpense, onDeleteExpense }) {
  const expenseCategories = [
    { value: 'all', label: 'All Expenses', count: expenses.length },
    { value: 'salary', label: 'Salary', count: expenses.filter(exp => exp.category === 'Salary').length },
    { value: 'rent', label: 'Rent', count: expenses.filter(exp => exp.category === 'Rent').length },
    { value: 'utilities', label: 'Utilities', count: expenses.filter(exp => exp.category === 'Utilities').length },
    { value: 'maintenance', label: 'Maintenance', count: expenses.filter(exp => exp.category === 'Maintenance').length },
    { value: 'other', label: 'Other', count: expenses.filter(exp => exp.category === 'Other').length }
  ];

  const totalExpenses = expenses.reduce((sum, exp) => sum + parseFloat(exp.amount || 0), 0);

  return (
    <div className="monthly-expenses-full-width">
      {/* FIXED HEADER SECTION */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-dark">Monthly Expenses Management</h2>
        <button className="btn btn-success" onClick={onAddExpense}>
          ➕ Add Expense
        </button>
      </div>

      {/* Summary Card */}
      <div className="row mb-4">
        <div className="col-md-6">
          <div className="card bg-danger text-white shadow">
            <div className="card-body text-center">
              <h3>₹{totalExpenses.toLocaleString('en-IN')}</h3>
              <p>Total Expenses This Month</p>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card bg-warning text-white shadow">
            <div className="card-body text-center">
              <h3>{expenses.length}</h3>
              <p>Total Expense Records</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="card shadow mb-4">
        <div className="card-body">
          <h6 className="card-title mb-3">Filter Expenses by Category:</h6>
          <div className="d-flex flex-wrap gap-2">
            {expenseCategories.map(category => (
              <button
                key={category.value}
                className={`btn filter-btn ${expenseFilter === category.value ? 'active' : 'btn-outline-danger'}`}
                onClick={() => onFilterChange(category.value)}
              >
                {category.label} 
                <span className="badge bg-secondary ms-2">{category.count}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="card shadow">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-striped table-hover mb-0">
              <thead className="bg-dark text-white">
                <tr>
                  <th>Date</th>
                  <th>Description</th>
                  <th>Category</th>
                  <th>Amount</th>
                  <th>Payment Mode</th>
                  <th>Receipt No</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {expenses.map(expense => (
                  <tr key={expense.id}>
                    <td>{expense.expense_date}</td>
                    <td>
                      <strong>{expense.description}</strong>
                      {expense.notes && <><br /><small className="text-muted">{expense.notes}</small></>}
                    </td>
                    <td>
                      <span className={`badge ${
                        expense.category === 'Salary' ? 'bg-primary' : 
                        expense.category === 'Rent' ? 'bg-success' : 
                        expense.category === 'Utilities' ? 'bg-info' : 
                        expense.category === 'Maintenance' ? 'bg-warning' : 'bg-secondary'
                      }`}>
                        {expense.category}
                      </span>
                    </td>
                    <td>
                      <strong className="text-danger">₹{expense.amount?.toLocaleString('en-IN')}</strong>
                    </td>
                    <td>
                      <span className="badge bg-light text-dark">{expense.payment_mode}</span>
                    </td>
                    <td>
                      <small className="text-muted">{expense.receipt_no || 'N/A'}</small>
                    </td>
                    <td>
                      <div className="btn-group">
                        <button 
                          className="btn btn-sm btn-outline-primary me-1"
                          onClick={() => onEditExpense(expense)}
                          title="Edit Expense"
                        >
                          ✏️
                        </button>
                        <button 
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => onDeleteExpense(expense.id)}
                          title="Delete Expense"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {expenses.length === 0 && (
              <div className="text-center py-4">
                <p className="text-muted">No expenses found for the selected filter.</p>
                <button className="btn btn-success" onClick={onAddExpense}>
                  ➕ Add Your First Expense
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .monthly-expenses-full-width {
          width: 100%;
          margin: 0;
          padding: 0;
        }
        
        .monthly-expenses-full-width .card {
          border-radius: 8px;
        }
        
        .monthly-expenses-full-width .table-responsive {
          border-radius: 0 0 8px 8px;
        }
        
        .monthly-expenses-full-width table {
          margin-bottom: 0;
        }
        
        .monthly-expenses-full-width .table th,
        .monthly-expenses-full-width .table td {
          padding: 12px 15px;
          vertical-align: middle;
        }
      `}</style>
    </div>
  );
}

// New Financial Reports Component with Charts
function FinancialReports({ invoices, expenses, financialSummary }) {
  const [chartType, setChartType] = useState('revenue');
  
  // Calculate monthly data
  const currentYear = new Date().getFullYear();
  const monthlyRevenue = Array(12).fill(0);
  const monthlyExpenses = Array(12).fill(0);
  
  invoices.forEach(invoice => {
    if (invoice.status === 'Paid') {
      const date = new Date(invoice.payment_date || invoice.created_date);
      if (date.getFullYear() === currentYear) {
        monthlyRevenue[date.getMonth()] += parseFloat(invoice.paid_amount || 0);
      }
    }
  });
  
  expenses.forEach(expense => {
    const date = new Date(expense.expense_date);
    if (date.getFullYear() === currentYear) {
      monthlyExpenses[date.getMonth()] += parseFloat(expense.amount || 0);
    }
  });
  
  const monthlyProfit = monthlyRevenue.map((rev, index) => rev - monthlyExpenses[index]);
  
  // Calculate category-wise expenses
  const expenseByCategory = expenses.reduce((acc, expense) => {
    const category = expense.category;
    acc[category] = (acc[category] || 0) + parseFloat(expense.amount || 0);
    return acc;
  }, {});

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  return (
    <div>
      {/* FIXED HEADER SECTION */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-dark">Financial Reports & Analytics</h2>
        <div className="btn-group">
          <button 
            className={`btn ${chartType === 'revenue' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setChartType('revenue')}
          >
            Revenue
          </button>
          <button 
            className={`btn ${chartType === 'expenses' ? 'btn-danger' : 'btn-outline-danger'}`}
            onClick={() => setChartType('expenses')}
          >
            Expenses
          </button>
          <button 
            className={`btn ${chartType === 'profit' ? 'btn-success' : 'btn-outline-success'}`}
            onClick={() => setChartType('profit')}
          >
            Profit
          </button>
        </div>
      </div>

      {/* Financial Summary */}
      <div className="row mb-4">
        <div className="col-md-4">
          <div className="card bg-success text-white shadow">
            <div className="card-body text-center">
              <h3>₹{financialSummary.totalRevenue.toLocaleString('en-IN')}</h3>
              <p>Total Revenue</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card bg-danger text-white shadow">
            <div className="card-body text-center">
              <h3>₹{financialSummary.totalExpenses.toLocaleString('en-IN')}</h3>
              <p>Total Expenses</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card bg-dark text-white shadow">
            <div className="card-body text-center">
              <h3 className={financialSummary.netProfit >= 0 ? 'text-success' : 'text-warning'}>
                ₹{Math.abs(financialSummary.netProfit).toLocaleString('en-IN')} 
                {financialSummary.netProfit >= 0 ? ' 📈' : ' 📉'}
              </h3>
              <p>Net {financialSummary.netProfit >= 0 ? 'Profit' : 'Loss'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="row">
        <div className="col-md-8">
          <div className="card shadow mb-4">
            <div className="card-header bg-white">
              <h6 className="m-0">
                {chartType === 'revenue' && 'Monthly Revenue Trend'}
                {chartType === 'expenses' && 'Monthly Expenses Trend'}
                {chartType === 'profit' && 'Monthly Profit/Loss Trend'}
              </h6>
            </div>
            <div className="card-body">
              <div className="chart-container" style={{ height: '300px' }}>
                {chartType === 'revenue' && (
                  <RevenueChart data={monthlyRevenue} months={months} />
                )}
                {chartType === 'expenses' && (
                  <ExpenseChart data={monthlyExpenses} months={months} />
                )}
                {chartType === 'profit' && (
                  <ProfitChart data={monthlyProfit} months={months} />
                )}
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-md-4">
          <div className="card shadow">
            <div className="card-header bg-white">
              <h6 className="m-0">Expenses by Category</h6>
            </div>
            <div className="card-body">
              <ExpensePieChart data={expenseByCategory} />
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Reports */}
      <div className="row mt-4">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-header bg-white">
              <h6 className="m-0">Top Expense Categories</h6>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-sm">
                  <thead>
                    <tr>
                      <th>Category</th>
                      <th>Amount</th>
                      <th>Percentage</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(expenseByCategory)
                      .sort(([,a], [,b]) => b - a)
                      .map(([category, amount]) => (
                        <tr key={category}>
                          <td>
                            <span className={`badge ${
                              category === 'Salary' ? 'bg-primary' : 
                              category === 'Rent' ? 'bg-success' : 
                              category === 'Utilities' ? 'bg-info' : 
                              category === 'Maintenance' ? 'bg-warning' : 'bg-secondary'
                            }`}>
                              {category}
                            </span>
                          </td>
                          <td>₹{amount.toLocaleString('en-IN')}</td>
                          <td>
                            {((amount / financialSummary.totalExpenses) * 100).toFixed(1)}%
                          </td>
                        </tr>
                      ))
                    }
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-header bg-white">
              <h6 className="m-0">Revenue vs Expenses</h6>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-sm">
                  <thead>
                    <tr>
                      <th>Month</th>
                      <th>Revenue</th>
                      <th>Expenses</th>
                      <th>Profit/Loss</th>
                    </tr>
                  </thead>
                  <tbody>
                    {months.map((month, index) => (
                      <tr key={month}>
                        <td>{month}</td>
                        <td className="text-success">₹{monthlyRevenue[index].toLocaleString('en-IN')}</td>
                        <td className="text-danger">₹{monthlyExpenses[index].toLocaleString('en-IN')}</td>
                        <td className={monthlyProfit[index] >= 0 ? 'text-success' : 'text-danger'}>
                          ₹{Math.abs(monthlyProfit[index]).toLocaleString('en-IN')}
                          {monthlyProfit[index] >= 0 ? ' 📈' : ' 📉'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Chart Components (Simple CSS-based charts)
function RevenueChart({ data, months }) {
  const maxValue = Math.max(...data, 1);
  
  return (
    <div className="chart-bar">
      {data.map((value, index) => (
        <div key={index} className="chart-bar-item">
          <div className="chart-bar-label">{months[index]}</div>
          <div className="chart-bar-track">
            <div 
              className="chart-bar-fill bg-success"
              style={{ height: `${(value / maxValue) * 100}%` }}
            ></div>
          </div>
          <div className="chart-bar-value">₹{value.toLocaleString('en-IN')}</div>
        </div>
      ))}
    </div>
  );
}

function ExpenseChart({ data, months }) {
  const maxValue = Math.max(...data, 1);
  
  return (
    <div className="chart-bar">
      {data.map((value, index) => (
        <div key={index} className="chart-bar-item">
          <div className="chart-bar-label">{months[index]}</div>
          <div className="chart-bar-track">
            <div 
              className="chart-bar-fill bg-danger"
              style={{ height: `${(value / maxValue) * 100}%` }}
            ></div>
          </div>
          <div className="chart-bar-value">₹{value.toLocaleString('en-IN')}</div>
        </div>
      ))}
    </div>
  );
}

function ProfitChart({ data, months }) {
  const maxValue = Math.max(...data.map(Math.abs), 1);
  
  return (
    <div className="chart-bar">
      {data.map((value, index) => (
        <div key={index} className="chart-bar-item">
          <div className="chart-bar-label">{months[index]}</div>
          <div className="chart-bar-track">
            <div 
              className={`chart-bar-fill ${value >= 0 ? 'bg-success' : 'bg-danger'}`}
              style={{ 
                height: `${(Math.abs(value) / maxValue) * 100}%`,
                transform: value >= 0 ? 'none' : 'rotate(180deg)'
              }}
            ></div>
          </div>
          <div className={`chart-bar-value ${value >= 0 ? 'text-success' : 'text-danger'}`}>
            ₹{Math.abs(value).toLocaleString('en-IN')}
          </div>
        </div>
      ))}
    </div>
  );
}

function ExpensePieChart({ data }) {
  const total = Object.values(data).reduce((sum, value) => sum + value, 0);
  const colors = ['#007bff', '#28a745', '#17a2b8', '#ffc107', '#6c757d'];
  
  return (
    <div className="pie-chart-container">
      {Object.entries(data).map(([category, value], index) => {
        const percentage = total > 0 ? (value / total) * 100 : 0;
        return (
          <div key={category} className="pie-chart-item mb-2">
            <div className="d-flex align-items-center">
              <div 
                className="pie-color-indicator me-2"
                style={{ 
                  backgroundColor: colors[index % colors.length],
                  width: '12px',
                  height: '12px',
                  borderRadius: '2px'
                }}
              ></div>
              <div className="flex-grow-1">
                <small>{category}</small>
              </div>
              <div className="text-end">
                <small className="text-muted">
                  ₹{value.toLocaleString('en-IN')}
                  <br />
                  <strong>{percentage.toFixed(1)}%</strong>
                </small>
              </div>
            </div>
            <div className="progress mt-1" style={{ height: '4px' }}>
              <div 
                className="progress-bar"
                style={{ 
                  width: `${percentage}%`,
                  backgroundColor: colors[index % colors.length]
                }}
              ></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// Add Expense Modal Component
function AddExpenseModal({ onClose, onSave }) {
  const [formData, setFormData] = useState({
    description: '',
    category: 'Salary',
    amount: '',
    expense_date: new Date().toISOString().split('T')[0],
    payment_mode: 'Cash',
    receipt_no: '',
    notes: ''
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.description.trim()) {
      newErrors.description = 'Expense description is required';
    }
    
    if (!formData.amount || formData.amount <= 0) {
      newErrors.amount = 'Please enter a valid amount greater than 0';
    }
    
    if (!formData.expense_date) {
      newErrors.expense_date = 'Please select an expense date';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSave({
        ...formData,
        amount: parseFloat(formData.amount)
      });
      setFormData({ 
        description: '', 
        category: 'Salary', 
        amount: '', 
        expense_date: new Date().toISOString().split('T')[0],
        payment_mode: 'Cash',
        receipt_no: '',
        notes: ''
      });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const expenseCategories = [
    'Salary', 'Rent', 'Utilities', 'Maintenance', 'Other'
  ];

  const paymentModes = [
    'Cash', 'UPI', 'Card', 'Bank Transfer', 'Cheque'
  ];

  return (
    <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header bg-danger text-white">
            <h5 className="modal-title">➕ Add New Expense</h5>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Description *</label>
                <input 
                  type="text" 
                  className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter expense description"
                  required 
                />
                {errors.description && <div className="invalid-feedback">{errors.description}</div>}
              </div>

              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Category *</label>
                    <select 
                      className="form-select"
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                    >
                      {expenseCategories.map(category => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Amount (₹) *</label>
                    <input 
                      type="number" 
                      className={`form-control ${errors.amount ? 'is-invalid' : ''}`}
                      name="amount"
                      value={formData.amount}
                      onChange={handleChange}
                      placeholder="Enter amount"
                      min="0"
                      step="0.01"
                      required 
                    />
                    {errors.amount && <div className="invalid-feedback">{errors.amount}</div>}
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Date *</label>
                    <input 
                      type="date" 
                      className={`form-control ${errors.expense_date ? 'is-invalid' : ''}`}
                      name="expense_date"
                      value={formData.expense_date}
                      onChange={handleChange}
                      required 
                    />
                    {errors.expense_date && <div className="invalid-feedback">{errors.expense_date}</div>}
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Payment Mode</label>
                    <select 
                      className="form-select"
                      name="payment_mode"
                      value={formData.payment_mode}
                      onChange={handleChange}
                    >
                      {paymentModes.map(mode => (
                        <option key={mode} value={mode}>{mode}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Receipt Number (Optional)</label>
                <input 
                  type="text" 
                  className="form-control"
                  name="receipt_no"
                  value={formData.receipt_no}
                  onChange={handleChange}
                  placeholder="Enter receipt number"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Notes (Optional)</label>
                <textarea 
                  className="form-control"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Additional notes about this expense"
                  rows="2"
                />
              </div>

              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-danger">💾 Save Expense</button>
                <button type="button" className="btn btn-secondary" onClick={onClose}>❌ Cancel</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

// Edit Expense Modal Component
function EditExpenseModal({ expense, onClose, onSave }) {
  const [formData, setFormData] = useState({
    description: '',
    category: 'Salary',
    amount: '',
    expense_date: '',
    payment_mode: 'Cash',
    receipt_no: '',
    notes: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (expense) {
      setFormData({
        description: expense.description || '',
        category: expense.category || 'Salary',
        amount: expense.amount || '',
        expense_date: expense.expense_date || new Date().toISOString().split('T')[0],
        payment_mode: expense.payment_mode || 'Cash',
        receipt_no: expense.receipt_no || '',
        notes: expense.notes || ''
      });
    }
  }, [expense]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.description.trim()) {
      newErrors.description = 'Expense description is required';
    }
    
    if (!formData.amount || formData.amount <= 0) {
      newErrors.amount = 'Please enter a valid amount greater than 0';
    }
    
    if (!formData.expense_date) {
      newErrors.expense_date = 'Please select an expense date';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSave({
        ...formData,
        amount: parseFloat(formData.amount)
      });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const expenseCategories = [
    'Salary', 'Rent', 'Utilities', 'Maintenance', 'Other'
  ];

  const paymentModes = [
    'Cash', 'UPI', 'Card', 'Bank Transfer', 'Cheque'
  ];

  if (!expense) return null;

  return (
    <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header bg-danger text-white">
            <h5 className="modal-title">✏️ Edit Expense</h5>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Description *</label>
                <input 
                  type="text" 
                  className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required 
                />
                {errors.description && <div className="invalid-feedback">{errors.description}</div>}
              </div>

              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Category *</label>
                    <select 
                      className="form-select"
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                    >
                      {expenseCategories.map(category => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Amount (₹) *</label>
                    <input 
                      type="number" 
                      className={`form-control ${errors.amount ? 'is-invalid' : ''}`}
                      name="amount"
                      value={formData.amount}
                      onChange={handleChange}
                      min="0"
                      step="0.01"
                      required 
                    />
                    {errors.amount && <div className="invalid-feedback">{errors.amount}</div>}
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Date *</label>
                    <input 
                      type="date" 
                      className={`form-control ${errors.expense_date ? 'is-invalid' : ''}`}
                      name="expense_date"
                      value={formData.expense_date}
                      onChange={handleChange}
                      required 
                    />
                    {errors.expense_date && <div className="invalid-feedback">{errors.expense_date}</div>}
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Payment Mode</label>
                    <select 
                      className="form-select"
                      name="payment_mode"
                      value={formData.payment_mode}
                      onChange={handleChange}
                    >
                      {paymentModes.map(mode => (
                        <option key={mode} value={mode}>{mode}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Receipt Number (Optional)</label>
                <input 
                  type="text" 
                  className="form-control"
                  name="receipt_no"
                  value={formData.receipt_no}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Notes (Optional)</label>
                <textarea 
                  className="form-control"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows="2"
                />
              </div>

              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-danger">💾 Update Expense</button>
                <button type="button" className="btn btn-secondary" onClick={onClose}>❌ Cancel</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

// Payment Modal Component
function PaymentModal({ invoice, onClose, onSave }) {
  const [amount, setAmount] = useState('');
  const [paymentMode, setPaymentMode] = useState('Cash');
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!amount || amount <= 0) {
      newErrors.amount = 'Please enter a valid amount greater than 0';
    }
    
    if (amount > invoice.balance) {
      newErrors.amount = 'Payment amount cannot be more than balance';
    }
    
    if (!paymentMode) {
      newErrors.paymentMode = 'Please select a payment mode';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSave(invoice.id, parseFloat(amount), paymentMode);
    }
  };

  if (!invoice) return null;

  return (
    <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header bg-success text-white">
            <h5 className="modal-title">Record Payment</h5>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <div className="mb-3 p-3 bg-light rounded">
              <strong>Invoice:</strong> {invoice.invoice_no}<br/>
              <strong>Student:</strong> {invoice.student_name}<br/>
              <strong>Total:</strong> ₹{invoice.amount?.toLocaleString()}<br/>
              <strong>Paid:</strong> ₹{invoice.paid_amount?.toLocaleString()}<br/>
              <strong>Balance:</strong> ₹{invoice.balance?.toLocaleString()}
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Payment Amount *</label>
                <input 
                  type="number" 
                  className={`form-control ${errors.amount ? 'is-invalid' : ''}`}
                  value={amount}
                  onChange={(e) => {
                    setAmount(e.target.value);
                    if (errors.amount) setErrors({...errors, amount: ''});
                  }}
                  max={invoice.balance}
                  step="0.01"
                  required 
                />
                {errors.amount && <div className="invalid-feedback">{errors.amount}</div>}
                <small className="text-muted">Maximum: ₹{invoice.balance?.toLocaleString()}</small>
              </div>
              
              <div className="mb-3">
                <label className="form-label">Payment Mode *</label>
                <select 
                  className={`form-select ${errors.paymentMode ? 'is-invalid' : ''}`}
                  value={paymentMode}
                  onChange={(e) => {
                    setPaymentMode(e.target.value);
                    if (errors.paymentMode) setErrors({...errors, paymentMode: ''});
                  }}
                >
                  <option value="">Select Payment Mode</option>
                  <option value="Cash">Cash</option>
                  <option value="UPI">UPI</option>
                  <option value="Card">Card</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                </select>
                {errors.paymentMode && <div className="invalid-feedback">{errors.paymentMode}</div>}
              </div>
              
              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-success">Record Payment</button>
                <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

// Add Course Modal Component
function AddCourseModal({ onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    fees: '',
    duration: '',
    is_active: true
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Course name is required';
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'Course name must be at least 3 characters long';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Course description is required';
    } else if (formData.description.trim().length < 10) {
      newErrors.description = 'Course description must be at least 10 characters long';
    }
    
    if (!formData.fees || formData.fees <= 0) {
      newErrors.fees = 'Please enter a valid fee amount greater than 0';
    }
    
    if (!formData.duration.trim()) {
      newErrors.duration = 'Course duration is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSave({
        ...formData,
        fees: parseFloat(formData.fees)
      });
      setFormData({ name: '', description: '', fees: '', duration: '', is_active: true });
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  return (
    <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header bg-primary text-white">
            <h5 className="modal-title">➕ Add New Course</h5>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Course Name *</label>
                <input 
                  type="text" 
                  className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter course name"
                  required 
                />
                {errors.name && <div className="invalid-feedback">{errors.name}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Description *</label>
                <textarea 
                  className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter course description"
                  rows="3"
                  required
                />
                {errors.description && <div className="invalid-feedback">{errors.description}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Fees (₹) *</label>
                <input 
                  type="number" 
                  className={`form-control ${errors.fees ? 'is-invalid' : ''}`}
                  name="fees"
                  value={formData.fees}
                  onChange={handleChange}
                  placeholder="Enter course fees"
                  min="0"
                  step="0.01"
                  required 
                />
                {errors.fees && <div className="invalid-feedback">{errors.fees}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Duration *</label>
                <input 
                  type="text" 
                  className={`form-control ${errors.duration ? 'is-invalid' : ''}`}
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  placeholder="e.g., 12 Months, 6 Months"
                  required 
                />
                {errors.duration && <div className="invalid-feedback">{errors.duration}</div>}
              </div>

              <div className="mb-3 form-check">
                <input 
                  type="checkbox" 
                  className="form-check-input"
                  name="is_active"
                  checked={formData.is_active}
                  onChange={handleChange}
                />
                <label className="form-check-label">Admissions Open</label>
              </div>

              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-success">✅ Save Course</button>
                <button type="button" className="btn btn-secondary" onClick={onClose}>❌ Cancel</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

// Edit Course Modal Component
function EditCourseModal({ course, onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    fees: '',
    duration: '',
    is_active: true
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (course) {
      setFormData({
        name: course.name || '',
        description: course.description || '',
        fees: course.fees || '',
        duration: course.duration || '',
        is_active: course.is_active !== undefined ? course.is_active : true
      });
    }
  }, [course]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Course name is required';
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'Course name must be at least 3 characters long';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Course description is required';
    } else if (formData.description.trim().length < 10) {
      newErrors.description = 'Course description must be at least 10 characters long';
    }
    
    if (!formData.fees || formData.fees <= 0) {
      newErrors.fees = 'Please enter a valid fee amount greater than 0';
    }
    
    if (!formData.duration.trim()) {
      newErrors.duration = 'Course duration is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSave({
        ...formData,
        fees: parseFloat(formData.fees)
      });
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  if (!course) return null;

  return (
    <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header bg-primary text-white">
            <h5 className="modal-title">✏️ Edit Course</h5>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Course Name *</label>
                <input 
                  type="text" 
                  className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter course name"
                  required 
                />
                {errors.name && <div className="invalid-feedback">{errors.name}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Description *</label>
                <textarea 
                  className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter course description"
                  rows="3"
                  required
                />
                {errors.description && <div className="invalid-feedback">{errors.description}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Fees (₹) *</label>
                <input 
                  type="number" 
                  className={`form-control ${errors.fees ? 'is-invalid' : ''}`}
                  name="fees"
                  value={formData.fees}
                  onChange={handleChange}
                  placeholder="Enter course fees"
                  min="0"
                  step="0.01"
                  required 
                />
                {errors.fees && <div className="invalid-feedback">{errors.fees}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Duration *</label>
                <input 
                  type="text" 
                  className={`form-control ${errors.duration ? 'is-invalid' : ''}`}
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  placeholder="e.g., 12 Months, 6 Months"
                  required 
                />
                {errors.duration && <div className="invalid-feedback">{errors.duration}</div>}
              </div>

              <div className="mb-3 form-check">
                <input 
                  type="checkbox" 
                  className="form-check-input"
                  name="is_active"
                  checked={formData.is_active}
                  onChange={handleChange}
                />
                <label className="form-check-label">Admissions Open</label>
              </div>

              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-primary">✅ Update Course</button>
                <button type="button" className="btn btn-secondary" onClick={onClose}>❌ Cancel</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

// AddStudentModal Component
function AddStudentModal({ onClose, onSave, courses }) {
  const [formData, setFormData] = useState({
    full_name: '', 
    email: '', 
    phone: '', 
    guardian_name: '', 
    guardian_phone: '', 
    course_enrolled: courses[0]?.name || ''
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.full_name.trim()) {
      newErrors.full_name = 'Full name is required';
    } else if (formData.full_name.trim().length < 3) {
      newErrors.full_name = 'Full name must be at least 3 characters long';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = 'Phone number must be exactly 10 digits';
    }
    
    if (!formData.guardian_name.trim()) {
      newErrors.guardian_name = 'Guardian name is required';
    } else if (formData.guardian_name.trim().length < 3) {
      newErrors.guardian_name = 'Guardian name must be at least 3 characters long';
    }
    
    if (formData.guardian_phone && !/^\d{10}$/.test(formData.guardian_phone)) {
      newErrors.guardian_phone = 'Guardian phone must be exactly 10 digits';
    }
    
    if (!formData.course_enrolled) {
      newErrors.course_enrolled = 'Please select a course';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSave(formData);
      setFormData({ full_name: '', email: '', phone: '', guardian_name: '', guardian_phone: '', course_enrolled: courses[0]?.name || '' });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  return (
    <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header bg-primary text-white">
            <h5 className="modal-title">New Student Admission</h5>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Full Name *</label>
                <input 
                  type="text" 
                  className={`form-control ${errors.full_name ? 'is-invalid' : ''}`}
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  placeholder="Enter student's full name"
                  required 
                />
                {errors.full_name && <div className="invalid-feedback">{errors.full_name}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Email *</label>
                <input 
                  type="email" 
                  className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter student's email"
                  required 
                />
                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Phone *</label>
                <input 
                  type="tel" 
                  className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter 10-digit phone number"
                  pattern="[0-9]{10}"
                  required 
                />
                {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Guardian Name *</label>
                <input 
                  type="text" 
                  className={`form-control ${errors.guardian_name ? 'is-invalid' : ''}`}
                  name="guardian_name"
                  value={formData.guardian_name}
                  onChange={handleChange}
                  placeholder="Enter guardian's name"
                  required 
                />
                {errors.guardian_name && <div className="invalid-feedback">{errors.guardian_name}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Guardian Phone</label>
                <input 
                  type="tel" 
                  className={`form-control ${errors.guardian_phone ? 'is-invalid' : ''}`}
                  name="guardian_phone"
                  value={formData.guardian_phone}
                  onChange={handleChange}
                  placeholder="Enter guardian's phone (optional)"
                  pattern="[0-9]{10}"
                />
                {errors.guardian_phone && <div className="invalid-feedback">{errors.guardian_phone}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Select Course *</label>
                <select 
                  className={`form-select ${errors.course_enrolled ? 'is-invalid' : ''}`}
                  name="course_enrolled"
                  value={formData.course_enrolled}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a course</option>
                  {courses.map(course => <option key={course.id} value={course.name}>{course.name} - ₹{course.fees}</option>)}
                </select>
                {errors.course_enrolled && <div className="invalid-feedback">{errors.course_enrolled}</div>}
              </div>

              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-success">Save Student</button>
                <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

// EditStudentModal Component
function EditStudentModal({ student, onClose, onSave, courses }) {
  const [formData, setFormData] = useState({
    full_name: '', email: '', phone: '', guardian_name: '', guardian_phone: '', course_enrolled: '', status: 'Active'
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (student) setFormData({
      full_name: student.full_name || '', 
      email: student.email || '', 
      phone: student.phone || '', 
      guardian_name: student.guardian_name || '', 
      guardian_phone: student.guardian_phone || '', 
      course_enrolled: student.course_enrolled || courses[0]?.name || '', 
      status: student.status || 'Active'
    });
  }, [student, courses]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.full_name.trim()) {
      newErrors.full_name = 'Full name is required';
    } else if (formData.full_name.trim().length < 3) {
      newErrors.full_name = 'Full name must be at least 3 characters long';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = 'Phone number must be exactly 10 digits';
    }
    
    if (!formData.guardian_name.trim()) {
      newErrors.guardian_name = 'Guardian name is required';
    } else if (formData.guardian_name.trim().length < 3) {
      newErrors.guardian_name = 'Guardian name must be at least 3 characters long';
    }
    
    if (formData.guardian_phone && !/^\d{10}$/.test(formData.guardian_phone)) {
      newErrors.guardian_phone = 'Guardian phone must be exactly 10 digits';
    }
    
    if (!formData.course_enrolled) {
      newErrors.course_enrolled = 'Please select a course';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSave(formData);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  if (!student) return null;

  return (
    <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header bg-primary text-white">
            <h5 className="modal-title">Edit Student</h5>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Full Name *</label>
                <input 
                  type="text" 
                  className={`form-control ${errors.full_name ? 'is-invalid' : ''}`}
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                />
                {errors.full_name && <div className="invalid-feedback">{errors.full_name}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Email *</label>
                <input 
                  type="email" 
                  className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Phone *</label>
                <input 
                  type="tel" 
                  className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
                {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Guardian Name *</label>
                <input 
                  type="text" 
                  className={`form-control ${errors.guardian_name ? 'is-invalid' : ''}`}
                  name="guardian_name"
                  value={formData.guardian_name}
                  onChange={handleChange}
                />
                {errors.guardian_name && <div className="invalid-feedback">{errors.guardian_name}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Guardian Phone</label>
                <input 
                  type="tel" 
                  className={`form-control ${errors.guardian_phone ? 'is-invalid' : ''}`}
                  name="guardian_phone"
                  value={formData.guardian_phone}
                  onChange={handleChange}
                />
                {errors.guardian_phone && <div className="invalid-feedback">{errors.guardian_phone}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Course *</label>
                <select 
                  className={`form-select ${errors.course_enrolled ? 'is-invalid' : ''}`}
                  name="course_enrolled"
                  value={formData.course_enrolled}
                  onChange={handleChange}
                >
                  <option value="">Select a course</option>
                  {courses.map(course => <option key={course.id} value={course.name}>{course.name}</option>)}
                </select>
                {errors.course_enrolled && <div className="invalid-feedback">{errors.course_enrolled}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Status</label>
                <select 
                  className="form-select"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Active">Active</option>
                  <option value="Completed">Completed</option>
                  <option value="Dropped">Dropped</option>
                </select>
              </div>

              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-primary">Update</button>
                <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

// CreateInvoiceModal Component
function CreateInvoiceModal({ onClose, onSave, students, courses }) {
  const [formData, setFormData] = useState({ 
    student_id: '', 
    student_name: '', 
    course_name: '', 
    amount: '', 
    due_date: '' 
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.student_id) {
      newErrors.student_id = 'Please select a student';
    }
    
    if (!formData.amount || formData.amount <= 0) {
      newErrors.amount = 'Please enter a valid amount greater than 0';
    }
    
    if (!formData.due_date) {
      newErrors.due_date = 'Please select a due date';
    } else if (new Date(formData.due_date) < new Date().setHours(0,0,0,0)) {
      newErrors.due_date = 'Due date cannot be in the past';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleStudentChange = (e) => {
    const studentId = e.target.value;
    const selectedStudent = students.find(s => s.id == studentId);
    if (selectedStudent) {
      const selectedCourse = courses.find(c => c.name === selectedStudent.course_enrolled);
      setFormData({
        ...formData,
        student_id: studentId,
        student_name: selectedStudent.full_name,
        course_name: selectedStudent.course_enrolled,
        amount: selectedCourse ? selectedCourse.fees : ''
      });
    } else {
      setFormData({
        ...formData,
        student_id: studentId,
        student_name: '',
        course_name: '',
        amount: ''
      });
    }
    if (errors.student_id) setErrors({...errors, student_id: ''});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSave({ 
        ...formData, 
        amount: parseFloat(formData.amount),
        student_id: parseInt(formData.student_id)
      });
      setFormData({ student_id: '', student_name: '', course_name: '', amount: '', due_date: '' });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  // Set minimum date to today
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header bg-success text-white">
            <h5 className="modal-title">Create Invoice</h5>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Student *</label>
                <select 
                  className={`form-select ${errors.student_id ? 'is-invalid' : ''}`}
                  value={formData.student_id} 
                  onChange={handleStudentChange} 
                  required
                >
                  <option value="">Select Student</option>
                  {students.map(student => (
                    <option key={student.id} value={student.id}>
                      {student.full_name} - {student.admission_no}
                    </option>
                  ))}
                </select>
                {errors.student_id && <div className="invalid-feedback">{errors.student_id}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Course</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={formData.course_name} 
                  readOnly 
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Amount *</label>
                <input 
                  type="number" 
                  className={`form-control ${errors.amount ? 'is-invalid' : ''}`}
                  name="amount"
                  value={formData.amount} 
                  onChange={handleChange} 
                  min="0"
                  step="0.01"
                  required 
                />
                {errors.amount && <div className="invalid-feedback">{errors.amount}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">Due Date *</label>
                <input 
                  type="date" 
                  className={`form-control ${errors.due_date ? 'is-invalid' : ''}`}
                  name="due_date"
                  value={formData.due_date} 
                  onChange={handleChange} 
                  min={today}
                  required 
                />
                {errors.due_date && <div className="invalid-feedback">{errors.due_date}</div>}
              </div>

              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-success">Create</button>
                <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;