(function () {
    window.HospitalStorage = {
        loadAppointments: function () {
            return JSON.parse(localStorage.getItem('gf_appointments') || '[]');
        },

        saveAppointment: function (appt) {
            const arr = this.loadAppointments();
            appt.id = Date.now();
            appt.status = 'pending';
            arr.push(appt);
            localStorage.setItem('gf_appointments', JSON.stringify(arr));
        },

        updateApptStatus: function (id, status, callback) {
            const arr = this.loadAppointments();
            const appt = arr.find(a => a.id === id);
            if (appt) {
                appt.status = status;
                localStorage.setItem('gf_appointments', JSON.stringify(arr));
                if (callback) callback(status);
            }
        }
    };
})();
