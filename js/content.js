/* =====================================================================
   ISI STUDI KASUS
   Bagian yang masih kosong ("" atau []) otomatis disembunyikan dari halaman.
   Isi hanya data yang benar-benar Anda miliki. Panduan lengkap: ISI-DATA.md
   ===================================================================== */

const CONTENT = {

  /* ---------- Profil proyek ---------- */
  profil: [
    { label:"Nama",             nilai:"" },
    { label:"NIM / Prodi",      nilai:"" },
    { label:"Mata kuliah",      nilai:"" },
    { label:"Dosen pengampu",   nilai:"" },
    { label:"Judul proyek",     nilai:"" },
    { label:"Tahun",            nilai:"" }
  ],

  /* ---------- Empathize ---------- */
  empathize: {
    intro: "",   // 1-2 kalimat: cara Anda memahami pengguna (wawancara, observasi, survei)
    narasumber: [
      // { nama:"", usaha:"", lokasi:"" },
    ],
    temuan: [
      // { judul:"", isi:"" },
    ],
    gambar: [
      // { src:"images/empathize-observasi.png", cap:"Gambar 2.1 · Papan observasi wawancara" },
    ]
  },

  /* ---------- Define ---------- */
  define: {
    intro: "",
    gambar: [
      // { src:"images/define-affinity.png",    cap:"Gambar 3.1 · Affinity diagram" },
      // { src:"images/define-kompetitor.png",  cap:"Gambar 3.2 · Analisis kompetitor" },
      // { src:"images/define-persona.png",     cap:"Gambar 3.3 · Persona" },
    ],
    problem: "",   // satu paragraf rumusan masalah
    hmw: [
      // { kode:"HMW 1", isi:"Bagaimana kami ..." },
    ]
  },

  /* ---------- Ideate ---------- */
  ideate: {
    intro: "",
    gambar: [
      // { src:"images/ideate-brainstorm.png",   cap:"Gambar 4.1 · Brainstorming" },
      // { src:"images/ideate-prioritas.png",    cap:"Gambar 4.2 · Matriks prioritas" },
    ],
    prioritas: [
      // { level:"Dampak tinggi", judul:"", isi:"" },
    ]
  },

  /* ---------- Test ---------- */
  test: {
    intro: "",   // siapa yang menguji, berapa orang, bagaimana caranya
    angka: [
      // { nilai:"5", label:"Penguji" },
    ],
    tabel: [
      // { aspek:"", sebelum:"", sesudah:"", status:"Sudah direvisi" },
    ]
  },

  /* ---------- Refleksi ---------- */
  refleksi: {
    hasil: [
      // { judul:"", isi:"" },
    ],
    lanjutan: "",   // rencana pengembangan berikutnya
    tautan: [
      // { label:"Prototype Figma", href:"https://www.figma.com/..." },
    ]
  }
};

/* =====================================================================
   GALERI LAYAR
   Taruh gambar di images/screens/ dengan nama sesuai kode, mis. 01.02.png
   Hanya layar yang gambarnya ditemukan yang tampil. Format: [kode, judul, deskripsi (opsional)]
   Tambahkan baris baru untuk layar lainnya.
   ===================================================================== */

const SCREEN_EXT = "png";   // ganti ke "jpg" atau "webp" jika Anda mengekspor format itu

const GRUP = {
  "01":"Akun & PIN", "02":"Akun & PIN", "03":"Akun & PIN",
  "04":"Laporan",
  "05":"Uang toko & pribadi", "06":"Uang toko & pribadi",
  "07":"Pengaturan & kasir", "08":"Pengaturan & kasir", "09":"Pengaturan & kasir",
  "10":"Transaksi & riwayat", "11":"Transaksi & riwayat", "12":"Transaksi & riwayat"
};

const SCREENS = [
  ["01.01","Registrasi akun toko"],
  ["01.02","Login akun toko"],
  ["02.01","Pemilihan akses"],
  ["02.02","PIN pemilik"],
  ["03.01","Masuk kasir dengan PIN"],
  ["04.01","Dasbor pemilik"],
  ["04.02","Laba bulan ini"],
  ["04.03","Laba minggu ini"],
  ["04.04","Laba hari ini"],
  ["04.05","Laba, variasi kontrol"],
  ["04.06","Pilihan jenis laporan"],
  ["04.07","Keuangan bulanan"],
  ["04.08","Keuangan tahunan"],
  ["05.01","Dana Toko"],
  ["05.02","Kategori lainnya"],
  ["05.03","Aksi riwayat Dana Toko"],
  ["05.04","Edit Dana Toko"],
  ["05.05","Hapus Dana Toko"],
  ["06.01","Pencatatan uang pribadi"],
  ["06.02","Riwayat uang pribadi"],
  ["06.03","Edit uang pribadi"],
  ["06.04","Hapus uang pribadi"],
  ["07.01","Pengaturan toko"],
  ["07.02","Profil toko dan password"],
  ["08.01","Daftar kasir"],
  ["08.02","Tambah kasir"],
  ["08.03","Edit kasir"],
  ["08.04","Konfirmasi nonaktifkan"],
  ["09.01","Ganti kasir aktif"],
  ["10.01","Kasir tunai"],
  ["10.02","Tambah barang manual"],
  ["10.03","Edit barang"],
  ["10.04","Hapus barang"],
  ["10.05","Kasir QRIS"],
  ["10.06","Kasir transfer"],
  ["11.01","Riwayat hari ini"],
  ["11.02","Riwayat kemarin"]
  /* Layar setelah 11.02 belum terdaftar di sini. Tambahkan sesuai file Figma Anda. */
];
