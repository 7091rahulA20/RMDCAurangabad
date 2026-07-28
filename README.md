# Greenfield College — Client Website (HTML + Tailwind CSS)

Public college website + student login/dashboard, built with plain HTML,
vanilla JS, and Tailwind CSS via CDN (no build step needed).

## Folder Structure
```
client-panel-html/
├── index.html              # Home page (hero, principal message, notices)
├── about.html               # About the college
├── admissions.html          # Course listing (from MongoDB via backend)
├── notices.html             # Full public notice board
├── login.html                # Student login
├── student-dashboard.html   # Student portal: profile, attendance, results, fees
└── assets/
    ├── css/style.css
    ├── js/
    │   ├── api.js           # Fetch wrapper + JWT storage
    │   ├── layout.js         # Shared navbar/footer
    │   ├── main.js            # Home page logic
    │   └── dashboard.js       # Student dashboard logic
    └── images/
```

## Setup
No build tools needed. Just open the files with a local server (e.g. VS
Code "Live Server" extension, or `npx serve`), so `fetch()` calls work
correctly:

```bash
cd client-panel-html
npx serve .
# or open index.html with VS Code Live Server on port 5500
```

Make sure the backend is running on `http://localhost:5000` first (edit
`assets/js/api.js` → `API_BASE_URL` if your backend runs elsewhere).

## How students log in
1. Admin creates the student's account from the React admin panel.
2. Student visits `login.html`, logs in with the email/password given by
   the admin, and is redirected to `student-dashboard.html`.
3. The dashboard pulls their attendance %, results, and fee status live
   from MongoDB via the backend API.
