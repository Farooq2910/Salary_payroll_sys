const express = require('express');
const router = express.Router();
const salaryController = require('../controllers/salaryController');
const { isAuthenticated, isAdmin } = require('../middleware/auth');

router.get('/calculate', isAuthenticated, isAdmin, salaryController.calculate);
router.post('/save', isAuthenticated, isAdmin, salaryController.save);
router.get('/monthly', isAuthenticated, salaryController.getAllByMonth);
router.get('/employee/:employee_id', isAuthenticated, salaryController.getByEmployee);
router.put('/:id/pay', isAuthenticated, isAdmin, salaryController.markAsPaid);

module.exports = router;
