# Điều kiện (Conditionals) — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này là "bản đồ tổng thể" của rẽ nhánh: conditionals là gì, ba cú pháp nào có sẵn, và thư mục này chia thành những phần nào. Đọc để định vị trước khi đi vào từng bài.

**Conditionals** (cấu trúc điều kiện) là các cấu trúc cho phép chương trình **chọn nhánh thực thi dựa trên điều kiện**. Khi JavaScript gặp câu lệnh điều kiện, engine sẽ **đánh giá biểu thức điều kiện** thành `true` hoặc `false` (thực ra là truthy/falsy), rồi **rẽ sang nhánh tương ứng** — chỉ chạy nhánh được chọn, bỏ qua các nhánh khác.

Ví von: chương trình như người lái xe tới ngã ba — nhìn biển hiệu (điều kiện), rồi rẽ đúng làn được chọn; các làn còn lại thì xe không đi, dù biển có ghi gì cũng vậy.

JavaScript cung cấp **ba cú pháp điều kiện chính**, mỗi cú pháp phù hợp một kiểu bài toán:

| Cú pháp | Phạm vi | Đặc điểm nhận dạng |
|---|---|---|
| `if...else if...else` | Mọi loại điều kiện | So sánh phức hợp, khoảng giá trị, kết hợp `&&` `||` `!` |
| `switch...case` | Giá trị cố định | So sánh `===` một biểu thức với nhiều trường hợp rời rạc |
| `x ? a : b` | Hai lựa chọn | Viết gọn if/else thành một expression, thường dùng gán/trả về |

> **Cách đọc bảng này:** ba "cỡ ngã rẽ" xếp từ đa năng đến chuyên biệt — cột **Phạm vi** nói rõ lãnh địa của từng cú pháp. Chọn sai lãnh địa (ví dụ dùng `switch` để so sánh khoảng) là code không chạy như ý.

Phân nhánh trong thư mục này:

- **`5_condition/`** — ba file thực hành: `1_if.js` (if/else if/else), `2_switch-case.js` (switch/case/break/default), `3_toan-tu-3-ngoi.js` (ternary operator).
- **`03_ternary/`** — ví dụ ternary được load qua `index.html` + `app.js`, chạy trong browser Console.

Điểm khác biệt cốt lõi cần nhớ: `if` dùng được với **mọi phép so sánh** (`>`, `<`, `>=`, `<=`, `!=`), `switch` chỉ dùng được với **so sánh bằng** (`===`), và ternary chỉ hỗ trợ **2 nhánh đúng/sai**.

> **Tóm gọn 1 câu:** Conditionals là biển báo rẽ nhánh của code — `if` đi mọi đường, `switch` chỉ nhận sóng `===`, ternary chỉ chốt nhanh hai chiều.

## 📐 Cấu trúc / Cú pháp

Mục này đi qua ba cú pháp một lượt — mỗi mục chốt "cơ chế vận hành" và kèm link file code.

### `if...else if...else`
> 📄 **Code ví dụ:** [`examples/01-if-else-if-else.js`](examples/01-if-else-if-else.js)

**Lưu ý quan trọng**: các nhánh `else if` chạy **theo thứ tự từ trên xuống**. Nhánh đầu tiên **đúng** sẽ thắng — các nhánh phía sau, dù đúng cũng không chạy. Do đó, **thứ tự sắp xếp điều kiện rất quan trọng**.

### `switch...case`
> 📄 **Code ví dụ:** [`examples/02-switch-case.js`](examples/02-switch-case.js)

**Cơ chế hoạt động**: `switch` so sánh biểu thức với từng `case` bằng **nghiêm ngặt `===`** (kiểu dữ liệu cũng phải khớp). Khi tìm thấy case khớp, chạy code từ đó xuống cho đến khi gặp `break` hoặc hết switch.

### Ternary (`? :`)
> 📄 **Code ví dụ:** [`examples/03-ternary.js`](examples/03-ternary.js)

