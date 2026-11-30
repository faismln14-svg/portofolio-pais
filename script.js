/* FAIS. Portfolio interactions */
(() => {
    const root = document.documentElement;
    const themeBtn = document.getElementById("themeBtn");
    const menuBtn = document.getElementById("menuBtn");
    const nav = document.querySelector("header nav");
    const year = document.getElementById("currentYear");

    // Theme preference
    const getSavedTheme = () => {
        try { return localStorage.getItem("fais-theme"); }
        catch (error) { return null; }
    };

    const saveTheme = (theme) => {
        try { localStorage.setItem("fais-theme", theme); }
        catch (error) { /* Theme still works for this page session. */ }
    };

    const updateThemeButton = () => {
        if (!themeBtn) return;
        const dark = root.dataset.theme === "dark";
        themeBtn.textContent = dark ? "☀" : "☾";
        themeBtn.setAttribute("aria-label", dark ? "Aktifkan tema terang" : "Aktifkan tema gelap");
        themeBtn.setAttribute("title", dark ? "Tema terang" : "Tema gelap");
    };

    const savedTheme = getSavedTheme();
    if (savedTheme === "dark" || savedTheme === "light") {
        root.dataset.theme = savedTheme;
    } else {
        root.dataset.theme = "light";
    }
    updateThemeButton();

    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            const next = root.dataset.theme === "dark" ? "light" : "dark";
            root.dataset.theme = next;
            saveTheme(next);
            updateThemeButton();
        });
    }

    // Mobile navigation
    if (menuBtn && nav) {
        menuBtn.addEventListener("click", () => {
            const isOpen = nav.classList.toggle("open");
            menuBtn.setAttribute("aria-expanded", String(isOpen));
            menuBtn.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
            menuBtn.textContent = isOpen ? "×" : "☰";
        });

        nav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                nav.classList.remove("open");
                menuBtn.setAttribute("aria-expanded", "false");
                menuBtn.setAttribute("aria-label", "Buka menu");
                menuBtn.textContent = "☰";
            });
        });

        document.addEventListener("click", (event) => {
            if (!nav.contains(event.target) && !menuBtn.contains(event.target)) {
                nav.classList.remove("open");
                menuBtn.setAttribute("aria-expanded", "false");
                menuBtn.textContent = "☰";
            }
        });
    }

    if (year) year.textContent = new Date().getFullYear();
})();
