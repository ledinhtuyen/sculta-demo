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

## 外観・内部・分解図

各表示の「Scultaコード」で、その状態を生成した Sculta-Pipe を開けます。例 [ポンプ内部](https://ledinhtuyen.github.io/sculta-demo/#pump/inside) ・ [ロケット分解図](https://ledinhtuyen.github.io/sculta-demo/#rocket/exploded) ・ [PC内部](https://ledinhtuyen.github.io/sculta-demo/#computer/inside)

Node.js と Bash を用意し、sculta-demo の直下で実行します。全モデルの GLB と PNG が更新されます。既に隣に sculta がある場合は clone を省略してください。

```sh
git clone https://github.com/wrong-nebula/sculta.git ../sculta
bash scripts/build.sh
```

別の場所にある場合は環境変数 SCULTA_CLI に bin/sculta.mjs の絶対パスを指定してください。

## CAD và chế độ chi tiết

Mở [vòng bi](https://ledinhtuyen.github.io/sculta-demo/#pump/detail), [vệ tinh](https://ledinhtuyen.github.io/sculta-demo/#rocket/detail) hoặc [bo mạch](https://ledinhtuyen.github.io/sculta-demo/#computer/detail). Dùng `?lang=ja` trước dấu # để hiển thị tiếng Nhật.

Mỗi cảnh có mã Sculta-Pipe (.txt), mô hình web (.glb), ảnh (.png), bản vẽ kích thước (.svg) và mô hình khối STEP AP214 (.step) theo mm. Bản tách rời ghi lại vị trí đã tách. Các cảnh mô tả cấu tạo, không dùng trực tiếp để chế tạo.

Chạy `bash scripts/build.sh` để tái tạo các tệp với Sculta (phiên bản đã thử bdf8553). Cài cadquery-ocp rồi chạy `python scripts/check_cad.py` để kiểm tra số khối, tính hợp lệ hình học từng khối bằng Open CASCADE và cú pháp SVG. Phép kiểm tra này không đánh giá giao thoa giữa các chi tiết hoặc dung sai lắp ghép.

## Chibi 3D

- [Cặp sinh viên HUST](https://ledinhtuyen.github.io/sculta-demo/chibi/#pair) · [Nữ](https://ledinhtuyen.github.io/sculta-demo/chibi/#female) · [Nam](https://ledinhtuyen.github.io/sculta-demo/chibi/#male)
- [Nhân vật áo sơ mi trắng](https://ledinhtuyen.github.io/sculta-demo/chibi/#portrait)

Các mẫu chibi là tượng 3D tĩnh dựng bằng Blender. Chọn **Bản xám** để xem hình khối và **Tải GLB** để lưu phiên bản đang xem. Trang phục phỏng theo [ảnh trên trang Đại học Bách khoa Hà Nội](https://hust.edu.vn/uploads/sys/526440362_1111656491088200_5739485028850538923_n-1-1.png). Phù hiệu trên áo được cách điệu. Biểu trưng trên sổ tay lấy từ [HUST](https://hust.edu.vn/uploads/sys/logo-dhbk-1-02_130_191.png).
