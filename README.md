# Sculta 3D Gallery

[ポンプ](https://ledinhtuyen.github.io/sculta-demo/#pump) · [ロケット](https://ledinhtuyen.github.io/sculta-demo/#rocket) · [PC](https://ledinhtuyen.github.io/sculta-demo/#computer)

[Sculta](https://github.com/wrong-nebula/sculta) で作った外観の概念モデルです。製造用の設計データではありません。各モデルの .txt は Sculta-Pipe、.glb は3Dデータです。

GitHub Pages の Settings → Pages → Deploy from a branch で main と /(root) を選びます。ローカルでは python3 -m http.server 3000 を実行し http://localhost:3000 を開きます。

再生成例

    npx -y sculta-3d eval --scene --strict --out pump.glb --render pump.png --view iso pump.txt

Viewer: Google model-viewer 4.0.0. See MODEL-VIEWER-LICENSE.txt.
