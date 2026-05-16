// 1. Init Animasi Scroll
AOS.init({ duration: 1000, once: false });

// 2. Fitur Geser Foto (Draggable)
const dragItem = document.querySelector("#draggable-photo");
let active = false;
let currentX, currentY, initialX, initialY;
let xOffset = 0, yOffset = 0;

document.addEventListener("mousedown", (e) => {
    if (e.target === dragItem || dragItem.contains(e.target)) {
        initialX = e.clientX - xOffset;
        initialY = e.clientY - yOffset;
        active = true;
    }
});

document.addEventListener("mouseup", () => {
    initialX = currentX; initialY = currentY;
    active = false;
});

document.addEventListener("mousemove", (e) => {
    if (active) {
        e.preventDefault();
        currentX = e.clientX - initialX;
        currentY = e.clientY - initialY;
        xOffset = currentX; yOffset = currentY;
        dragItem.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
    }
});

// 3. Portfolio Loader
function loadContent(type) {
    document.querySelectorAll('.filter-box').forEach(btn => btn.classList.remove('active'));
    event.currentTarget.classList.add('active');

    const grid = document.getElementById('grid-content');
    grid.innerHTML = "";
    
   // 1. DAFTAR DATA PROJEK KAMU (Bisa kamu ganti teks & fotonya di sini)
 const daftarProjek = [
        // === 3 FOTO UNTUK PROJECT ===
        { nama: "E BOOK PT MASMEDIA BUANA PUSTAKA", foto: "project1.jpg.jpeg", tipe: "project" },
        { nama: "E MAGAZINE SMKN TAMBAKBOYO", foto: "project2.jpg.jpeg", tipe: "project" },

        // === 9 FOTO UNTUK DESIGN ===
        { nama: "INFOGRAFIS", foto: "design1.jpg.jpeg", tipe: "design" },
        { nama: "INFOGRAFIS", foto: "design2.jpg.jpeg", tipe: "design" },
        { nama: "FEED INSTAGRAM", foto: "design3.jpg.jpeg", tipe: "design" },
        { nama: "FEED INSTAGRAM", foto: "design4.jpg.jpeg", tipe: "design" },
        { nama: "FEED INSTAGRAM", foto: "design5.jpg.jpeg", tipe: "design" },
        { nama: "FEED INSTAGRAM", foto: "design6.jpg.jpeg", tipe: "design" },
        { nama: "FEED INSTAGRAM", foto: "design7.jpg.jpeg", tipe: "design" },
        { nama: "BANNER DAN LOGO", foto: "design8.jpg.jpeg", tipe: "design" },
        { nama: "SCRAPBOOK", foto: "design9.jpg.jpeg", tipe: "design" },

        // === 4 VIDEO UNTUK VIDEO ===
        { nama: "Video 1", foto: "video1.mp4.mp4", tipe: "video" },
        { nama: "Video 2", foto: "video2.mp4.mp4", tipe: "video" },
        { nama: "Video 3", foto: "video3.mp4.mp4", tipe: "video" },
        { nama: "Video 4", foto: "video4.mp4.mp4", tipe: "video" }
    ];

    // 2. FILTER DATA SESUAI TOMBOL YANG DIKLIK
    const projekTersaring = daftarProjek.filter(item => item.tipe === type);

    // 3. TAMPILKAN KE LAYAR
    projekTersaring.forEach(item => {
        const card = document.createElement('div');
        card.setAttribute('data-aos', 'fade-up');
        card.className = "card-item group";

        if (type === 'video') {
            card.innerHTML = `
                <div class="h-52 bg-black rounded-3xl mb-6 overflow-hidden">
                    <video controls class="w-full h-full object-cover"><source src="${item.foto}" type="video/mp4"></video>
                </div>
                <h3 class="text-xl font-bold text-blue-400">${item.nama}</h3>
            `;
        } else {
            card.innerHTML = `
                <div class="h-52 bg-[#0d1527] rounded-3xl mb-6 overflow-hidden border border-white/5 shadow-lg">
                    <img src="${item.foto}" alt="${item.nama}" class="w-full h-full object-cover group-hover:scale-105 transition duration-300">
                </div>
                <h3 class="text-xl font-bold text-blue-400">${item.nama}</h3>
            `;
        }
        grid.appendChild(card);
    });
            card.innerHTML = `
                <div class="h-52 bg-blue-900/10 rounded-3xl mb-6 flex items-center justify-center border border-white/5 overflow-hidden">
                    <i class="fas fa-layer-group text-5xl text-blue-500/20 group-hover:scale-125 transition duration-700"></i>
                </div>
                <h3 class="text-xl font-bold text-blue-400 uppercase">${type} ${i}</h3>
                <div class="mt-6 flex justify-between items-center">
                    <button class="bg-blue-600 text-[10px] font-black px-6 py-2.5 rounded-xl shadow-glow">VIEW</button>
                    <i class="fas fa-arrow-right text-gray-700"></i>
                </div>
            `;
        }
        grid.appendChild(card);
    AOS.refresh();

// 4. Scroll Spy (Navbar)
window.addEventListener("scroll", () => {
    let current = "";
    document.querySelectorAll(".section-target").forEach((section) => {
        if (pageYOffset >= section.offsetTop - 200) current = section.getAttribute("id");
    });
    document.querySelectorAll(".nav-link").forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href").includes(current)) link.classList.add("active");
    });
});

window.onload = () => loadContent('project');