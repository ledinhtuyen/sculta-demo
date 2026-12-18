# HUST • Sculta

[Xem mô hình](https://ledinhtuyen.github.io/sculta-demo/chibi/sculta/) · [T-pose](https://ledinhtuyen.github.io/sculta-demo/chibi/sculta/#pair/T)

Hai nhân vật được dựng mới bằng Sculta-Pipe dựa trên các mốc khớp đo từ Barbarian.fbx. Không dùng lại lưới nhân vật, trang phục hoặc texture của tệp tham khảo. Huy hiệu áo được cách điệu.

- Chọn female, male hoặc pair. Tệp có đuôi -T là tư thế dang ngang. Tệp .txt có thể chỉnh bằng trình soạn thảo văn bản. Đổi angle từ 46 sang 0 để dang tay trên từng nhân vật. Với cặp đôi, dùng pair-T.txt để đủ khoảng cách.
- Xuất từ thư mục này với Node.js và Sculta (đã thử với wrong-nebula/sculta phiên bản bdf8553). Ví dụ khi cả hai repository nằm cạnh nhau

```sh
node ../../../sculta/bin/sculta.mjs eval --strict --scene --out female.glb --render female.png --view front --size 920 female.txt
```

Mỗi GLB là một lưới kín (hợp các chi tiết bằng union; bản cặp đôi có hai vỏ). male.txt cần chạy không có --strict. GLB là mô hình tĩnh. Blender được dùng để gắn xương cho các tệp FBX từ GLB T-pose cũ (nhiều mesh rời), nên FBX chưa khớp lưới mới. Mỗi nhân vật có 23 xương với trọng số cứng theo chi tiết. Không có clip chuyển động. Có thể cần tinh chỉnh trọng số ở vai, khuỷu, hông và đầu gối khi tạo các tư thế gập sâu. Chưa kiểm thử tương thích trực tiếp với clip của bên thứ ba.
