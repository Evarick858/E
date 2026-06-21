// ============================================
// EDIT LINK SOSIAL MEDIA KAMU DI SINI
// ============================================

const socialLinks = {
    instagram: "https://www.instagram.com/evarick1.1?igsh=Nm9rbnpnb2FweDMx",  // Ganti dengan link Instagram kamu
    youtube: "https://youtube.com/@evar1ck?si=5fDLVN9kSW5XLn0a",      // Ganti dengan link YouTube kamu
    whatsapp: "https://wa.me/qr/DSRRB7FDCNRTJ1",          // Ganti dengan nomor WhatsApp kamu (format: 628xxx)
    twitch: "https://www.twitch.tv/evar1ck"          // Ganti dengan link Twitch kamu
};

// ============================================
// JANGAN EDIT KODE DI BAWAH INI
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Set Instagram link
    const instagramLink = document.querySelector('[data-platform="instagram"]');
    if (instagramLink) instagramLink.href = socialLinks.instagram;

    // Set YouTube link
    const youtubeLink = document.querySelector('[data-platform="youtube"]');
    if (youtubeLink) youtubeLink.href = socialLinks.youtube;

    // Set WhatsApp link
    const whatsappLink = document.querySelector('[data-platform="whatsapp"]');
    if (whatsappLink) whatsappLink.href = socialLinks.whatsapp;

    // Set Twitch link
    const twitchLink = document.querySelector('[data-platform="twitch"]');
    if (twitchLink) twitchLink.href = socialLinks.twitch;
});
