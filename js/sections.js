/* Menampilkan bagian Profil, Empathize, Define, Ideate, Test, dan Refleksi dari content.js.
   Bagian yang kosong tetap tersembunyi. */
(function(){
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const has = v => typeof v === "string" ? v.trim() !== "" : !!v;

  const sub   = t => `<h3 class="sub">${esc(t)}</h3>`;
  const figs  = list => {
    const ok = (list || []).filter(g => has(g.src));
    if (!ok.length) return "";
    return `<div class="figs">` + ok.map(g =>
      `<figure class="fig"><button type="button" class="fig-btn" data-src="${esc(g.src)}" data-cap="${esc(g.cap || "")}">` +
      `<img src="${esc(g.src)}" alt="${esc(g.cap || "")}" loading="lazy" onerror="this.closest('figure').remove()"></button>` +
      (has(g.cap) ? `<figcaption>${esc(g.cap)}</figcaption>` : "") + `</figure>`).join("") + `</div>`;
  };
  const cards = (list, withLevel) => {
    const ok = (list || []).filter(x => has(x.judul) || has(x.isi));
    if (!ok.length) return "";
    return `<div class="decisions tight">` + ok.map(x =>
      `<div><h3>${esc(x.judul)}</h3>` + (withLevel && has(x.level) ? `<div class="chips"><span>${esc(x.level)}</span></div>` : "") +
      (has(x.isi) ? `<p>${esc(x.isi)}</p>` : "") + `</div>`).join("") + `</div>`;
  };

  function fill(id, intro, body){
    if (!has(intro) && !has(body)) return;
    if ($(id + "-intro")) $(id + "-intro").innerHTML = has(intro) ? `<p>${esc(intro)}</p>` : "";
    $(id + "-body").innerHTML = body;
    $(id).hidden = false;
  }

  if (typeof CONTENT === "undefined") return;
  const C = CONTENT;

  /* Profil */
  const prof = (C.profil || []).filter(p => has(p.nilai));
  if (prof.length){
    $("profil-body").innerHTML = `<dl class="facts">` + prof.map(p => `<div><dt>${esc(p.label)}</dt><dd>${esc(p.nilai)}</dd></div>`).join("") + `</dl>`;
    $("profil").hidden = false;
  }

  /* Empathize */
  const E = C.empathize || {};
  const nara = (E.narasumber || []).filter(n => has(n.nama));
  fill("empathize", E.intro,
    (nara.length ? sub("Narasumber") + `<ul class="rows">` + nara.map(n =>
        `<li><b>${esc(n.nama)}</b><span>${esc([n.usaha, n.lokasi].filter(has).join(" · "))}</span></li>`).join("") + `</ul>` : "") +
    (cards(E.temuan) ? sub("Temuan utama") + cards(E.temuan) : "") +
    figs(E.gambar));

  /* Define */
  const D = C.define || {};
  const hmw = (D.hmw || []).filter(x => has(x.isi));
  fill("define", D.intro,
    figs(D.gambar) +
    (has(D.problem) ? sub("Rumusan masalah") + `<p class="statement">${esc(D.problem)}</p>` : "") +
    (hmw.length ? sub("How Might We") + `<ul class="rows">` + hmw.map(x =>
        `<li><b>${esc(x.kode)}</b><span style="color:var(--ink)">${esc(x.isi)}</span></li>`).join("") + `</ul>` : ""));

  /* Ideate */
  const I = C.ideate || {};
  fill("ideate", I.intro,
    figs(I.gambar) +
    (cards(I.prioritas, true) ? sub("Prioritas fitur") + cards(I.prioritas, true) : ""));

  /* Test */
  const T = C.test || {};
  const angka = (T.angka || []).filter(a => has(a.nilai));
  const tabel = (T.tabel || []).filter(r => has(r.aspek));
  fill("test", T.intro,
    (angka.length ? `<div class="stats">` + angka.map(a => `<div><strong>${esc(a.nilai)}</strong><span>${esc(a.label)}</span></div>`).join("") + `</div>` : "") +
    (tabel.length ? `<div class="table-wrap"><table><thead><tr><th>Aspek</th><th>Sebelum revisi</th><th>Sesudah revisi</th><th>Status</th></tr></thead><tbody>` +
      tabel.map(r => `<tr><td>${esc(r.aspek)}</td><td>${esc(r.sebelum)}</td><td>${esc(r.sesudah)}</td><td>${has(r.status) ? `<span class="badge">${esc(r.status)}</span>` : ""}</td></tr>`).join("") +
      `</tbody></table></div>` : ""));

  /* Refleksi */
  const R = C.refleksi || {};
  const tautan = (R.tautan || []).filter(t => has(t.href));
  fill("refleksi", "",
    cards(R.hasil) +
    (has(R.lanjutan) ? sub("Pengembangan lanjutan") + `<div class="prose"><p>${esc(R.lanjutan)}</p></div>` : "") +
    (tautan.length ? `<div class="links">` + tautan.map((t,i) =>
      `<a class="btn ${i === 0 ? "btn-primary" : "btn-line"}" href="${esc(t.href)}" target="_blank" rel="noopener">${esc(t.label || "Buka")}</a>`).join("") + `</div>` : ""));

  /* Klik gambar → perbesar */
  document.addEventListener("click", e => {
    const b = e.target.closest(".fig-btn");
    if (b && window.openLightbox) openLightbox([{ src:b.dataset.src, cap:b.dataset.cap }], 0);
  });
})();
