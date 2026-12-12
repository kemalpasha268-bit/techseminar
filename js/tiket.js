const KEY = "techseminar_orders";
const g = id => document.getElementById(id);
const kat = g("kategori");

// LocalStorage: baca dan simpan (JSON)
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
const save = arr => localStorage.setItem(KEY, JSON.stringify(arr));

// Isi pilihan kategori dari object DATA.tickets
Object.keys(DATA.tickets).forEach(k => {
  kat.innerHTML += `<option value="${k}">${k} – ${rupiah(DATA.tickets[k].harga)}</option>`;
});

// Harga otomatis + total pembayaran
function hitung() {
  const harga = kat.value ? DATA.tickets[kat.value].harga : 0;
  const qty = parseInt(g("jumlah").value) || 0;
  g("harga").textContent = rupiah(harga);
  g("total").textContent = rupiah(harga * qty);
  return { harga, qty, total: harga * qty };
}

// Validasi form: kembalikan object berisi pesan error
function validasi() {
  const e = {};
  const v = id => g(id).value.trim();
  if (v("nama").length < 3) e.nama = "Nama minimal 3 karakter.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) e.email = "Format email tidak valid, contoh: nama@email.com.";
  if (!/^(\+62|62|0)8[0-9]{8,11}$/.test(v("wa"))) e.wa = "Nomor WhatsApp tidak valid, contoh: 081234567890.";
  if (v("instansi").length < 2) e.instansi = "Asal instansi/kampus wajib diisi.";
  if (!kat.value) e.kategori = "Pilih kategori tiket.";
  const q = Number(g("jumlah").value);
  if (!Number.isInteger(q) || q < 1 || q > 10) e.jumlah = "Jumlah tiket harus 1 sampai 10.";
  return e;
}
function tampilError(e) {
  ["nama", "email", "wa", "instansi", "kategori", "jumlah"].forEach(id => { g("e-" + id).textContent = e[id] || ""; });
}

// Bukti pemesanan
function bukti(o) {
  const el = g("bukti");
  el.innerHTML = `<h2>Bukti Pemesanan Tiket</h2><p>Nomor tiket</p><p class="no">${o.ticketNo}</p>
    <p><b>${esc(o.name)}</b> (${esc(o.institution)})<br>${esc(o.email)} · ${esc(o.whatsapp)}</p>
    <p>${o.category} × ${o.qty} = <b>${rupiah(o.total)}</b></p>
    <p>${DATA.seminar.nama}<br>${DATA.seminar.tglText}, ${DATA.seminar.jam}<br>${DATA.seminar.lokasi}</p>
    <p><small>Dipesan: ${o.createdAt}</small></p>
    <button class="btn" id="cetak">Cetak Bukti</button> <button class="btn" id="lagi">Pesan Lagi</button>`;
  el.hidden = false;
  g("cetak").addEventListener("click", () => window.print());
  g("lagi").addEventListener("click", () => { el.hidden = true; g("nama").focus(); });
  el.scrollIntoView({ behavior: "smooth" });
}

// Daftar peserta + pencarian
function renderTabel() {
  const cari = g("cari").value.toLowerCase();
  const data = load();
  const tb = g("tb");
  tb.innerHTML = "";
  let no = 0;
  data.forEach(o => {
    if (!(o.name + o.ticketNo).toLowerCase().includes(cari)) return;
    no++;
    tb.innerHTML += `<tr><td>${no}</td><td>${o.ticketNo}</td><td>${esc(o.name)}</td><td>${esc(o.institution)}</td><td>${o.category}</td><td>${o.qty}</td><td>${rupiah(o.total)}</td><td><button class="del" data-no="${o.ticketNo}">Hapus</button></td></tr>`;
  });
  g("kosong").hidden = no > 0;
  g("ringkas").textContent = `Total pesanan: ${data.length} · Tiket terjual: ${data.reduce((s, o) => s + o.qty, 0)} · Pendapatan: ${rupiah(data.reduce((s, o) => s + o.total, 0))}`;
}

// ===== EventListener =====
g("form").addEventListener("submit", ev => {
  ev.preventDefault();
  const e = validasi();
  tampilError(e);
  if (Object.keys(e).length > 0) return;
  const data = load();
  const h = hitung();
  const terakhir = data.reduce((m, o) => Math.max(m, parseInt(o.ticketNo.split("-")[2])), 0);
  const order = {
    ticketNo: "TS-2027-" + String(terakhir + 1).padStart(4, "0"),
    name: g("nama").value.trim(), email: g("email").value.trim(), whatsapp: g("wa").value.trim(),
    institution: g("instansi").value.trim(), category: kat.value,
    price: h.harga, qty: h.qty, total: h.total, createdAt: new Date().toLocaleString("id-ID")
  };
  data.push(order);
  save(data);
  bukti(order);
  g("form").reset();
  hitung();
  renderTabel();
});
kat.addEventListener("change", hitung);
g("jumlah").addEventListener("input", hitung);
g("cari").addEventListener("input", renderTabel);
g("tb").addEventListener("click", ev => {
  const b = ev.target.closest(".del");
  if (!b) return;
  if (confirm("Hapus data peserta ini?")) { save(load().filter(o => o.ticketNo !== b.dataset.no)); renderTabel(); }
});

hitung();
renderTabel();
