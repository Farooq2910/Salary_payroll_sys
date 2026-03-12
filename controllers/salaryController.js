const Salary = require('../models/Salary');

const salaryController = {
    async calculate(req, res) {
        try {
            const { employee_id, month, year } = req.query;
            if (!employee_id || !month || !year) {
                return res.status(400).json({ success: false, message: 'employee_id, month, and year are required.' });
            }
            const result = await Salary.calculate(employee_id, month, year);
            res.json({ success: true, data: result });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    },

    async save(req, res) {
        try {
            const { employee_id, month, year, basic_salary, hra, da, bonus, tax_deduction, pf_deduction, other_deductions, net_salary, days_present, days_absent, days_leave } = req.body;
            if (!employee_id || !month || !year) {
                return res.status(400).json({ success: false, message: 'employee_id, month, year are required.' });
            }
            await Salary.save(employee_id, month, year, { basic_salary, hra, da, bonus, tax_deduction, pf_deduction, other_deductions: other_deductions || 0, net_salary, days_present, days_absent, days_leave });
            res.json({ success: true, message: 'Salary record saved successfully.' });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    },

    async getAllByMonth(req, res) {
        try {
            const month = parseInt(req.query.month) || new Date().getMonth() + 1;
            const year  = parseInt(req.query.year)  || new Date().getFullYear();
            const data  = await Salary.getAllByMonth(month, year);
            res.json({ success: true, data, month, year });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    },

    async getByEmployee(req, res) {
        try {
            const data = await Salary.getByEmployee(req.params.employee_id);
            res.json({ success: true, data });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    },

    async markAsPaid(req, res) {
        try {
            await Salary.markAsPaid(req.params.id);
            res.json({ success: true, message: 'Marked as paid.' });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    }
};

module.exports = salaryController;
