const db = require('../config/db');

const LeaveRequest = {
    async create(data) {
        const { employee_id, leave_type, start_date, end_date, total_days, reason } = data;
        const [result] = await db.query(
            'INSERT INTO leave_requests (employee_id, leave_type, start_date, end_date, total_days, reason) VALUES (?,?,?,?,?,?)',
            [employee_id, leave_type, start_date, end_date, total_days, reason]
        );
        return result.insertId;
    },
    async getAll() {
        const [rows] = await db.query(
            `SELECT lr.*, e.name, e.employee_id as emp_code, e.department
             FROM leave_requests lr JOIN employees e ON lr.employee_id = e.id
             ORDER BY lr.applied_at DESC`
        );
        return rows;
    },
    async getPending() {
        const [rows] = await db.query(
            `SELECT lr.*, e.name, e.employee_id as emp_code, e.department
             FROM leave_requests lr JOIN employees e ON lr.employee_id = e.id
             WHERE lr.status='Pending' ORDER BY lr.applied_at ASC`
        );
        return rows;
    },
    async getByEmployee(employee_id) {
        const [rows] = await db.query(
            `SELECT * FROM leave_requests WHERE employee_id=? ORDER BY applied_at DESC`,
            [employee_id]
        );
        return rows;
    },
    async getById(id) {
        const [rows] = await db.query(
            `SELECT lr.*, e.name, e.employee_id as emp_code, e.department
             FROM leave_requests lr JOIN employees e ON lr.employee_id = e.id WHERE lr.id=?`,
            [id]
        );
        return rows[0];
    },
    async updateStatus(id, status, admin_remarks, approved_by) {
        await db.query(
            'UPDATE leave_requests SET status=?, admin_remarks=?, approved_by=? WHERE id=?',
            [status, admin_remarks, approved_by, id]
        );
    },
    async getPendingCount() {
        const [rows] = await db.query(`SELECT COUNT(*) as count FROM leave_requests WHERE status='Pending'`);
        return rows[0].count;
    }
};

module.exports = LeaveRequest;
