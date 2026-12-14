/* =====================================================================
   ISI STUDI KASUS
   Bagian yang masih kosong ("" atau []) otomatis disembunyikan dari halaman.
   Isi dengan data dan dokumentasi asli dari kelompok Anda.
   ===================================================================== */

const CONTENT = {

  /* ---------- 1. Profil proyek ---------- */
  profil: {
    intro: "", // 2-3 kalimat: produk/fitur yang dirancang, pengguna sasaran, masalah awal, dan tujuan perancangan
    fakta: [
      { label:"Judul proyek",   nilai:"" },
      { label:"Nama & NIM",     nilai:"" },
      { label:"Kelas / Prodi",  nilai:"" }, // mis. "... / Teknologi Rekayasa Perangkat Lunak"
      { label:"Mata kuliah",    nilai:"" }, // Perancangan UI UX
      { label:"Dosen pengampu", nilai:"" }, // Rahmania Kumalasari, S.Kom., M.Kom.
      { label:"Tahun",          nilai:"" }
    ],
    anggota: [
      // { nama:"", nim:"", peran:"", kontribusi:"" },
    ]
  },

  /* ---------- 2. Empathize ---------- */
  empathize: {
    intro: "",   // 1-2 kalimat: siapa yang dilibatkan dan gambaran umum fase empati
    metode: "",  // metode yang digunakan selama praktikum (wawancara, observasi, survei)
    narasumber: [
      // Samarkan identitas pribadi! Gunakan inisial/kode, mis. "Narasumber A"
      // { nama:"Narasumber A", usaha:"Pemilik toko kelontong", lokasi:"Madiun" },
    ],
    ringkasan: [
      // Bukti ringkasan wawancara atau catatan observasi
      // { sumber:"Wawancara Narasumber A", catatan:"" },
    ],
    temuan: [
      // { judul:"", isi:"" },
    ],
    gambar: [
      // { src:"images/empathize-observasi.png", cap:"Gambar 2.1 · Catatan observasi / ringkasan wawancara" },
    ],
    kaitan: ""   // Temuan apa saja yang dipakai sebagai dasar perumusan masalah di fase Define
  },

  /* ---------- 3. Define ---------- */
  define: {
    intro: "",   // cara mengolah temuan riset menjadi masalah utama
    gambar: [
      // { src:"images/define-affinity.png",   cap:"Gambar 3.1 · Affinity mapping" },
      // { src:"images/define-persona.png",    cap:"Gambar 3.2 · User persona" },
      // { src:"images/define-cjm.png",        cap:"Gambar 3.3 · Customer journey map" },
      // { src:"images/define-kompetitor.png", cap:"Gambar 3.4 · Competitor analysis" },
    ],
    prioritasMasalah: [
      // Masalah pengguna yang diprioritaskan dan alasan pemilihannya
      // { judul:"", alasan:"" },
    ],
    problem: "", // Rumusan masalah (Problem Statement)
    hmw: [
      // { kode:"HMW 1", isi:"Bagaimana kami ..." },
    ],
    kaitan: ""   // Bagaimana rumusan masalah & HMW mengarahkan pencarian solusi di fase Ideate
  },

  /* ---------- 4. Ideate ---------- */
  ideate: {
    intro: "",   // uraian proses menghasilkan ide (HMW, brainstorming, sketsa) hingga memilih ide (dot voting)
    gambar: [
      // { src:"images/ideate-brainstorm.png", cap:"Gambar 4.1 · Brainstorming & HMW" },
      // { src:"images/ideate-sketsa.png",     cap:"Gambar 4.2 · Sketsa desain" },
      // { src:"images/ideate-dotvoting.png",  cap:"Gambar 4.3 · Hasil dot voting" },
    ],
    prioritas: [
      // { level:"Prioritas utama · 8 suara", judul:"", isi:"", kaitanMasalah:"Menjawab HMW ..." },
    ],
    kaitan: ""   // Alasan pemilihan ide berdasarkan diskusi kelompok & pengaruhnya ke desain Prototype
  },

  /* ---------- 5. Prototype (artefak tambahan & skenario utama) ---------- */
  prototype: {
    artefak: [
      // Diagram User Flow dan Information Architecture (jika ada gambarnya)
      // { src:"images/proto-userflow.png", cap:"Gambar 5.1 · User Flow utama aplikasi" },
      // { src:"images/proto-ia.png",       cap:"Gambar 5.2 · Information Architecture" },
    ]
  },

  skenario: {
    intro: "",      // Pilih satu skenario utama (mis. "Kasir mencatat transaksi tunai hingga tutup kasir")
    langkah: [
      // Urutan layar yang menyelesaikan skenario utama
      // { kode:"03.01", judul:"Masuk kasir dengan PIN", src:"images/screens/03.01.png", alasan:"..." },
    ],
    alasanAlur: ""  // Penjelasan alasan keputusan desain yang memengaruhi alur skenario tersebut
  },

  /* ---------- 6. Test ---------- */
  test: {
    intro: "",   // gambaran umum pelaksanaan usability testing
    metode: "",  // skenario tugas yang diberikan dan cara mencatat hasil pengujian
    angka: [
      // { nilai:"5", label:"Peserta uji" },
      // { nilai:"92%", label:"Tingkat keberhasilan tugas" },
    ],
    sus: {
      skor: "",         // mis. "78,5" (kosongkan jika tidak memakai SUS)
      interpretasi: "", // mis. "Good / Acceptable"
      catatan: ""
    },
    peserta: [
      // Samarkan identitas pribadi!
      // { kode:"Peserta 1", profil:"Kasir toko kelontong, usia 22 tahun, terbiasa pakai smartphone" },
    ],
    skenario: [
      // { tugas:"", hasil:"Berhasil / Dengan bantuan", kesulitan:"", masukan:"" },
    ],
    revisi: [
      // Perbandingan sebelum & sesudah revisi (isi status: "Sudah direvisi" atau "Usulan perbaikan")
      // {
      //   aspek:"",
      //   temuan:"",
      //   sebelumImg:"images/test-sebelum-1.png",
      //   sebelum:"",
      //   sesudahImg:"images/test-sesudah-1.png",
      //   sesudah:"",
      //   status:"Sudah direvisi"
      // },
    ],
    tabel: [
      // Opsi tabel ringkas jika tidak memakai gambar before-after
      // { aspek:"", sebelum:"", sesudah:"", status:"Sudah direvisi" },
    ],
    kaitan: ""   // Bagaimana hasil Test menjadi bahan refleksi akhir
  },

  /* ---------- 7. Refleksi dan hasil akhir ---------- */
  refleksi: {
    intro: "",   // ringkasan hasil rancangan secara keseluruhan
    hasil: [
      // { judul:"Hasil rancangan", isi:"" },
      // { judul:"Pelajaran yang diperoleh", isi:"" },
    ],
    perubahan: {
      // Wajib: satu contoh keputusan desain yang berubah setelah temuan riset atau pengujian
      judul: "",
      temuan: "",
      sebelum: "",
      sesudah: ""
    },
    lanjutan: "", // aspek desain yang masih dapat dikembangkan ke depannya
    tautan: [
      // { label:"Prototype Figma", href:"https://www.figma.com/..." },
    ]
  }
};

/* =====================================================================
   GALERI LAYAR HIGH-FIDELITY
   Ekspor layar dari Figma lalu taruh di folder images/screens/ dengan
   nama sesuai kode, mis. 01.01.png, 01.02.png, dst.
   Hanya layar yang gambarnya ditemukan yang tampil di halaman.
   ===================================================================== */

const SCREEN_EXT = "png";   // ganti ke "jpg" atau "webp" jika mengekspor format lain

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
  ["11.02","Riwayat kemarin"],
  ["11.03","Riwayat pilih tanggal"],
  ["11.04","Riwayat tanggal terpilih"],
  ["12.01","Tutup kasir"],
  ["12.02","Konfirmasi tutup kasir"],
  ["12.03","Berhasil tutup kasir"]
];
