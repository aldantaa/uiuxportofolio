/* Menampilkan bagian Profil, Empathize, Define, Ideate, Skenario Utama, Test, dan Refleksi dari content.js.
   Bagian yang kosong tetap tersembunyi. */
(function(){
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const has = v => typeof v === "string" ? v.trim() !== "" : Array.isArray(v) ? v.length > 0 : !!v;

  const sub = t => `<h3 class="sub">${esc(t)}</h3>`;
  const bridge = (label, text) => has(text)
    ? `<div class="bridge"><small>${esc(label)}</small><p>${esc(text)}</p></div>`
    : "";
  const figBtn = (src, cap) => has(src)
    ? `<button type="button" class="fig-btn" data-src="${esc(src)}" data-cap="${esc(cap || "")}">` +
      `<img src="${esc(src)}" alt="${esc(cap || "")}" loading="lazy" onerror="this.closest('.fig-btn').remove()"></button>`
    : "";
  const figs = list => {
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
      `<div><h3>${esc(x.judul)}</h3>` +
      (withLevel && has(x.level) ? `<div class="chips"><span>${esc(x.level)}</span></div>` : "") +
      (has(x.isi) ? `<p>${esc(x.isi)}</p>` : "") +
      (has(x.alasan) ? `<p>${esc(x.alasan)}</p>` : "") +
      (has(x.kaitanMasalah) ? `<p class="soft" style="margin-top:8px;font-size:14px">${esc(x.kaitanMasalah)}</p>` : "") +
      `</div>`).join("") + `</div>`;
  };
  const badgeClass = status => {
    const s = String(status || "");
    if (/usulan|rencana|belum/i.test(s)) return "badge prop";
    if (/revisi|selesai|sudah|diterapkan/i.test(s)) return "badge done";
    return "badge";
  };

  function fill(id, intro, body){
    if (!has(intro) && !has(body)) return;
    if ($(id + "-intro")) $(id + "-intro").innerHTML = has(intro) ? `<p>${esc(intro)}</p>` : "";
    $(id + "-body").innerHTML = body;
    $(id).hidden = false;
  }

  if (typeof CONTENT === "undefined") return;
  const C = CONTENT;

  /* Profil (mendukung format array lama maupun objek lengkap dengan anggota kelompok) */
  const P = Array.isArray(C.profil) ? { fakta: C.profil } : (C.profil || {});
  const profFacts = (P.fakta || []).filter(p => has(p.nilai));
  const profMembers = (P.anggota || []).filter(a => has(a.nama));
  fill("profil", P.intro,
    (profFacts.length ? `<dl class="facts">` + profFacts.map(p => `<div><dt>${esc(p.label)}</dt><dd>${esc(p.nilai)}</dd></div>`).join("") + `</dl>` : "") +
    (profMembers.length ? sub("Anggota kelompok & kontribusi") + `<ul class="rows">` + profMembers.map(a =>
      `<li><b>${esc(a.nama)}${has(a.nim) ? ` (${esc(a.nim)})` : ""}</b><span>${esc([a.peran, a.kontribusi].filter(has).join(" · "))}</span></li>`).join("") + `</ul>` : ""));

  /* Empathize */
  const E = C.empathize || {};
  const nara = (E.narasumber || []).filter(n => has(n.nama));
  const ringkasan = (E.ringkasan || []).filter(r => has(r.catatan));
  fill("empathize", E.intro,
    (has(E.metode) ? sub("Metode pengumpulan data") + `<div class="prose"><p>${esc(E.metode)}</p></div>` : "") +
    (nara.length ? sub("Narasumber (identitas disamarkan)") + `<ul class="rows">` + nara.map(n =>
      `<li><b>${esc(n.nama)}</b><span>${esc([n.usaha, n.lokasi].filter(has).join(" · "))}</span></li>`).join("") + `</ul>` : "") +
    (ringkasan.length ? sub("Ringkasan wawancara & catatan observasi") + `<ul class="rows">` + ringkasan.map(r =>
      `<li><b>${esc(r.sumber || "Catatan")}</b><span>${esc(r.catatan)}</span></li>`).join("") + `</ul>` : "") +
    (cards(E.temuan) ? sub("Temuan utama") + cards(E.temuan) : "") +
    figs(E.gambar) +
    bridge("Menuju fase Define", E.kaitan));

  /* Define */
  const D = C.define || {};
  const hmw = (D.hmw || []).filter(x => has(x.isi));
  fill("define", D.intro,
    figs(D.gambar) +
    (cards(D.prioritasMasalah) ? sub("Masalah pengguna yang diprioritaskan") + cards(D.prioritasMasalah) : "") +
    (has(D.problem) ? sub("Rumusan masalah") + `<p class="statement">${esc(D.problem)}</p>` : "") +
    (hmw.length ? sub("How Might We") + `<ul class="rows">` + hmw.map(x =>
      `<li><b>${esc(x.kode)}</b><span style="color:var(--ink)">${esc(x.isi)}</span></li>`).join("") + `</ul>` : "") +
    bridge("Menuju fase Ideate", D.kaitan));

  /* Ideate */
  const I = C.ideate || {};
  fill("ideate", I.intro,
    figs(I.gambar) +
    (cards(I.prioritas, true) ? sub("Ide terpilih & prioritas fitur") + cards(I.prioritas, true) : "") +
    bridge("Alasan pemilihan ide & menuju Prototype", I.kaitan));

  /* Artefak User Flow / Information Architecture di bagian Peta Layar */
  const PT = C.prototype || {};
  if ($("ia-figs") && PT.artefak) {
    const iaHtml = figs(PT.artefak);
    if (iaHtml) $("ia-figs").innerHTML = sub("Diagram User Flow & Information Architecture") + iaHtml;
  }

  /* Skenario utama (Prototype) */
  const SK = C.skenario || {};
  const steps = (SK.langkah || []).filter(s => has(s.judul) || has(s.src));
  fill("skenario", SK.intro,
    (steps.length ? `<div class="flow-steps">` + steps.map((s, idx) =>
      `<article class="flow-step">` +
        `<div class="flow-step-head"><span class="flow-step-num">Langkah ${idx + 1}</span>` +
        (has(s.kode) ? `<span class="flow-step-code">${esc(s.kode)}</span>` : "") + `</div>` +
        figBtn(s.src, `Langkah ${idx + 1}${has(s.kode) ? " · " + s.kode : ""} · ${s.judul || ""}${has(s.alasan) ? " — " + s.alasan : ""}`) +
        `<h3>${esc(s.judul)}</h3>` +
        (has(s.alasan) ? `<p>${esc(s.alasan)}</p>` : "") +
      `</article>`).join("") + `</div>` : "") +
    bridge("Keputusan desain pada alur skenario utama", SK.alasanAlur));

  /* Test */
  const T = C.test || {};
  const angka = (T.angka || []).filter(a => has(a.nilai));
  const peserta = (T.peserta || []).filter(p => has(p.kode) || has(p.profil));
  const skenarioUt = (T.skenario || []).filter(s => has(s.tugas));
  const revisi = (T.revisi || []).filter(r => has(r.aspek));
  const tabel = (T.tabel || []).filter(r => has(r.aspek));
  const sus = T.sus || {};
  fill("test", T.intro,
    (has(T.metode) ? sub("Metode & pencatatan hasil") + `<div class="prose"><p>${esc(T.metode)}</p></div>` : "") +
    (angka.length ? `<div class="stats">` + angka.map(a => `<div><strong>${esc(a.nilai)}</strong><span>${esc(a.label)}</span></div>`).join("") + `</div>` : "") +
    (has(sus.skor) ? `<div class="sus-box"><div class="sus-score">${esc(sus.skor)}</div><div class="sus-info"><strong>System Usability Scale (SUS)${has(sus.interpretasi) ? ` · ${esc(sus.interpretasi)}` : ""}</strong>${has(sus.catatan) ? `<p>${esc(sus.catatan)}</p>` : ""}</div></div>` : "") +
    (peserta.length ? sub("Peserta pengujian (identitas disamarkan)") + `<ul class="rows">` + peserta.map(p =>
      `<li><b>${esc(p.kode)}</b><span>${esc(p.profil)}</span></li>`).join("") + `</ul>` : "") +
    (skenarioUt.length ? sub("Hasil skenario tugas") + `<div class="table-wrap"><table><thead><tr><th>Skenario tugas</th><th>Hasil</th><th>Kesulitan pengguna</th><th>Masukan</th></tr></thead><tbody>` +
      skenarioUt.map(s => `<tr><td>${esc(s.tugas)}</td><td>${esc(s.hasil)}</td><td>${esc(s.kesulitan)}</td><td>${esc(s.masukan)}</td></tr>`).join("") +
      `</tbody></table></div>` : "") +
    (revisi.length ? sub("Perbandingan desain sebelum & sesudah revisi") + `<div class="revisi-list">` + revisi.map(r =>
      `<article class="revisi-card">` +
        `<div class="revisi-head"><h3>${esc(r.aspek)}</h3>${has(r.status) ? `<span class="${badgeClass(r.status)}">${esc(r.status)}</span>` : ""}</div>` +
        (has(r.temuan) ? `<p class="revisi-temuan">${esc(r.temuan)}</p>` : "") +
        `<div class="revisi-pair">` +
          `<div class="revisi-col"><span class="revisi-tag">Sebelum revisi</span>${figBtn(r.sebelumImg, `${r.aspek} · Sebelum revisi — ${r.sebelum || ""}`)}${has(r.sebelum) ? `<p>${esc(r.sebelum)}</p>` : ""}</div>` +
          `<div class="revisi-col after"><span class="revisi-tag">Sesudah revisi / Usulan</span>${figBtn(r.sesudahImg, `${r.aspek} · Sesudah revisi — ${r.sesudah || ""}`)}${has(r.sesudah) ? `<p>${esc(r.sesudah)}</p>` : ""}</div>` +
        `</div>` +
      `</article>`).join("") + `</div>` : "") +
    (tabel.length ? `<div class="table-wrap"><table><thead><tr><th>Aspek</th><th>Sebelum revisi</th><th>Sesudah revisi</th><th>Status</th></tr></thead><tbody>` +
      tabel.map(r => `<tr><td>${esc(r.aspek)}</td><td>${esc(r.sebelum)}</td><td>${esc(r.sesudah)}</td><td>${has(r.status) ? `<span class="${badgeClass(r.status)}">${esc(r.status)}</span>` : ""}</td></tr>`).join("") +
      `</tbody></table></div>` : "") +
    bridge("Menuju Refleksi & Hasil Akhir", T.kaitan));

  /* Refleksi */
  const R = C.refleksi || {};
  const ch = R.perubahan || {};
  const tautan = (R.tautan || []).filter(t => has(t.href));
  fill("refleksi", R.intro,
    cards(R.hasil) +
    ((has(ch.judul) || has(ch.sebelum) || has(ch.sesudah))
      ? sub("Contoh keputusan desain yang berubah") +
        `<div class="change-box"><h3>${esc(ch.judul || "Perubahan berdasarkan temuan riset & pengujian")}</h3>` +
        (has(ch.temuan) ? `<p>${esc(ch.temuan)}</p>` : "") +
        `<div class="revisi-pair">` +
          `<div class="revisi-col"><span class="revisi-tag">Keputusan awal</span><p>${esc(ch.sebelum || "")}</p></div>` +
          `<div class="revisi-col after"><span class="revisi-tag">Keputusan setelah temuan</span><p>${esc(ch.sesudah || "")}</p></div>` +
        `</div></div>`
      : "") +
    (has(R.lanjutan) ? sub("Pengembangan lanjutan") + `<div class="prose"><p>${esc(R.lanjutan)}</p></div>` : "") +
    (tautan.length ? `<div class="links">` + tautan.map((t,i) =>
      `<a class="btn ${i === 0 ? "btn-primary" : "btn-line"}" href="${esc(t.href)}" target="_blank" rel="noopener">${esc(t.label || "Buka")}</a>`).join("") + `</div>` : ""));

  /* Klik gambar → perbesar */
  document.addEventListener("click", e => {
    const b = e.target.closest(".fig-btn");
    if (b && window.openLightbox) openLightbox([{ src:b.dataset.src, cap:b.dataset.cap }], 0);
  });
})();
