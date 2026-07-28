// Loads the principal's public message and the latest published notices.
async function loadPrincipalMessage() {
  const el = document.getElementById("principal-message");
  try {
    const { data } = await apiRequest("/principal/public-message");
    el.textContent = data.message;
  } catch (err) {
    el.textContent = "Shape Your Future with Ranjan Mamta Degree College!";
  }
}

async function loadNotices() {
  const container = document.getElementById("notice-list");
  try {
    const { data } = await apiRequest("/notices/public");
    const notices = data.notices.slice(0, 3);

    if (notices.length === 0) {
      container.innerHTML = `<p class="text-gray-400 text-sm">No notices published yet.</p>`;
      return;
    }

    container.innerHTML = notices
      .map(
        (n) => `
        <div class="bg-white rounded-xl border border-gray-100 p-5 card-hover">
          <span class="text-xs font-medium text-primary-600 uppercase">${n.category}</span>
          <h3 class="font-semibold text-gray-800 mt-1">${n.title}</h3>
          <p class="text-sm text-gray-500 mt-2 line-clamp-3">${n.description}</p>
          <p class="text-xs text-gray-400 mt-3">${new Date(n.createdAt).toLocaleDateString()}</p>
        </div>`
      )
      .join("");
  } catch (err) {
    container.innerHTML = `<p class="text-red-400 text-sm">Could not load notices. Is the backend running?</p>`;
  }
}

loadPrincipalMessage();
loadNotices();
