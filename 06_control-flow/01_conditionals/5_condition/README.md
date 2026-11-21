# Điều kiện rẽ nhánh — Thực hành (Conditionals thực hành) — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu bộ "3 bài thực hành" về rẽ nhánh: cùng một bài toán nhưng giải bằng `if`, `switch` và ternary. Đọc để so sánh tính cách của từng cú pháp trước khi mở file ra chạy.

Thư mục này chứa **3 file thực hành** các cách rẽ nhánh cơ bản nhất trong JavaScript. Cả ba cùng giải quyết một bài toán mẫu — "kiểm tra một giá trị rồi in ra kết quả tương ứng" — nhưng với **cách tư duy và cú pháp khác nhau**:

| File | Cú pháp | Tư duy | Phù hợp nhất khi |
|---|---|---|---|
| `1_if.js` | `if...else if...else` | "Nếu A thì..., nếu B thì..., còn lại thì..." | Điều kiện phức tạp, so sánh khoảng |
| `2_switch-case.js` | `switch...case` | "Giá trị này là gì? Nếu là X thì..., nếu là Y thì..." | So sánh một giá trị với nhiều trường hợp cố định |
| `3_toan-tu-3-ngoi.js` | Ternary `? :` | "Điều kiện đúng thì lấy A, sai thì lấy B" | Chọn 1 trong 2 giá trị, viết trong 1 dòng |

> **Cách đọc bảng này:** mỗi dòng là một "cách giải" cho cùng một đề bài — cột **Tư duy** là câu nói tự nhiên ứng với từng cú pháp, cột **Phù hợp nhất khi** là chỗ nó tỏa sáng. Đọc theo hàng để chọn đúng vũ khí cho bài toán của bạn.

Điểm khác biệt then chốt:
- `if` **linh hoạt nhất** — dùng được với mọi phép so sánh (`>`, `<`, `>=`, `!=`, `&&`, `||`).
- `switch` **chỉ so sánh bằng** (`===`) — không so sánh được khoảng giá trị.
- Ternary **chỉ có 2 nhánh** — không mở rộng được thành nhiều điều kiện phức tạp.

Ví von: `if` là dao đa năng (cắt được mọi thứ), `switch` là cốc phân loại đồ (đồ phải đúng khuôn mới vào đúng ô), còn ternary là công tắc hai chế độ — chỉ bật hoặc tắt.

Tất cả ba đều chạy độc lập bằng `node <tên-file>.js` — thay đổi giá trị biến `date` trong mỗi file để quan sát cách mỗi cú pháp xử lý cùng một đầu vào.

> **Tóm gọn 1 câu:** Ba cú pháp rẽ nhánh = ba mức độ linh hoạt: `if` làm được mọi thứ, `switch` chuyên so khớp giá trị cố định, ternary chỉ chốt nhanh hai đường.

## 📐 Cấu trúc / Cú pháp

Mục này đi qua từng file một — mỗi mục chốt lại "ba điều cần nhớ" về cú pháp tương ứng, kèm link code chạy thử.

### `1_if.js` — if...else if...else
> 📄 **Code ví dụ:** [`examples/01-1-if-js-if-else-if-else.js`](examples/01-1-if-js-if-else-if-else.js)
- Chạy **theo thứ tự từ trên xuống**.
- Nhánh đầu tiên **đúng** sẽ thắng — các nhánh sau bị bỏ qua dù cũng đúng.
- `else` là tùy chọn — có thể bỏ nếu không cần nhánh mặc định.

### `2_switch-case.js` — switch...case
> 📄 **Code ví dụ:** [`examples/02-2-switch-case-js-switch-case.js`](examples/02-2-switch-case-js-switch-case.js)
- So sánh **nghiêm ngặt `===`** — `case "2"` không khớp với `2`.
- `break` **bắt buộc** nếu không muốn fall-through.
- `default` chạy khi không case nào khớp — nên luôn có.

### `3_toan-tu-3-ngoi.js` — Ternary
> 📄 **Code ví dụ:** [`examples/03-3-toan-tu-3-ngoi-js-ternary.js`](examples/03-3-toan-tu-3-ngoi-js-ternary.js)
- Cấu trúc: `điều_kiện ? giá_trị_đúng : giá_trị_sai`.
- Là **expression** — trả về giá trị, có thể gán biến hoặc truyền vào hàm.

## ✅ Điểm mạnh

Mục này tóm tắt vì sao bộ thực hành 3 file này học hiệu quả — từ cách so sánh trực tiếp cho tới giá trị khi đi phỏng vấn.

