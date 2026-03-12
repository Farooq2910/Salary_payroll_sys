const Salary = require('../models/Salary');
const Attendance = require('../models/Attendance');
const Employee = require('../models/Employee');
const db = require('../config/db');

const reportController = {
    async salaryReport(req, res) {
        try {
            const month = parseInt(req.query.month) || new Date().getMonth() + 1;
            const year  = parseInt(req.query.year)  || new Date().getFullYear();
            const data  = await Salary.getAllByMonth(month, year);
            res.json({ success: true, data, month, year });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    },

    async departmentReport(req, res) {
        try {
            const month = parseInt(req.query.month) || new Date().getMonth() + 1;
            const year  = parseInt(req.query.year)  || new Date().getFullYear();
            const [rows] = await db.query(
                `SELECT e.department,
                    COUNT(s.id) as employee_count,
                    SUM(s.net_salary) as total_payroll,
                    AVG(s.net_salary) as avg_salary,
                    SUM(s.basic_salary) as total_basic
                 FROM salary s JOIN employees e ON s.employee_id = e.id
                 WHERE s.month=? AND s.year=?
                 GROUP BY e.department ORDER BY total_payroll DESC`,
                [month, year]
            );
            res.json({ success: true, data: rows, month, year });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    },

    async attendanceReport(req, res) {
        try {
            const month = parseInt(req.query.month) || new Date().getMonth() + 1;
            const year  = parseInt(req.query.year)  || new Date().getFullYear();
            const data  = await Attendance.getMonthlySummary(month, year);
            res.json({ success: true, data, month, year });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    },

    async monthlySummary(req, res) {
        try {
            const year = parseInt(req.query.year) || new Date().getFullYear();
            const [rows] = await db.query(
                `SELECT month, SUM(net_salary) as total_payroll, COUNT(*) as employees_paid,
                    SUM(pf_deduction) as total_pf, SUM(tax_deduction) as total_tax
                 FROM salary WHERE year=? GROUP BY month ORDER BY month ASC`,
                [year]
            );
            res.json({ success: true, data: rows, year });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    }
};

module.exports = reportController;
