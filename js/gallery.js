/* Lightbox (perbesar gambar) dan galeri layar dengan filter. */
(function(){
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

  /* ---------- Lightbox ---------- */
  const dlg = $("lightbox");
  let list = [], idx = 0;
  function renderLb(){
    const it = list[idx];
    $("lb-img").src = it.src; $("lb-img").alt = it.cap || "";
    $("lb-cap").textContent = it.cap || "";
    $("lb-prev").hidden = $("lb-next").hidden = list.length < 2;
  }
  window.openLightbox = function(items, i){ list = items; idx = i; renderLb(); dlg.showModal(); };
  const step = d => { idx = (idx + d + list.length) % list.length; renderLb(); };
  $("lb-close").addEventListener("click", () => dlg.close());
  $("lb-prev").addEventListener("click", () => step(-1));
  $("lb-next").addEventListener("click", () => step(1));
  dlg.addEventListener("click", e => { if (e.target === dlg || e.target.classList.contains("lb-inner")) dlg.close(); });
  dlg.addEventListener("keydown", e => {
    if (list.length < 2) return;
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  /* ---------- Galeri layar ---------- */
  if (typeof SCREENS === "undefined" || !SCREENS.length) return;
  const ext = typeof SCREEN_EXT !== "undefined" ? SCREEN_EXT : "png";
  const grupOf = k => (typeof GRUP !== "undefined" && GRUP[k.split(".")[0]]) || "Lainnya";
  const pathOf = k => `images/screens/${k}.${ext}`;

  /* Cek ada-tidaknya gambar: HEAD request; jika tidak bisa (mis. file dibuka langsung), coba lewat <img>. */
  function exists(src){
    const viaImg = () => new Promise(r => { const i = new Image(); i.onload = () => r(true); i.onerror = () => r(false); i.src = src; });
    return fetch(src, { method:"HEAD" }).then(r => r.ok).catch(viaImg);
  }

  Promise.all(SCREENS.map(s => exists(pathOf(s[0])))).then(found => {
    const items = SCREENS.filter((_, i) => found[i]).map(s => ({
      kode:s[0], judul:s[1], desc:s[2] || "", grup:grupOf(s[0]), src:pathOf(s[0])
    }));
    if (!items.length) return;

    const grid = $("grid-screens"), bar = $("filters");
    grid.innerHTML = items.map((it, i) =>
      `<button type="button" class="shot" data-i="${i}" data-g="${esc(it.grup)}">` +
      `<img src="${esc(it.src)}" alt="${esc(it.kode + " " + it.judul)}" loading="lazy">` +
      `<b>${esc(it.kode)} · ${esc(it.judul)}</b>` + (it.desc ? `<small>${esc(it.desc)}</small>` : "") + `</button>`).join("");

    const groups = [...new Set(items.map(i => i.grup))];
    const count = g => g === "Semua" ? items.length : items.filter(i => i.grup === g).length;
    bar.innerHTML = ["Semua", ...groups].map((g, i) =>
      `<button type="button" data-g="${esc(g)}" aria-pressed="${i === 0}">${esc(g)} (${count(g)})</button>`).join("");

    let active = "Semua";
    const visible = () => items.filter(i => active === "Semua" || i.grup === active);
    bar.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      active = b.dataset.g;
      bar.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
      grid.querySelectorAll(".shot").forEach(x => x.hidden = !(active === "Semua" || x.dataset.g === active));
    });
    grid.addEventListener("click", e => {
      const b = e.target.closest(".shot"); if (!b) return;
      const vis = visible(), cur = items[+b.dataset.i];
      openLightbox(vis.map(v => ({ src:v.src, cap:`${v.kode} · ${v.judul}` + (v.desc ? ` — ${v.desc}` : "") })), vis.indexOf(cur));
    });

    $("galeri").hidden = false;
    if (window.buildNav) buildNav();
  });
})();
