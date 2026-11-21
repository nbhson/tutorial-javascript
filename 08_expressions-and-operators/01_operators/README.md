# Toán tử cơ bản (Operators — Basics) — Thực hành chi tiết — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu bộ "6 bài thực hành" về toán tử nền tảng — những ký hiệu bạn gõ hằng ngày. Đọc để biết mỗi file dạy nhóm toán tử nào, và hai kiến thức nào quan trọng nhất.

Thư mục này chứa **6 file demo** các toán tử nền tảng mà bạn dùng hằng ngày trong JavaScript. Đây là **nền tảng của mọi biểu thức** — không hiểu operator = không thể viết code đúng.

| File | Nhóm | Toán tử chính | File tương ứng |
|---|---|---|---|
| `1_toan-tu-so-hoc.js` | Số học (Arithmetic) | `+ - * ** / % ++ --` | Số học cơ bản |
| `2_toan-tu-chuoi.js` | Chuỗi (String) | `+` nối chuỗi | Nối string |
| `3_toan-tu-gan.js` | Gán (Assignment) | `= += -= *= /= **=` | Gán có điều kiện |
| `4_toan-tu-so-sanh.js` | So sánh (Comparison) | `== != > < >= <= === !==` | Phân biệt `==` vs `===` |
| `5_toan-tu-logical.js` | Logic (Logical) | `&& \|\| !` | Short-circuit evaluation |
| `6_toan-tu-prefix-postfix.js` | Tăng/giảm | `++ --` (tiền tố / hậu tố) | Prefix vs Postfix |

> **Cách đọc bảng này:** đây là "thực đơn 6 món" — mỗi dòng một file, cột **Toán tử chính** là nguyên liệu. Học theo thứ tự từ trên xuống là mượt nhất, vì các bài sau hay dùng kiến thức bài trước.

**Hai kiến thức quan trọng nhất** cần nắm từ nhóm này:

1. **`==` vs `===`**: `==` ép kiểu trước khi so sánh (`3 == "3"` → `true`), còn `===` so sánh nghiêm ngặt cả kiểu lẫn giá trị (`3 === "3"` → `false`). **Luôn dùng `===`** trừ khi có lý do đặc biệt.

2. **Prefix vs Postfix**: `n++` trả về **giá trị cũ** rồi mới tăng; `++n` tăng trước rồi **trả về giá trị mới**. Nhầm lẫn hai dạng này là nguồn lỗi kinh điển.

Ví von cho điểm 2: `n++` như giao hàng rồi mới cập nhật trạng thái đơn; `++n` là cập nhật đơn xong mới giao — cùng một hành động, nhưng giá trị "đơn hiện tại" đọc được là khác nhau.

File `4_toan-tu-so-sanh.js` liệt kê **7 giá trị falsy** quan trọng: `0`, `NaN`, `""`, `''`, `false`, `null`, `undefined` — những giá trị này đều đánh giá là `false` trong điều kiện `if`.

> **Tóm gọn 1 câu:** Toán tử là "bảng cửu chương" của JS — thuộc hai điều lớn: so sánh dùng `===`, và `n++` trả giá trị cũ còn `++n` trả giá trị mới.

## 📐 Cấu trúc / Cú pháp

Mục này đi qua từng nhóm toán tử — mỗi mục kèm file code, và có một bảng nhỏ về 7 falsy values mà bạn nên thuộc.

### Arithmetic — `1_toan-tu-so-hoc.js`
> 📄 **Code ví dụ:** [`examples/01-arithmetic-1-toan-tu-so-hoc-js.js`](examples/01-arithmetic-1-toan-tu-so-hoc-js.js)

**Quy tắc ép kiểu ngầm định**:
- `+` với string → nối: `1 + "5" === "15"`
- `- * / %` với string → ép thành số: `"5" - 1 === 4`
- `NaN` xuất hiện khi ép không được: `"abc" - 1 === NaN`

### Assignment — `3_toan-tu-gan.js`
> 📄 **Code ví dụ:** [`examples/02-assignment-3-toan-tu-gan-js.js`](examples/02-assignment-3-toan-tu-gan-js.js)

