const Salary = require('../models/Salary');
const Employee = require('../models/Employee');
const PDFDocument = require('pdfkit');

const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December'];

const payslipController = {
    async get(req, res) {
        try {
            const { employee_id, month, year } = req.query;
            if (!employee_id || !month || !year) {
                return res.status(400).json({ success: false, message: 'employee_id, month, year required.' });
            }
            const data = await Salary.getByEmployeeAndMonth(employee_id, month, year);
            if (!data) return res.status(404).json({ success: false, message: 'No salary record found for this period.' });
            res.json({ success: true, data });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    },

    async downloadPDF(req, res) {
        try {
            const { employee_id, month, year } = req.query;
            const data = await Salary.getByEmployeeAndMonth(employee_id, month, year);
            if (!data) return res.status(404).send('No payslip found.');

            const doc = new PDFDocument({ margin: 50 });
            res.setHeader('Content-Type', 'application/pdf');
            res.setHeader('Content-Disposition', `attachment; filename=payslip_${data.emp_code}_${MONTH_NAMES[month-1]}_${year}.pdf`);
            doc.pipe(res);

            // Header
            doc.fontSize(22).fillColor('#4361ee').text('SALARY PAYROLL MANAGEMENT SYSTEM', { align: 'center' });
            doc.fontSize(14).fillColor('#333').text('PAYSLIP', { align: 'center' });
            doc.moveDown(0.5);
            doc.fontSize(11).fillColor('#555').text(`Pay Period: ${MONTH_NAMES[month-1]} ${year}`, { align: 'center' });
            doc.moveDown(1);

            // Divider
            doc.moveTo(50, doc.y).lineTo(560, doc.y).strokeColor('#4361ee').stroke();
            doc.moveDown(0.5);

            // Employee Details
            doc.fontSize(12).fillColor('#333').text('EMPLOYEE DETAILS', { underline: true });
            doc.moveDown(0.3);
            const empDetails = [
                ['Employee ID', data.emp_code],
                ['Name', data.name],
                ['Department', data.department],
                ['Designation', data.designation],
                ['Date of Joining', new Date(data.date_of_joining).toLocaleDateString()],
                ['Email', data.email],
            ];
            empDetails.forEach(([label, value]) => {
                doc.fontSize(10).fillColor('#555').text(`${label}:`, { continued: true, width: 180 });
                doc.fillColor('#333').text(` ${value}`);
            });

            doc.moveDown(0.8);
            doc.moveTo(50, doc.y).lineTo(560, doc.y).strokeColor('#ddd').stroke();
            doc.moveDown(0.5);

            // Attendance
            doc.fontSize(12).fillColor('#333').text('ATTENDANCE SUMMARY', { underline: true });
            doc.moveDown(0.3);
            [['Days Present', data.days_present], ['Days Absent', data.days_absent], ['Days Leave', data.days_leave]].forEach(([l, v]) => {
                doc.fontSize(10).fillColor('#555').text(`${l}:`, { continued: true, width: 180 });
                doc.fillColor('#333').text(` ${v}`);
            });
            doc.moveDown(0.8);

            // Salary Table Header
            doc.fontSize(12).fillColor('#333').text('SALARY DETAILS', { underline: true });
            doc.moveDown(0.3);

            // Earnings
            doc.fontSize(11).fillColor('#2d6a4f').text('EARNINGS');
            const earnings = [
                ['Basic Salary', data.basic_salary],
                ['HRA (House Rent Allowance)', data.hra],
                ['DA (Dearness Allowance)', data.da],
                ['Bonus', data.bonus],
            ];
            earnings.forEach(([l, v]) => {
                doc.fontSize(10).fillColor('#555').text(l, { continued: true, width: 300 });
                doc.fillColor('#333').text(`₹ ${parseFloat(v).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`);
            });
            const grossEarnings = parseFloat(data.basic_salary) + parseFloat(data.hra) + parseFloat(data.da) + parseFloat(data.bonus);
            doc.fontSize(10).fillColor('#2d6a4f').font('Helvetica-Bold').text('Gross Earnings', { continued: true, width: 300 });
            doc.text(`₹ ${grossEarnings.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`);

            doc.moveDown(0.5);
            // Deductions
            doc.font('Helvetica').fontSize(11).fillColor('#c1121f').text('DEDUCTIONS');
            const deductions = [
                ['Tax Deduction', data.tax_deduction],
                ['PF Deduction', data.pf_deduction],
                ['Other Deductions', data.other_deductions || 0],
            ];
            deductions.forEach(([l, v]) => {
                doc.fontSize(10).fillColor('#555').text(l, { continued: true, width: 300 });
                doc.fillColor('#333').text(`₹ ${parseFloat(v).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`);
            });
            const totalDeductions = parseFloat(data.tax_deduction) + parseFloat(data.pf_deduction) + parseFloat(data.other_deductions || 0);
            doc.fontSize(10).fillColor('#c1121f').font('Helvetica-Bold').text('Total Deductions', { continued: true, width: 300 });
            doc.text(`₹ ${totalDeductions.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`);

            doc.moveDown(1);
            doc.moveTo(50, doc.y).lineTo(560, doc.y).strokeColor('#4361ee').lineWidth(2).stroke();
            doc.moveDown(0.5);
            doc.fontSize(14).font('Helvetica-Bold').fillColor('#4361ee').text('NET SALARY', { continued: true, width: 300 });
            doc.fontSize(14).fillColor('#150050').text(`₹ ${parseFloat(data.net_salary).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`);

            doc.moveDown(1.5);
            doc.fontSize(9).fillColor('#999').font('Helvetica').text('This is a computer-generated payslip and does not require a signature.', { align: 'center' });

            doc.end();
        } catch (err) {
            console.error('PDF error:', err);
            res.status(500).send('Error generating payslip PDF.');
        }
    }
};

module.exports = payslipController;
