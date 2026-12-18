const models = [
  {
    key: "pump",
    views: [
      [
        "pump",
        35,
        "正面が吸込口、上が吐出口です。後ろのモーターが羽根車を回します。",
      ],
      [
        "inside",
        32,
        "オレンジ色の羽根車とモーターの回転子を、中央の軸がつなぎます。",
      ],
      [
        "exploded",
        62,
        "吸込口、前ぶた、羽根車を軸方向に離しています。横から順番を確認できます。",
      ],
    ],
    label: "遠心ポンプ",
    orbit: "35deg 65deg auto",
    detail: "pump.svg",
    caption: "寸法図",
  },
  {
    key: "rocket",
    views: [
      [
        "rocket",
        18,
        "中央の機体を左右のブースターが挟んでいます。下から見るとノズルが見えます。",
      ],
      [
        "inside",
        4,
        "外装を外すと、上部にカメラ付きの小型衛星、その下に色分けしたタンクが見えます。",
      ],
      [
        "exploded",
        10,
        "先端カバーと衛星を上に、ブースターを左右に離した配置です。",
      ],
    ],
    label: "宇宙ロケット",
    orbit: "18deg 82deg auto",
    detail: "rocket.png",
    caption: "正面図",
  },
  {
    key: "computer",
    views: [
      [
        "closed",
        40,
        "前面に冷却ファンが3基あります。「内部」で側板を外せます。",
      ],
      [
        "open",
        90,
        "上部にメモリ4枚とCPUクーラー、中央にグラフィックボード、下に電源があります。",
      ],
      [
        "exploded",
        44,
        "クーラーとメモリ、グラフィックボードを手前に離しました。基板上のオレンジ色の四角がCPUです。",
      ],
    ],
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
const modes = ["outside", "inside", "exploded"];
const tabs = document.querySelectorAll("section button");
let active, timer, mode, orbit;

function resetView() {
  viewer.cameraOrbit = orbit;
  viewer.cameraTarget = "auto auto auto";
  viewer.fieldOfView = "auto";
}
function showPhoto() {
  clearTimeout(timer);
  photo.hidden = false;
  info.textContent = "画像を表示中です。3Dファイルも保存できます。";
}
function selectModel() {
  const [id, state] = location.hash.slice(1).split("/");
  const item = models.find((m) => m.key === id) ?? models[0];
  const chosen = Math.max(0, modes.indexOf(state));
  if (active === item && mode === chosen) return;
  active = item;
  mode = chosen;
  const { key, label, detail, caption } = item;
  const [name, angle, description] = item.views[mode];
  orbit =
    mode === 0
      ? item.orbit
      : angle +
        "deg " +
        (key === "pump" ? 69 : key === "rocket" ? 87 : mode === 1 ? 90 : 68) +
        "deg auto";
  const folder = "models/" + key + "/";
  const base = folder + name;
  tabs.forEach((b, i) => b.setAttribute("aria-pressed", i === mode));
  document.querySelector("#description").textContent = description;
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
  button.addEventListener(
    "click",
    () => (location.hash = models[i].key + "/" + modes[mode]),
  ),
);
document.querySelector("#reset").addEventListener("click", resetView);
tabs.forEach(
  (tab, i) =>
    (tab.onclick = () => (location.hash = active.key + "/" + modes[i])),
);
window.addEventListener("hashchange", selectModel);
selectModel();
