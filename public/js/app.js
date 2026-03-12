/* ─────────────────────────────────────────────────────────
   Shared JS utilities for Salary Payroll Management System
   ───────────────────────────────────────────────────────── */

// ── API Helper ─────────────────────────────────────────────
const API = {
    _handle(r) {
        if (r.status === 401) { window.location.href = '/auth/login'; return null; }
        return r.json();
    },
    async get(url) {
        try {
            const r = await fetch(url, { credentials:'include' });
            return this._handle(r);
        } catch(e) { Loader.hide(); return { success: false, message: 'Network error: ' + e.message }; }
    },
    async post(url, data) {
        try {
            const r = await fetch(url, {
                method:'POST', credentials:'include',
                headers:{'Content-Type':'application/json'},
                body: JSON.stringify(data)
            });
            return this._handle(r);
        } catch(e) { Loader.hide(); return { success: false, message: 'Network error: ' + e.message }; }
    },
    async put(url, data) {
        try {
            const r = await fetch(url, {
                method:'PUT', credentials:'include',
                headers:{'Content-Type':'application/json'},
                body: JSON.stringify(data)
            });
            return this._handle(r);
        } catch(e) { Loader.hide(); return { success: false, message: 'Network error: ' + e.message }; }
    },
    async delete(url) {
        try {
            const r = await fetch(url, { method:'DELETE', credentials:'include' });
            return this._handle(r);
        } catch(e) { Loader.hide(); return { success: false, message: 'Network error: ' + e.message }; }
    }
};

// ── Toast Notifications ─────────────────────────────────────
const Toast = {
    container: null,
    init() {
        this.container = document.getElementById('toastContainer');
        if (!this.container) {
            this.container = document.createElement('div');
            this.container.className = 'toast-container';
            this.container.id = 'toastContainer';
            document.body.appendChild(this.container);
        }
    },
    show(message, type = 'info') {
        this.init();
        const icons = { success:'✅', error:'❌', warning:'⚠️', info:'ℹ️' };
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `<span class="toast-icon">${icons[type] || '📢'}</span><span class="toast-msg">${message}</span>`;
        this.container.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100%)';
            toast.style.transition = 'all .3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3500);
    },
    success(msg) { this.show(msg, 'success'); },
    error(msg)   { this.show(msg, 'error'); },
    warning(msg) { this.show(msg, 'warning'); }
};

// ── Loading ─────────────────────────────────────────────────
const Loader = {
    el: null,
    show() {
        if (!this.el) {
            this.el = document.createElement('div');
            this.el.className = 'loading-overlay';
            this.el.innerHTML = '<div class="spinner"></div>';
            document.body.appendChild(this.el);
        }
        setTimeout(() => this.el.classList.add('show'), 10);
    },
    hide() { if (this.el) this.el.classList.remove('show'); }
};

// ── Session check ───────────────────────────────────────────
async function checkSession() {
    try {
        const res = await API.get('/auth/session');
        if (!res || !res.success) { window.location.href = '/auth/login'; return null; }
        return res.user;
    } catch { window.location.href = '/auth/login'; return null; }
}

// ── Sidebar init ────────────────────────────────────────────
function initSidebar(user) {
    if (!user) return;
    const userName = document.getElementById('sidebarUserName');
    const userRole = document.getElementById('sidebarUserRole');
    const topName  = document.getElementById('topbarUserName');
    const topAvatar= document.getElementById('topbarAvatar');

    const initials = user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2);
    if (userName) userName.textContent = user.name;
    if (userRole) userRole.textContent = user.role.charAt(0).toUpperCase() + user.role.slice(1);
    if (topName)  topName.textContent  = user.name.split(' ')[0];
    if (topAvatar) topAvatar.textContent = initials;

    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.href === window.location.href) link.classList.add('active');
    });

    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) logoutBtn.addEventListener('click', () => { window.location.href = '/auth/logout'; });
}

// ── Modal helpers ────────────────────────────────────────────
function showModal(id) {
    const m = document.getElementById(id);
    if (m) {
        m.classList.add('show');
        m.addEventListener('click', (e) => {
            if (e.target === m) hideModal(id);
        }, { once: true });
    }
}
function hideModal(id) {
    const m = document.getElementById(id);
    if (m) m.classList.remove('show');
}

// ── Format helpers ─────────────────────────────────────────
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

function formatCurrency(amount) {
    return '₹ ' + parseFloat(amount || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 });
}

function formatDate(dateStr) {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' });
}

function getStatusBadge(status) {
    const map = {
        'Present':  'badge-present',  'Absent': 'badge-absent', 'Leave':    'badge-leave',
        'Approved': 'badge-approved', 'Rejected':'badge-rejected', 'Pending':'badge-pending',
        'Paid':     'badge-paid',     'Failed': 'badge-unpaid'
    };
    return `<span class="badge-status ${map[status] || 'badge-pending'}">${status}</span>`;
}

function getInitials(name) {
    return (name||'').split(' ').map(n=>n[0]).join('').toUpperCase().slice(0,2);
}

function getCurrentMonthYear() {
    const now = new Date();
    return { month: now.getMonth()+1, year: now.getFullYear() };
}

// ── Confirm dialog ─────────────────────────────────────────
function confirmAction(message) {
    return new Promise(resolve => {
        const box = document.createElement('div');
        box.className = 'modal-custom show';
        box.innerHTML = `
            <div class="modal-box" style="max-width:380px">
                <div class="modal-body" style="text-align:center;padding:2rem">
                    <div style="font-size:2.5rem;margin-bottom:1rem">⚠️</div>
                    <h5 style="font-weight:700;margin-bottom:.5rem">Confirm Action</h5>
                    <p style="color:var(--gray-600);font-size:.875rem;margin-bottom:1.5rem">${message}</p>
                    <div style="display:flex;gap:.75rem;justify-content:center">
                        <button id="confirmNo" class="btn btn-secondary btn-sm">Cancel</button>
                        <button id="confirmYes" class="btn btn-danger btn-sm">Confirm</button>
                    </div>
                </div>
            </div>`;
        document.body.appendChild(box);
        box.querySelector('#confirmYes').onclick = () => { box.remove(); resolve(true); };
        box.querySelector('#confirmNo').onclick  = () => { box.remove(); resolve(false); };
    });
}

// ── Dark Mode ───────────────────────────────────────────────
const DarkMode = {
    init() {
        if (localStorage.getItem('darkMode') === 'on') {
            document.body.classList.add('dark');
        }
        // Wire up any toggle buttons already in the DOM
        document.querySelectorAll('.dark-toggle').forEach(btn => this._wire(btn));
    },
    toggle() {
        document.body.classList.toggle('dark');
        const isDark = document.body.classList.contains('dark');
        localStorage.setItem('darkMode', isDark ? 'on' : 'off');
        document.querySelectorAll('.dark-toggle').forEach(btn => {
            btn.title = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
            btn.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        });
    },
    _wire(btn) {
        const isDark = document.body.classList.contains('dark');
        btn.title   = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
        btn.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        btn.addEventListener('click', () => DarkMode.toggle());
    }
};

// Auto-init on DOM ready
document.addEventListener('DOMContentLoaded', () => DarkMode.init());
// Also run immediately (for pages that load this before DOMContentLoaded)
if (document.readyState !== 'loading') DarkMode.init();
