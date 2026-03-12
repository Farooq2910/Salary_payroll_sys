const db = require('../config/db');
const bcrypt = require('bcryptjs');

const User = {
    async findByUsername(username) {
        const [rows] = await db.query(
            'SELECT u.*, e.name as employee_name, e.employee_id as emp_code FROM users u LEFT JOIN employees e ON u.employee_id = e.id WHERE u.username = ?',
            [username]
        );
        return rows[0];
    },
    async findById(id) {
        const [rows] = await db.query(
            'SELECT u.*, e.name as employee_name FROM users u LEFT JOIN employees e ON u.employee_id = e.id WHERE u.id = ?',
            [id]
        );
        return rows[0];
    },
    async create(username, password, role, employee_id = null) {
        const hash = await bcrypt.hash(password, 10);
        const [result] = await db.query(
            'INSERT INTO users (username, password_hash, role, employee_id) VALUES (?,?,?,?)',
            [username, hash, role, employee_id]
        );
        return result.insertId;
    },
    async updateLastLogin(id) {
        await db.query('UPDATE users SET last_login = NOW() WHERE id = ?', [id]);
    },
    async getByEmployeeId(employeeId) {
        const [rows] = await db.query('SELECT * FROM users WHERE employee_id = ?', [employeeId]);
        return rows[0];
    },
    async comparePassword(plain, hash) {
        return bcrypt.compare(plain, hash);
    }
};

module.exports = User;
