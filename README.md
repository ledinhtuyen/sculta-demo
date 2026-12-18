# Sculta 3D Gallery

[ポンプ](https://ledinhtuyen.github.io/sculta-demo/#pump) · [ロケット](https://ledinhtuyen.github.io/sculta-demo/#rocket) · [PC](https://ledinhtuyen.github.io/sculta-demo/#computer)

[Sculta](https://github.com/wrong-nebula/sculta) で作った外観の概念モデルです。製造用の設計データではありません。各モデルの .txt は Sculta-Pipe、.glb は3Dデータです。

GitHub Pages の Settings → Pages → Deploy from a branch で main と /(root) を選びます。ローカルでは python3 -m http.server 3000 を実行し http://localhost:3000 を開きます。

再生成例

    npx -y sculta-3d eval --scene --strict --out models/pump/pump.glb --render models/pump/pump.png --view iso models/pump/pump.txt

Viewer: Google model-viewer 4.0.0. See vendor/MODEL-VIEWER-LICENSE.txt.

## ファイル構成

- `index.html` — 画面構成とモデル選択ボタン
- `src/gallery.css` — レイアウトと配色
- `src/gallery.js` — モデル一覧、URL切り替え、カメラと画像表示
- `models/{pump,rocket,computer}/` — 各モデルの生成コード、GLB、プレビュー画像と参考資料
- `vendor/` — 3Dビューアとライセンス

モデルを追加する場合は、同名のフォルダーに .txt、.glb、.png を置き、gallery.js の models 配列と index.html の nav に同じ順序で項目を追加してください。
