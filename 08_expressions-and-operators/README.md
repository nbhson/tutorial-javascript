# Biểu thức và Toán tử (Expressions & Operators) — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Một **expression** (biểu thức) là bất kỳ đoạn code nào **trả về một giá trị** — ví dụ `5 + 3`, `a > b`, `x = 10`, `"hello"`. Hãy hình dung expression như một máy bán hàng tự động: bỏ gì vào nó cũng nhả ra một kết quả. Mọi thứ trong JavaScript đều là expression (hoặc có thể dùng ở vị trí expression), kể cả function call, object literal, array literal.

Một **operator** (toán tử) là ký hiệu thực hiện thao tác lên các *operand* (toán hạng) để tạo ra giá trị mới. JavaScript có rất nhiều nhóm toán tử, và đây là lộ trình học đầy đủ theo roadmap.sh — từ cơ bản đến các toán tử ít dùng nhưng vẫn cần biết mặt:

| Thư mục | Nhóm toán tử | Ví dụ | Mức độ phổ biến |
|---|---|---|---|
| `01_operators/` | Cơ bản: số học, chuỗi, gán, so sánh, logical, prefix/postfix | `+`, `**`, `=`, `===`, `&&`, `++` | ⭐⭐⭐⭐⭐ Rất phổ biến |
| `02_bitwise/` | Bitwise — thao tác trên từng bit | `&`, `|`, `^`, `~`, `<<`, `>>`, `>>>` | ⭐⭐ Trung bình |
| `03_bigint-operators/` | Toán tử trên số BigInt | `10n + 5n`, `2n ** 10n` | ⭐⭐ Ngày càng quan trọng |
| `04_comma/` | Dấu phẩy — trả về toán hạng cuối | `(1, 2, 3) → 3` | ⭐ Hiếm dùng |
| `05_unary/` | Toán tử một ngôi | `typeof`, `void`, `delete`, `+`, `-`, `!` | ⭐⭐⭐ Phổ biến |
| `06_string-operators/` | Nối chuỗi | `+`, `+=`, `.concat()` | ⭐⭐⭐⭐ Phổ biến |

> **Cách đọc bảng này:** mỗi dòng là một thư mục/nhóm toán tử trong chương này; cột **Ví dụ** cho thấy mặt chữ của từng nhóm, cột **Mức độ phổ biến** gợi ý mức độ cần ưu tiên học. Đọc từ trên xuống là đúng thứ tự lộ trình.

**Quan điểm then chốt**: hiểu rõ operator giúp bạn đọc code của người khác (npm packages, thư viện) không lúng túng, và viết code đúng ý đồ (intent) — không bị bẫy bởi implicit type coercion hay operator precedence.

> **Tóm gọn 1 câu:** Expression là "mọi thứ nhả ra một giá trị", operator là "cây cờ lê vặn lên giá trị đó" — chương này trang bị trọn bộ cờ lê theo lộ trình roadmap.sh.

## 📐 Cấu trúc / Cú pháp

Mục này dẫn đường tới code mẫu của từng nhóm toán tử — coi nó như mục lục: cần nhóm nào thì mở đúng file ví dụ của nhóm đó.

### Nhóm 1: Arithmetic (Số học) — `01_operators/1_toan-tu-so-hoc.js`
> 📄 **Code ví dụ:** [`examples/01-nhom-1-arithmetic-so-hoc-01-operators-1.js`](examples/01-nhom-1-arithmetic-so-hoc-01-operators-1.js)

### Nhóm 2: Assignment (Gán) — `01_operators/3_toan-tu-gan.js`
> 📄 **Code ví dụ:** [`examples/02-nhom-2-assignment-gan-01-operators-3-toan.js`](examples/02-nhom-2-assignment-gan-01-operators-3-toan.js)

### Nhóm 3: Comparison (So sánh) — `01_operators/4_toan-tu-so-sanh.js`
> 📄 **Code ví dụ:** [`examples/03-nhom-3-comparison-so-sanh-01-operators-4.js`](examples/03-nhom-3-comparison-so-sanh-01-operators-4.js)

### Nhóm 4: Logical (Logic) — `01_operators/5_toan-tu-logical.js`
> 📄 **Code ví dụ:** [`examples/04-nhom-4-logical-logic-01-operators-5-toan.js`](examples/04-nhom-4-logical-logic-01-operators-5-toan.js)

### Nhóm 5: Bitwise — `02_bitwise/app.js`
> 📄 **Code ví dụ:** [`examples/05-nhom-5-bitwise-02-bitwise-app-js.js`](examples/05-nhom-5-bitwise-02-bitwise-app-js.js)

