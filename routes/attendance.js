const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/attendanceController');
const { isAuthenticated, isAdmin } = require('../middleware/auth');

router.post('/mark', isAuthenticated, isAdmin, attendanceController.markAttendance);
router.get('/date', isAuthenticated, attendanceController.getByDate);
router.get('/monthly', isAuthenticated, attendanceController.getMonthlySummary);
router.get('/employee/:employee_id', isAuthenticated, attendanceController.getEmployeeAttendance);

module.exports = router;
