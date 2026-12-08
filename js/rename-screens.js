/* Mengganti nama file hasil ekspor Figma menjadi kode layar saja.
   Contoh: "Prototipe · 01.02 · Login Akun Toko.png"  →  "01.02.png"
   Cara pakai (butuh Node.js), dari folder utama proyek:
       node tools/rename-screens.js
*/
const fs = require("fs");
const path = require("path");
const dir = path.join(__dirname, "..", "images", "screens");
let n = 0;
for (const f of fs.readdirSync(dir)) {
  const m = f.match(/(\d{2}\.\d{2}).*\.(png|jpe?g|webp)$/i);
  if (!m) continue;
  const to = `${m[1]}.${m[2].toLowerCase()}`;
  if (to !== f) { fs.renameSync(path.join(dir, f), path.join(dir, to)); console.log(f, "→", to); n++; }
}
console.log(n ? `${n} file diganti namanya.` : "Tidak ada file yang perlu diganti.");
