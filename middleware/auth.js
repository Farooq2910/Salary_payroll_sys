// Authentication Middleware
function isAuthenticated(req, res, next) {
    if (req.session && req.session.user) {
        return next();
    }
    return res.redirect('/auth/login');
}

function isAdmin(req, res, next) {
    if (req.session && req.session.user && req.session.user.role === 'admin') {
        return next();
    }
    return res.status(403).json({ success: false, message: 'Access denied. Admin only.' });
}

function isEmployee(req, res, next) {
    if (req.session && req.session.user && req.session.user.role === 'employee') {
        return next();
    }
    return res.status(403).json({ success: false, message: 'Access denied.' });
}

module.exports = { isAuthenticated, isAdmin, isEmployee };
