
/* =========================================
   FAIS. PERSONAL PORTFOLIO
   Navigation + Theme + Contact Form
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initNavigation();
    initContactForm();
});

/* =========================================
   1. DARK / LIGHT THEME
========================================= */

function initTheme() {
    const root = document.documentElement;
    const themeBtn = document.getElementById("themeBtn");

    let savedTheme = "light";

    try {
        savedTheme = localStorage.getItem("fais-portfolio-theme") || "light";
    } catch (error) {
        // Gunakan tema terang jika penyimpanan tidak tersedia.
    }

    applyTheme(savedTheme);

    if (!themeBtn) return;

    updateThemeButton(themeBtn, savedTheme);

    themeBtn.addEventListener("click", () => {
        const currentTheme =
            root.getAttribute("data-theme") === "dark" ? "dark" : "light";

        const nextTheme = currentTheme === "dark" ? "light" : "dark";

        applyTheme(nextTheme);
        updateThemeButton(themeBtn, nextTheme);

        try {
            localStorage.setItem("fais-portfolio-theme", nextTheme);
        } catch (error) {
            // Tema tetap berubah untuk sesi saat ini.
        }
    });

    function applyTheme(theme) {
        if (theme === "dark") {
            root.setAttribute("data-theme", "dark");
        } else {
            root.removeAttribute("data-theme");
        }
    }

    function updateThemeButton(button, theme) {
        button.textContent = theme === "dark" ? "☀" : "◐";
        button.setAttribute(
            "aria-label",
            theme === "dark" ? "Aktifkan tema terang" : "Aktifkan tema gelap"
        );
        button.setAttribute(
            "title",
            theme === "dark" ? "Tema terang" : "Tema gelap"
        );
    }
}

/* =========================================
   2. MOBILE NAVIGATION
========================================= */

function initNavigation() {
    const menuBtn = document.getElementById("menuBtn");
    const navMenu = document.getElementById("navMenu");

    if (!menuBtn || !navMenu) return;

    menuBtn.setAttribute("aria-expanded", "false");

    menuBtn.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("open");

        menuBtn.setAttribute("aria-expanded", String(isOpen));
        menuBtn.textContent = isOpen ? "✕" : "☰";
        menuBtn.setAttribute(
            "aria-label",
            isOpen ? "Tutup menu" : "Buka menu"
        );
    });

    navMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
            menuBtn.setAttribute("aria-expanded", "false");
            menuBtn.textContent = "☰";
            menuBtn.setAttribute("aria-label", "Buka menu");
        });
    });

    document.addEventListener("click", (event) => {
        const clickedInsideMenu = navMenu.contains(event.target);
        const clickedMenuButton = menuBtn.contains(event.target);

        if (!clickedInsideMenu && !clickedMenuButton) {
            navMenu.classList.remove("open");
            menuBtn.setAttribute("aria-expanded", "false");
            menuBtn.textContent = "☰";
            menuBtn.setAttribute("aria-label", "Buka menu");
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 760) {
            navMenu.classList.remove("open");
            menuBtn.setAttribute("aria-expanded", "false");
            menuBtn.textContent = "☰";
            menuBtn.setAttribute("aria-label", "Buka menu");
        }
    });
}

/* =========================================
   3. CONTACT FORM — SUPABASE
========================================= */

function initContactForm() {
    const contactForm = document.getElementById("contactForm");
    const statusElement = document.getElementById("status");

    if (!contactForm || !statusElement) return;

    const submitButton = contactForm.querySelector(
        'button[type="submit"], input[type="submit"], .contact-submit'
    );

    const originalButtonText = submitButton
        ? (submitButton.textContent || submitButton.value || "Kirim Pesan")
        : "";

    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const formData = new FormData(contactForm);

        const name = String(formData.get("name") || "").trim();
        const email = String(formData.get("email") || "").trim();
        const subject = String(formData.get("subject") || "").trim();
        const message = String(formData.get("message") || "").trim();

        if (!name || !email || !subject || !message) {
            showStatus(
                "Mohon lengkapi semua kolom terlebih dahulu.",
                "error"
            );
            return;
        }

        // Honeypot untuk membantu menyaring spam.
        const website = String(formData.get("website") || "").trim();

        if (website) {
            contactForm.reset();
            showStatus(
                "Pesan berhasil dikirim. Terima kasih!",
                "success"
            );
            return;
        }

        if (!window.SUPABASE_ANON_KEY) {
            showStatus(
                "Konfigurasi pengiriman belum tersedia. Silakan coba lagi nanti.",
                "error"
            );
            console.error("SUPABASE_ANON_KEY tidak ditemukan.");
            return;
        }

        if (submitButton) {
            submitButton.disabled = true;

            if (submitButton.tagName === "INPUT") {
                submitButton.value = "Mengirim...";
            } else {
                submitButton.textContent = "Mengirim...";
            }
        }

        showStatus("Sedang mengirim pesan...", "loading");

        try {
            const response = await fetch(
                "https://hwrhozeuzpfquknbmtmq.supabase.co/functions/v1/contact-message",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "apikey": window.SUPABASE_ANON_KEY
                    },
                    body: JSON.stringify({
                        name,
                        email,
                        subject,
                        message
                    })
                }
            );

            const result = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(
                    result.error ||
                    result.message ||
                    "Pesan belum berhasil dikirim."
                );
            }

            contactForm.reset();

            showStatus(
                result.message ||
                "Pesan berhasil dikirim. Terima kasih sudah menghubungi saya!",
                "success"
            );

        } catch (error) {
            console.error("Gagal mengirim pesan kontak:", error);

            showStatus(
                error.message ||
                "Terjadi kendala saat mengirim pesan. Silakan coba kembali.",
                "error"
            );

        } finally {
            if (submitButton) {
                submitButton.disabled = false;

                if (submitButton.tagName === "INPUT") {
                    submitButton.value = originalButtonText;
                } else {
                    submitButton.textContent = originalButtonText;
                }
            }
        }
    });

    function showStatus(message, type) {
        statusElement.textContent = message;
        statusElement.className = "status " + type;
        statusElement.setAttribute("role", "status");
        statusElement.setAttribute("aria-live", "polite");
    }
}


/* =========================================================
   4. EDITORIAL MOTION — reveal on scroll + navbar state
========================================================= */
document.addEventListener("DOMContentLoaded", () => {
    initEditorialMotion();
});

function initEditorialMotion() {
    const navbar = document.querySelector(".navbar");
    const revealTargets = document.querySelectorAll(
        "main section, .career-card, .interest-card, .editorial-row, .editorial-card, .cert-card, .summary-card, .project-featured"
    );

    revealTargets.forEach((element) => element.classList.add("js-reveal"));

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries, currentObserver) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    currentObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

        revealTargets.forEach((element) => observer.observe(element));
    } else {
        revealTargets.forEach((element) => element.classList.add("is-visible"));
    }

    const updateNavbar = () => {
        if (navbar) navbar.classList.toggle("is-scrolled", window.scrollY > 16);
    };

    updateNavbar();
    window.addEventListener("scroll", updateNavbar, { passive: true });
}
