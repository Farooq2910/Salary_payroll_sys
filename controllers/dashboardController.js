const Employee = require('../models/Employee');
const Salary = require('../models/Salary');
const Attendance = require('../models/Attendance');
const LeaveRequest = require('../models/LeaveRequest');

const dashboardController = {
    async getStats(req, res) {
        try {
            const [totalEmployees, totalPayroll, todayAttendance, pendingLeaves] = await Promise.all([
                Employee.getCount(),
                Salary.getTotalPayroll(),
                Attendance.getTodaySummary(),
                LeaveRequest.getPendingCount()
            ]);
            res.json({
                success: true,
                data: {
                    totalEmployees,
                    totalPayroll,
                    todayAttendance,
                    pendingLeaves
                }
            });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    },

    async getPayrollTrend(req, res) {
        try {
            const trend = await Salary.getMonthlyPayrollTrend();
            res.json({ success: true, data: trend });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    },

    async getDepartmentStats(req, res) {
        try {
            const db = require('../config/db');
            const [rows] = await db.query(
                `SELECT department, COUNT(*) as count FROM employees WHERE status='Active' GROUP BY department ORDER BY count DESC`
            );
            res.json({ success: true, data: rows });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    }
};

module.exports = dashboardController;
