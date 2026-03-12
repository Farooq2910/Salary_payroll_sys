const express = require('express');
const router = express.Router();
const employeeController = require('../controllers/employeeController');
const { isAuthenticated, isAdmin } = require('../middleware/auth');

router.get('/', isAuthenticated, isAdmin, employeeController.getAll);
router.get('/departments', isAuthenticated, employeeController.getDepartments);
router.get('/:id', isAuthenticated, employeeController.getById);
router.post('/', isAuthenticated, isAdmin, employeeController.create);
router.put('/:id', isAuthenticated, isAdmin, employeeController.update);
router.delete('/:id', isAuthenticated, isAdmin, employeeController.delete);

module.exports = router;
