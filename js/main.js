// ===== Data seminar (object) =====
const DATA = {
  seminar: {
    nama: "Seminar Nasional Teknologi",
    tema: "Transformasi Digital dan Inovasi Teknologi di Era AI",
    tanggal: "2027-03-27T08:00:00",
    tglText: "Sabtu, 27 Maret 2027",
    jam: "08.00 – 16.00 WIB",
    lokasi: "Aula Kampus Universitas Pamulang Serang",
    deskripsi: "Seminar sehari penuh yang membahas arah teknologi digital dan pemanfaatan kecerdasan buatan (AI) di dunia kerja, pendidikan, dan bisnis.",
    tujuan: ["Memahami tren transformasi digital dan AI", "Belajar langsung dari praktisi industri", "Membangun jejaring antar mahasiswa dan profesional", "Menyiapkan keterampilan menghadapi dunia kerja"],
    fasilitas: ["Sertifikat peserta", "E-materi seminar", "Snack dan makan siang", "Merchandise (VIP dan VVIP)"]
  },
  speakers: [
    { nama: "Dr. Raka Pratama", ini: "RP", bidang: "AI dan Machine Learning", profil: "Peneliti AI dengan pengalaman 12 tahun membangun sistem prediksi untuk industri keuangan." },
    { nama: "Nadia Putri, M.Kom.", ini: "NP", bidang: "Cloud dan DevOps", profil: "Cloud architect yang membantu startup memindahkan layanannya ke cloud dengan aman." },
    { nama: "Bima Santoso, S.T.", ini: "BS", bidang: "Cyber Security", profil: "Praktisi keamanan siber dan penguji penetrasi bersertifikat internasional." }
  ],
  schedule: [
    { jam: "08.00", sesi: "Registrasi Peserta", pembicara: "Panitia", desk: "Pengecekan tiket dan pembagian kit seminar." },
    { jam: "09.00", sesi: "Pembukaan", pembicara: "Ketua Panitia", desk: "Sambutan dan pembukaan acara." },
    { jam: "09.30", sesi: "Keynote: AI di Era Digital", pembicara: "Dr. Raka Pratama", desk: "Gambaran besar AI dan dampaknya pada pekerjaan." },
    { jam: "10.45", sesi: "Sesi 1: Cloud untuk Pemula", pembicara: "Nadia Putri, M.Kom.", desk: "Dasar cloud dan alur DevOps modern." },
    { jam: "12.00", sesi: "Ishoma", pembicara: "-", desk: "Istirahat, salat, dan makan siang." },
    { jam: "13.00", sesi: "Sesi 2: Keamanan Data", pembicara: "Bima Santoso, S.T.", desk: "Ancaman siber umum dan cara melindungi data." },
    { jam: "14.30", sesi: "Panel Diskusi", pembicara: "Semua pembicara", desk: "Tanya jawab langsung dengan para pembicara." },
    { jam: "15.30", sesi: "Penutupan", pembicara: "Panitia", desk: "Pembagian sertifikat dan foto bersama." }
  ],
  tickets: {
    Regular: { harga: 50000, info: "Akses seminar, e-materi, sertifikat" },
    VIP: { harga: 100000, info: "Regular + kursi depan, snack dan makan siang" },
    VVIP: { harga: 150000, info: "VIP + merchandise dan sesi networking" }
  }
};

// ===== Fungsi bantu =====
const rupiah = n => "Rp" + n.toLocaleString("id-ID");
const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");

// Navbar + footer dibuat dari satu tempat (DOM manipulation)
function renderLayout() {
  const menu = [["index.html", "Beranda"], ["event.html", "Acara"], ["jadwal.html", "Jadwal"], ["tiket.html", "Tiket"]];
  const cur = location.pathname.split("/").pop() || "index.html";
  let links = "";
  menu.forEach(m => { links += `<a href="${m[0]}" class="${m[0] === cur ? "on" : ""}">${m[1]}</a>`; });
  document.getElementById("nav").innerHTML =
    `<div class="wrap"><a class="logo" href="index.html">◆ Tech<span>Seminar</span></a><button id="burger" aria-label="Menu">☰</button><nav id="menu">${links}<a class="btn" href="tiket.html">Daftar Sekarang</a></nav></div>`;
  document.getElementById("foot").innerHTML =
    `<div class="wrap"><p><b>TechSeminar</b> – Event &amp; Ticket Management System</p><p>Dibuat oleh Wawan · NIM 241091700228 · Sistem Informasi, Universitas Pamulang</p><p><a href="https://github.com/kemalpasha268" target="_blank" rel="noopener">GitHub: kemalpasha268</a></p></div>`;
  // EventListener: buka/tutup menu di layar kecil
  document.getElementById("burger").addEventListener("click", () => document.getElementById("menu").classList.toggle("open"));
}

// Kartu pembicara (looping forEach)
function renderSpeakers(id, full) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = "";
  DATA.speakers.forEach(s => {
    el.innerHTML += `<article class="card"><div class="av">${s.ini}</div><h3>${s.nama}</h3><p class="tag">${s.bidang}</p>${full ? `<p>${s.profil}</p>` : ""}</article>`;
  });
}

// Kartu kategori tiket (looping Object.keys)
function renderTickets() {
  const el = document.getElementById("tk");
  if (!el) return;
  Object.keys(DATA.tickets).forEach(k => {
    el.innerHTML += `<article class="card"><h3>${k}</h3><p class="price">${rupiah(DATA.tickets[k].harga)}</p><p>${DATA.tickets[k].info}</p></article>`;
  });
}

// Countdown menuju acara (setInterval)
function countdown() {
  const el = document.getElementById("cd");
  if (!el) return;
  const target = new Date(DATA.seminar.tanggal).getTime();
  const unit = [["Hari", 86400000], ["Jam", 3600000], ["Menit", 60000], ["Detik", 1000]];
  function tick() {
    let sisa = target - Date.now();
    if (sisa <= 0) { el.textContent = "Acara telah dimulai"; return; }
    let h = "";
    unit.forEach(u => { const n = Math.floor(sisa / u[1]); sisa %= u[1]; h += `<div><b>${String(n).padStart(2, "0")}</b><small>${u[0]}</small></div>`; });
    el.innerHTML = h;
  }
  tick();
  setInterval(tick, 1000);
}

renderLayout();
renderSpeakers("sp", false);
renderTickets();
countdown();

// ===== jQuery fitur 1: tombol kembali ke atas (fadeIn/fadeOut + animate) =====
$(function () {
  const btn = $('<button id="top" aria-label="Kembali ke atas">↑</button>').hide().appendTo("body");
  $(window).on("scroll", function () { $(window).scrollTop() > 300 ? btn.fadeIn() : btn.fadeOut(); });
  btn.on("click", function () { $("html,body").animate({ scrollTop: 0 }, 500); });
});
