/* Isian dasar halaman: nama, warna, kontak, menu navigasi, dan selang-seling warna latar. */
const $ = id => document.getElementById(id);

$("me-name").textContent = NAME;
$("copy").textContent = "© " + new Date().getFullYear() + " " + NAME;

/* Warna */
const COLORS = [
  ["Primary","#FFBF00","#102649"],["Secondary","#F2CF7E","#102649"],["Highlight","#FFE642","#102649"],["Accent","#FF7900","#102649"],
  ["Ink","#102649","#FFFFFF"],["Muted","#667085","#FFFFFF"],["Line","#E4E7EC","#102649"],["Canvas","#F8F9FB","#102649"]
];
$("swatches").innerHTML = COLORS.map(([n,h,t]) =>
  `<div class="sw" style="background:${h};color:${t}"><b>${n}</b>${h}</div>`).join("");

/* Kontak */
const activeLinks = CONTACT.filter(c => c.href);
if (activeLinks.length){
  $("links").innerHTML = activeLinks.map((c, i) =>
    `<a class="btn ${i === 0 ? "btn-primary" : "btn-line"}" href="${c.href}" target="_blank" rel="noopener">${c.label}</a>`).join("");
  $("kontak").hidden = false;
}

/* Menu navigasi dibuat dari bagian yang tampil; latar bagian berselang-seling putih/abu. */
function stripe(){
  let tint = false;
  document.querySelectorAll("main > section.block").forEach(s => {
    if (s.hidden) return;
    if (s.classList.contains("proto")) { tint = false; return; }
    s.classList.toggle("tint", tint);
    tint = !tint;
  });
}
function buildNav(){
  const nav = $("nav");
  nav.innerHTML = "";
  document.querySelectorAll("section[data-nav]").forEach(s => {
    if (s.hidden) return;
    const a = document.createElement("a");
    a.href = "#" + s.id; a.textContent = s.dataset.nav;
    nav.appendChild(a);
  });
  stripe();
}
buildNav();
