(function () {
    const Utils = window.HospitalUtils;
    const Storage = window.HospitalStorage;
    const Renderers = window.HospitalRenderers;
    const Auth = window.HospitalAuth;

    document.addEventListener('DOMContentLoaded', () => {
        // Elements
        const publicView = document.getElementById('public-view');
        const staffLoginView = document.getElementById('staff-login-view');
        const doctorDashboard = document.getElementById('doctor-dashboard');
        const adminDashboard = document.getElementById('admin-dashboard');
        const bookingSection = document.getElementById('booking-section');
        const appointmentForm = document.getElementById('appointment-form');
        const doctorSelect = document.getElementById('doctor');

        // Auth setup
        const { showStaffView, showPublicView } = Auth.setupAuth(staffLoginView, publicView, doctorDashboard, adminDashboard);

        // Global handler for status updates (called from onclick in HTML)
        window.handleStatusUpdate = (id, status) => {
            Storage.updateApptStatus(id, status, () => {
                if (!doctorDashboard.hidden) Renderers.renderDoctorDashboard();
                if (!adminDashboard.hidden) Renderers.renderAdminDashboard();
                if (!publicView.hidden) Renderers.updateUnifiedPatientView();
                Utils.announce(`Appointment ${status}`);
            });
        };

        // Event Listeners
        document.getElementById('staff-portal-btn')?.addEventListener('click', () => {
            showStaffView(staffLoginView);
            Utils.announce('Opened Staff Login Portal');
        });

        document.getElementById('login-cancel')?.addEventListener('click', () => showPublicView());

        document.getElementById('book-btn')?.addEventListener('click', () => Utils.scrollToBooking(bookingSection, doctorSelect));
        document.getElementById('book-cta')?.addEventListener('click', () => Utils.scrollToBooking(bookingSection, doctorSelect));

        document.querySelectorAll('.book-from-card').forEach(b =>
            b.addEventListener('click', (e) => {
                const name = e.target.closest('.card').querySelector('h4').textContent;
                if (doctorSelect) {
                    const opt = Array.from(doctorSelect.options).find(o => o.value === name);
                    if (opt) opt.selected = true;
                }
                Utils.scrollToBooking(bookingSection, doctorSelect);
            })
        );

        appointmentForm?.addEventListener('submit', (e) => {
            e.preventDefault();
            const data = {
                name: appointmentForm.name.value.trim(),
                email: appointmentForm.email.value.trim(),
                phone: appointmentForm.phone.value.trim(),
                department: appointmentForm.department.value,
                doctor: appointmentForm.doctor.value,
                date: appointmentForm.date.value,
                time: appointmentForm.time.value,
                createdAt: new Date().toISOString()
            };

            if (!data.name || !data.email || !data.date || !data.time) {
                alert('Please fill all required fields');
                return;
            }

            Storage.saveAppointment(data);
            Utils.announce('Appointment booked. Please wait for confirmation.');
            alert('Appointment booked! Reception will confirm shortly.');
            appointmentForm.reset();
            Renderers.updateUnifiedPatientView();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        // Toggles
        document.getElementById('contrast-toggle')?.addEventListener('click', () => {
            document.body.classList.toggle('high-contrast');
            Utils.announce(`High contrast ${document.body.classList.contains('high-contrast') ? 'enabled' : 'disabled'}`);
        });

        document.getElementById('dark-mode-toggle')?.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            Utils.announce(`Dark mode ${document.body.classList.contains('dark-mode') ? 'enabled' : 'disabled'}`);
        });

        // Search/Filters
        const serviceSearch = document.getElementById('service-search');
        const serviceFilter = document.getElementById('service-filter');
        const serviceItems = Array.from(document.querySelectorAll('#services-list .card'));
        serviceSearch?.addEventListener('input', () => Utils.filterList(serviceItems, serviceSearch.value, 'type'));
        serviceFilter?.addEventListener('change', () => {
            const val = serviceFilter.value;
            serviceItems.forEach(el => el.style.display = !val || el.dataset.type === val ? '' : 'none');
        });

        const doctorSearch = document.getElementById('doctor-search');
        const doctorFilter = document.getElementById('doctor-filter');
        const doctorItems = Array.from(document.querySelectorAll('#doctors-list .card'));
        doctorSearch?.addEventListener('input', () => Utils.filterList(doctorItems, doctorSearch.value, 'specialty'));
        doctorFilter?.addEventListener('change', () => {
            const val = doctorFilter.value;
            doctorItems.forEach(el => el.style.display = !val || el.dataset.specialty === val ? '' : 'none');
        });

        // Init
        const staffToken = localStorage.getItem('gf_staff_token');
        if (staffToken === 'doctor') {
            showStaffView(doctorDashboard);
            Renderers.renderDoctorDashboard();
        } else if (staffToken === 'admin') {
            showStaffView(adminDashboard);
            Renderers.renderAdminDashboard();
        } else {
            showPublicView();
        }
    });
})();
