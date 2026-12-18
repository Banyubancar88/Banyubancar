document.addEventListener("DOMContentLoaded", function() {

    // ==========================================
    // 1. DARK / LIGHT THEME TOGGLE (Default Light)
    // ==========================================
    const themeToggleBtn = document.getElementById("theme-toggle");
    const themeIcon = themeToggleBtn.querySelector("i");

    const currentTheme = localStorage.getItem("theme");
    if (currentTheme === "dark") {
        document.body.classList.remove("light-theme");
        themeIcon.classList.replace("fa-sun", "fa-moon");
    } else {
        document.body.classList.add("light-theme");
        themeIcon.classList.replace("fa-moon", "fa-sun");
    }

    themeToggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("light-theme");

        if (document.body.classList.contains("light-theme")) {
            themeIcon.classList.replace("fa-moon", "fa-sun");
            localStorage.setItem("theme", "light");
        } else {
            themeIcon.classList.replace("fa-sun", "fa-moon");
            localStorage.setItem("theme", "dark");
        }
    });

    // ==========================================
    // 2. NAVBAR SCROLL EFFECT
    // ==========================================
    const navbar = document.querySelector(".navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // ==========================================
    // 3. MOBILE MENU TOGGLE
    // ==========================================
    const mobileMenu = document.getElementById("mobile-menu");
    const navLinks = document.querySelector(".nav-links");

    mobileMenu.addEventListener("click", () => {
        mobileMenu.classList.toggle("is-active");
        navLinks.classList.toggle("active");
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            mobileMenu.classList.remove("is-active");
            navLinks.classList.remove("active");
        });
    });

    // ==========================================
    // 4. SCROLL REVEAL ANIMATION
    // ==========================================
    const revealElements = document.querySelectorAll(".scroll-reveal");
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - 100) {
                el.classList.add("active");
            }
        });
    };
    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();

    // ==========================================
    // 5. TAB FORM PEMESANAN (PENUMPANG / PAKET)
    // ==========================================
    const tabBtns = document.querySelectorAll(".tab-btn");
    const formPenumpang = document.getElementById("travelBookingForm");
    const formPaket = document.getElementById("packageBookingForm");

    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            tabBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const target = btn.getAttribute("data-target");
            if (target === "formPenumpang") {
                formPenumpang.style.display = "block";
                formPaket.style.display = "none";
            } else {
                formPenumpang.style.display = "none";
                formPaket.style.display = "block";
            }
        });
    });

    // ==========================================
    // 6. KIRIM FORM PENUMPANG KE WHATSAPP
    // ==========================================
    const adminNumber = "6282140490944";

    formPenumpang.addEventListener("submit", function(e) {
        e.preventDefault();

        const nama = document.getElementById("namaPemesan").value;
        const wa = document.getElementById("noWhatsApp").value;
        const tanggal = document.getElementById("tanggal").value;
        const waktu = document.getElementById("pilihanWaktu").value;
        const jemput = document.getElementById("alamatPenjemputan").value;
        const tujuan = document.getElementById("alamatTujuan").value;
        const jumlah = document.getElementById("jumlahPenumpang").value;
        const keterangan = document.getElementById("keteranganTambahan").value || "-";

        const pesan =
            `Halo Admin Banyubancar Travel, saya ingin *Pesan Travel (Penumpang)*:

*Nama Pemesan:* ${nama}
*No. WhatsApp:* ${wa}
*Tanggal:* ${tanggal}
*Rute & Waktu:* ${waktu}
*Alamat Penjemputan:* ${jemput}
*Alamat Tujuan:* ${tujuan}
*Jumlah Penumpang:* ${jumlah} Orang
*Keterangan Tambahan:* ${keterangan}

Mohon konfirmasi ketersediaan kursinya. Terima kasih!`;

        const waURL = `https://wa.me/${adminNumber}?text=${encodeURIComponent(pesan)}`;
        window.open(waURL, "_blank");
    });

    // ==========================================
    // 7. KIRIM FORM PENGIRIMAN PAKET KE WHATSAPP
    // ==========================================
    formPaket.addEventListener("submit", function(e) {
        e.preventDefault();

        const tanggal = document.getElementById("tanggalPaket").value;
        const ruteWaktu = document.getElementById("ruteWaktuPaket").value;
        const namaPengirim = document.getElementById("namaPengirim").value;
        const hpPengirim = document.getElementById("noHpPengirim").value;
        const alamatPengirim = document.getElementById("alamatPengirim").value;
        const namaPenerima = document.getElementById("namaPenerima").value;
        const hpPenerima = document.getElementById("noHpPenerima").value;
        const alamatPenerima = document.getElementById("alamatPenerima").value;
        const ukuran = document.getElementById("ukuranPaket").value;
        const isi = document.getElementById("isiPaket").value;

        const pesan =
            `Halo Admin Banyubancar Travel, saya ingin *Kirim Paket*:

*Tanggal:* ${tanggal}
*Rute & Waktu:* ${ruteWaktu}

*--- Data Pengirim ---*
*Nama Pengirim:* ${namaPengirim}
*No HP Pengirim:* ${hpPengirim}
*Alamat Pengirim:* ${alamatPengirim}

*--- Data Penerima ---*
*Nama Penerima:* ${namaPenerima}
*No HP Penerima:* ${hpPenerima}
*Alamat Penerima:* ${alamatPenerima}

*--- Detail Paket ---*
*Ukuran Paket (P x L x T):* ${ukuran}
*Isi Paket:* ${isi}

Mohon informasi biaya dan jadwal penjemputannya. Terima kasih!`;

        const waURL = `https://wa.me/${adminNumber}?text=${encodeURIComponent(pesan)}`;
        window.open(waURL, "_blank");
    });

});
```[cite: 3]
