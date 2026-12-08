/* Wireframe low-fidelity & "Ide yang diwujudkan" dari Kelompok 1.
   Menampilkan 42 layar individual, 6 papan alur lengkap, dan kartu ide yang diwujudkan. */
(function(){
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

  const root = $("wireframe");
  if (!root) return;

  const FLOWS_WF = [
    {
      id: "akun",
      label: "Akun Toko",
      title: "01 · Akun Toko & Akses",
      desc: "Registrasi akun toko, login pemilik dengan password, dan pemilihan akses peran menggunakan PIN.",
      board: "images/wireframes/flows/flow-01-akun-toko.png",
      screens: [
        { img: "01-01", title: "Registrasi Akun Toko", note: "Buat akun toko untuk Pemilik dan Kasir agar akses terpisah dan tercatat." },
        { img: "01-02", title: "Login Akun Toko", note: "Pemilik masuk menggunakan password akun toko, lalu mengelola Kasir dan PIN mereka." },
        { img: "01-03", title: "Masuk dengan PIN", note: "Terapkan hak akses terpisah menggunakan PIN/Password antara Pemilik Usaha dan Kasir. (Zidni Fahma)" }
      ]
    },
    {
      id: "kasir",
      label: "Alur Kasir",
      title: "02 · Alur Kasir & Tutup Kasir",
      desc: "Masuk kasir dengan PIN, transaksi tunai/QRIS/transfer, kelola barang keranjang, riwayat kas per sesi/tanggal, hingga tutup kasir.",
      board: "images/wireframes/flows/flow-02-alur-kasir.png",
      screens: [
        { img: "02-01", title: "Masuk dengan PIN (Kasir)", note: "Terapkan hak akses terpisah menggunakan PIN/Password antara Pemilik Usaha dan Kasir. (Zidni Fahma)" },
        { img: "02-02", title: "Kasir & Kembalian", note: "Kalkulator kembalian otomatis (Zaki Mirza) & pemotongan stok real-time saat transaksi disimpan (Wildhan)." },
        { img: "02-03", title: "Kasir – QRIS", note: "Pembayaran QRIS dalam pola layar kasir yang seragam." },
        { img: "02-04", title: "Kasir – Transfer", note: "Pembayaran transfer bank dalam pola layar kasir yang seragam." },
        { img: "02-05", title: "Tambah Barang Manual", note: "Masukkan barang yang belum terdaftar di katalog." },
        { img: "02-06", title: "Edit Barang", note: "Ubah harga, jumlah, atau catatan barang di keranjang." },
        { img: "02-07", title: "Hapus Barang", note: "Konfirmasi penghapusan barang dengan pratinjau total baru." },
        { img: "02-08", title: "Riwayat Kas per Sesi", note: "Simpan riwayat penerimaan uang tunai dan non-tunai secara rinci per sesi kasir. (Zaki Mirza)" },
        { img: "02-09", title: "Riwayat Kas – Kemarin", note: "Lihat rincian transaksi dan total penerimaan sesi hari sebelumnya." },
        { img: "02-10", title: "Riwayat Kas – Pilih Tanggal", note: "Pemilih tanggal kalender untuk menelusuri riwayat kas." },
        { img: "02-11", title: "Riwayat Kas – Tanggal Terpilih", note: "Menampilkan rekap sesi pada tanggal yang dipilih." },
        { img: "02-12", title: "Tutup Kasir", note: "Rekapitulasi selisih harian transparan (Wildhan) & indikator peringatan ketidaksesuaian nominal digital vs fisik (Galang Surya)." },
        { img: "02-13", title: "Tutup Kasir – Konfirmasi", note: "Konfirmasi akhir sebelum menutup sesi kasir beserta catatan selisih." },
        { img: "02-14", title: "Tutup Kasir – Berhasil", note: "Ringkasan penutupan sesi tersimpan dan siap untuk sesi berikutnya." }
      ]
    },
    {
      id: "dasbor",
      label: "Dasbor Pemilik",
      title: "03 · Dasbor Pemilik",
      desc: "Masuk dengan PIN Pemilik menuju dasbor terintegrasi berisi omzet hari ini, pengeluaran, sisa stok hampir habis, dan grafik 7 hari.",
      board: "images/wireframes/flows/flow-03-dasbor-pemilik.png",
      screens: [
        { img: "03-01", title: "Masuk dengan PIN (Pemilik)", note: "Terapkan hak akses terpisah menggunakan PIN/Password antara Pemilik Usaha dan Kasir. (Zidni Fahma)" },
        { img: "03-02", title: "Dasbor Pemilik Terintegrasi", note: "Dasbor Pemilik menampilkan ringkasan usaha dan akses Kelola Kasir." }
      ]
    },
    {
      id: "laporan",
      label: "Laporan",
      title: "04 · Laporan Laba & Keuangan",
      desc: "Laporan laba kotor dan bersih otomatis per hari, minggu, dan bulan, serta laporan keuangan bulanan dan tahunan ringkas.",
      board: "images/wireframes/flows/flow-04-laporan.png",
      screens: [
        { img: "04-01", title: "Laporan Laba (Bulan Ini)", note: "Laporan laba kotor & bersih otomatis dari selisih modal dan harga jual. (Zaki Mirza)" },
        { img: "04-02", title: "Laporan Laba (Minggu Ini)", note: "Filter tab periode mingguan yang konsisten." },
        { img: "04-03", title: "Laporan Laba (Hari Ini)", note: "Filter tab periode harian beserta tabel laba per barang." },
        { img: "04-04", title: "Laporan Laba (Variasi Kontrol)", note: "Eksplorasi variasi kontrol tab dan tata letak ringkasan." },
        { img: "04-05", title: "Laporan Laba (Ringkasan Keuangan)", note: "Transisi judul menuju tampilan laporan keuangan." },
        { img: "04-06", title: "Laporan Keuangan (Tahunan)", note: "Laporan keuangan tahunan ringkas tanpa keahlian akuntansi. (Zaki Mirza)" },
        { img: "04-07", title: "Laporan Keuangan (Bulanan)", note: "Ringkasan uang masuk, keluar, sisa untung, dan grafik 6 bulan terakhir." }
      ]
    },
    {
      id: "dana",
      label: "Dana & Pribadi",
      title: "05 · Dana Operasional & Uang Pribadi",
      desc: "Pencatatan dana operasional toko yang terpisah dari uang pribadi pemilik beserta riwayat, edit, dan konfirmasi hapus.",
      board: "images/wireframes/flows/flow-05-dana-pribadi.png",
      screens: [
        { img: "05-01", title: "Dana Operasional", note: "Pencatatan dana operasional toko terpisah dari uang pribadi pemilik. (Zidni Fahma)" },
        { img: "05-02", title: "State: Pilihan Lainnya", note: "Kategori pengeluaran tambahan (Tambah / Minus)." },
        { img: "05-03", title: "State: Riwayat (Hapus & Edit)", note: "Aksi cepat edit dan hapus pada catatan terbaru." },
        { img: "05-04", title: "State: Edit Dana Toko", note: "Ubah kategori dan nominal pencatatan Dana Toko." },
        { img: "05-05", title: "State: Hapus Dana Toko", note: "Konfirmasi sebelum menghapus catatan Dana Toko." },
        { img: "05-06", title: "State: Uang Pribadi", note: "Tab Uang Pribadi untuk tambah modal terpisah dari laporan toko." },
        { img: "05-07", title: "State: Riwayat Uang Pribadi", note: "Riwayat pencatatan uang pribadi dengan opsi Edit & Hapus." },
        { img: "05-08", title: "State: Edit Uang Pribadi", note: "Ubah nominal atau kategori catatan Uang Pribadi." },
        { img: "05-09", title: "State: Hapus Uang Pribadi", note: "Konfirmasi sebelum menghapus catatan Uang Pribadi." }
      ]
    },
    {
      id: "pengaturan",
      label: "Pengaturan & Kasir",
      title: "06 · Pengaturan Toko & Kelola Kasir",
      desc: "Profil toko, ubah password, ganti kasir aktif, daftar kasir, tambah/edit kasir, hingga konfirmasi nonaktifkan kasir.",
      board: "images/wireframes/flows/flow-06-pengaturan-kasir.png",
      screens: [
        { img: "06-01", title: "Pengaturan Toko", note: "Pusat pengaturan: profil toko, kelola kasir, keamanan, dan keluar akun toko." },
        { img: "06-02", title: "Profil Toko & Ubah Password", note: "Ubah data toko serta form ubah password dengan validasi konfirmasi." },
        { img: "06-03", title: "Ganti Kasir Aktif", note: "Pilih profil kasir lain dan verifikasi PIN untuk berpindah kasir aktif." },
        { img: "06-04", title: "Kelola Kasir", note: "Daftar kasir aktif dengan aksi Edit, Hapus, dan tombol Tambah Kasir." },
        { img: "06-05", title: "Tambah Kasir", note: "Form tambah kasir: nama, username, password, dan konfirmasi password." },
        { img: "06-06", title: "Edit Kasir", note: "Ubah data kasir; password opsional dan tersedia tombol Hapus Kasir." },
        { img: "06-07", title: "Konfirmasi Nonaktifkan", note: "Detail kasir dan jaminan bahwa riwayat transaksi tetap tersimpan." }
      ]
    }
  ];

  const IDEAS = [
    {
      author: "Zidni Fahma",
      title: "Hak akses terpisah (PIN & Password)",
      text: "Terapkan hak akses terpisah menggunakan PIN/Password antara Pemilik Usaha dan Kasir."
    },
    {
      author: "Zaki Mirza",
      title: "Antarmuka kasir & kembalian otomatis",
      text: "Gunakan tampilan antarmuka kasir yang sederhana dengan kalkulator kembalian otomatis."
    },
    {
      author: "Wildhan",
      title: "Pemotongan stok real-time",
      text: "Hubungkan pencatatan kasir otomatis dengan pemotongan stok barang real-time saat transaksi disimpan."
    },
    {
      author: "Zaki Mirza",
      title: "Riwayat kas per sesi",
      text: "Simpan riwayat penerimaan uang tunai dan non-tunai secara rinci per sesi kasir."
    },
    {
      author: "Wildhan & Galang Surya",
      title: "Rekap selisih & peringatan tutup kasir",
      text: "Tampilkan rekapitulasi selisih harian secara transparan sebelum penutupan kasir (Wildhan) serta indikator peringatan ketidaksesuaian nominal digital dan fisik (Galang Surya)."
    },
    {
      author: "Zaki Mirza",
      title: "Laba kotor & bersih otomatis",
      text: "Sajikan laporan laba kotor dan laba bersih otomatis berdasarkan selisih harga beli (modal) dan harga jual."
    },
    {
      author: "Zaki Mirza",
      title: "Laporan keuangan tanpa akuntansi",
      text: "Sediakan laporan keuangan tahunan dan bulanan ringkas yang mudah dipahami tanpa keahlian akuntansi."
    },
    {
      author: "Zidni Fahma",
      title: "Dana operasional vs uang pribadi",
      text: "Sediakan fitur pencatatan dana operasional toko yang terpisah dari uang pribadi pemilik/pengelola."
    }
  ];

  const ALL_SCREENS = FLOWS_WF.flatMap(f =>
    f.screens.map((s, idx) => ({
      flowId: f.id,
      flowLabel: f.label,
      code: `${f.id === "akun" ? "01" : f.id === "kasir" ? "02" : f.id === "dasbor" ? "03" : f.id === "laporan" ? "04" : f.id === "dana" ? "05" : "06"}.${String(idx + 1).padStart(2, "0")}`,
      title: s.title,
      note: s.note,
      src: `images/wireframes/screens/${s.img}.png`
    }))
  );

  const previewEl = $("wf-preview");
  const toggleBtn = $("wf-toggle");
  const collapseBtn = $("wf-collapse");
  const actionsNote = $("wf-actions-note");
  const drawerEl = $("wf-drawer");
  const modeBar = $("wf-modes");
  const filterBar = $("wf-filters");
  const gridEl = $("wf-grid");
  const boardsEl = $("wf-boards");
  const ideasEl = $("wf-ideas");

  let expanded = false;
  let mode = "screens"; // "screens" | "boards"
  let activeFlow = "all";

  /* Preview: 6 layar perwakilan (1 per alur) */
  const PREVIEW_CODES = ["01.01", "02.02", "03.02", "04.01", "05.01", "06.01"];
  const PREVIEW_SCREENS = PREVIEW_CODES
    .map(c => ALL_SCREENS.find(s => s.code === c))
    .filter(Boolean);

  if (previewEl) {
    previewEl.innerHTML = PREVIEW_SCREENS.map((s, i) =>
      `<button type="button" class="shot wf-shot" data-preview="${i}">` +
      `<img src="${esc(s.src)}" alt="${esc(s.code + " " + s.title)}" loading="lazy">` +
      `<b>${esc(s.title)}</b>` +
      `<small>${esc(s.flowLabel)}</small>` +
      `</button>`
    ).join("");

    previewEl.addEventListener("click", e => {
      const b = e.target.closest("[data-preview]"); if (!b || !window.openLightbox) return;
      window.openLightbox(
        PREVIEW_SCREENS.map(v => ({
          src: v.src,
          cap: `${v.code} · ${v.title} (${v.flowLabel})` + (v.note ? ` — ${v.note}` : "")
        })),
        +b.dataset.preview
      );
    });
  }

  function setExpanded(next){
    expanded = next;
    if (drawerEl) drawerEl.hidden = !expanded;
    if (previewEl) previewEl.hidden = expanded;
    if (actionsNote) actionsNote.hidden = expanded;
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-expanded", String(expanded));
      toggleBtn.textContent = expanded ? "Sembunyikan wireframe" : `Lihat semua wireframe (${ALL_SCREENS.length} layar)`;
      toggleBtn.classList.toggle("btn-primary", !expanded);
      toggleBtn.classList.toggle("btn-line", expanded);
    }
  }

  if (toggleBtn) toggleBtn.addEventListener("click", () => setExpanded(!expanded));
  if (collapseBtn) collapseBtn.addEventListener("click", () => {
    setExpanded(false);
    root.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* Render mode switcher */
  modeBar.innerHTML =
    `<button type="button" data-mode="screens" aria-pressed="true">Layar individual (${ALL_SCREENS.length})</button>` +
    `<button type="button" data-mode="boards" aria-pressed="false">Papan alur (${FLOWS_WF.length})</button>`;

  /* Render flow filter pills */
  filterBar.innerHTML =
    `<button type="button" data-flow="all" aria-pressed="true">Semua (${ALL_SCREENS.length})</button>` +
    FLOWS_WF.map(f =>
      `<button type="button" data-flow="${esc(f.id)}" aria-pressed="false">${esc(f.label)} (${f.screens.length})</button>`
    ).join("");

  /* Render individual screens grid */
  gridEl.innerHTML = ALL_SCREENS.map((s, i) =>
    `<button type="button" class="shot wf-shot" data-i="${i}" data-flow="${esc(s.flowId)}">` +
    `<img src="${esc(s.src)}" alt="${esc(s.code + " " + s.title)}" loading="lazy">` +
    `<b>${esc(s.code)} · ${esc(s.title)}</b>` +
    `<small>${esc(s.flowLabel)}</small>` +
    `</button>`
  ).join("");

  /* Render horizontal flow boards */
  boardsEl.innerHTML = FLOWS_WF.map((f, i) =>
    `<article class="wf-board">` +
      `<div class="wf-board-head">` +
        `<div>` +
          `<h3>${esc(f.title)}</h3>` +
          `<p>${esc(f.desc)}</p>` +
        `</div>` +
        `<div class="wf-board-meta">` +
          `<span class="wf-count">${f.screens.length} layar</span>` +
          `<button type="button" class="btn btn-line wf-zoom" data-board="${i}">Perbesar alur</button>` +
        `</div>` +
      `</div>` +
      `<div class="wf-strip" tabindex="0" aria-label="${esc(f.title)} — geser horizontal untuk melihat seluruh layar">` +
        `<img src="${esc(f.board)}" alt="Papan alur wireframe ${esc(f.title)}" loading="lazy">` +
      `</div>` +
      `<p class="wf-hint">Geser ke samping untuk menelusuri alur, atau klik “Perbesar alur”.</p>` +
    `</article>`
  ).join("");

  /* Render "Ide yang diwujudkan" cards */
  if (ideasEl) {
    ideasEl.innerHTML = IDEAS.map(item =>
      `<article class="idea-card">` +
        `<div class="idea-top">` +
          `<span class="idea-tag">Ide yang diwujudkan</span>` +
          `<span class="idea-author">${esc(item.author)}</span>` +
        `</div>` +
        `<h3>${esc(item.title)}</h3>` +
        `<p>${esc(item.text)}</p>` +
      `</article>`
    ).join("");
  }

  function applyView(){
    const isScreens = mode === "screens";
    filterBar.hidden = !isScreens;
    gridEl.hidden = !isScreens;
    boardsEl.hidden = isScreens;
    if (isScreens) {
      gridEl.querySelectorAll(".wf-shot").forEach(el => {
        el.hidden = !(activeFlow === "all" || el.dataset.flow === activeFlow);
      });
    }
  }

  modeBar.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    mode = b.dataset.mode;
    modeBar.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
    applyView();
  });

  filterBar.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    activeFlow = b.dataset.flow;
    filterBar.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
    applyView();
  });

  gridEl.addEventListener("click", e => {
    const b = e.target.closest(".wf-shot"); if (!b || !window.openLightbox) return;
    const vis = ALL_SCREENS.filter(s => activeFlow === "all" || s.flowId === activeFlow);
    const cur = ALL_SCREENS[+b.dataset.i];
    window.openLightbox(
      vis.map(v => ({
        src: v.src,
        cap: `${v.code} · ${v.title} (${v.flowLabel})` + (v.note ? ` — ${v.note}` : "")
      })),
      vis.indexOf(cur)
    );
  });

  boardsEl.addEventListener("click", e => {
    const btn = e.target.closest(".wf-zoom");
    const stripImg = e.target.closest(".wf-strip img");
    if (!window.openLightbox) return;
    let idx = -1;
    if (btn) idx = +btn.dataset.board;
    else if (stripImg) {
      const board = stripImg.closest(".wf-board");
      const z = board && board.querySelector(".wf-zoom");
      if (z) idx = +z.dataset.board;
    }
    if (idx < 0) return;
    window.openLightbox(
      FLOWS_WF.map(f => ({ src: f.board, cap: `${f.title} (${f.screens.length} layar) — ${f.desc}` })),
      idx
    );
  });

  applyView();
  setExpanded(false);
})();
