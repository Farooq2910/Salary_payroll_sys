const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const { isAuthenticated } = require('../middleware/auth');

router.get('/stats', isAuthenticated, dashboardController.getStats);
router.get('/payroll-trend', isAuthenticated, dashboardController.getPayrollTrend);
router.get('/department-stats', isAuthenticated, dashboardController.getDepartmentStats);

module.exports = router;