1. **Ba file bổ sung lẫn nhau** — so sánh trực tiếp cách viết của từng cú pháp cùng một bài toán.
2. **Dữ liệu đời thường** — số thứ ngày trong tuần, tên có dấu tiếng Việt — dễ hình dung.
3. **Chạy độc lập** — mỗi file chạy bằng `node` không cần trình duyệt, kết quả hiện ngay trong terminal.
4. **Ghép cặp thực hành — lý thuyết** — mỗi file tương ứng với một khái niệm trong tài liệu conditionals.
5. **Khối code ngắn** — dễ hiểu ngay cả với người mới bắt đầu, không có boilerplate phức tạp.
6. **Thay đổi 1 biến** — chỉ cần đổi `date` để test tất cả các nhánh, dễ dàng quan sát behavior.
7. **Minh họa fall-through** — file `2_switch-case.js` dễ dàng minh họa lỗi quên `break`.
8. **Dùng được trong interview** — viết cùng một logic bằng 3 cách khác nhau là câu hỏi phỏng vấn kinh điển.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "ghi chú từ hiện trường tai nạn" — 6 bẫy kinh điển với rẽ nhánh: nhầm `=` với `===`, quên `break`, ternary lồng quá sâu...

1. **Nhầm `=` (gán) với `===` (so sánh)** trong điều kiện — `if (date = 2)` gán 2 vào date rồi so sánhTruthy.
   > 📄 **Code ví dụ:** [`examples/04-bay-thuong-gap-han-che.js`](examples/04-bay-thuong-gap-han-che.js)

2. **Quên `break` trong `switch`** — fall-through chạy tiếp case phía dưới, kết quả sai.
   > 📄 **Code ví dụ:** [`examples/05-bay-thuong-gap-han-che.js`](examples/05-bay-thuong-gap-han-che.js)

3. **`switch` không so sánh được khoảng** — không thể viết `case > 8: return "Giỏi"`.
   > 📄 **Code ví dụ:** [`examples/06-bay-thuong-gap-han-che.js`](examples/06-bay-thuong-gap-han-che.js)

4. **Ternary không nên dùng khi nhánh đúng/sai có nhiều câu lệnh** — mất tính rõ ràng.
   > 📄 **Code ví dụ:** [`examples/07-bay-thuong-gap-han-che.js`](examples/07-bay-thuong-gap-han-che.js)

5. **`else if` chạy theo thứ tự** — hoán đổi thứ tự điều kiện có thể đổi kết quả nếu điều kiện chồng chéo.
   > 📄 **Code ví dụ:** [`examples/08-bay-thuong-gap-han-che.js`](examples/08-bay-thuong-gap-han-che.js)

6. **Ternary lồng nhau quá nhiều** — khó đọc, khó debug.
   > 📄 **Code ví dụ:** [`examples/09-bay-thuong-gap-han-che.js`](examples/09-bay-thuong-gap-han-che.js)

> **Tóm gọn 1 câu:** Bẫy rẽ nhánh đều là "gõ nhầm phím quen": `=` thay `===`, thiếu `break`, lồng ternary sâu — chậm một nhịp kiểm tra là tránh hết.

## 💡 Khi nào dùng

Mục này là "la bàn" — ghép từng file thực hành với tình huống phù hợp nhất của nó.

1. **`1_if.js`** — khi điều kiện không tương đương đơn giản: so sánh khoảng (`score >= 8`), kết hợp nhiều điều kiện (`age >= 18 && hasID`), hoặc kiểm tra truthy/falsy.
2. **`2_switch-case.js`** — khi một biến chỉ nhận vài giá trị cụ thể: ngày trong tuần (1-7), mã trạng thái (200, 404, 500), type user (`"admin"`, `"user"`).
3. **`3_toan-tu-3-ngoi.js`** — khi chỉ cần chọn 1 trong 2 giá trị để gán/trả về/in ra: `const label = isActive ? "Bật" : "Tắt"`.
4. **So sánh cách tiếp cận** — muốn chọn phong cách phù hợp với dự án (công ty ưa switch hay if).
5. **Viết code test-friendly** — if/switch dễ mock hơn ternary trong unit test.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập 10 bài" — 3 ví dụ đầu chạy từng file, các ví dụ sau mô phỏng tình huống đổi giá trị, fall-through và guard clause.

### Ví dụ 1: `1_if.js` — If...else if...else
> 📄 **Code ví dụ:** [`examples/10-vi-du-1-1-if-js-if-else.js`](examples/10-vi-du-1-1-if-js-if-else.js)

### Ví dụ 2: `2_switch-case.js` — Switch...case
> 📄 **Code ví dụ:** [`examples/11-vi-du-2-2-switch-case-js-switch.js`](examples/11-vi-du-2-2-switch-case-js-switch.js)