**Quy tắc viết tắt**:
- Một tham số: `cond ? a : b`
- Không tham số: `cond ? a : b` (vẫn cần `()`)
- Return object: `() => ({ key: value })` — bắt buộc bọc `()`
- Implicit return: `x => x * 2` — tự động return (chỉ khi thân là 1 biểu thức)

> **Tóm gọn 1 câu:** Ba cú pháp, ba cách rẽ: `if` lấy nhánh đầu tiên đúng, `switch` trượt xuống tới `break`, ternary chọn một trong hai giá trị.

## ✅ Điểm mạnh

Mục này kể 10 "sở trường" của bộ công cụ rẽ nhánh — từ đọc tự nhiên như tiếng Việt cho tới guard clause pattern.

1. **`if...else` đọc tự nhiên** — giống ngôn ngữ tiếng Việt, linh hoạt với mọi loại điều kiện kết hợp `&&`, `||`, `!`, phép so sánh.
2. **`switch` gọn gàng** khi có từ 3-4 nhánh giá trị rời rạc trở lên — dễ thêm bớt trường hợp, code ngắn hơn if/else chain.
3. **`switch` dùng `===`** nên không có bẫy ép kiểu như `==` — an toàn hơn, kết quả dự đoán được.
4. **Ternary giúp giảm dòng code** — chuyển 5-7 dòng `if/else` thành 1 dòng, đặc biệt hữu ích khi gán biến hoặc làm giá trị trả về.
5. **Các cấu trúc này lồng nhau được** — kết hợp với vòng lặp và hàm để tạo logic phức tạp.
6. **Được minh họa bằng dữ liệu thực tế** — thứ trong tuần, tên tiếng Việt có dấu — dễ liên tưởng.
7. **Fall-through có chủ đích** trong `switch` — gộp nhiều case cùng hành vi (ví dụ: thứ 2-6 đều là "ngày làm việc").
8. **Guard clause pattern** — dùng `if (condition) return` sớm để tránh `else` lồng nhau, code phẳng hơn.
9. **Ternary là expression** — có thể dùng trong JSX, template literal, làm đối số hàm, gán biến.
10. **Kết hợp với toán tử logic** — `&&` `||` `!` giúp viết điều kiện ngắn gọn (short-circuit evaluation).

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "ghi chú từ hiện trường tai nạn" — 7 bẫy kinh điển với rẽ nhánh: quên `break`, truthy/falsy ngầm, ternary lồng sâu, `else` thừa...

1. **Quên `break` trong `switch`** — fall-through chạy tiếp các `case` phía sau, gây kết quả sai. Đây là lỗi kinh điển nhất.
   > 📄 **Code ví dụ:** [`examples/04-bay-thuong-gap-han-che.js`](examples/04-bay-thuong-gap-han-che.js)

2. **`switch` dùng so sánh nghiêm ngặt `===`** — `"2"` (chuỗi) không khớp với `2` (số).
   > 📄 **Code ví dụ:** [`examples/05-bay-thuong-gap-han-che.js`](examples/05-bay-thuong-gap-han-che.js)

3. **`if (x)` kiểm tra truthy/falsy** — `0`, `""`, `null`, `NaN` đều falsy, không phải lúc nào cũng là `false`.
   > 📄 **Code ví dụ:** [`examples/06-bay-thuong-gap-han-che.js`](examples/06-bay-thuong-gap-han-che.js)

4. **`else if` theo thứ tự** — nhánh đầu tiên đúng sẽ thắng, các nhánh sau dù đúng cũng bỏ qua. Sắp xếp sai điều kiện = kết quả sai.
   > 📄 **Code ví dụ:** [`examples/07-bay-thuong-gap-han-che.js`](examples/07-bay-thuong-gap-han-che.js)

5. **Nếu đã `return` trong mọi nhánh** — không cần `else` — code dài dòng hơn mức cần.
   > 📄 **Code ví dụ:** [`examples/08-bay-thuong-gap-han-che.js`](examples/08-bay-thuong-gap-han-che.js)

