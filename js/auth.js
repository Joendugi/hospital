(function () {
    window.HospitalAuth = {
        setupAuth: function (staffLoginView, publicView, doctorDashboard, adminDashboard) {
            const loginForm = document.getElementById('staff-login-form');
            const loginError = document.getElementById('login-error');

            const showStaffView = (viewEl) => {
                [publicView, staffLoginView, doctorDashboard, adminDashboard].forEach(el => el.hidden = true);
                viewEl.hidden = false;
                window.scrollTo({ top: 0, behavior: 'smooth' });
            };

            const showPublicView = () => {
                [staffLoginView, doctorDashboard, adminDashboard].forEach(el => el.hidden = true);
                publicView.hidden = false;
                window.HospitalRenderers.updateUnifiedPatientView();
            };

            loginForm?.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = loginForm.email.value.trim().toLowerCase();
                const password = loginForm.password.value;

                if (loginError) loginError.hidden = true;

                if (email === 'doctor@hospital.com' && password === 'doctor123') {
                    showStaffView(doctorDashboard);
                    window.HospitalRenderers.renderDoctorDashboard();
                    window.HospitalUtils.announce('Logged in as Doctor');
                    localStorage.setItem('gf_staff_token', 'doctor');
                } else if (email === 'admin@hospital.com' && password === 'admin123') {
                    showStaffView(adminDashboard);
                    window.HospitalRenderers.renderAdminDashboard();
                    window.HospitalUtils.announce('Logged in as Admin');
                    localStorage.setItem('gf_staff_token', 'admin');
                } else {
                    if (loginError) loginError.hidden = false;
                    window.HospitalUtils.announce('Login failed: Invalid credentials');
                }
            });

            document.querySelectorAll('.logout-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    localStorage.removeItem('gf_staff_token');
                    showPublicView();
                    window.HospitalUtils.announce('Logged out from Staff Portal');
                });
            });

            return { showStaffView, showPublicView };
        }
    };
})();