### Ví dụ 3: `3_toan-tu-3-ngoi.js` — Ternary
> 📄 **Code ví dụ:** [`examples/12-vi-du-3-3-toan-tu-3-ngoi.js`](examples/12-vi-du-3-3-toan-tu-3-ngoi.js)

### Ví dụ 4: Nếu đổi `date = 3` trong `1_if.js`
> 📄 **Code ví dụ:** [`examples/13-vi-du-4-neu-oi-date-3-trong.js`](examples/13-vi-du-4-neu-oi-date-3-trong.js)

### Ví dụ 5: Nếu đổi `date = 9` trong `1_if.js`
> 📄 **Code ví dụ:** [`examples/14-vi-du-5-neu-oi-date-9-trong.js`](examples/14-vi-du-5-neu-oi-date-9-trong.js)

### Ví dụ 6: Switch fall-through — minh họa lỗi quen `break`
> 📄 **Code ví dụ:** [`examples/15-vi-du-6-switch-fall-through-minh-hoa.js`](examples/15-vi-du-6-switch-fall-through-minh-hoa.js)

### Ví dụ 7: Ternary gán biến thực tế
> 📄 **Code ví dụ:** [`examples/16-vi-du-7-ternary-gan-bien-thuc-te.js`](examples/16-vi-du-7-ternary-gan-bien-thuc-te.js)

### Ví dụ 8: If với guard clause — code phẳng hơn
> 📄 **Code ví dụ:** [`examples/17-vi-du-8-if-voi-guard-clause-code.js`](examples/17-vi-du-8-if-voi-guard-clause-code.js)

### Ví dụ 9: Switch với nhiều case gộp chung
> 📄 **Code ví dụ:** [`examples/18-vi-du-9-switch-voi-nhieu-case-gop.js`](examples/18-vi-du-9-switch-voi-nhieu-case-gop.js)

### Ví dụ 10: Ternary trong function return
> 📄 **Code ví dụ:** [`examples/19-vi-du-10-ternary-trong-function-return.js`](examples/19-vi-du-10-ternary-trong-function-return.js)

## 🔬 So sánh với alternatives

| Cú pháp | Ưu điểm | Nhược điểm | Phù hợp nhất |
|---|---|---|---|
| `if...else` | Linh hoạt, mọi phép so sánh | Code dài với nhiều case | Điều kiện phức tạp, khoảng giá trị |
| `switch` | Gọn, dễ đọc khi nhiều case | Chỉ `===`, không so sánh khoảng | Giá trị cố định (ngày, mã, role) |
| Ternary | 1 dòng, expression | Chỉ 2 nhánh, khó đọc khi lồng | Gán biến, JSX, giá trị trả về |

> **Cách đọc bảng này:** ba "đối thủ" mỗi em một chân — cột **Phù hợp nhất** là câu trả lời nhanh nhất. Quy tắc chọn: giá trị cố định nhiều case → switch, điều kiện tính toán → if, gán hai đường một dòng → ternary.

## 📊 Performance & Best Practices

Mục này chốt "quy tắc chọn cú pháp" và danh sách best practices — đọc để code vừa đúng chuẩn vừa dễ bảo trì.

**Quy tắc chọn cú pháp**:
- 2-3 giá trị cố định → `switch` (rõ ràng, dễ bảo trì).
- Điều kiện so sánh linh hoạt → `if...else`.
- Gán 1 trong 2 giá trị → ternary.
- Hơn 6 case trong `switch` → cân nhắc object lookup map.

**Best practices**:
- Luôn có `default` trong `switch` để bắt trường hợp không mong đợi.
- Đặt điều kiện **chặt nhất lên đầu** trong `if...else if`.
- Dùng **guard clause** (return sớm) thay `else` lồng.
- Tránh **ternary lồng quá 2 cấp**.
- Luôn dùng `===` thay `==` — tránh bẫy ép kiểu.

## 🔗 Liên kết chéo

Mục này là "bản chỉ đường" sang các bài liên quan — tổng quan conditionals, ternary chi tiết, toán tử so sánh/logic và vòng lặp.

- Tổng quan Conditionals: `06_control-flow/README.md` — khái niệm cốt lõi, so sánh 3 cú pháp.
- Ternary chi tiết: `06_control-flow/01_conditionals/03_ternary/` — ví dụ ternary trong browser.
- Toán tử so sánh: `08_expressions-and-operators/01_operators/4_toan-tu-so-sanh.js` — hiểu `===` vs `==`.
- Toán tử logic: `08_expressions-and-operators/01_operators/5_toan-tu-logical.js` — kết hợp `&&` `||` `!`.
- Vòng lặp kết hợp điều kiện: `05_loops-and-iterations/01_loops/6_break-continue.js` — break/continue trong loop.
