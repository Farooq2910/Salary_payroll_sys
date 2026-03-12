const db = require('../config/db');

const Salary = {
    async calculate(employee_id, month, year) {
        // Run employee lookup and attendance query in parallel
        const [[empRows], [attRows]] = await Promise.all([
            db.query('SELECT basic_salary FROM employees WHERE id=?', [employee_id]),
            db.query(
                `SELECT 
                    SUM(CASE WHEN status='Present' THEN 1 ELSE 0 END) as present,
                    SUM(CASE WHEN status='Absent'  THEN 1 ELSE 0 END) as absent,
                    SUM(CASE WHEN status='Leave'   THEN 1 ELSE 0 END) as leaves
                 FROM attendance
                 WHERE employee_id=? AND MONTH(attendance_date)=? AND YEAR(attendance_date)=?`,
                [employee_id, month, year]
            )
        ]);

        if (!empRows.length) throw new Error('Employee not found');
        const basic = parseFloat(empRows[0].basic_salary);

        // Standard salary components
        const hra   = parseFloat((basic * 0.40).toFixed(2));
        const da    = parseFloat((basic * 0.20).toFixed(2));
        const bonus = parseFloat((basic * 0.10).toFixed(2));
        const pf    = parseFloat((basic * 0.12).toFixed(2));
        const tax   = parseFloat((basic * 0.05).toFixed(2));

        const days_present = parseInt(attRows[0]?.present || 0);
        const days_absent  = parseInt(attRows[0]?.absent  || 0);
        const days_leave   = parseInt(attRows[0]?.leaves  || 0);

        const net_salary = parseFloat((basic + hra + da + bonus - tax - pf).toFixed(2));
        return { basic, hra, da, bonus, tax_deduction: tax, pf_deduction: pf, net_salary, days_present, days_absent, days_leave };
    },

    async save(employee_id, month, year, components) {
        const { basic_salary, hra, da, bonus, tax_deduction, pf_deduction, other_deductions, net_salary, days_present, days_absent, days_leave } = components;
        await db.query(
            `INSERT INTO salary (employee_id, month, year, basic_salary, hra, da, bonus, tax_deduction, pf_deduction, other_deductions, net_salary, days_present, days_absent, days_leave)
             VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)
             ON DUPLICATE KEY UPDATE basic_salary=VALUES(basic_salary), hra=VALUES(hra), da=VALUES(da), bonus=VALUES(bonus),
             tax_deduction=VALUES(tax_deduction), pf_deduction=VALUES(pf_deduction), other_deductions=VALUES(other_deductions),
             net_salary=VALUES(net_salary), days_present=VALUES(days_present), days_absent=VALUES(days_absent), days_leave=VALUES(days_leave)`,
            [employee_id, month, year, basic_salary||0, hra||0, da||0, bonus||0, tax_deduction||0, pf_deduction||0, other_deductions||0, net_salary||0, days_present||0, days_absent||0, days_leave||0]
        );
    },

    async getByEmployeeAndMonth(employee_id, month, year) {
        // Accepts either numeric DB id or string employee_id code (e.g. 'EMP001')
        const isNumeric = /^\d+$/.test(String(employee_id));
        const whereClause = isNumeric ? 's.employee_id = ?' : 'e.employee_id = ?';
        const [rows] = await db.query(
            `SELECT s.*, e.name, e.employee_id as emp_code, e.department, e.designation, e.email, e.date_of_joining
             FROM salary s JOIN employees e ON s.employee_id = e.id
             WHERE ${whereClause} AND s.month=? AND s.year=?`,
            [employee_id, month, year]
        );
        return rows[0];
    },

    async getByEmployee(employee_id) {
        const [rows] = await db.query(
            `SELECT * FROM salary WHERE employee_id=? ORDER BY year DESC, month DESC`,
            [employee_id]
        );
        return rows;
    },

    async getAllByMonth(month, year) {
        const [rows] = await db.query(
            `SELECT s.*, e.name, e.employee_id as emp_code, e.department, e.designation
             FROM salary s JOIN employees e ON s.employee_id = e.id
             WHERE s.month=? AND s.year=? ORDER BY e.name`,
            [month, year]
        );
        return rows;
    },

    async getTotalPayroll() {
        const [rows] = await db.query(
            `SELECT SUM(net_salary) as total FROM salary WHERE month=MONTH(NOW()) AND year=YEAR(NOW())`
        );
        return rows[0].total || 0;
    },

    async markAsPaid(id) {
        await db.query(`UPDATE salary SET payment_status='Paid', payment_date=CURDATE() WHERE id=?`, [id]);
    },

    async getMonthlyPayrollTrend() {
        const [rows] = await db.query(
            `SELECT month, year, SUM(net_salary) as total 
             FROM salary WHERE year=YEAR(NOW()) 
             GROUP BY month, year ORDER BY month ASC`
        );
        return rows;
    }
};

module.exports = Salary;
