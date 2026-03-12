const express = require('express');
const router = express.Router();
const leaveController = require('../controllers/leaveController');
const { isAuthenticated, isAdmin } = require('../middleware/auth');

router.post('/apply', isAuthenticated, leaveController.apply);
router.get('/', isAuthenticated, isAdmin, leaveController.getAll);
router.get('/pending', isAuthenticated, isAdmin, leaveController.getPending);
router.get('/my', isAuthenticated, leaveController.getMyLeaves);
router.put('/:id/status', isAuthenticated, isAdmin, leaveController.updateStatus);

module.exports = router;
