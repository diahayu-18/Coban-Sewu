// =================================
// COBAN SEWU - JAVASCRIPT
// =================================


// 1. NAVIGASI MOBILE

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);

});

// Menutup menu setelah salah satu link diklik

document.querySelectorAll(".nav-menu a").forEach(function(link) {

    link.addEventListener("click", function() {

        navMenu.classList.remove("active");

        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// 2. TAHUN OTOMATIS DI FOOTER

document.getElementById("year").textContent =
    new Date().getFullYear();


// 3. GALERI FOTO / LIGHTBOX

const galleryImages = document.querySelectorAll(
    ".gallery-item img"
);

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById(
    "lightboxImage"
);

const lightboxClose = document.getElementById(
    "lightboxClose"
);

const lightboxPrev = document.getElementById(
    "lightboxPrev"
);

const lightboxNext = document.getElementById(
    "lightboxNext"
);

let currentImageIndex = 0;


// Membuka foto

function openLightbox(index) {

    currentImageIndex = index;

    showImage();

    lightbox.hidden = false;

    document.body.style.overflow = "hidden";

    lightboxClose.focus();

}


// Menampilkan foto

function showImage() {

    const selectedImage = galleryImages[currentImageIndex];

    lightboxImage.src = selectedImage.src;

    lightboxImage.alt = selectedImage.alt;

}


// Klik gambar galeri

galleryImages.forEach(function(image, index) {

    image.addEventListener("click", function() {

        openLightbox(index);

    });

});


// Menutup galeri

function closeLightbox() {

    lightbox.hidden = true;

    document.body.style.overflow = "";

}


// Tombol close

lightboxClose.addEventListener("click", closeLightbox);


// Foto sebelumnya

lightboxPrev.addEventListener("click", function() {

    currentImageIndex--;

    if (currentImageIndex < 0) {

        currentImageIndex = galleryImages.length - 1;

    }

    showImage();

});


// Foto berikutnya

lightboxNext.addEventListener("click", function() {

    currentImageIndex++;

    if (currentImageIndex >= galleryImages.length) {

        currentImageIndex = 0;

    }

    showImage();

});


// Klik area gelap untuk menutup

lightbox.addEventListener("click", function(event) {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


// Keyboard: ESC dan tombol panah

document.addEventListener("keydown", function(event) {

    if (lightbox.hidden) return;

    if (event.key === "Escape") {

        closeLightbox();

    }

    if (event.key === "ArrowRight") {

        currentImageIndex =
            (currentImageIndex + 1) % galleryImages.length;

        showImage();

    }

    if (event.key === "ArrowLeft") {

        currentImageIndex =
            (currentImageIndex - 1 + galleryImages.length)
            % galleryImages.length;

        showImage();

    }

});

// =================================
// 4. BUKU TAMU
// =================================

(function () {

    const STORAGE_KEY = "cobanSewuGuestbook";

    const form = document.getElementById("guestForm");
    const nameInput = document.getElementById("guestName");
    const addressInput = document.getElementById("guestAddress");
    const emailInput = document.getElementById("guestEmail");
    const messageInput = document.getElementById("guestMessage");
    const charCount = document.getElementById("charCount");
    const ratingHint = document.getElementById("ratingHint");
    const successBox = document.getElementById("formSuccess");

    const guestList = document.getElementById("guestList");
    const guestCount = document.getElementById("guestCount");
    const guestSummary = document.getElementById("guestSummary");
    const avgRating = document.getElementById("avgRating");
    const avgStars = document.getElementById("avgStars");
    const clearBtn = document.getElementById("clearGuests");

    const ratingText = {
        1: "1 - Buruk", 2: "2 - Kurang", 3: "3 - Cukup",
        4: "4 - Bagus", 5: "5 - Luar biasa"
    };

    let guests = [];

    // ---------- penyimpanan ----------
    function loadGuests() {
        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
            guests = Array.isArray(saved) ? saved : [];
        } catch (e) {
            guests = [];
        }
    }

    function saveGuests() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(guests));
        } catch (e) { /* abaikan jika penyimpanan penuh/diblokir */ }
    }

    // ---------- tampilan ----------
    function stars(n) {
        return "★".repeat(n) + "☆".repeat(5 - n);
    }

    function formatDate(ts) {
        return new Date(ts).toLocaleDateString("id-ID", {
            day: "numeric", month: "long", year: "numeric",
            hour: "2-digit", minute: "2-digit"
        });
    }

    function renderGuests() {

        guestList.innerHTML = "";
        guestCount.textContent = guests.length + " pesan";

        if (guests.length === 0) {
            const empty = document.createElement("div");
            empty.className = "guest-empty";
            empty.innerHTML = "<span>🌿</span>Belum ada pesan.<br>Jadilah yang pertama menulis di buku tamu!";
            guestList.appendChild(empty);
            guestSummary.hidden = true;
            clearBtn.hidden = true;
            return;
        }

        guests.forEach(function (g) {

            const card = document.createElement("div");
            card.className = "guest-card";

            const top = document.createElement("div");
            top.className = "guest-top";

            const avatar = document.createElement("div");
            avatar.className = "guest-avatar" + (g.gender === "Perempuan" ? " female" : "");
            avatar.textContent = g.name.charAt(0).toUpperCase();

            const meta = document.createElement("div");
            meta.className = "guest-meta";
            const strong = document.createElement("strong");
            strong.textContent = g.name;
            const small = document.createElement("small");
            small.textContent = g.gender + " • " + g.address;
            meta.appendChild(strong);
            meta.appendChild(small);

            const starEl = document.createElement("div");
            starEl.className = "stars";
            starEl.textContent = stars(g.rating);
            starEl.setAttribute("aria-label", "Rating " + g.rating + " dari 5");

            top.appendChild(avatar);
            top.appendChild(meta);
            top.appendChild(starEl);

            const text = document.createElement("p");
            text.className = "guest-text";
            text.textContent = g.message;

            const date = document.createElement("small");
            date.className = "guest-date";
            date.textContent = formatDate(g.time);

            card.appendChild(top);
            card.appendChild(text);
            card.appendChild(date);
            guestList.appendChild(card);
        });

        const avg = guests.reduce(function (s, g) { return s + g.rating; }, 0) / guests.length;
        avgRating.textContent = avg.toFixed(1);
        avgStars.textContent = stars(Math.round(avg));
        guestSummary.hidden = false;
        clearBtn.hidden = false;
    }

    // ---------- validasi ----------
    function setError(input, errId, msg) {
        document.getElementById(errId).textContent = msg;
        if (input) input.classList.toggle("invalid", !!msg);
    }

    function validate() {

        let ok = true;
        const name = nameInput.value.trim();
        const address = addressInput.value.trim();
        const email = emailInput.value.trim();
        const message = messageInput.value.trim();
        const gender = form.querySelector('input[name="gender"]:checked');
        const rating = form.querySelector('input[name="rating"]:checked');

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        if (name.length < 2) { setError(nameInput, "errName", "Nama minimal 2 karakter."); ok = false; }
        else setError(nameInput, "errName", "");

        if (address.length < 3) { setError(addressInput, "errAddress", "Alamat wajib diisi."); ok = false; }
        else setError(addressInput, "errAddress", "");

        if (!emailPattern.test(email)) { setError(emailInput, "errEmail", "Masukkan email yang valid, contoh: nama@email.com"); ok = false; }
        else setError(emailInput, "errEmail", "");

        if (!gender) { setError(null, "errGender", "Pilih jenis kelamin."); ok = false; }
        else setError(null, "errGender", "");

        if (!rating) { setError(null, "errRating", "Berikan rating 1 sampai 5."); ok = false; }
        else setError(null, "errRating", "");

        if (message.length < 5) { setError(messageInput, "errMessage", "Pesan minimal 5 karakter."); ok = false; }
        else setError(messageInput, "errMessage", "");

        return ok;
    }

    // ---------- event ----------
    form.addEventListener("submit", function (e) {

        e.preventDefault();
        successBox.hidden = true;

        if (!validate()) return;

        guests.unshift({
            name: nameInput.value.trim(),
            address: addressInput.value.trim(),
            email: emailInput.value.trim(),
            gender: form.querySelector('input[name="gender"]:checked').value,
            rating: parseInt(form.querySelector('input[name="rating"]:checked').value, 10),
            message: messageInput.value.trim(),
            time: Date.now()
        });

        saveGuests();
        renderGuests();
        form.reset();
        charCount.textContent = "0";
        ratingHint.textContent = "Pilih 1 sampai 5 bintang";

        successBox.hidden = false;
        setTimeout(function () { successBox.hidden = true; }, 5000);
    });

    // Reset: bersihkan pesan error juga
    form.addEventListener("reset", function () {
        ["errName", "errAddress", "errEmail", "errGender", "errRating", "errMessage"]
            .forEach(function (id) { document.getElementById(id).textContent = ""; });
        [nameInput, addressInput, emailInput, messageInput]
            .forEach(function (el) { el.classList.remove("invalid"); });
        successBox.hidden = true;
        charCount.textContent = "0";
        ratingHint.textContent = "Pilih 1 sampai 5 bintang";
    });

    messageInput.addEventListener("input", function () {
        charCount.textContent = messageInput.value.length;
    });

    form.querySelectorAll('input[name="rating"]').forEach(function (r) {
        r.addEventListener("change", function () {
            ratingHint.textContent = ratingText[r.value];
            document.getElementById("errRating").textContent = "";
        });
    });

    clearBtn.addEventListener("click", function () {
        if (confirm("Hapus semua pesan di buku tamu (di browser ini)?")) {
            guests = [];
            saveGuests();
            renderGuests();
        }
    });

    loadGuests();
    renderGuests();

})();


// =================================
// 5. PINDAH HALAMAN TANPA SCROLL
// Setiap menu menampilkan satu "halaman" saja.
// Saat pindah: layar memudar, halaman diganti, lalu muncul
// kembali dari paling atas (tidak ada gerakan scroll/geser).
// =================================

(function () {

    const fade = document.getElementById("pageFade");
    const FADE_MS = 300;

    // kelompok bagian yang tampil bersama dalam satu halaman
    const pages = {
        home:       ["home"],
        about:      ["about", "history"],
        location:   ["location"],
        attraction: ["attraction"],
        gallery:    ["gallery"],
        tips:       ["tips"],
        guestbook:  ["guestbook"],
        team:       ["team"]
    };

    // bagian yang selalu tampil di setiap halaman: penutup & footer
    const alwaysVisible = ["closing", "footer"];

    const allSections = document.querySelectorAll(
        "section, footer.footer"
    );

    let currentPage = null;
    let busy = false;

    // cari nama halaman dari sebuah hash (#gallery, #history, #contact, dst)
    function pageFromHash(hash) {

        const id = (hash || "").replace("#", "");
        if (!id) return null;

        if (pages[id]) return id;

        const el = document.getElementById(id);
        if (!el) return null;

        const section = el.closest("section");
        const sectionId = section ? section.id : id;

        for (const key in pages) {
            if (pages[key].indexOf(sectionId) !== -1) return key;
        }
        return null;
    }

    function showPage(name) {

        allSections.forEach(function (sec) {

            const isFooter = sec.classList.contains("footer");
            const isClosing = sec.classList.contains("closing");
            const keep = isFooter || isClosing ||
                pages[name].indexOf(sec.id) !== -1;

            sec.classList.toggle("page-hidden", !keep);
        });

        // tandai menu aktif
        document.querySelectorAll(".nav-menu a").forEach(function (a) {
            a.classList.toggle(
                "active",
                pageFromHash(a.getAttribute("href")) === name
            );
        });

        currentPage = name;
        window.scrollTo(0, 0);
    }

    function goTo(hash) {

        const name = pageFromHash(hash) || "home";

        // halaman sama: cukup kembali ke atas tanpa animasi
        if (name === currentPage) {
            window.scrollTo(0, 0);
            return;
        }

        if (busy) return;
        busy = true;
        fade.classList.add("active");

        setTimeout(function () {

            showPage(name);
            history.replaceState(null, "", "#" + name);
            fade.classList.remove("active");

            setTimeout(function () { busy = false; }, FADE_MS);

        }, FADE_MS);
    }

    // semua link #... memakai sistem halaman ini
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const hash = link.getAttribute("href");
            if (hash.length < 2) return;

            event.preventDefault();
            goTo(hash);

        });

    });

    // tombol Back/Forward browser
    window.addEventListener("hashchange", function () {
        const name = pageFromHash(location.hash) || "home";
        if (name !== currentPage) goTo("#" + name);
    });

    // halaman pertama saat dibuka
    showPage(pageFromHash(location.hash) || "home");

})();
