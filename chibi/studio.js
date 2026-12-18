const entries = {
  pair: ["pair", "Hai sinh viên Bách khoa Hà Nội", "HUST"],
  female: ["character", "Nữ sinh HUST đeo tai nghe", "HUST-nu"],
  male: ["male", "Nam sinh HUST đeo ba lô và cầm sổ", "HUST-nam"],
  portrait: ["portrait", "Bạn nam áo sơ mi trắng giơ ngón cái", "Chibi-so-mi"],
};
const toy = document.querySelector("#toy");
const poster = document.querySelector("#poster");
const download = document.querySelector("#download");
const hint = document.querySelector("#hint");
const clay = document.querySelector("#clay");
const turn = document.querySelector("#turn");
const reset = document.querySelector("#reset");
const nav = document.querySelectorAll("nav a");
let current,
  revision = 0,
  mono = false,
  temp,
  controller;
const tip = "Kéo để xoay · Chụm hai ngón để thu phóng";

// Keep the mesh and transforms of the original GLB. Remove paint decals
// from the neutral studio view and use neutral satin materials.
function sculpt(bytes) {
  const view = new DataView(bytes);
  const jsonLen = view.getUint32(12, true);
  const doc = JSON.parse(
    new TextDecoder().decode(new Uint8Array(bytes, 20, jsonLen)),
  );
  for (const mesh of doc.meshes) {
    for (const part of mesh.primitives) {
      delete part.attributes.COLOR_0;
      part.material = 0;
    }
  }
  for (const node of doc.nodes) {
    if (
      /^(HUST|Canvas print|Sleeve print|Bách Khoa|Catchlight|Fleck|Speck|Warm iris|Rouge|Pupil|Lip highlight)/.test(
        node.name,
      )
    )
      delete node.mesh;
  }
  const tones = [0.39, 0.16, 0.28, 0.51];
  doc.materials = tones.map((gray) => ({
    doubleSided: true,
    pbrMetallicRoughness: {
      baseColorFactor: [gray, gray, gray, 1],
      metallicFactor: 0,
      roughnessFactor: 0.81,
    },
  }));
  for (const node of doc.nodes) {
    if (node.mesh == null) continue;
    const tone = /^(Smile|Eyeliner|Lash|Wing)/.test(node.name)
      ? 1
      : /^(Iris|Brow|Tongue|Nose|Lower lip)/.test(node.name)
        ? 2
        : /^Sclera/.test(node.name)
          ? 3
          : 0;
    for (const part of doc.meshes[node.mesh].primitives) part.material = tone;
  }
  const text = new TextEncoder().encode(JSON.stringify(doc));
  const pad = new Uint8Array((4 - (text.length % 4)) % 4).fill(32);
  const header = bytes.slice(0, 20);
  const dv = new DataView(header);
  const tail = bytes.slice(20 + jsonLen);
  dv.setUint32(8, 20 + text.length + pad.length + tail.byteLength, true);
  dv.setUint32(12, text.length + pad.length, true);
  return URL.createObjectURL(
    new Blob([header, text, pad, tail], { type: "model/gltf-binary" }),
  );
}
function spin(on) {
  toy.autoRotate = on;
  turn.setAttribute("aria-pressed", String(on));
}
function center() {
  spin(false);
  toy.resetTurntableRotation();
  toy.cameraTarget = "auto auto auto";
  toy.cameraOrbit = current === "pair" ? "0deg 87deg 103%" : "0deg 87deg 109%";
  toy.fieldOfView = "19deg";
}
function fail() {
  hint.textContent = "Chưa tải được 3D. Bạn có thể tải tệp GLB ở trên.";
  poster.hidden = false;
  toy.style.opacity = 0;
}
async function select() {
  const id = ++revision;
  controller?.abort();
  controller = new AbortController();
  const key = location.hash.slice(1);
  current = Object.hasOwn(entries, key) ? key : "pair";
  const [stem, label, name] = entries[current];
  nav.forEach((a) =>
    a.hash === "#" + current
      ? a.setAttribute("aria-current", "page")
      : a.removeAttribute("aria-current"),
  );
  const source = stem + ".glb?v=3";
  poster.src = (stem === "character" ? "preview" : stem) + ".png?v=3";
  poster.alt = label;
  poster.hidden = false;
  toy.alt = label;
  toy.style.opacity = 0;
  download.href = source;
  download.download = name + ".glb";
  hint.textContent = "Đang tải mô hình…";
  center();
  try {
    let url = source;
    if (mono) {
      const res = await fetch(source, { signal: controller.signal });
      if (!res.ok) throw Error("GLB");
      const bytes = await res.arrayBuffer();
      if (id !== revision) return;
      url = sculpt(bytes);
      download.href = url;
      download.download = name + "-xam.glb";
    }
    if (id !== revision) return;
    if (temp) URL.revokeObjectURL(temp);
    temp = mono ? url : null;
    if (toy.src === url && toy.loaded) ready();
    else toy.src = url;
  } catch (error) {
    if (id === revision) fail();
  }
}
function ready() {
  poster.hidden = true;
  toy.style.opacity = 1;
  hint.textContent = tip;
}
async function init() {
  await customElements.whenDefined("model-viewer");
  toy.addEventListener("load", ready);
  toy.addEventListener("error", fail);
  reset.onclick = center;
  turn.onclick = () => spin(!toy.autoRotate);
  clay.onclick = () => {
    mono = !mono;
    clay.setAttribute("aria-pressed", String(mono));
    select();
  };
  window.addEventListener("hashchange", select);
  select();
}
init();
