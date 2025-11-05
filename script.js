// ---------- Data contoh ----------
const NEWS = [
  {
    id: 1,
    title: "Kucing Hadiri Rapat RT, Suasana Mencair",
    category: "Hiburan",
    author: "Tim Kocak",
    date: "2025-11-05",
    image: "https://picsum.photos/id/1062/800/500",
    excerpt:
      "Seekor kucing tiba-tiba duduk di kursi ketua RT. Warga jadi fokus… ke kucingnya.",
    content:
      "Warga Kampung Selalu Bahagia dibuat heran ketika seekor kucing oranye masuk dan duduk rapi di kursi ketua RT. Rapat yang tadinya membahas iuran kebersihan berubah jadi sesi fotografi dadakan. Ketua RT menyatakan, 'Keputusan rapat: kucing ini resmi jadi maskot.'",
  },
  {
    id: 2,
    title: "Mahasiswa Temukan Cara Bangun Pagi: Matikan Alarm",
    category: "Teknologi",
    author: "Redaksi",
    date: "2025-11-04",
    image: "https://picsum.photos/id/1011/800/500",
    excerpt:
      "Eksperimen membuktikan: kalau alarm dimatikan, kamu tidak terganggu… oleh alarm.",
    content:
      "Dalam riset yang tidak dipublikasikan di mana pun, seorang mahasiswa mencoba 7 metode bangun pagi. Hasil terbaik didapat dengan mematikan alarm dan… tetap tidur. Para ahli menyarankan alternatif: tidur lebih cepat atau pasang jam weker tetangga.",
  },
  {
    id: 3,
    title: "Pedagang Cilok Hadirkan Varian Rasa ‘Skripsi’",
    category: "Kuliner",
    author: "Dapur Kocak",
    date: "2025-11-03",
    image: "https://picsum.photos/id/1080/800/500",
    excerpt: "Rasa skripsi: gurih, pedas, dan bikin merinding tenggat.",
    content:
      "Menu baru ini terinspirasi dari perjuangan mahasiswa tingkat akhir. Sausnya pedas level ‘deadline H-1’, dengan topping ‘revisi dosen’. Penjual mengklaim pembeli yang kuat menahan pedasnya otomatis lulus tepat waktu. Tidak ada jaminan.",
  },
  {
    id: 4,
    title: "Tim Futsal RT Menang, Kiper Mengaku Mengantuk",
    category: "Olahraga",
    author: "Sport Kocak",
    date: "2025-11-02",
    image: "https://picsum.photos/id/1025/800/500",
    excerpt: "Clean sheet bukan karena hebat, tapi karena lawan salah jadwal.",
    content:
      "Pertandingan berjalan sengit hingga… lawan datang 30 menit terlambat. Kiper mengaku nyaris ketiduran di bawah mistar. Skor akhir 3–0 untuk RT 09.",
  },
  {
    id: 5,
    title: "Aplikasi Catatan ‘Niat’ Dirilis, Belum Ada Isinya",
    category: "Teknologi",
    author: "Redaksi",
    date: "2025-11-02",
    image: "https://picsum.photos/id/1005/800/500",
    excerpt: "Aplikasi untuk menuliskan niat-niat besar. Sayangnya, kosong.",
    content:
      "Pengembang berjanji akan menambahkan fitur ‘aksi nyata’ di pembaruan berikutnya. Sementara ini, pengguna bisa menambahkan emoji ✨ sebagai motivasi.",
  },
  {
    id: 6,
    title: "Warung Sebelah Jual Es Batu Hangat—Ludes Terjual",
    category: "Unik",
    author: "Tim Kocak",
    date: "2025-11-01",
    image: "https://picsum.photos/id/1060/800/500",
    excerpt: "Dijual sebagai konsep ‘anti dingin’. Pembeli: ‘penasaran aja.’",
    content:
      "Pemilik warung mengaku idenya datang saat listrik padam. Es batu hangat ternyata… air biasa. Namun strategi pemasarannya sukses menarik perhatian warga.",
  },
  {
    id: 7,
    title: "Lomba Tertawa Digelar, Juri Kesulitan Serius",
    category: "Hiburan",
    author: "Redaksi",
    date: "2025-11-01",
    image: "https://picsum.photos/id/1003/800/500",
    excerpt: "Setiap juri mencoba tidak tertawa—gagal total.",
    content:
      "Panitia akhirnya memutuskan semua peserta juara bersama. Hadiah: cermin, agar bisa menertawakan diri sendiri setiap hari.",
  },
  {
    id: 8,
    title: "Mahasiswa Ngoding di Warteg, Produktivitas Naik 200%",
    category: "Teknologi",
    author: "Tekno Kocak",
    date: "2025-10-30",
    image: "https://picsum.photos/id/1041/800/500",
    excerpt: "Fakta: kalo lapar tinggal pesen. Koneksi? tethering tetangga.",
    content:
      "Eksperimen kecil membandingkan ngoding di kamar vs warteg. Di warteg, bug berkurang karena fokus teralihkan pada sayur lodeh.",
  },
];

