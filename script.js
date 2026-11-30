
// ========================================
// PERSONAL PORTFOLIO - M. FAIS MAULANA
// ========================================

// Identitas pemilik portfolio
const NAME = "M. Fais Maulana";

// ========================================
// MOBILE NAVIGATION
// ========================================

const menuBtn = document.getElementById("menuBtn");
const nav = document.querySelector("header nav");

if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
        nav.classList.toggle("open");
    });

    nav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            nav.classList.remove("open");
        });
    });
}

// ========================================
// DARK MODE / LIGHT MODE
// ========================================

const themeBtn = document.getElementById("themeBtn");
const root = document.documentElement;

let savedTheme = null;

try {
    savedTheme = localStorage.getItem("theme");
} catch (error) {
    savedTheme = null;
}

if (savedTheme) {
    root.dataset.theme = savedTheme;
}

function updateThemeIcon() {
    if (!themeBtn) return;

    themeBtn.textContent =
        root.dataset.theme === "dark" ? "☀" : "☾";
}

updateThemeIcon();

if (themeBtn) {
    themeBtn.addEventListener("click", () => {

        const currentTheme =
            root.dataset.theme ||
            (window.matchMedia("(prefers-color-scheme: dark)").matches
                ? "dark"
                : "light");

        const newTheme =
            currentTheme === "dark" ? "light" : "dark";

        root.dataset.theme = newTheme;

        try {
            localStorage.setItem("theme", newTheme);
        } catch (error) {
            // Tema tetap berfungsi tanpa penyimpanan.
        }

        updateThemeIcon();
    });
}

// ========================================
// TYPING ANIMATION
// ========================================

const roleElement = document.getElementById("role");

if (roleElement) {

    const roles = [
        "Warehouse Administrator",
        "SAP ERP User",
        "Informatics Engineering Student",
        "Aspiring IT Support",
        "Problem Solver"
    ];

    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typingEffect() {

        const currentText = roles[roleIndex];

        if (!deleting) {

            roleElement.textContent =
                currentText.substring(0, characterIndex + 1);

            characterIndex++;

            if (characterIndex === currentText.length) {
                deleting = true;
                setTimeout(typingEffect, 1500);
                return;
            }

        } else {

            roleElement.textContent =
                currentText.substring(0, characterIndex - 1);

            characterIndex--;

            if (characterIndex === 0) {
                deleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
            }
        }

        setTimeout(typingEffect, deleting ? 45 : 85);
    }

    typingEffect();
}

// ========================================
// PROJECT FILTER
// ========================================

const filterButtons = document.querySelectorAll(".filters button");
const projectCards = document.querySelectorAll(".grid .card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(item => item.classList.remove("on"));

        button.classList.add("on");

        const category = button.dataset.filter;

        projectCards.forEach(card => {

            const cardCategory = card.dataset.category;

            card.style.display =
                category === "all" || category === cardCategory
                    ? ""
                    : "none";
        });
    });
});

// ========================================
// CONTACT FORM
// ========================================

const contactForm = document.querySelector("form");
const statusElement = document.getElementById("status");

if (contactForm && statusElement) {

    contactForm.addEventListener("submit", event => {

        event.preventDefault();

        const formData = new FormData(contactForm);

        const name = formData.get("name") || "";
        const email = formData.get("email") || "";
        const message = formData.get("message") || "";

        if (!name.trim() || !email.trim() || !message.trim()) {
            statusElement.textContent =
                "Mohon lengkapi semua kolom.";
            return;
        }

        const subject = encodeURIComponent(
            "Portfolio Contact - " + name
        );

        const body = encodeURIComponent(
            "Nama: " + name +
            "\nEmail: " + email +
            "\n\nPesan:\n" + message
        );

        statusElement.textContent = "Membuka aplikasi email...";

        window.location.href =
            "mailto:faismln14@gmail.com?subject=" +
            subject + "&body=" + body;
    });
}

// ========================================
// CERTIFICATE DIALOG
// ========================================

const certificateButtons = document.querySelectorAll(".cert");
const certificateDialog = document.querySelector("dialog");

certificateButtons.forEach(button => {

    button.addEventListener("click", () => {

        if (certificateDialog) {
            const title = certificateDialog.querySelector("h3");
            const description = certificateDialog.querySelector("p");

            if (title) {
                title.textContent =
                    button.dataset.title || "Certificate";
            }

            if (description) {
                description.textContent =
                    button.dataset.description || "";
            }

            certificateDialog.showModal();
        }
    });
});

// ========================================
// CURRENT YEAR
// ========================================

const yearElement = document.getElementById("currentYear");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

console.log("Portfolio loaded successfully: " + NAME);
