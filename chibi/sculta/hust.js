const get = (id) => document.getElementById(id);
const viewer = get("toy"),
  pose = get("pose"),
  turn = get("turn"),
  loading = get("loading");
const tabs = [...document.querySelectorAll("nav a")];
let current = "pair",
  rest = false;
function spin(active) {
  viewer.autoRotate = active;
  turn.setAttribute("aria-pressed", String(active));
}
function center() {
  spin(false);
  viewer.resetTurntableRotation();
  viewer.cameraOrbit =
    current === "pair" ? "0deg 87deg 103%" : "0deg 87deg 109%";
  viewer.fieldOfView = "19deg";
  viewer.cameraTarget = "auto auto auto";
}
function load() {
  const [key, state] = location.hash.slice(1).split("/");
  current = ["female", "male"].includes(key) ? key : "pair";
  rest = state === "T";
  for (const a of tabs) {
    const k = a.hash.slice(1).split("/")[0];
    a.href = "#" + k + (rest ? "/T" : "");
    if (k === current) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  }
  pose.setAttribute("aria-pressed", String(rest));
  const stem = current + (rest ? "-T" : "");
  get("download").href = stem + ".glb";
  get("download").download = "HUST-" + stem + ".glb";
  get("code").href = stem + ".txt";
  center();
  if (viewer.src === stem + ".glb") return;
  loading.textContent = "Đang tải mô hình…";
  viewer.poster = stem + ".png";
  viewer.alt =
    tabs.find((a) => a.hasAttribute("aria-current")).textContent +
    (rest ? " dang ngang hai tay" : " hạ tay");
  viewer.src = stem + ".glb";
}
await customElements.whenDefined("model-viewer");
viewer.addEventListener("load", () => {
  loading.textContent = "";
});
viewer.addEventListener("error", () => {
  loading.textContent = "Không tải được 3D. Bạn có thể tải tệp GLB.";
});
turn.onclick = () => spin(!viewer.autoRotate);
pose.onclick = () => (location.hash = current + (rest ? "" : "/T"));
get("reset").onclick = center;
window.addEventListener("hashchange", load);
load();