### Comparison — `4_toan-tu-so-sanh.js`
> 📄 **Code ví dụ:** [`examples/03-comparison-4-toan-tu-so-sanh-js.js`](examples/03-comparison-4-toan-tu-so-sanh-js.js)

**7 Falsy values** (đều đánh giá `false` trong `if`):
| Kiểu | Falsy values |
|---|---|
| number | `0`, `NaN` |
| string | `""`, `''` |
| boolean | `false` |
| null | `null` |
| undefined | `undefined` |

> **Cách đọc bảng này:** đây là "danh sách đen" — 7 giá trị mà mọi lập trình viên JS phải thuộc, vì `if` coi tất cả chúng là `false`. Học theo kiểu: "0 và NaN (số vô dụng), chuỗi rỗng, false, và hai anh em 'không có gì' là null/undefined".

### Logical — `5_toan-tu-logical.js`
> 📄 **Code ví dụ:** [`examples/04-logical-5-toan-tu-logical-js.js`](examples/04-logical-5-toan-tu-logical-js.js)

### Prefix/Postfix — `6_toan-tu-prefix-postfix.js`
> 📄 **Code ví dụ:** [`examples/05-prefix-postfix-6-toan-tu-prefix-postfix-js.js`](examples/05-prefix-postfix-6-toan-tu-prefix-postfix-js.js)

> **Tóm gọn 1 câu:** Mỗi nhóm toán tử một "tính cách" — nhớ quy tắc ép kiểu của `+`, danh sách 7 falsy, và thứ tự prefix/postfix là đi được 80% đường đời.

## ✅ Điểm mạnh

Mục này tóm tắt vì sao bộ demo này học hiệu quả — 10 lý do từ cách chia file cho tới code comment tiếng Việt.

1. **Bao phủ trọn bộ toán tử cơ bản** cần cho mọi dự án JavaScript.
2. **Mỗi file nhỏ, gọn** — chú thích tiếng Việt rõ ràng về ý nghĩa từng ký hiệu.
3. **Có ví dụ thực tế về ép kiểu** — `a + b` với `b` là chuỗi kết quả `"15"`, `a - b` ra số `-4`.
4. **Ghi rõ 7 falsy value** — kiến thức chống ngộ nhận khi dùng `if`.
5. **Nhấn mạnh `===` và sự khác nhau** giữa string và String object.
6. **Prefix vs Postfix minh họa rõ** — `a++` vs `++a` cho kết quả khác khi trong biểu thức.
7. **Chạy độc lập được từng file** bằng `node` — kiểm tra kết quả ngay.
8. **Short-circuit evaluation** giải thích rõ `&&` `||` hoạt động thế nào.
9. **File `1_toan-tu-so-hoc.js`** minh họa `**` (lũy thừa) — toán tử hiện đại thay `Math.pow()`.
10. **Code comment tiếng Việt** — dễ hiểu ngay cả với người mới.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "ghi chú từ hiện trường tai nạn" — 6 bẫy kinh điển của toán tử: `+` hai nghĩa, ép kiểu ngầm, `==` lạ lùng, NaN không tự bằng...

1. **`+` có hai nghĩa**: cộng số hoặc nối chuỗi, phụ thuộc vào kiểu toán hạng.
   > 📄 **Code ví dụ:** [`examples/06-bay-thuong-gap-han-che.js`](examples/06-bay-thuong-gap-han-che.js)

2. **Với `- * / %`, chuỗi số sẽ được ép thành số**:
   > 📄 **Code ví dụ:** [`examples/07-bay-thuong-gap-han-che.js`](examples/07-bay-thuong-gap-han-che.js)

3. **`==` với `null`/`undefined` và object** dễ gây kết quả bất ngờ — dùng `===` để an toàn.
   > 📄 **Code ví dụ:** [`examples/08-bay-thuong-gap-han-che.js`](examples/08-bay-thuong-gap-han-che.js)

4. **Quên thứ tự `a++`/`++a` khi kẹp trong biểu thức lớn** sẽ cho kết quả sai mà khó tìm.
   > 📄 **Code ví dụ:** [`examples/09-bay-thuong-gap-han-che.js`](examples/09-bay-thuong-gap-han-che.js)

