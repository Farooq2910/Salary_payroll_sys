const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');
const { isAuthenticated, isAdmin } = require('../middleware/auth');

router.get('/salary', isAuthenticated, isAdmin, reportController.salaryReport);
router.get('/department', isAuthenticated, isAdmin, reportController.departmentReport);
router.get('/attendance', isAuthenticated, isAdmin, reportController.attendanceReport);
router.get('/monthly-summary', isAuthenticated, isAdmin, reportController.monthlySummary);

module.exports = router;
