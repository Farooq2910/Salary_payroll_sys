const express = require('express');
const router = express.Router();
const payslipController = require('../controllers/payslipController');
const { isAuthenticated } = require('../middleware/auth');

router.get('/', isAuthenticated, payslipController.get);
router.get('/download', isAuthenticated, payslipController.downloadPDF);

module.exports = router;
