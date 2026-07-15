// ==============================
// MOBILE MENU
// ==============================

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

if (menuBtn && navbar) {

    menuBtn.addEventListener("click", function () {

        navbar.classList.toggle("show");

        if (navbar.classList.contains("show")) {
            menuBtn.textContent = "✕";
        } else {
            menuBtn.textContent = "☰";
        }

    });

    const navLinks = navbar.querySelectorAll("a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {
            navbar.classList.remove("show");
            menuBtn.textContent = "☰";
        });

    });

}


// ==============================
// CURRENT YEAR
// ==============================

const yearElements = document.querySelectorAll("#currentYear");

yearElements.forEach(function (element) {
    element.textContent = new Date().getFullYear();
});


// ==============================
// CONTACT FORM
// ==============================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const projectType = document.getElementById("projectType").value;
        const budget = document.getElementById("budget").value;
        const message = document.getElementById("message").value;

        const subject =
            encodeURIComponent(
                "New Website Project Request - " + projectType
            );

        const body =
            encodeURIComponent(
                "Hello Cawil,\n\n" +

                "My name is: " + name + "\n" +
                "My email is: " + email + "\n\n" +

                "Project Type: " + projectType + "\n" +
                "Estimated Budget: " + budget + "\n\n" +

                "Project Details:\n" +
                message + "\n\n" +

                "Thank you."
            );

        window.location.href =
            "mailto:cawildahirr@gmail.com" +
            "?subject=" + subject +
            "&body=" + body;

    });

}


// ==============================
// SCROLL HEADER EFFECT
// ==============================

const header = document.querySelector(".header");

window.addEventListener("scroll", function () {

    if (!header) return;

    if (window.scrollY > 30) {
        header.style.boxShadow =
            "0 10px 40px rgba(0, 0, 0, 0.25)";
    } else {
        header.style.boxShadow = "none";
    }

});