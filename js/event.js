// Dipakai oleh event.html dan jadwal.html
function isiList(id, arr) {
  const el = document.getElementById(id);
  if (!el) return;
  arr.forEach(t => { el.innerHTML += `<li>${t}</li>`; });
}
renderSpeakers("spFull", true);
isiList("tujuan", DATA.seminar.tujuan);
isiList("fas", DATA.seminar.fasilitas);

// jQuery fitur 2: FAQ buka-tutup dengan slideToggle
$(".faq dt").on("click", function () { $(this).next("dd").slideToggle(250); });

// Timeline jadwal + filter (selection, looping, EventListener)
function renderTimeline(filter) {
  const el = document.getElementById("tl");
  if (!el) return;
  el.innerHTML = "";
  DATA.schedule.forEach(s => {
    const grup = parseInt(s.jam) < 12 ? "Pagi" : "Siang";
    if (filter !== "Semua" && filter !== grup) return;
    el.innerHTML += `<div class="tl-item"><time>${s.jam} WIB</time><div class="card"><h3>${s.sesi}</h3><p class="tag">${s.pembicara}</p><p>${s.desk}</p></div></div>`;
  });
}
document.querySelectorAll(".flt").forEach(b => b.addEventListener("click", () => renderTimeline(b.dataset.f)));
renderTimeline("Semua");