### Nhóm 6: BigInt — `03_bigint-operators/app.js`
> 📄 **Code ví dụ:** [`examples/06-nhom-6-bigint-03-bigint-operators-app-js.js`](examples/06-nhom-6-bigint-03-bigint-operators-app-js.js)

### Nhóm 7: Comma — `04_comma/app.js`
> 📄 **Code ví dụ:** [`examples/07-nhom-7-comma-04-comma-app-js.js`](examples/07-nhom-7-comma-04-comma-app-js.js)

### Nhóm 8: Unary — `05_unary/app.js`
> 📄 **Code ví dụ:** [`examples/08-nhom-8-unary-05-unary-app-js.js`](examples/08-nhom-8-unary-05-unary-app-js.js)

### Nhóm 9: String — `06_string-operators/app.js`
> 📄 **Code ví dụ:** [`examples/09-nhom-9-string-06-string-operators-app-js.js`](examples/09-nhom-9-string-06-string-operators-app-js.js)

> **Tóm gọn 1 câu:** Chín nhóm toán tử được đặt trong chín "ngăn kéo" riêng — mở đúng ngăn là thấy ngay code mẫu chạy được.

## ✅ Điểm mạnh

Mục này tóm lại vì sao chương này đáng học kỹ — nó là nền móng cho gần như mọi phần JavaScript phía sau.

1. **Phủ đầy đủ lộ trình roadmap.sh** — từ cơ bản đến các toán tử ít dùng nhưng vẫn cần biết.
2. **Mỗi nhóm có thư mục riêng** với ví dụ chạy được ngay, dễ tìm lại khi cần.
3. **Biết đủ nhóm toán tử** giúp đọc code của người khác (npm, thư viện) không lúng túng.
4. **Là nền tảng hiểu rõ "biểu thức"** — khái niệm xuyên suốt mọi part sau này (ternary, short-circuit, template...).
5. **Ví dụ minh họa tính toán thực tế** — so sánh `3 == "3"` vs `3 === "3"`, bit flags, BigInt.
6. **Toán tử bitwise** cho phép tối ưu thấp level — bit flags, mask, rapid multiply/divide.
7. **BigInt** khắc phục giới hạn Number — chính xác tuyệt đối với số nguyên lớn.
8. **Unary operators** (`typeof`, `!!`, `+`) là công cụ ép kiểu nhanh gọn không cần hàm.
9. **String operators** (`+`, `+=`, `.concat()`) là nền tảng của string manipulation.
10. **Comma operator** tuy hiếm nhưng hữu ích trong `for` loop với nhiều biến đếm.

> **Tóm gọn 1 câu:** Học kỹ toán tử là mua "bảo hiểm đọc code": code người khác viết sao bạn cũng hiểu, và bạn không tự dẫm phải bẫy ép kiểu.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" của toán tử JS — đọc một lượt để biết chỗ nào dễ sảy chân, đặc biệt là `==` và precedence.

1. **`==` dễ gây lỗi ngầm do tự ép kiểu** — ưu tiên `===` / `!==` trong mọi trường hợp.
   > 📄 **Code ví dụ:** [`examples/10-bay-thuong-gap-han-che.js`](examples/10-bay-thuong-gap-han-che.js)

2. **Prefix (`++i`) và postfix (`i++`) cho kết quả khác nhau khi nằm trong biểu thức**.
   > 📄 **Code ví dụ:** [`examples/11-bay-thuong-gap-han-che.js`](examples/11-bay-thuong-gap-han-che.js)

3. **BigInt không trộn được với Number** trong cùng phép toán — lỗi `TypeError`.
   > 📄 **Code ví dụ:** [`examples/12-bay-thuong-gap-han-che.js`](examples/12-bay-thuong-gap-han-che.js)

4. **Bitwise chỉ hoạt động trên số 32-bit** — kết quả có thể gây bất ngờ với số lớn.
   > 📄 **Code ví dụ:** [`examples/13-bay-thuong-gap-han-che.js`](examples/13-bay-thuong-gap-han-che.js)

5. **`typeof null` trả về `"object"`** — lỗi lịch sử của JavaScript, đừng dùng để kiểm tra null.
   > 📄 **Code ví dụ:** [`examples/14-bay-thuong-gap-han-che.js`](examples/14-bay-thuong-gap-han-che.js)

6. **Thứ tự operator precedence** — `+` ưu tiên cao hơn `===`, cần `()` rõ ràng.
   > 📄 **Code ví dụ:** [`examples/15-bay-thuong-gap-han-che.js`](examples/15-bay-thuong-gap-han-che.js)

7. **`delete` chỉ xóa property của object**, không xóa biến.
   > 📄 **Code ví dụ:** [`examples/16-bay-thuong-gap-han-che.js`](examples/16-bay-thuong-gap-han-che.js)