const CATEGORIES = [
  "Semua",
  "Teknologi",
  "Olahraga",
  "Hiburan",
  "Kuliner",
  "Unik",
];

// ---------- Elemen ----------
const cardsEl = document.getElementById("cards");
const catsEl = document.getElementById("cats");
const qEl = document.getElementById("q");
const overlay = document.getElementById("overlay");
const modalContent = document.getElementById("modalContent");
const themeToggle = document.getElementById("themeToggle");
const closeModal = document.getElementById("closeModal");
const closeModal2 = document.getElementById("closeModal2");

// ---------- Theme ----------
(function initTheme() {
  const saved = localStorage.getItem("kocak-theme");
  if (saved === "dark") document.body.classList.add("dark");
  themeToggle.textContent = document.body.classList.contains("dark")
    ? "☀️"
    : "🌙";
})();

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem(
    "kocak-theme",
    document.body.classList.contains("dark") ? "dark" : "light"
  );
  themeToggle.textContent = document.body.classList.contains("dark")
    ? "☀️"
    : "🌙";
});

// ---------- Kategori ----------
let currentCat = "Semua";
CATEGORIES.forEach((cat) => {
  const b = document.createElement("button");
  b.className = "cat" + (cat === currentCat ? " active" : "");
  b.textContent = cat;
  b.dataset.cat = cat;
  b.addEventListener("click", () => {
    currentCat = cat;
    [...catsEl.children].forEach((c) =>
      c.classList.toggle("active", c.dataset.cat === cat)
    );
    render();
  });
  catsEl.appendChild(b);
});

// ---------- Pencarian ----------
qEl.addEventListener("input", render);

// ---------- Render ----------
function render() {
  const q = qEl.value.trim().toLowerCase();
  const list = NEWS.filter(
    (n) => currentCat === "Semua" || n.category === currentCat
  )
    .filter(
      (n) =>
        !q ||
        n.title.toLowerCase().includes(q) ||
        n.excerpt.toLowerCase().includes(q)
    )
    .sort((a, b) => new Date(b.date) - new Date(a.date)); // terbaru duluan

  cardsEl.innerHTML = "";
  if (list.length === 0) {
    cardsEl.innerHTML = `<p style="color:var(--muted)">Tidak ada berita yang cocok.</p>`;
    return;
  }
  list.forEach((n) => cardsEl.appendChild(card(n)));
}

function card(n) {
  const el = document.createElement("article");
  el.className = "card";
  el.innerHTML = `
        <img src="${n.image}" alt="${n.title}" loading="lazy"/>
        <div class="body">
          <div class="meta">
            <span class="chip">${n.category}</span>
            <span>${formatDate(n.date)}</span>
          </div>
          <h3>${n.title}</h3>
          <p>${n.excerpt}</p>
        </div>
        <div class="actions">
          <button class="btn primary" data-id="${n.id}">Baca</button>
        </div>
      `;
  el.querySelector("button").addEventListener("click", () => openModal(n));
  return el;
}

// ---------- Modal ----------
function openModal(n) {
  overlay.classList.add("show");
  overlay.setAttribute("aria-hidden", "false");
  modalContent.innerHTML = `
        <img src="${n.image}" alt="${n.title}"/>
        <h3>${n.title}</h3>
        <div class="meta" style="margin-bottom:8px">
          <span class="chip">${n.category}</span>
          <span>${n.author}</span>
          <span>${formatDate(n.date)}</span>
        </div>
        <p>${n.content}</p>
      `;
}

function close() {
  overlay.classList.remove("show");
  overlay.setAttribute("aria-hidden", "true");
}

overlay.addEventListener("click", (e) => {
  if (e.target === overlay) close();
});

closeModal.addEventListener("click", close);
closeModal2.addEventListener("click", close);

// ---------- Utils ----------
function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString("id-ID", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

// Init
render();