6. **Ternary lồng nhau quá nhiều** — khó đọc, khó bảo trì. Chuyển sang `if/else` khi logic phức tạp.
   > 📄 **Code ví dụ:** [`examples/09-bay-thuong-gap-han-che.js`](examples/09-bay-thuong-gap-han-che.js)

7. **Side-effect trong nhánh ternary** — gây khó kiểm tra và bảo trì.
   > 📄 **Code ví dụ:** [`examples/10-bay-thuong-gap-han-che.js`](examples/10-bay-thuong-gap-han-che.js)

> **Tóm gọn 1 câu:** Bẫy rẽ nhánh phần lớn là "quên phanh" (break) và "quên luật chơi" (`===` nghiêm ngặt, truthy/falsy ngầm) — hai chữ đó nhớ là tránh gần hết.

## 💡 Khi nào dùng

Mục này là "la bàn chọn cú pháp" — bốn tình huống tiêu biểu, kể cả khi nên kết hợp cả ba.

1. **`if`** — khi điều kiện không tương đương đơn giản: so sánh khoảng giá trị (`score >= 8`), kết hợp nhiều điều kiện (`age >= 18 && hasID`), hoặc kiểm tra truthy/falsy.
2. **`switch`** — khi một biến chỉ nhận vài giá trị cụ thể: ngày trong tuần (1-7), mã trạng thái HTTP (200, 404, 500), role người dùng (`"admin"`, `"user"`).
3. **Ternary** — khi chỉ cần chọn 1 trong 2 giá trị để gán/trả về/in ra: `const label = isActive ? "Bật" : "Tắt"`.
4. **Kết hợp cả ba** — khi một hàm cần nhiều bước rẽ nhánh, ví dụ: kiểm tra đầu vào (`if`), chọn hành vi theo type (`switch`), gán giá trị mặc định (ternary).

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập 10 bài" — từ if/switch/ternary cơ bản tới guard clause, case gộp chung và object lookup.

### Ví dụ 1: `if...else if...else` cơ bản (file `1_if.js`)
> 📄 **Code ví dụ:** [`examples/11-vi-du-1-if-else-if-else-co.js`](examples/11-vi-du-1-if-else-if-else-co.js)

### Ví dụ 2: `switch...case` (file `2_switch-case.js`)
> 📄 **Code ví dụ:** [`examples/12-vi-du-2-switch-case-file-2-switch.js`](examples/12-vi-du-2-switch-case-file-2-switch.js)

### Ví dụ 3: Ternary — toán tử ba ngôi (file `3_toan-tu-3-ngoi.js`)
> 📄 **Code ví dụ:** [`examples/13-vi-du-3-ternary-toan-tu-ba-ngoi.js`](examples/13-vi-du-3-ternary-toan-tu-ba-ngoi.js)

### Ví dụ 4: Ternary trong app.js (file `03_ternary/app.js`)
> 📄 **Code ví dụ:** [`examples/14-vi-du-4-ternary-trong-app-js-file.js`](examples/14-vi-du-4-ternary-trong-app-js-file.js)

### Ví dụ 5: Switch với nhiều case gộp chung (fall-through có chủ đích)
> 📄 **Code ví dụ:** [`examples/15-vi-du-5-switch-voi-nhieu-case-gop.js`](examples/15-vi-du-5-switch-voi-nhieu-case-gop.js)

### Ví dụ 6: If với guard clause — tránh else lồng
> 📄 **Code ví dụ:** [`examples/16-vi-du-6-if-voi-guard-clause-tranh.js`](examples/16-vi-du-6-if-voi-guard-clause-tranh.js)

### Ví dụ 7: Ternary chọn UI component
> 📄 **Code ví dụ:** [`examples/17-vi-du-7-ternary-chon-ui-component.js`](examples/17-vi-du-7-ternary-chon-ui-component.js)

### Ví dụ 8: If kết hợp && || — điều kiện phức tạp
> 📄 **Code ví dụ:** [`examples/18-vi-du-8-if-ket-hop-ieu-kien.js`](examples/18-vi-du-8-if-ket-hop-ieu-kien.js)