8. **`eval()` chạy mã động** — nguy hiểm (code injection) và chậm — hạn chế tối đa.

> **Tóm gọn 1 câu:** Bẫy nguy hiểm nhất đến từ sự "tự động": `==` tự ép kiểu, prefix/postfix tự đổi giá trị — dùng `===` và thêm `()` là tránh được phần lớn.

## 💡 Khi nào dùng

Mục này là thực đơn tình huống thực tế — gần như dòng code nào của bạn cũng rơi vào một trong các trường hợp dưới đây.

1. **Tính toán, so sánh, gán giá trị** — diễn ra trong gần như mọi dòng code.
2. **Viết điều kiện phức tạp** với `&&`, `||`, `!` — đặc biệt với short-circuit để đặt giá trị mặc định.
3. **Xử lý quyền, cờ trạng thái** (permissions) với phép toán bitwise — `READ | WRITE`, `perm & READ`.
4. **Làm việc với số nguyên siêu lớn** vượt quá `Number.MAX_SAFE_INTEGER` → BigInt.
5. **Kiểm tra kiểu** với `typeof`, trả về `undefined` bằng `void` (vd: THJS `void 0`), xóa thuộc tính bằng `delete`.
6. **Nối chuỗi động** — template literal hiện đại hơn, nhưng `+` vẫn phổ biến trong code legacy.
7. **Arrow function implicit return** — `x => x * 2` dùng toán tử trong expression body.
8. **Ternary operator** — `cond ? a : b` chọn giá trị trong một expression.

> **Tóm gọn 1 câu:** Toán tử xuất hiện ở mọi dòng code — bảng "khi nào dùng" này chính là bản đồ cho công việc hằng ngày của bạn.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này gồm 10 ví dụ xếp từ cơ bản đến nâng cao — đọc code theo thứ tự là ôn được toàn bộ nhóm toán tử trong chương.

### Ví dụ 1: Arithmetic + String coercion (file `1_toan-tu-so-hoc.js`)
> 📄 **Code ví dụ:** [`examples/17-vi-du-1-arithmetic-string-coercion-file-1.js`](examples/17-vi-du-1-arithmetic-string-coercion-file-1.js)

### Ví dụ 2: Comparison — `==` vs `===` (file `4_toan-tu-so-sanh.js`)
> 📄 **Code ví dụ:** [`examples/18-vi-du-2-comparison-vs-file-4-toan.js`](examples/18-vi-du-2-comparison-vs-file-4-toan.js)

### Ví dụ 3: Prefix vs Postfix (file `6_toan-tu-prefix-postfix.js`)
> 📄 **Code ví dụ:** [`examples/19-vi-du-3-prefix-vs-postfix-file-6.js`](examples/19-vi-du-3-prefix-vs-postfix-file-6.js)

### Ví dụ 4: Bitwise — bit flags (file `app.js` trong `02_bitwise/`)
> 📄 **Code ví dụ:** [`examples/20-vi-du-4-bitwise-bit-flags-file-app.js`](examples/20-vi-du-4-bitwise-bit-flags-file-app.js)

### Ví dụ 5: BigInt — số nguyên chính xác (file `app.js` trong `03_bigint-operators/`)
> 📄 **Code ví dụ:** [`examples/21-vi-du-5-bigint-so-nguyen-chinh-xac.js`](examples/21-vi-du-5-bigint-so-nguyen-chinh-xac.js)

### Ví dụ 6: Comma operator (file `app.js` trong `04_comma/`)
> 📄 **Code ví dụ:** [`examples/22-vi-du-6-comma-operator-file-app-js.js`](examples/22-vi-du-6-comma-operator-file-app-js.js)

### Ví dụ 7: Unary operators (file `app.js` trong `05_unary/`)
> 📄 **Code ví dụ:** [`examples/23-vi-du-7-unary-operators-file-app-js.js`](examples/23-vi-du-7-unary-operators-file-app-js.js)

### Ví dụ 8: String operators (file `app.js` trong `06_string-operators/`)
> 📄 **Code ví dụ:** [`examples/24-vi-du-8-string-operators-file-app-js.js`](examples/24-vi-du-8-string-operators-file-app-js.js)

### Ví dụ 9: Logical operators — short-circuit evaluation
> 📄 **Code ví dụ:** [`examples/25-vi-du-9-logical-operators-short-circuit-evaluation.js`](examples/25-vi-du-9-logical-operators-short-circuit-evaluation.js)

### Ví dụ 10: Operator precedence — dùng `()` để rõ ràng
> 📄 **Code ví dụ:** [`examples/26-vi-du-10-operator-precedence-dung-e-ro.js`](examples/26-vi-du-10-operator-precedence-dung-e-ro.js)

