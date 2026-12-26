# Vương Quốc Kẹo

Trang web ôn Toán, Tiếng Việt, Tiếng Anh lớp 2 bằng trò chơi, kèm luyện gõ phím và dùng chuột. Trang tĩnh, không cần cài đặt: mở `index.html` là chạy.

## Sửa nhanh

- **Âm thanh riêng, lịch thi:** sửa `cau-hinh.js`. File âm thanh đặt trong `sounds/`.
- **Phim bài giảng, lời giải từng bước, bảng cửu chương:** `js/phim.js`. **Hình minh hoạ:** `js/hinh.js`.
- **Câu hỏi Toán / Tiếng Việt / Tiếng Anh:** `js/lop2-toan.js`, `js/lop2-tiengviet.js`, `js/lop2-tienganh.js`.

## Thêm lớp 3

Tạo `js/lop3-toan.js`, khai báo mỗi chủ đề bằng `K.topic({ id, grade: 3, subj: 'toan', hk: 1, name, icon, lesson, gen, typing, pairs, group, order })`, thêm thẻ `<script>` vào `index.html`, rồi đặt `grade: 3` trong dữ liệu của bé (`K.S.grade = 3; K.save()`). Trò chơi, thi thử và báo cáo dùng lại được ngay.

| Trường | Ý nghĩa |
|---|---|
| `lesson` | các trang lý thuyết `{ t: tiêu đề, h: nội dung, say: lời đọc }` |
| `gen` | hàm trả về câu trắc nghiệm `{ p, a, c, v, ex }` |
| `typing` | hàm trả về câu gõ phím `{ p, a }` |
| `pairs` | hàm trả về 6 cặp để lật thẻ và ghép đôi |
| `group` | hàm trả về câu kéo vào giỏ `{ type: 'group', p, bins, items }` |
| `order` | hàm trả về câu xếp thứ tự `{ type: 'order', p, toks }` |

## Dữ liệu của bé

Tên và kết quả học chỉ lưu trong trình duyệt trên máy của bé (localStorage), không gửi đi đâu.

## Nguồn dùng chung

Phông chữ [Lexend](https://fonts.google.com/specimen/Lexend) (SIL OFL). Ảnh 3D: [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) của Microsoft (MIT).
