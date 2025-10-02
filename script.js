document.addEventListener('DOMContentLoaded', function() {

    // --- Preloader ---
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        preloader.style.opacity = '0';
        preloader.style.visibility = 'hidden';
    });

    // --- Custom Cursor ---
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    window.addEventListener('mousemove', function(e) {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });


    // --- Typed.js (Sama seperti sebelumnya) ---
    const options = {
        strings: ["Websites.", "Experiences.", "the Future."],
        typeSpeed: 70,
        backSpeed: 50,
        loop: true,
        cursorChar: '_',
    };
    const typed = new Typed('.typing', options);

    // --- Hamburger Menu ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // --- Smooth Scrolling & Close mobile menu on click ---
    const allNavLinks = document.querySelectorAll('.nav-links a, .cta-button');

    allNavLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }

            // Close menu on mobile after click
            if (navLinks.classList.contains('active')) {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    });

    // --- Scroll Animation ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            } else {
                // Opsional: hapus kelas jika ingin animasi berulang setiap kali scroll
                // entry.target.classList.remove('show');
            }
        });

// ... (kode untuk Scroll Animation masih ada di sini) ...
    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => observer.observe(el));


    // --- TAMBAHKAN KODE BARU ANDA DI SINI ---
    // --- 3D Tilt Effect for Project Cards ---
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            const rotateX = -y / 20; // Kontrol intensitas rotasi
            const rotateY = x / 20;

            card.style.setProperty('--x', `${rotateY}deg`);
            card.style.setProperty('--y', `${rotateX}deg`);
        });

        card.addEventListener('mouseleave', () => {
            card.style.setProperty('--x', '0deg');
            card.style.setProperty('--y', '0deg');
        });
    });
    // --- AKHIR DARI KODE BARU ANDA ---


}); // <-- Ini adalah baris terakhir dari file script.js

    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => observer.observe(el));
});