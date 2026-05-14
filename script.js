// script.js - Logika Interaktif Portofolio

document.addEventListener("DOMContentLoaded", function () {
    
    // 1. Inisialisasi AOS (Animate On Scroll)
    // Digunakan untuk animasi masuk elemen saat di-scroll
    AOS.init({
        duration: 800,       // Durasi efek transisi (ms)
        easing: 'ease-in-out', // Kurva kecepatan efek
        once: true,          // Diubah menjadi true: agar animasi HANYA masuk (tidak ada animasi keluar saat scroll naik)
        mirror: false,       // Diubah menjadi false: elemen tidak beranimasi keluar jika dilewati
        offset: 80           // Jarak piksel elemen dari tepi bawah layar sebelum animasi memicu
    });

    // 2. Transisi Navbar saat window di-scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('glass-nav-scrolled');
            navbar.classList.remove('bg-transparent', 'py-4', 'text-white');
            navbar.classList.add('text-primary'); // Ganti warna navbar agar cocok saat ter-scroll (putih)
        } else {
            navbar.classList.remove('glass-nav-scrolled', 'text-primary');
            navbar.classList.add('bg-transparent', 'py-4', 'text-white');
        }
    });

    // 3. Modul Mobile Menu (Hamburger menubar)
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
        
        // Tutup menu saat menekan salah satu opsi di layar ponsel
        const menuLinks = mobileMenu.querySelectorAll('a');
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
    }

    // 4. Update Tahun Dinamis pada Footer
    const yearElement = document.getElementById('year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // 5. Penanganan form submission (Simulasi menggunakan logic form)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Client ID dari OAuth
            const clientId = '1009845332139-f89ohtdck3nu9er0nao0rbb72e3i5jur.apps.googleusercontent.com';
            
            const formStatus = document.getElementById('formStatus');
            formStatus.classList.remove('hidden');
            formStatus.className = 'text-sm mt-4 text-center font-medium text-primary';
            formStatus.textContent = 'Mengirim pesan...';
            
            // Logika simulasi - setelah pesan terkirim, scroll ke atas dan reload
            setTimeout(() => {
                formStatus.className = 'text-sm mt-4 text-center font-medium text-green-600';
                formStatus.textContent = 'Pesan Terkirim';
                
                // Setelah menampilkan notif sukses, tunggu 1 detik lalu scroll ke atas dan reload
                setTimeout(() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll ke atas dengan smooth
                    setTimeout(() => {
                        window.location.reload(); // Reload halaman
                    }, 600); // Tunggu scroll selesai sebelum reload
                }, 1000);
            }, 1500);
        });
    }
});