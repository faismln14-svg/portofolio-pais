
// ========================================
// CONTACT FORM - SUPABASE EDGE FUNCTION
// ========================================

const contactForm = document.querySelector("#contactForm");
const statusElement = document.getElementById("status");

if (contactForm && statusElement) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !subject || !message) {
            statusElement.textContent = "Mohon lengkapi semua kolom.";
            return;
        }

        statusElement.textContent = "Sedang mengirim pesan...";

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        if (submitButton) submitButton.disabled = true;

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

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.error || "Pesan gagal dikirim."
                );
            }

            statusElement.textContent =
                "Pesan berhasil dikirim! Terima kasih sudah menghubungi saya.";

            contactForm.reset();

        } catch (error) {
            console.error("Contact form error:", error);

            statusElement.textContent =
                error.message || "Terjadi kesalahan. Silakan coba lagi.";

        } finally {
            if (submitButton) submitButton.disabled = false;
        }
    });
}
