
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
// CONTACT FORM - SUPABASE EDGE FUNCTION
// ========================================

const contactForm =
    document.getElementById("contactForm") ||
    document.querySelector("form");

const statusElement = document.getElementById("status");

if (contactForm && statusElement) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const name =
            document.getElementById("name")?.value.trim() || "";

        const email =
            document.getElementById("email")?.value.trim() || "";

        const subject =
            document.getElementById("subject")?.value.trim() || "";

        const message =
            document.getElementById("message")?.value.trim() || "";

        if (!name || !email || !subject || !message) {
            statusElement.textContent =
                "Mohon lengkapi semua kolom.";
            return;
        }

        if (
            typeof SUPABASE_URL === "undefined" ||
            typeof SUPABASE_ANON_KEY === "undefined" ||
            !SUPABASE_ANON_KEY ||
            SUPABASE_ANON_KEY === "GANTI_DENGAN_ANON_PUBLIC_KEY_SUPABASE"
        ) {
            statusElement.textContent =
                "Konfigurasi Supabase belum lengkap.";
            return;
        }

        const submitButton = contactForm.querySelector(
            'button[type="submit"], input[type="submit"]'
        );

        if (submitButton) {
            submitButton.disabled = true;
        }

        statusElement.textContent = "Sedang mengirim pesan...";

        try {
            const response = await fetch(
                `${SUPABASE_URL}/functions/v1/contact-message`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "apikey": SUPABASE_ANON_KEY,
                        "Authorization": `Bearer ${SUPABASE_ANON_KEY}`
                    },
                    body: JSON.stringify({
                        name: name,
                        email: email,
                        subject: subject,
                        message: message,
                        website: ""
                    })
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.error || "Pesan gagal dikirim."
                );
            }

            statusElement.textContent =
                "Pesan berhasil dikirim! Terima kasih telah menghubungi saya.";

            contactForm.reset();

        } catch (error) {
            console.error("Contact Form Error:", error);

            statusElement.textContent =
                error.message ||
                "Terjadi kesalahan. Silakan coba kembali.";

        } finally {
            if (submitButton) {
                submitButton.disabled = false;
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
            const title =
                certificateDialog.querySelector("h3");

            const description =
                certificateDialog.querySelector("p");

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