5. **`==` có những cặp "lạ"** như `true == "1"` → `true`, `[] == ![]` → `true` — rất dễ hiểu nhầm nếu chỉ đọc lướt.
   > 📄 **Code ví dụ:** [`examples/10-bay-thuong-gap-han-che.js`](examples/10-bay-thuong-gap-han-che.js)

6. **`NaN === NaN` là `false`** — phải dùng `Number.isNaN()` để kiểm tra.
   > 📄 **Code ví dụ:** [`examples/11-bay-thuong-gap-han-che.js`](examples/11-bay-thuong-gap-han-che.js)

> **Tóm gọn 1 câu:** Tất cả bẫy đều xuất phát từ ép kiểu ngầm — hiểu quy tắc của `+` và dùng `===` là hóa giải được gần hết.

## 💡 Khi nào dùng

Mục này là "8 tình huống sử dụng hằng ngày" — từ điều kiện if, gán giá trị mặc định cho tới ép kiểu và kiểm tra typeof.

1. **So sánh giá trị trong mọi điều kiện** `if`/`while`/`switch` — luôn ưu tiên `===`/`!==`.
2. **Tính toán số học**, lũy thừa (`**`), chia lấy dư (`%`) để kiểm tra chẵn/lẻ.
3. **Cộng dồn dữ liệu** với `+=`, `*=`, tăng đếm trong vòng lặp bằng `++`.
4. **Nối chuỗi** tên, địa chỉ, chuỗi thông báo — nhưng ưu tiên template literal cho code hiện đại.
5. **Kiểm tra truthy/falsy** để quyết định nhánh code — nhớ 7 falsy values.
6. **Short-circuit với `&&` `||`** để gán giá trị mặc định: `const name = input || "Ẩn danh"`.
7. **`!!` để ép thành boolean** rõ ràng: `const isActive = !!(user && user.active)`.
8. **`typeof` để kiểm tra kiểu** trước khi xử lý: `if (typeof value === "number")`.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập 10 bài" — đi từ ép kiểu ngầm, so sánh `==` vs `===` cho tới NaN, unary `+` và template literal.

### Ví dụ 1: Arithmetic — ép kiểu ngầm (file `1_toan-tu-so-hoc.js`)
> 📄 **Code ví dụ:** [`examples/12-vi-du-1-arithmetic-ep-kieu-ngam-file.js`](examples/12-vi-du-1-arithmetic-ep-kieu-ngam-file.js)

### Ví dụ 2: Comparison — `==` vs `===` (file `4_toan-tu-so-sanh.js`)
> 📄 **Code ví dụ:** [`examples/13-vi-du-2-comparison-vs-file-4-toan.js`](examples/13-vi-du-2-comparison-vs-file-4-toan.js)

### Ví dụ 3: 7 Falsy Values — kiểm tra trong if
> 📄 **Code ví dụ:** [`examples/14-vi-du-3-7-falsy-values-kiem-tra.js`](examples/14-vi-du-3-7-falsy-values-kiem-tra.js)

### Ví dụ 4: Logical short-circuit (file `5_toan-tu-logical.js`)
> 📄 **Code ví dụ:** [`examples/15-vi-du-4-logical-short-circuit-file-5.js`](examples/15-vi-du-4-logical-short-circuit-file-5.js)

### Ví dụ 5: Prefix vs Postfix (file `6_toan-tu-prefix-postfix.js`)
> 📄 **Code ví dụ:** [`examples/16-vi-du-5-prefix-vs-postfix-file-6.js`](examples/16-vi-du-5-prefix-vs-postfix-file-6.js)

### Ví dụ 6: Assignment operators (file `3_toan-tu-gan.js`)
> 📄 **Code ví dụ:** [`examples/17-vi-du-6-assignment-operators-file-3-toan.js`](examples/17-vi-du-6-assignment-operators-file-3-toan.js)

### Ví dụ 7: String concatenation (file `2_toan-tu-chuoi.js`)
> 📄 **Code ví dụ:** [`examples/18-vi-du-7-string-concatenation-file-2-toan.js`](examples/18-vi-du-7-string-concatenation-file-2-toan.js)

### Ví dụ 8: NaN — đặc biệt của JavaScript
> 📄 **Code ví dụ:** [`examples/19-vi-du-8-nan-ac-biet-cua-javascript.js`](examples/19-vi-du-8-nan-ac-biet-cua-javascript.js)

