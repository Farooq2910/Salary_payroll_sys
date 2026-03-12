const LeaveRequest = require('../models/LeaveRequest');

const leaveController = {
    async apply(req, res) {
        try {
            const { leave_type, start_date, end_date, reason } = req.body;
            if (!leave_type || !start_date || !end_date || !reason) {
                return res.status(400).json({ success: false, message: 'All fields are required.' });
            }
            const sDate = new Date(start_date);
            const eDate = new Date(end_date);
            if (eDate < sDate) {
                return res.status(400).json({ success: false, message: 'End date must be after start date.' });
            }
            const total_days = Math.ceil((eDate - sDate) / (1000 * 60 * 60 * 24)) + 1;
            
            // Get employee db id from session
            const employee_id = req.session.user.employee_id;
            if (!employee_id) return res.status(400).json({ success: false, message: 'No employee linked to this account.' });
            
            await LeaveRequest.create({ employee_id, leave_type, start_date, end_date, total_days, reason });
            res.json({ success: true, message: 'Leave request submitted successfully.' });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    },

    async getAll(req, res) {
        try {
            const data = await LeaveRequest.getAll();
            res.json({ success: true, data });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    },

    async getPending(req, res) {
        try {
            const data = await LeaveRequest.getPending();
            res.json({ success: true, data });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    },

    async getMyLeaves(req, res) {
        try {
            const employee_id = req.session.user.employee_id;
            const data = await LeaveRequest.getByEmployee(employee_id);
            res.json({ success: true, data });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    },

    async updateStatus(req, res) {
        try {
            const { status, admin_remarks } = req.body;
            if (!['Approved', 'Rejected'].includes(status)) {
                return res.status(400).json({ success: false, message: 'Status must be Approved or Rejected.' });
            }
            await LeaveRequest.updateStatus(req.params.id, status, admin_remarks, req.session.user.id);
            res.json({ success: true, message: `Leave request ${status.toLowerCase()}.` });
        } catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    }
};

module.exports = leaveController;
