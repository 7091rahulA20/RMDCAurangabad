// Guard: only logged-in students can view this page
if (!StudentAuth.isLoggedIn()) {
  window.location.href = "login.html";
}

// ---------- Tabs ----------
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active-tab"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.add("hidden"));
    btn.classList.add("active-tab");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.remove("hidden");
  });
});

// ---------- Profile ----------
async function loadProfile() {
  const el = document.getElementById("profile-card");
  try {
    const { data } = await apiRequest("/student/profile", { auth: true });
    const s = data.student;
    el.innerHTML = `
      <img src="${s.user?.profileImage?.url || 'https://api.dicebear.com/7.x/initials/svg?seed=' + s.user?.name}"
           class="w-20 h-20 rounded-full object-cover border border-gray-200" />
      <div>
        <h1 class="text-xl font-bold text-gray-800">${s.user?.name || StudentAuth.getUser()?.name}</h1>
        <p class="text-sm text-gray-500">Roll No: ${s.rollNumber} · ${s.department} · Semester ${s.semester}</p>
        <p class="text-xs text-gray-400 mt-1">${s.user?.email || ""}</p>
      </div>`;
  } catch (err) {
    el.innerHTML = `<p class="text-red-400 text-sm">Could not load profile.</p>`;
  }
}

// ---------- Attendance ----------
async function loadAttendance() {
  const rows = document.getElementById("attendance-rows");
  const summary = document.getElementById("attendance-summary");
  try {
    const { data } = await apiRequest("/student/attendance", { auth: true });

    summary.innerHTML = `
      <div class="bg-white rounded-xl border border-gray-100 p-5 inline-block">
        <p class="text-3xl font-bold text-primary-700">${data.percentage}%</p>
        <p class="text-sm text-gray-400">Overall attendance (${data.total} classes recorded)</p>
      </div>`;

    if (data.records.length === 0) {
      rows.innerHTML = `<tr><td colspan="3" class="px-4 py-6 text-center text-gray-400">No attendance recorded yet</td></tr>`;
      return;
    }

    rows.innerHTML = data.records
      .map(
        (r) => `
        <tr class="border-t border-gray-100">
          <td class="px-4 py-3 text-gray-600">${new Date(r.date).toLocaleDateString()}</td>
          <td class="px-4 py-3 text-gray-600">${r.subject}</td>
          <td class="px-4 py-3">
            <span class="px-2 py-1 rounded-full text-xs capitalize ${
              r.status === "present" ? "bg-green-50 text-green-600" :
              r.status === "absent" ? "bg-red-50 text-red-600" : "bg-orange-50 text-orange-600"
            }">${r.status}</span>
          </td>
        </tr>`
      )
      .join("");
  } catch (err) {
    rows.innerHTML = `<tr><td colspan="3" class="px-4 py-6 text-center text-red-400">Could not load attendance</td></tr>`;
  }
}

// ---------- Results ----------
async function loadResults() {
  const el = document.getElementById("results-list");
  try {
    const { data } = await apiRequest("/student/results", { auth: true });

    if (data.results.length === 0) {
      el.innerHTML = `<p class="text-gray-400 text-sm">No results published yet.</p>`;
      return;
    }

    el.innerHTML = data.results
      .map(
        (r) => `
        <div class="bg-white rounded-xl border border-gray-100 p-5">
          <div class="flex items-center justify-between mb-3">
            <h3 class="font-semibold text-gray-800">Semester ${r.semester}</h3>
            <span class="text-xs px-3 py-1 rounded-full capitalize ${
              r.resultStatus === "pass" ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
            }">${r.resultStatus} · ${r.percentage}%</span>
          </div>
          <table class="w-full text-sm">
            <thead class="text-gray-400 text-left">
              <tr><th class="py-1">Subject</th><th class="py-1">Marks</th></tr>
            </thead>
            <tbody>
              ${r.subjects
                .map((s) => `<tr class="border-t border-gray-50"><td class="py-1 text-gray-600">${s.name}</td><td class="py-1 text-gray-600">${s.marksObtained}/${s.totalMarks}</td></tr>`)
                .join("")}
            </tbody>
          </table>
        </div>`
      )
      .join("");
  } catch (err) {
    el.innerHTML = `<p class="text-red-400 text-sm">Could not load results.</p>`;
  }
}

// ---------- Fees ----------
async function loadFees() {
  const el = document.getElementById("fees-list");
  try {
    const { data } = await apiRequest("/student/fees", { auth: true });

    if (data.fees.length === 0) {
      el.innerHTML = `<p class="text-gray-400 text-sm">No fee records yet.</p>`;
      return;
    }

    el.innerHTML = data.fees
      .map(
        (f) => `
        <div class="bg-white rounded-xl border border-gray-100 p-5 flex items-center justify-between">
          <div>
            <h3 class="font-semibold text-gray-800">Semester ${f.semester}</h3>
            <p class="text-sm text-gray-500 mt-1">Total: ₹${f.totalFee} · Paid: ₹${f.paidAmount} · Due: ₹${f.dueAmount}</p>
          </div>
          <span class="text-xs px-3 py-1 rounded-full capitalize ${
            f.status === "paid" ? "bg-green-50 text-green-600" :
            f.status === "partial" ? "bg-orange-50 text-orange-600" : "bg-red-50 text-red-600"
          }">${f.status}</span>
        </div>`
      )
      .join("");
  } catch (err) {
    el.innerHTML = `<p class="text-red-400 text-sm">Could not load fee status.</p>`;
  }
}

loadProfile();
loadAttendance();
loadResults();
loadFees();
