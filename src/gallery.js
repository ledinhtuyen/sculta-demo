const models = [
  {
    key: "pump",
    label: "遠心ポンプ",
    orbit: "35deg 65deg auto",
    detail: "pump.svg",
    caption: "寸法図",
  },
  {
    key: "rocket",
    label: "宇宙ロケット",
    orbit: "18deg 82deg auto",
    detail: "rocket.png",
    caption: "正面図",
  },
  {
    key: "computer",
    label: "デスクトップPC",
    orbit: "40deg 66deg auto",
    detail: "inside.png",
    caption: "内部画像",
  },
];
const viewer = document.querySelector("#model");
const photo = document.querySelector("#photo");
const info = document.querySelector("#info");
const buttons = document.querySelectorAll("nav button");
const extra = document.querySelector("#extra");
let active, timer;

function resetView() {
  viewer.cameraOrbit = active.orbit;
  viewer.cameraTarget = "auto auto auto";
  viewer.fieldOfView = "auto";
}
function showPhoto() {
  clearTimeout(timer);
  photo.hidden = false;
  info.textContent = "画像を表示中です。3Dファイルも保存できます。";
}
function selectModel() {
  const item =
    models.find((entry) => entry.key === location.hash.slice(1)) ?? models[0];
  if (active === item) return;
  active = item;
  const { key, label, detail, caption } = item;
  const folder = "models/" + key + "/";
  const base = folder + key;
  buttons.forEach((button, i) =>
    button.setAttribute("aria-pressed", models[i] === item),
  );
  document.querySelector("h1").textContent = label;
  document.querySelector("#file").href = base + ".glb";
  document.querySelector("#source").href = base + ".txt";
  extra.href = folder + detail;
  extra.textContent = caption;
  photo.src = base + ".png";
  photo.alt = label;
  photo.hidden = false;
  info.textContent = "3Dモデルを読み込み中…";
  clearTimeout(timer);
  timer = setTimeout(showPhoto, 8000);
  viewer.alt = label;
  viewer.src = base + ".glb";
  resetView();
}
viewer.addEventListener("load", () => {
  clearTimeout(timer);
  photo.hidden = true;
  info.textContent = "指で回転 ・ 2本指で拡大・縮小";
});
viewer.addEventListener("error", showPhoto);
buttons.forEach((button, i) =>
  button.addEventListener("click", () => (location.hash = models[i].key)),
);
document.querySelector("#reset").addEventListener("click", resetView);
window.addEventListener("hashchange", selectModel);
selectModel();
