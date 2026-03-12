const Attendance = require('../models/Attendance');
const Employee = require('../models/Employee');

const attendanceController = {
    async markAttendance(req, res) {
        try {
            const { date, records } = req.body;
            if (!date || !records || !Array.isArray(records)) {
                return res.status(400).json({ success: false, message: 'Date and records are required.' });
            }
            const marked_by = req.session.user.id;
            for (const rec of records) {
                await Attendance.markAttendance(rec.employee_id, date, rec.status, rec.check_in, rec.check_out, rec.remarks, marked_by);
            }
            res.json({ success: true, message: `Attendance marked for ${records.length} employee(s).` });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    },

    async getByDate(req, res) {
        try {
            const date = req.query.date || new Date().toISOString().split('T')[0];
            const attendance = await Attendance.getByDate(date);
            const employees = await Employee.getAll();
            
            // Merge: employees not yet marked get default
            const attendanceMap = {};
            attendance.forEach(a => attendanceMap[a.employee_id] = a);
            
            const result = employees.map(e => attendanceMap[e.id] || {
                employee_id: e.id, emp_code: e.employee_id, name: e.name,
                department: e.department, designation: e.designation,
                status: null, check_in: null, check_out: null
            });
            res.json({ success: true, data: result, date });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    },

    async getMonthlySummary(req, res) {
        try {
            const month = parseInt(req.query.month) || new Date().getMonth() + 1;
            const year  = parseInt(req.query.year)  || new Date().getFullYear();
            const data  = await Attendance.getMonthlySummary(month, year);
            res.json({ success: true, data, month, year });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    },

    async getEmployeeAttendance(req, res) {
        try {
            const employee_id = req.params.employee_id;
            const month = parseInt(req.query.month) || new Date().getMonth() + 1;
            const year  = parseInt(req.query.year)  || new Date().getFullYear();
            const data  = await Attendance.getEmployeeAttendance(employee_id, month, year);
            res.json({ success: true, data, month, year });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    }
};

module.exports = attendanceController;
