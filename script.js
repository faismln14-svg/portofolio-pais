
// ========================================
// PERSONAL PORTFOLIO - M. FAIS MAULANA
// ========================================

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
        } catch (error) {}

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
// CONTACT FORM - SUPABASE + RESEND
// ========================================

const contactForm =
    document.getElementById("contactForm") ||
    document.querySelector("form");

const statusElement = document.getElementById("status");

if (contactForm && statusElement) {

    contactForm.addEventListener("submit", async event => {
        event.preventDefault();

        const formData = new FormData(contactForm);

        const name = String(formData.get("name") || "").trim();
        const email = String(formData.get("email") || "").trim();
        const subject = String(
            formData.get("subject") || "Pesan dari portofolio FAIS"
        ).trim();
        const message = String(formData.get("message") || "").trim();
        const website = String(formData.get("website") || "").trim();

        if (!name || !email || !message) {
            statusElement.textContent =
                "Mohon lengkapi nama, email, dan pesan.";
            return;
        }

        // Konfigurasi dari supabase-config.js
        const supabaseUrl = window.SUPABASE_URL;
        const supabaseKey = window.SUPABASE_ANON_KEY;

        if (!supabaseUrl || !supabaseKey) {
            statusElement.textContent =
                "Konfigurasi Supabase belum ditemukan. Silakan hubungi pemilik website.";
            console.error("SUPABASE_URL atau SUPABASE_ANON_KEY tidak ditemukan.");
            return;
        }

        const submitButton =
            contactForm.querySelector('[type="submit"]');

        const originalButtonText = submitButton
            ? submitButton.textContent
            : "";

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "Mengirim...";
        }

        statusElement.textContent = "Sedang mengirim pesan...";

        try {
            const response = await fetch(
                `${supabaseUrl.replace(/\/+$/, "")}/functions/v1/contact-message`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "apikey": supabaseKey
                    },
                    body: JSON.stringify({
                        name,
                        email,
                        subject,
                        message,
                        website
                    })
                }
            );

            const result = await response.json().catch(() => ({}));

            if (!response.ok || !result.success) {
                throw new Error(
                    result.error || "Pesan gagal dikirim. Silakan coba lagi."
                );
            }

            contactForm.reset();

            if (result.notificationSent) {
                statusElement.textContent =
                    "Pesan berhasil dikirim! Terima kasih telah menghubungi saya. 💚";
            } else {
                statusElement.textContent =
                    "Pesan berhasil disimpan, tetapi notifikasi email belum terkirim.";
            }

        } catch (error) {
            console.error("Contact form error:", error);

            statusElement.textContent =
                error.message ||
                "Terjadi kesalahan. Silakan coba beberapa saat lagi.";

        } finally {
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = originalButtonText;
            }
        }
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
