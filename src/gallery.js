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
  },
];
const ja = new URLSearchParams(location.search).get("lang") === "ja";
const text = (vi, jp) => (ja ? jp : vi);
const labels = ["Máy bơm", "Tên lửa", "Máy tính"];
const translations = [
  [
    "Máy bơm ly tâm",
    "Dòng vào ở mặt trước, đầu đẩy ở phía trên. Động cơ nằm phía sau.",
    "Trục nối bánh công tác 9 cánh với rôto. Chọn Chi tiết để xem vòng bi đỡ trục.",
    "Cổ hút, nắp và bánh công tác được tách dọc trục. Xoay ngang để xem thứ tự lắp.",
  ],
  [
    "Tên lửa vũ trụ",
    "Hai thân phụ nằm hai bên thân chính. Xoay lên từ phía dưới để xem cụm vòi phun.",
    "Phía trên các bình chứa là vệ tinh có camera. Chọn Chi tiết để xem riêng vệ tinh.",
    "Các tầng được tách dọc thân, hai thân phụ được đưa sang hai bên.",
  ],
  [
    "Máy tính để bàn",
    "Ba quạt ở mặt trước. Chọn Bên trong để mở tấm hông.",
    "RAM và quạt CPU ở trên, card đồ họa ở giữa và bộ nguồn phía dưới. Chọn Chi tiết để xem bo mạch.",
    "Cụm tản nhiệt, RAM và card đồ họa được kéo ra để lộ CPU màu cam.",
  ],
];
const details = [
  [
    "Vòng bi đỡ trục",
    "軸受",
    "12 viên bi nằm giữa vòng trong và vòng ngoài. Xoay nghiêng để quan sát khe giữa hai vòng.",
    "内輪と外輪の間に12個の鋼球があります。",
    "22deg 77deg auto",
  ],
  [
    "Vệ tinh quan sát",
    "観測衛星",
    "Ống kính có viền vàng, hai tấm pin gập sát thân và các lá tản nhiệt trên nóc.",
    "金色のレンズ枠、側面の太陽電池パネル、上部の放熱フィンを確認できます。",
    "32deg 68deg auto",
  ],
  [
    "Bo mạch chủ",
    "マザーボード",
    "CPU màu cam nằm trong socket. Bên trái là 4 khe RAM, bên dưới là SSD và pin tròn.",
    "CPUの左にメモリスロットが4本あり、下側にSSDとボタン電池があります。",
    "81deg 83deg auto",
  ],
];
models.forEach((m, i) => {
  const [vi, jp, desc, jdesc, angle] = details[i];
  if (!ja) {
    m.label = translations[i][0];
    m.views.forEach((v, j) => (v[2] = translations[i][j + 1]));
  }
  m.views.push(["detail", 0, text(desc, jdesc)]);
  m.focus = text(vi, jp);
  m.focusOrbit = angle;
});
document.documentElement.lang = text("vi", "ja");
const lang = document.querySelector("#lang");
lang.textContent = text("日本語", "Tiếng Việt");
document.querySelector("#cad").textContent = text(
  "Tải CAD · STEP ↓",
  "CAD · STEP ↓",
);
document.querySelector("#drawing").textContent = text(
  "Bản vẽ 2D ↗",
  "寸法図 ↗",
);
document.querySelector("#source").textContent = text(
  "Mã Sculta",
  "Scultaコード",
);
document.querySelector("#reset").textContent = text("↻ Đặt lại", "↻ 初期位置");
document.querySelector(".note").textContent = text(
  "Tệp CAD và bản vẽ theo góc xem đã chọn · Đơn vị mm. Mô hình minh họa, chưa kiểm định để chế tạo.",
  "選択中のモデルのCADと図面（mm）。説明用の概念モデルです。",
);
const viewer = document.querySelector("#model");
const photo = document.querySelector("#photo");
const info = document.querySelector("#info");
const buttons = document.querySelectorAll("nav button");

const modes = ["outside", "inside", "exploded", "detail"];
const tabs = document.querySelectorAll("section button");
if (!ja) {
  buttons.forEach((b, i) => (b.textContent = labels[i]));
  tabs.forEach(
    (b, i) =>
      (b.textContent = ["Bên ngoài", "Bên trong", "Tách rời", "Chi tiết"][i]),
  );
}
let active, timer, mode, orbit;

function resetView() {
  viewer.cameraOrbit = orbit;
  viewer.cameraTarget = "auto auto auto";
  viewer.fieldOfView = "auto";
}
function showPhoto() {
  clearTimeout(timer);
  photo.hidden = false;
  info.textContent = text(
    "Đang hiển thị ảnh. Bạn vẫn có thể tải CAD.",
    "画像を表示中です。3Dファイルも保存できます。",
  );
}
function selectModel() {
  const [id, state] = location.hash.slice(1).split("/");
  const item = models.find((m) => m.key === id) ?? models[0];
  const chosen = state ? Math.max(0, modes.indexOf(state)) : 1;
  if (active === item && mode === chosen) return;
  active = item;
  mode = chosen;
  const { key } = item;
  const label = mode === 3 ? item.focus : item.label;
  lang.href = text("?lang=ja", "?lang=vi") + location.hash;
  const [name, angle, description] = item.views[mode];
  orbit =
    mode === 3
      ? item.focusOrbit
      : mode === 0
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
  document.querySelector("#drawing").href = base + ".svg";
  const cad = document.querySelector("#cad");
  cad.href = base + ".step";
  cad.download = key + "-" + modes[mode] + ".step";
  document.querySelector("#file").download = key + "-" + modes[mode] + ".glb";
  photo.src = base + ".png";
  photo.alt = label;
  photo.hidden = false;
  info.textContent = text("Đang tải mô hình…", "3Dモデルを読み込み中…");
  clearTimeout(timer);
  timer = setTimeout(showPhoto, 8000);
  viewer.alt = label;
  viewer.src = base + ".glb";
  resetView();
}
viewer.addEventListener("load", () => {
  clearTimeout(timer);
  photo.hidden = true;
  info.textContent = text(
    "Kéo để xoay · Chụm hai ngón để thu phóng",
    "指で回転 ・ 2本指で拡大・縮小",
  );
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