### Ví dụ 9: Ép kiểu kỳ lạ với `==`
> 📄 **Code ví dụ:** [`examples/20-vi-du-9-ep-kieu-ky-la-voi.js`](examples/20-vi-du-9-ep-kieu-ky-la-voi.js)

### Ví dụ 10: Unary `+` ép kiểu nhanh
> 📄 **Code ví dụ:** [`examples/21-vi-du-10-unary-ep-kieu-nhanh.js`](examples/21-vi-du-10-unary-ep-kieu-nhanh.js)

## 🔬 So sánh với alternatives

| Toán tử | Alternative | Khi nào thay thế |
|---|---|---|
| `===` | `==` | Không bao giờ — luôn `===` |
| `**` | `Math.pow()` | `**` ngắn gọn hơn, `Math.pow` legacy |
| `||` | `??` | `??` chỉ xét null/undefined, `||` xét mọi falsy |
| `+` nối chuỗi | Template literal | Template literal hiện đại hơn, dễ đọc hơn |
| `Number()` | `+` unary | `+` ngắn gọn hơn, `Number()` rõ nghĩa hơn |
| `isNaN()` | `Number.isNaN()` | `Number.isNaN` không ép kiểu, chính xác hơn |
| `typeof null` | `value === null` | `typeof null === "object"` là bug lịch sử |

> **Cách đọc bảng này:** mỗi hàng là một "món cũ nên thay" — cột **Alternative** là lựa chọn hiện đại hơn, cột **Khi nào thay thế** nói rõ mức độ khuyến nghị (từ "không bao giờ dùng `==`" tới "nên thay vì tối ưu 10% tốc độ").

## 📊 Performance & Best Practices

Mục này chốt chuyện tốc độ (toán tử cơ bản đều rất nhanh) và danh sách quy tắc viết code nên tuân thủ.

**Performance**: Các toán tử cơ bản (`+`, `-`, `*`, `/`, `===`) đều **rất nhanh** — được tối ưu ở cấp độ engine. Không có difference đáng kể giữa các cách viết tương đương.

**Quy tắc coding**:
- **Luôn dùng `===` / `!==`** — trừ khi có lý do đặc biệt (so sánh `null` với `undefined`).
- **Dùng `()` rõ ràng** khi operator precedence không rõ — tránh bug khó tìm.
- **Prefers `??` over `||`** cho default values — `||` treat `0`, `""`, `false` như null.
- **Dùng `Number.isNaN()`** thay `isNaN()` — không ép kiểu ngầm.
- **Prefix `++i`** trong vòng for — mặc dù performance difference không đáng kể, nhưng convention phổ biến.
- **Tránh ép kiểu ngầm** — `+"42"`, `Number("42")` rõ ràng hơn `42 + ""` để convert.
- **Ghi chú 7 falsy values** — nhớ thuộc lòng để tránh bug trong `if` conditions.

**Benchmark** (không đáng kể trong app thông thường):
- `===` nhanh hơn `==` ~5-10% vì không cần type coercion.
- `**` nhanh hơn `Math.pow()` ~2x vì là native operator.
- `+` unary nhanh hơn `Number()` ~10% vì ít function call overhead.

## 🔗 Liên kết chéo

Mục này là "bản chỉ đường" sang các nhóm toán tử khác và chủ đề liên quan.

- Tổng quan Operators: `08_expressions-and-operators/README.md` — all operator groups overview.
- Bitwise: `08_expressions-and-operators/02_bitwise/app.js` — thao tác bit, bit flags.
- BigInt: `08_expressions-and-operators/03_bigint-operators/app.js` — số nguyên chính xác.
- Unary: `08_expressions-and-operators/05_unary/app.js` — typeof, void, delete, ép kiểu.
- String: `08_expressions-and-operators/06_string-operators/app.js` — nối chuỗi nâng cao.
- Comparison sâu: `08_expressions-and-operators/01_operators/4_toan-tu-so-sanh.js` — 7 falsy values chi tiết.
- Conditionals: `06_control-flow/01_conditionals/5_condition/1_if.js` — dùng operator trong if condition.
- Callbacks: `09_functions/01_parameters-and-arrow/01_callbacks/` — arrow function dùng operator.
