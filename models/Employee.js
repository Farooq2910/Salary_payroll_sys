const db = require('../config/db');

const Employee = {
    async getAll() {
        const [rows] = await db.query('SELECT * FROM employees WHERE status="Active" ORDER BY name ASC');
        return rows;
    },
    async getAllIncludingInactive() {
        const [rows] = await db.query('SELECT * FROM employees ORDER BY name ASC');
        return rows;
    },
    async getById(id) {
        const [rows] = await db.query('SELECT * FROM employees WHERE id = ?', [id]);
        return rows[0];
    },
    async getByEmployeeId(empId) {
        const [rows] = await db.query('SELECT * FROM employees WHERE employee_id = ?', [empId]);
        return rows[0];
    },
    async create(data) {
        const { employee_id, name, department, designation, email, phone, date_of_joining, basic_salary } = data;
        const [result] = await db.query(
            'INSERT INTO employees (employee_id, name, department, designation, email, phone, date_of_joining, basic_salary) VALUES (?,?,?,?,?,?,?,?)',
            [employee_id, name, department, designation, email, phone, date_of_joining, basic_salary]
        );
        return result.insertId;
    },
    async update(id, data) {
        const { name, department, designation, email, phone, date_of_joining, basic_salary, status } = data;
        await db.query(
            'UPDATE employees SET name=?, department=?, designation=?, email=?, phone=?, date_of_joining=?, basic_salary=?, status=? WHERE id=?',
            [name, department, designation, email, phone, date_of_joining, basic_salary, status || 'Active', id]
        );
    },
    async delete(id) {
        await db.query('DELETE FROM employees WHERE id = ?', [id]);
    },
    async getDepartments() {
        const [rows] = await db.query('SELECT DISTINCT department FROM employees WHERE status="Active" ORDER BY department');
        return rows.map(r => r.department);
    },
    async getCount() {
        const [rows] = await db.query('SELECT COUNT(*) as count FROM employees WHERE status="Active"');
        return rows[0].count;
    }
};

module.exports = Employee;
