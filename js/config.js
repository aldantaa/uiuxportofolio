/* Pengaturan dasar portofolio. Isi riset dan layar ada di content.js. */
const NAME = "Wildhan Ananta";
const FILE_KEY = "EwxnmXCtf9M5hq479pUDhU";
const FILE_NAME = "wildhan-ananta";

/* Alur prototype. node = ID layar awal, format "80:152". */
const FLOWS = [
  { id:"login",   title:"Dari awal: login",   desc:"Registrasi, login, lalu pilih akses",     node:"80:152" },
  { id:"pemilik", title:"Alur pemilik usaha", desc:"PIN pemilik, dasbor, laporan, dana toko", node:"80:222" },
  { id:"kasir",   title:"Alur kasir",         desc:"Masuk dengan PIN, lalu catat penjualan",  node:"80:274" }
];

/* Kontak. Isi href yang Anda punya, kosongkan sisanya. Bagian Kontak muncul jika ada isinya. */
const CONTACT = [
  { label:"Email",     href:"" },   // contoh: "mailto:nama@email.com"
  { label:"LinkedIn",  href:"" },   // contoh: "https://linkedin.com/in/nama"
  { label:"Instagram", href:"" },
  { label:"Behance",   href:"" },
  { label:"GitHub",    href:"" }
];
