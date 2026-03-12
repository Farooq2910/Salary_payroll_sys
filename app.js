require('dotenv').config();
const express = require('express');
const session = require('express-session');
const path    = require('path');
const cors    = require('cors');

const app = express();

// ── Middleware ─────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// ── Session ────────────────────────────────────────────────
app.use(session({
    secret: process.env.SESSION_SECRET || 'payroll_secret_key_2026',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false,          // set true if using HTTPS
        httpOnly: true,
        maxAge: 8 * 60 * 60 * 1000   // 8 hours
    }
}));

// ── API Routes ─────────────────────────────────────────────
app.use('/auth',        require('./routes/auth'));
app.use('/api/employees',  require('./routes/employees'));
app.use('/api/attendance', require('./routes/attendance'));
app.use('/api/salary',     require('./routes/salary'));
app.use('/api/leave',      require('./routes/leave'));
app.use('/api/dashboard',  require('./routes/dashboard'));
app.use('/api/reports',    require('./routes/reports'));
app.use('/api/payslip',    require('./routes/payslip'));

// ── Frontend Page Routes ───────────────────────────────────
const { isAuthenticated } = require('./middleware/auth');

app.get('/', (req, res) => res.redirect('/auth/login'));

app.get('/admin/dashboard', isAuthenticated, (req, res) => {
    if (req.session.user.role !== 'admin') return res.redirect('/employee/dashboard');
    res.sendFile(path.join(__dirname, 'views/admin/dashboard.html'));
});
app.get('/admin/employees', isAuthenticated, (req, res) => {
    res.sendFile(path.join(__dirname, 'views/admin/employees.html'));
});
app.get('/admin/attendance', isAuthenticated, (req, res) => {
    res.sendFile(path.join(__dirname, 'views/admin/attendance.html'));
});
app.get('/admin/salary', isAuthenticated, (req, res) => {
    res.sendFile(path.join(__dirname, 'views/admin/salary.html'));
});
app.get('/admin/leave', isAuthenticated, (req, res) => {
    res.sendFile(path.join(__dirname, 'views/admin/leave.html'));
});
app.get('/admin/reports', isAuthenticated, (req, res) => {
    res.sendFile(path.join(__dirname, 'views/admin/reports.html'));
});
app.get('/admin/payslip', isAuthenticated, (req, res) => {
    res.sendFile(path.join(__dirname, 'views/admin/payslip.html'));
});
app.get('/employee/dashboard', isAuthenticated, (req, res) => {
    if (req.session.user.role !== 'employee') return res.redirect('/admin/dashboard');
    res.sendFile(path.join(__dirname, 'views/employee/dashboard.html'));
});

// ── 404 ────────────────────────────────────────────────────
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, 'views/404.html'));
});

// ── Start Server ───────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Salary Payroll System running at http://localhost:${PORT}`);
    console.log(`📊 Admin Login: admin / Admin@123`);
    console.log(`👤 Employee Login: ayesha.khan / Employee@123`);
});
