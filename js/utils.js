(function () {
    window.HospitalUtils = {
        announce: function (text) {
            const live = document.getElementById('live-region');
            if (!live) return;
            live.textContent = '';
            setTimeout(() => (live.textContent = text), 50);
        },

        escapeHTML: function (s = '') {
            return String(s).replace(/[&<>"']/g, m => ({
                '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
            }[m]));
        },

        filterList: function (items, query, attr) {
            const q = (query || '').trim().toLowerCase();
            items.forEach((el) => {
                const text = (el.textContent || '').toLowerCase();
                const meta = (el.dataset[attr] || '').toLowerCase();
                el.style.display = (!q || text.includes(q) || meta.includes(q)) ? '' : 'none';
            });
        },

        scrollToBooking: function (bookingSection, doctorSelect) {
            const publicView = document.getElementById('public-view');
            const staffLoginView = document.getElementById('staff-login-view');
            const drDashboard = document.getElementById('doctor-dashboard');
            const adminDashboard = document.getElementById('admin-dashboard');

            [staffLoginView, drDashboard, adminDashboard].forEach(el => el.hidden = true);
            if (publicView) publicView.hidden = false;

            const dateInput = document.getElementById('appt-date');
            if (dateInput && !dateInput.value) {
                dateInput.value = new Date().toISOString().split('T')[0];
            }

            bookingSection?.scrollIntoView({ behavior: 'smooth' });
            setTimeout(() => {
                document.getElementById('patient-name')?.focus();
            }, 800);
            this.announce('Scrolling to appointment booking section');
        }
    };
})();