> **Tóm gọn 1 câu:** 10 ví dụ là 10 lần "tập cờ lê": từ phép số học đến precedence — mỗi bài củng cố một nhóm toán tử.

## 🔬 So sánh với alternatives

Mục này đặt từng toán tử cạnh phương án thay thế — đọc để chọn đúng công cụ thay vì dùng "quen tay" một kiểu cho mọi tình huống.

| Toán tử | Alternatives | Khi nào |
|---|---|---|
| `===` | `==` | Luôn dùng `===` — tránh bẫy ép kiểu |
| `**` | `Math.pow()` | `**` ngắn gọn hơn, ES2016 |
| `??` | `\|\|` | `??` chỉ xét null/undefined, `||` xét mọi falsy |
| Template literal | String concat `+` | Template literal đọc dễ hơn, hỗ trợ multiline |
| Bitwise | Math operations | Bitwise nhanh hơn cho nhân/chia lũy thừa 2 |
| BigInt | Number | BigInt cho số > 2^53-1, Number cho số thông thường |
| `typeof` | `instanceof` | `typeof` cho primitive, `instanceof` cho object type |

> **Cách đọc bảng này:** cột **Toán tử** là lựa chọn bạn nên có, cột **Alternatives** là phương án khác, cột **Khi nào** trả lời trực tiếp "dùng cái nào lúc nào". Dòng đầu (`===` vs `==`) là quy tắc vàng đáng nhớ nhất.

## 📊 Performance & Best Practices

Mục này nói về thứ tự ưu tiên và thói quen viết tốt — đọc để code không chỉ chạy đúng mà còn dễ hiểu với người đọc sau. Hãy hình dung precedence như luật ưu tiên nơi giao lộ: xe nào được đi trước đã được quy định sẵn, và thêm `()` là tự đặt biển báo cho rõ ràng.

**Operator precedence** (từ cao xuống thấp, quan trọng cho readability):
1. `()` — grouping
2. `.` `[]` — property access
3. `new` `()` — function call
4. `++` `--` — unary increment/decrement
5. `!` `~` `+` `-` `typeof` `void` `delete` — unary operators
6. `*` `/` `%` — multiplication
7. `+` `-` — addition
8. `<<` `>>` `>>>` — bitwise shift
9. `<` `>` `<=` `>=` — comparison
10. `===` `!==` `==` `!=` — equality
11. `&` — bitwise AND
12. `^` — bitwise XOR
13. `|` — bitwise OR
14. `&&` — logical AND
15. `||` — logical OR
16. `??` — nullish coalescing
17. `? :` — ternary
18. `=` `+=` `-=` etc. — assignment

**Best practices**:
- **Luôn dùng `===` / `!==`** thay `==` / `!=` — trừ khi có lý do rõ ràng.
- **Dùng `()` rõ ràng** khi precedence không rõ — code đọc easier.
- **Prefix vs Postfix**: dùng prefix (`++i`) khi cần giá trị mới ngay, postfix (`i++`) khi cần giá trị cũ.
- **BigInt**: dùng khi làm việc với số > `Number.MAX_SAFE_INTEGER` (ID, tài chính, crypto).
- **Bitwise**: chỉ dùng khi thực sự cần (bit flags, image processing) — không dùng thay cho math thông thường.
- **Tránh `delete`** trên object properties trong performance-critical code — có thể de-optimize engine.
- **Comma operator**: hạn chế dùng — chỉ trong `for` loop với nhiều biến đếm.
- **Unary `+`/`-`** ép kiểu nhanh hơn `Number()`: `+"42"` vs `Number("42")`.

> **Tóm gọn 1 câu:** Mặc định dùng `===`, thêm `()` khi precedence mơ hồ, và chỉ gọi bitwise/BigInt khi bài toán thật sự cần — đó là toàn bộ tinh thần best practice của chương.

## 🔗 Liên kết chéo

- operadores cơ bản: `08_expressions-and-operators/01_operators/` — 6 file từ số học đến prefix/postfix.
- Bitwise: `08_expressions-and-operators/02_bitwise/app.js` — bit flags, quyền đọcghi.
- BigInt: `08_expressions-and-operators/03_bigint-operators/app.js` — số nguyên chính xác.
- Comma: `08_expressions-and-operators/04_comma/app.js` — toán tử phẩy.
- Unary: `08_expressions-and-operators/05_unary/app.js` — typeof, void, delete, ép kiểu.
- String: `08_expressions-and-operators/06_string-operators/app.js` — nối chuỗi.
- Conditionals: `06_control-flow/01_conditionals/` — ternary operator dùng toán tử `? :`.
- Callbacks: `09_functions/01_parameters-and-arrow/01_callbacks/` — arrow function dùng operator trong body.
