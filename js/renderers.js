(function () {
  window.HospitalRenderers = {
    updateUnifiedPatientView: function () {
      const arr = window.HospitalStorage.loadAppointments();
      const patientInsight = document.getElementById('patient-insight');

      if (!arr.length) {
        if (patientInsight) patientInsight.hidden = true;
        return;
      }

      if (patientInsight) patientInsight.hidden = false;
      const list = document.getElementById('patient-appointments');
      const nextDateEl = document.getElementById('next-appt-date');
      const totalVisitsEl = document.getElementById('total-visits');

      if (totalVisitsEl) {
        totalVisitsEl.textContent = arr.filter(a => a.status === 'completed').length;
      }

      const nextAppt = arr.filter(a => ['pending', 'confirmed'].includes(a.status))
        .sort((a, b) => new Date(a.date) - new Date(b.date))[0];
      if (nextDateEl) {
        nextDateEl.textContent = nextAppt ? nextAppt.date : 'None';
      }

      if (list) {
        list.innerHTML = arr.map(a => `
          <div class="appt-item">
            <div class="appt-info">
              <strong>${window.HospitalUtils.escapeHTML(a.department)}</strong> with ${window.HospitalUtils.escapeHTML(a.doctor || 'Any Doctor')}<br/>
              <span class="muted">${window.HospitalUtils.escapeHTML(a.date)} at ${window.HospitalUtils.escapeHTML(a.time)}</span>
            </div>
            <div class="appt-actions">
              <span class="badge ${a.status}">${a.status}</span>
              ${a.status === 'pending' ? `<button class="btn tiny" onclick="window.handleStatusUpdate(${a.id}, 'cancelled')">Cancel</button>` : ''}
            </div>
          </div>
        `).join('');
      }

      const records = document.getElementById('health-records-list');
      const completed = arr.filter(a => a.status === 'completed');
      if (records) {
        if (completed.length) {
          records.innerHTML = completed.map(a => `<li><strong>${a.date}</strong>: ${a.department} Visit - Completed</li>`).join('');
        } else {
          records.innerHTML = '<li>No recent records found.</li>';
        }
      }
    },

    renderDoctorDashboard: function () {
      const all = window.HospitalStorage.loadAppointments();
      const arr = all.filter(a => a.status === 'confirmed');
      const list = document.getElementById('doctor-appointments');
      const todayCount = document.getElementById('dr-today-count');
      const monthCount = document.getElementById('dr-month-completed');

      if (todayCount) todayCount.textContent = arr.length;
      if (monthCount) monthCount.textContent = all.filter(a => a.status === 'completed').length;

      if (list) {
        if (!arr.length) {
          list.innerHTML = '<p class="muted" style="padding: 2rem; text-align: center;">No confirmed appointments for today.</p>';
          return;
        }
        list.innerHTML = arr.map(a => `
          <div class="appt-item">
            <div class="appt-info">
              <strong>${window.HospitalUtils.escapeHTML(a.name)}</strong> - ${window.HospitalUtils.escapeHTML(a.department)}<br/>
              <span class="muted">${window.HospitalUtils.escapeHTML(a.time)}</span>
            </div>
            <div class="appt-actions">
              <button class="btn tiny primary" onclick="window.handleStatusUpdate(${a.id}, 'completed')">Complete Visit</button>
            </div>
          </div>
        `).join('');
      }
    },

    renderAdminDashboard: function () {
      const arr = window.HospitalStorage.loadAppointments();
      const list = document.getElementById('admin-appointments');
      const pendingCount = document.getElementById('admin-pending-count');
      const confirmedCount = document.getElementById('admin-confirmed-count');

      if (pendingCount) pendingCount.textContent = arr.filter(a => a.status === 'pending').length;
      if (confirmedCount) confirmedCount.textContent = arr.filter(a => a.status === 'confirmed').length;

      if (list) {
        if (!arr.length) {
          list.innerHTML = '<p class="muted" style="padding: 2rem; text-align: center;">Queue is empty.</p>';
          return;
        }
        list.innerHTML = arr.map(a => `
          <div class="appt-item">
            <div class="appt-info">
              <strong>${window.HospitalUtils.escapeHTML(a.name)}</strong> - ${window.HospitalUtils.escapeHTML(a.department)}<br/>
              <span class="muted">${window.HospitalUtils.escapeHTML(a.date)} ${window.HospitalUtils.escapeHTML(a.time)}</span>
            </div>
            <div class="appt-actions">
              <span class="badge ${a.status}">${a.status}</span>
              ${a.status === 'pending' ? `
                <button class="btn tiny primary" onclick="window.handleStatusUpdate(${a.id}, 'confirmed')">Confirm</button>
                <button class="btn tiny" onclick="window.handleStatusUpdate(${a.id}, 'cancelled')">Reject</button>
              ` : ''}
            </div>
          </div>
        `).join('');
      }
    }
  };
})();
