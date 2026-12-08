/* Prototype Figma: dimuat setelah tombol "Jalankan prototype" diklik. Pengaturan alur ada di config.js. */
(function(){
  const $ = id => document.getElementById(id);

  function protoUrl(f){
    const p = new URLSearchParams({
      "node-id": f.node.replace(":", "-"),
      "starting-point-node-id": f.node,
      "scaling":"scale-down", "content-scaling":"fixed", "hide-ui":"1"
    });
    return `https://www.figma.com/proto/${FILE_KEY}/${FILE_NAME}?${p}`;
  }
  const embedUrl = f => "https://www.figma.com/embed?embed_host=share&url=" + encodeURIComponent(protoUrl(f));

  let current = FLOWS[0], frame = null;
  function mount(){
    if (!frame){
      frame = document.createElement("iframe");
      frame.title = "Prototype Cashieryn"; frame.allowFullscreen = true;
      $("screen").appendChild(frame);
      const s = $("start"); if (s) s.remove();
    }
    frame.src = embedUrl(current);
  }
  $("open-figma").href = protoUrl(current);
  $("play").addEventListener("click", mount);
  $("restart").addEventListener("click", mount);

  FLOWS.forEach((f, i) => {
    const l = document.createElement("label");
    l.innerHTML = `<input type="radio" name="flow" value="${f.id}" ${i === 0 ? "checked" : ""}><span><strong>${f.title}</strong><em>${f.desc}</em></span>`;
    l.querySelector("input").addEventListener("change", () => {
      current = f; $("open-figma").href = protoUrl(f);
      if (frame) mount();
    });
    $("picker").appendChild(l);
  });
})();
