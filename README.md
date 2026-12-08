# Portofolio · Studi kasus Cashieryn

Website portofolio satu halaman (HTML statis, tanpa build step) untuk studi kasus Cashieryn,
lengkap dengan prototype Figma yang bisa dicoba.

## Yang perlu Anda isi
Semua pengaturan (nama, kontak, alur, galeri) ada di satu file: `js/config.js`.
Teks halaman ada di `index.html`, tampilan di `css/style.css`, logika di `js/main.js`.

1. **Nama:** `NAME` (sekarang "Wildhan Ananta", diambil dari nama file Figma. Ganti jika berbeda).
2. **Kontak:** isi `href` pada `CONTACT`. Bagian Kontak baru muncul jika ada yang diisi.
3. **Cuplikan layar (opsional):** ekspor layar dari Figma (pilih frame, panel Export, PNG 2x),
   simpan di folder `images/` dengan nama seperti pada `GALLERY` (mis. `01-login.png`).
   Bagian "Cuplikan layar" muncul otomatis jika ada gambar yang ditemukan.
4. **Teks:** isi bagian Latar, Peran, dan Keputusan rancangan adalah draf berdasarkan nama-nama layar di file.
   Sesuaikan dengan cerita proyek Anda yang sebenarnya (riset, tantangan, hasil, tanggal, peran).

## Prototype
Di Figma, atur Share ke **Anyone with the link → can view**, kalau tidak embed tidak akan tampil.
Alur diatur lewat `FLOWS` di `js/config.js` (`node` = ID layar awal, format `80:152`).

## Deploy ke Vercel
Dashboard: push ke GitHub, lalu Add New → Project → Import. Framework Preset **Other**, kosongkan
Build Command dan Output Directory, Deploy.

CLI:
```bash
npm i -g vercel
vercel --prod
```
