// Simple fetch-based API client for the plain HTML/JS client panel.
// Change API_BASE_URL if your backend runs somewhere else.
const API_BASE_URL = "https://collage-backend-1-nobj.onrender.com/api";

const StudentAuth = {
  getToken: () => localStorage.getItem("student_token"),
  getUser: () => JSON.parse(localStorage.getItem("student_user") || "null"),
  setSession: (token, user) => {
    localStorage.setItem("student_token", token);
    localStorage.setItem("student_user", JSON.stringify(user));
  },
  clearSession: () => {
    localStorage.removeItem("student_token");
    localStorage.removeItem("student_user");
  },
  isLoggedIn: () => !!localStorage.getItem("student_token"),
};

// Generic request helper. Adds the JWT automatically if logged in.
async function apiRequest(path, { method = "GET", body = null, auth = false } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (auth) {
    const token = StudentAuth.getToken();
    if (token) headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : null,
  });

  const data = await res.json();

  if (!res.ok) {
    if (res.status === 401) {
      StudentAuth.clearSession();
      window.location.href = "login.html";
    }
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}
