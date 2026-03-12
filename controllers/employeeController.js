const Employee = require('../models/Employee');
const User = require('../models/User');
const bcrypt = require('bcryptjs');

const employeeController = {
    async getAll(req, res) {
        try {
            const employees = await Employee.getAllIncludingInactive();
            res.json({ success: true, data: employees });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    },

    async getById(req, res) {
        try {
            const emp = await Employee.getById(req.params.id);
            if (!emp) return res.status(404).json({ success: false, message: 'Employee not found' });
            res.json({ success: true, data: emp });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    },

    async create(req, res) {
        try {
            const { employee_id, name, department, designation, email, phone, date_of_joining, basic_salary, create_account, password } = req.body;
            // Validate required
            if (!employee_id || !name || !department || !designation || !email || !phone || !date_of_joining || !basic_salary) {
                return res.status(400).json({ success: false, message: 'All fields are required.' });
            }
            const id = await Employee.create({ employee_id, name, department, designation, email, phone, date_of_joining, basic_salary });
            // Optionally create user account
            if (create_account === 'true' || create_account === true) {
                const username = email.split('@')[0].toLowerCase().replace(/[^a-z0-9.]/g,'');
                const pwd = password || 'Employee@123';
                await User.create(username, pwd, 'employee', id);
            }
            res.json({ success: true, message: 'Employee added successfully.', id });
        } catch (err) {
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(400).json({ success: false, message: 'Employee ID or email already exists.' });
            }
            res.status(500).json({ success: false, message: err.message });
        }
    },

    async update(req, res) {
        try {
            await Employee.update(req.params.id, req.body);
            res.json({ success: true, message: 'Employee updated successfully.' });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    },

    async delete(req, res) {
        try {
            await Employee.delete(req.params.id);
            res.json({ success: true, message: 'Employee deleted successfully.' });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    },

    async getDepartments(req, res) {
        try {
            const depts = await Employee.getDepartments();
            res.json({ success: true, data: depts });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    }
};

module.exports = employeeController;