### Ví dụ 9: Switch thay thế if-chain dài
> 📄 **Code ví dụ:** [`examples/19-vi-du-9-switch-thay-the-if-chain.js`](examples/19-vi-du-9-switch-thay-the-if-chain.js)

### Ví dụ 10: Ternary trong function return
> 📄 **Code ví dụ:** [`examples/20-vi-du-10-ternary-trong-function-return.js`](examples/20-vi-du-10-ternary-trong-function-return.js)

## 🔬 So sánh với alternatives

| Tình huống | Cú pháp phù hợp nhất | Lý do |
|---|---|---|
| So sánh khoảng (`>`, `<`, `>=`) | `if...else` | `switch` không hỗ trợ so sánh khoảng |
| Nhiều giá trị cố định (1-7 ngày) | `switch` | Ngắn gọn, dễ thêm case, tránh lặp `else if` |
| Gán 1 trong 2 giá trị | Ternary | Expression, 1 dòng, rõ ý đồ |
| Control flow phức tạp nhiều tầng | `if` + guard clause | Đọc dễ hơn switch nested hoặc ternary lồng |
| Chọn hành vi theo type string | Object lookup | Nhanh hơn switch khi số case > 5 |
| JSX conditional rendering | Ternary | Viết inline, gọn trong React/Vue template |

> **Cách đọc bảng này:** cột **Tình huống** là câu hỏi, cột **Cú pháp phù hợp nhất** là câu trả lời — tìm đúng hàng khớp bài toán của bạn là xong. Đáng chú ý: càng về cuối bảng, giải pháp càng "rời" khỏi if/switch truyền thống (object lookup, ternary JSX).

## 📊 Performance & Best Practices

Mục này chốt quy tắc chọn cú pháp, quy tắc code sạch, và benchmark (đa số không đáng kể trong app thường).

**Quy tắc chọn**:
- 2-3 giá trị cố định → `switch` (rõ ràng, jump table tối ưu).
- Điều kiện so sánh linh hoạt → `if...else`.
- Gán giá trị điều kiện → ternary.
- Hơn 5-6 case trong `switch` → cân nhắc object lookup map.
- Nhiều điều kiện kết hợp (`&&` `||`) → `if`.

**Quy tắc code sạch**:
- Luôn có `default` trong `switch` để bắt trường hợp không mong đợi.
- Đặt điều kiện **chặt nhất lên đầu** trong `if...else if` chain.
- Dùng **guard clause** (return sớm) thay `else` lồng nhau.
- Tránh **ternary lồng quá 2 cấp** — chuyển sang if/else.
- Không dùng ternary cho side-effect — chỉ dùng khi cần **giá trị**.

**Benchmark** (không đáng kể trong app thông thường):
- `switch` với 5+ case: nhanh hơn `if...else if` chain (~10-20%) do engine tối ưu jump table.
- Ternary: không ảnh hưởng performance — chỉ syntax sugar.
- Object lookup map: O(1) so với O(n) của if-chain — đáng kể khi case > 10.

## 🔗 Liên kết chéo

Mục này là "bản chỉ đường" sang các bài thực hành và chủ đề liên quan.

- Thực hành `if`/`switch`/ternary: `06_control-flow/01_conditionals/5_condition/` — `1_if.js`, `2_switch-case.js`, `3_toan-tu-3-ngoi.js`.
- Ternary trong browser: `06_control-flow/01_conditionals/03_ternary/app.js` + `index.html`.
- Toán tử logic (`&&`, `||`, `!`): `08_expressions-and-operators/01_operators/5_toan-tu-logical.js`.
- So sánh nghiêm ngặt: `08_expressions-and-operators/01_operators/4_toan-tu-so-sanh.js`.
- Vòng lặp đi kèm điều kiện: `05_loops-and-iterations/01_loops/6_break-continue.js`.
- Throw lỗi khi điều kiện sai: `07_exceptional-handling/01_throw/app.js`.
