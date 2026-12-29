document.addEventListener("DOMContentLoaded", function () {
    // Cek apakah halaman saat ini adalah halaman kuis (memiliki fungsi toggleSound)
    var hasQuizAudio = typeof toggleSound === "function";
    var soundButtonHTML = hasQuizAudio
        ? '<button type="button" id="sound-toggle" onclick="toggleSound()">🔊 Suara: ON</button>'
        : '';

    // 1. Render Header Otomatis
    var headerEl = document.getElementById("header-container");
    if (headerEl) {
        headerEl.innerHTML = 
            '<header>' +
                '<a href="index.html" class="logo">🎮 KuisInggris.id</a>' +
                '<nav>' +
                    '<a href="index.html">Home</a>' +
                    '<a href="materi.html">Materi</a>' +
                    soundButtonHTML +
                '</nav>' +
            '</header>';
    }

    // 2. Render Footer Otomatis
    var footerEl = document.getElementById("footer-container");
    if (footerEl) {
        footerEl.innerHTML = 
            '<footer>' +
                '<div class="footer-links">' +
                    '<a href="materi.html">Materi & Kosakata</a>' +
                    '<a href="tentang.html">Tentang Kami</a>' +
                    '<a href="kontak.html">Kontak</a>' +
                    '<a href="privasi.html">Kebijakan Privasi</a>' +
                '</div>' +
                '<p>&copy; 2026 KuisInggris.id — Belajar Bahasa Inggris Gratis & Interaktif ⚡</p>' +
            '</footer>';
    }
});
