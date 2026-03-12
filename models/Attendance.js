const db = require('../config/db');

const Attendance = {
    async markAttendance(employee_id, date, status, check_in, check_out, remarks, marked_by) {
        await db.query(
            `INSERT INTO attendance (employee_id, attendance_date, status, check_in, check_out, remarks, marked_by) 
             VALUES (?,?,?,?,?,?,?) 
             ON DUPLICATE KEY UPDATE status=VALUES(status), check_in=VALUES(check_in), check_out=VALUES(check_out), remarks=VALUES(remarks)`,
            [employee_id, date, status, check_in || null, check_out || null, remarks || null, marked_by || null]
        );
    },
    async getByDate(date) {
        const [rows] = await db.query(
            `SELECT a.*, e.name, e.employee_id as emp_code, e.department, e.designation
             FROM attendance a JOIN employees e ON a.employee_id = e.id
             WHERE a.attendance_date = ? ORDER BY e.name`,
            [date]
        );
        return rows;
    },
    async getByEmployeeAndMonth(employee_id, month, year) {
        const [rows] = await db.query(
            `SELECT * FROM attendance WHERE employee_id=? AND MONTH(attendance_date)=? AND YEAR(attendance_date)=? ORDER BY attendance_date`,
            [employee_id, month, year]
        );
        return rows;
    },
    async getMonthlySummary(month, year) {
        const [rows] = await db.query(
            `SELECT e.id, e.employee_id as emp_code, e.name, e.department,
                SUM(CASE WHEN a.status='Present' THEN 1 ELSE 0 END) as present,
                SUM(CASE WHEN a.status='Absent' THEN 1 ELSE 0 END) as absent,
                SUM(CASE WHEN a.status='Leave' THEN 1 ELSE 0 END) as leaves,
                SUM(CASE WHEN a.status='Half-Day' THEN 0.5 ELSE 0 END) as half_days,
                COUNT(a.id) as total_marked
             FROM employees e
             LEFT JOIN attendance a ON e.id=a.employee_id AND MONTH(a.attendance_date)=? AND YEAR(a.attendance_date)=?
             WHERE e.status='Active'
             GROUP BY e.id ORDER BY e.name`,
            [month, year]
        );
        return rows;
    },
    async getEmployeeAttendance(employee_id, month, year) {
        const [rows] = await db.query(
            `SELECT * FROM attendance WHERE employee_id=? AND MONTH(attendance_date)=? AND YEAR(attendance_date)=? ORDER BY attendance_date ASC`,
            [employee_id, month, year]
        );
        return rows;
    },
    async getTodaySummary() {
        const [rows] = await db.query(
            `SELECT 
                SUM(CASE WHEN status='Present' THEN 1 ELSE 0 END) as present,
                SUM(CASE WHEN status='Absent' THEN 1 ELSE 0 END) as absent,
                SUM(CASE WHEN status='Leave' THEN 1 ELSE 0 END) as on_leave
             FROM attendance WHERE attendance_date = CURDATE()`
        );
        return rows[0];
    }
};

module.exports = Attendance;
