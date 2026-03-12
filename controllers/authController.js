const User = require('../models/User');

const authController = {
    showLogin(req, res) {
        if (req.session.user) {
            return res.redirect(req.session.user.role === 'admin' ? '/admin/dashboard' : '/employee/dashboard');
        }
        res.sendFile('login.html', { root: './views' });
    },

    async login(req, res) {
        try {
            const { username, password } = req.body;
            if (!username || !password) {
                return res.status(400).json({ success: false, message: 'Username and password are required.' });
            }
            const user = await User.findByUsername(username.trim());
            if (!user || !user.is_active) {
                return res.status(401).json({ success: false, message: 'Invalid credentials or account disabled.' });
            }
            const match = await User.comparePassword(password, user.password_hash);
            if (!match) {
                return res.status(401).json({ success: false, message: 'Invalid credentials.' });
            }
            await User.updateLastLogin(user.id);
            req.session.user = {
                id: user.id,
                username: user.username,
                role: user.role,
                employee_id: user.employee_id,
                name: user.employee_name || user.username,
                emp_code: user.emp_code
            };
            const redirectUrl = user.role === 'admin' ? '/admin/dashboard' : '/employee/dashboard';
            return res.json({ success: true, redirect: redirectUrl, role: user.role });
        } catch (err) {
            console.error('Login error:', err);
            return res.status(500).json({ success: false, message: 'Server error. Please try again.' });
        }
    },

    logout(req, res) {
        req.session.destroy(() => {
            res.redirect('/auth/login');
        });
    },

    getSession(req, res) {
        if (req.session && req.session.user) {
            return res.json({ success: true, user: req.session.user });
        }
        return res.status(401).json({ success: false, message: 'Not authenticated' });
    }
};

module.exports = authController;
