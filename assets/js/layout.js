// Renders the shared navbar + footer into every page, and shows
// Login / Dashboard link depending on whether a student is logged in.
function renderNavbar(activePage) {
  const isLoggedIn = StudentAuth.isLoggedIn();
  const links = [
    { href: "index.html", label: "Home", key: "home" },
    { href: "about.html", label: "About", key: "about" },
    { href: "admissions.html", label: "Admissions", key: "admissions" },
    { href: "notices.html", label: "Notices", key: "notices" },
    { href: "conatct.html", label: "Contact", key: "contact" },

  ];

  const linksHtml = links
    .map(
      (l) => `
      <a href="${l.href}" class="navlink text-sm font-medium ${
        activePage === l.key ? "text-primary-700" : "text-gray-600 hover:text-primary-700"
      }">${l.label}</a>`
    )
    .join("");

  const authHtml = isLoggedIn
    ? `<a href="student-dashboard.html" class="bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium px-4 py-2 rounded-lg">My Dashboard</a>`
    : `<a href="login.html" class="bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium px-4 py-2 rounded-lg">Student Login</a>`;

  document.getElementById("navbar").innerHTML = `
    <nav class="bg-white border-b border-gray-100 sticky top-0 z-30">
  <div class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">

    <a href="index.html" class="flex items-center gap-3">
      <img
        src="assets/images/logo.jpg"
        alt="RMDC Logo"
        class="w-12 h-12 object-contain"
      >
      <span class="text-lg font-bold text-primary-700">
        RMDC COLLEGE
      </span>
    </a>

    <div class="hidden md:flex items-center gap-6">${linksHtml}</div>

    ${authHtml}

  </div>
</nav>`;
}

function renderFooter() {
  document.getElementById("footer").innerHTML = `
    <footer class="bg-gray-900 text-gray-300 mt-16">

    <div class="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">

        <!-- College Info -->
        <div>
            <div class="flex items-center gap-3 mb-4">
    <img
        src="assets/images/logo.jpg"
        alt="RMDC Logo"
        class="w-12 h-12 rounded-full object-cover border-2 border-white shadow-md"
    >

    <h3 class="text-xl font-bold text-white">
        Ranjan Mamta Degree College
    </h3>
</div>

            <p class="text-sm text-gray-400 leading-7">
                Ranjan Mamta Degree College is committed to providing quality
                higher education with academic excellence, experienced faculty,
                and a student-focused learning environment.
            </p>
        </div>

        <!-- Quick Links -->
        <div>
            <h4 class="text-white text-lg font-semibold mb-4">
                Quick Links
            </h4>

            <ul class="space-y-2 text-sm">

                <li><a href="index.html" class="hover:text-green-400 transition">Home</a></li>

                <li><a href="about.html" class="hover:text-green-400 transition">About Us</a></li>

                <li><a href="courses.html" class="hover:text-green-400 transition">Courses</a></li>

                <li><a href="admission.html" class="hover:text-green-400 transition">Admissions</a></li>

                <li><a href="gallery.html" class="hover:text-green-400 transition">Gallery</a></li>

                <li><a href="conatct.html" class="hover:text-green-400 transition">Contact</a></li>

            </ul>
        </div>

        <!-- Student Corner -->
        <div>

            <h4 class="text-white text-lg font-semibold mb-4">
                Student Corner
            </h4>

            <ul class="space-y-2 text-sm">

                <li><a href="notice.html" class="hover:text-green-400 transition">Latest Notices</a></li>

                <li><a href="results.html" class="hover:text-green-400 transition">Results</a></li>

                <li><a href="academic-calendar.html" class="hover:text-green-400 transition">Academic Calendar</a></li>

                <li><a href="student-login.html" class="hover:text-green-400 transition">Student Login</a></li>

            </ul>

        </div>

        <!-- Contact -->
        <div>

            <h4 class="text-white text-lg font-semibold mb-4">
                Contact Us
            </h4>

            <p class="text-sm text-gray-400 mb-2">
                📍 Opposite LIC Building, Jasoia More,<br>
                Bhartauli Road, Aurangabad, Bihar
            </p>

            <p class="text-sm text-gray-400 mb-2">
                📧 info@rmdc.edu.in
            </p>

            <p class="text-sm text-gray-400">
                📞 +91 XXXXX XXXXX
            </p>

        </div>

    </div>

    <!-- Bottom Footer -->
    <div class="border-t border-gray-800">

        <div class="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">

            <p>
                © ${new Date().getFullYear()} Ranjan Mamta Degree College. All Rights Reserved.
            </p>

            <p class="mt-2 md:mt-0">
                Designed & Developed by
                <span class="text-green-400 font-semibold">
                    RSAGENCY
                </span>
            </p>

        </div>

    </div>

</footer>`;
}

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page || "";
  renderNavbar(page);
  renderFooter();
});
