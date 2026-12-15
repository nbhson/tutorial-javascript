# Toán tử một ngôi (Unary Operators) — Thực hành chi tiết — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

**Toán tử một ngôi** (unary operator) là toán tử chỉ cần **một toán hạng duy nhất** để tạo ra giá trị. Hãy hình dung một chiếc gương: chỉ cần một người đứng trước là phản chiếu được. Khác với binary operator (`+`, `-`, `===`) cần đủ 2 operand mới "tính chuyện" được — như chiếc cân phải có hai bên đĩa — unary chỉ làm việc với một giá trị.

Vậy nhóm này quan trọng ở đâu? Nó chứa những phép **"kiểm tra và biến đổi"** bạn sẽ dùng hằng ngày trong JavaScript:

| Toán tử | Công dụng | Ví dụ | Kết quả |
|---|---|---|---|
| `typeof` | Trả về tên kiểu dữ liệu | `typeof 123` | `"number"` |
| `void` | Trả về `undefined` | `void 0` | `undefined` |
| `delete` | Xóa thuộc tính của object | `delete o.a` | `true`/`false` |
| `+` (unary) | Ép sang Number | `+"42"` | `42` |
| `-` (unary) | Đổi dấu / ép sang Number | `-"42"` | `-42` |
| `!` | Phủ định boolean | `!0` | `true` |
| `!!` | Ép thành boolean | `!!1` | `true` |
| `~` | Đảo bit (bitwise NOT) | `~5` | `-6` |
| `++` / `--` | Tăng/giảm 1 | `++n` / `n--` | n+1 / n-1 |

> **Cách đọc bảng này:** mỗi dòng là một toán tử một ngôi; cột **Công dụng** cho biết nó làm gì, cột **Ví dụ → Kết quả** cho thấy hành vi cụ thể. Đọc từ trên xuống là đi từ phép quen thuộc (`typeof`) đến phép ít gặp hơn (`~`).

**Điểm thú vị** trong `app.js` (file mẫu của thư mục):

> 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

**Lưu ý quan trọng**: `typeof null === "object"` là một **lỗi lịch sử** (bug từ phiên bản đầu của JavaScript) — null KHÔNG PHẢI là object. Đây là một trong những câu hỏi phỏng vấn kinh điển.

> **Tóm gọn 1 câu:** Toán tử một ngôi là "phép một tay" — chỉ cần một giá trị để kiểm tra kiểu, ép kiểu, phủ định hay xóa thuộc tính.

## 📐 Cấu trúc / Cú pháp

Mục này đi lần lượt qua từng toán tử một ngôi kèm code mẫu — đọc để nắm cú pháp chính xác của từng phép trước khi sang phần bẫy phía dưới.

### `typeof` — Kiểm tra kiểu
> 📄 **Code ví dụ:** [`examples/02-typeof-kiem-tra-kieu.js`](examples/02-typeof-kiem-tra-kieu.js)

### `void` — Ép thành undefined
> 📄 **Code ví dụ:** [`examples/03-void-ep-thanh-undefined.js`](examples/03-void-ep-thanh-undefined.js)
`void` hữu ích khi bạn muốn **bỏ qua giá trị trả về** của một expression — đảm bảo kết quả là `undefined`.

### `delete` — Xóa property
> 📄 **Code ví dụ:** [`examples/04-delete-xoa-property.js`](examples/04-delete-xoa-property.js)

### Unary `+` và `-` — Ép kiểu
> 📄 **Code ví dụ:** [`examples/05-unary-va-ep-kieu.js`](examples/05-unary-va-ep-kieu.js)

### `!` và `!!` — Phép phủ định
> 📄 **Code ví dụ:** [`examples/06-va-phep-phu-inh.js`](examples/06-va-phep-phu-inh.js)
`!!` là cách **ép bất kỳ giá trị nào thành boolean** — rất tiện khi cần rõ ràng `true`/`false`.

### `~` — Bitwise NOT (xem thêm `02_bitwise/`)
> 📄 **Code ví dụ:** [`examples/07-bitwise-not-xem-them-02-bitwise.js`](examples/07-bitwise-not-xem-them-02-bitwise.js)
`~x = -(x + 1)` — công thức nhớ nhanh. Ví von: `~` giống như đảo dấu mọi thứ trong một chiếc hộp kín — khác hẳn `!` vốn chỉ trả lời đúng/sai.

> **Tóm gọn 1 câu:** Mỗi unary operator là một "công cụ một tay": `typeof` soi kiểu, `+` ép số, `!` lật ngược đúng/sai, `delete` dọn property.

## ✅ Điểm mạnh

Mục này liệt kê lý do nên dùng nhóm toán tử này — đọc nhanh để nắm "điểm cộng" trước khi xem phần bẫy.

1. **`typeof` kiểm tra kiểu an toàn** — không cần biết biến có tồn tại hay không, không throw ReferenceError.
   > 📄 **Code ví dụ:** [`examples/08-iem-manh.js`](examples/08-iem-manh.js)

2. **`+`/"-" ép sang Number cực gọn** — thay thế `Number()` với cú pháp ngắn hơn.
   > 📄 **Code ví dụ:** [`examples/09-iem-manh.js`](examples/09-iem-manh.js)

3. **`! và !!` ép bất cứ giá trị nào thành boolean** — rõ ràng intent, không ambiguity.
   > 📄 **Code ví dụ:** [`examples/10-iem-manh.js`](examples/10-iem-manh.js)

4. **`void 0` — cách viết an toàn lấy `undefined`** — không sợ bị gán đè (trong code non-strict, `undefined` có thể bị override).
   > 📄 **Code ví dụ:** [`examples/11-iem-manh.js`](examples/11-iem-manh.js)

5. **`delete` xóa thuộc tính object** — hữu ích khi dọn dữ liệu trước khi gửi API.
   > 📄 **Code ví dụ:** [`examples/12-iem-manh.js`](examples/12-iem-manh.js)

6. **Viết tay dễ, không cần thư viện** — tất cả đều là built-in operators.
7. **`typeof` hoạt động với mọi giá trị** — kể cả `null`, `undefined`, symbol, bigint.
8. **`void` guarantee undefined** — tuyệt vời cho `href="javascript:void(0)"` trong HTML.

> **Tóm gọn 1 câu:** Điểm mạnh của nhóm này là gọn và có sẵn: không cần thư viện, một ký tự là xong việc kiểm tra kiểu, ép số hay ép boolean.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" — đọc để biết chỗ nào dễ sảy chân, đặc biệt là vụ `typeof null` kinh điển.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|---|---|---|
| 1 | `typeof null` | Trả về `"object"` — "bug lịch sử" của JavaScript | Đừng dùng nó để kiểm tra null; dùng `value === null` — [📄 `13-bay...h-che.js`](examples/13-bay-thuong-gap-han-che.js) |
| 2 | `typeof []` | `typeof [] === "object"` — mảng cũng là object trong JS | Dùng `Array.isArray(x)` để check mảng — [📄 `14-bay...h-che.js`](examples/14-bay-thuong-gap-han-che.js) |
| 3 | `delete` | Chỉ xóa thuộc tính của object, không xóa biến, không ảnh hưởng biến local | Xóa property object thôi; dọn dữ liệu bằng spread/copy — [📄 `15-bay...h-che.js`](examples/15-bay-thuong-gap-han-che.js) |
| 4 | Unary `+` với giá trị rỗng | `+""` → `0`, `+[]` → `0`, `+null` → `0` — ra số 0 không ngờ | Tránh ép kiểu với giá trị "rỗng"; kiểm tra kỹ trước khi cộng — [📄 `16-bay...h-che.js`](examples/16-bay-thuong-gap-han-che.js) |
| 5 | `++`/`--` prefix vs postfix | Prefix trả giá trị mới, postfix trả giá trị cũ | Xem chi tiết `01_operators/6_toan-tu-prefix-postfix.js` — [📄 `17-bay...h-che.js`](examples/17-bay-thuong-gap-han-che.js) |
| 6 | `~` bị nhầm với `!` | `~` là đảo bit: `~5 = -6`; `!` là phủ định logic: `!5 = false` | Nhớ công thức `~x = -(x + 1)` — [📄 `18-bay...h-che.js`](examples/18-bay-thuong-gap-han-che.js) |
| 7 | Unary `+` với object/array phức tạp | Kết quả có thể không mong đợi | Hạn chế `+` với object/array phức tạp — [📄 `19-bay...h-che.js`](examples/19-bay-thuong-gap-han-che.js) |

> **Tóm gọn 1 câu:** Bẫy lớn nhất nằm ở việc ép kiểu "âm thầm": `typeof null`, mảng là object, `+[]` ra 0 — đừng tin mù quáng vào kết quả.

## 💡 Khi nào dùng

Mục này là thực đơn gợi ý theo tình huống — khi gặp việc tương tự, quay lại đây chọn đúng phép.

1. **Kiểm tra kiểu giá trị trước khi xử lý**: `typeof value === "number"` — guard clause phổ biến.
2. **Ép chuỗi kết quả API/form về số**: `+"123"` rồi cộng trừ — nhanh hơn `Number()`.
3. **Bỏ qua giá trị của một thao tác** và chỉ cần `undefined` — vd: `void someFunc()`.
4. **Xóa trường không cần thiết khỏi object** trước khi gửi API — dọn payload.
5. **Kiểm tra nhanh truthy bằng `!!`** trong điều kiện hoặc gán boolean.
6. **Kiểm tra undefined an toàn**: `typeof x === "undefined"`.
7. **Guaranteed undefined**: `void 0` trong callback, event handler (`href="javascript:void(0)"`).
8. **Debug type**: `console.log(typeof input)` để nhanh chóng xác định kiểu dữ liệu.

> **Tóm gọn 1 câu:** Dùng unary khi cần "nhìn nhanh và biến đổi nhanh": check kiểu, ép số, ép boolean, dọn object — mỗi việc một phép.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là 10 ví dụ xếp từ cơ bản đến nâng cao — đọc code mẫu theo thứ tự là thấy được lộ trình học.

| # | Ví dụ | Nội dung | Code |
|---|---|---|---|
| 1 | typeof — kiểm tra kiểu (file `app.js`) | Kiểm tra kiểu dữ liệu của giá trị bằng `typeof` | [📄 `20-...file.js`](examples/20-vi-du-1-typeof-kiem-tra-kieu-file.js) |
| 2 | void — ép thành undefined | Dùng `void` để bỏ qua giá trị trả về, đảm bảo `undefined` | [📄 `21-...ined.js`](examples/21-vi-du-2-void-ep-thanh-undefined.js) |
| 3 | delete — xóa property | Xóa thuộc tính của object bằng `delete` | [📄 `22-...erty.js`](examples/22-vi-du-3-delete-xoa-property.js) |
| 4 | Unary + và - — ép kiểu | Ép kiểu giá trị sang Number bằng unary `+`/`-` | [📄 `23-...ieu.js`](examples/23-vi-du-4-unary-va-ep-kieu.js) |
| 5 | ! và !! — ép boolean | Phủ định và ép bất kỳ giá trị nào thành boolean | [📄 `24-...lean.js`](examples/24-vi-du-5-va-ep-boolean.js) |
| 6 | typeof với biến chưa khai báo — an toàn | `typeof` không throw với biến chưa khai báo | [📄 `25-...khai.js`](examples/25-vi-du-6-typeof-voi-bien-chua-khai.js) |
| 7 | Delete trong object cleanup before API | Dọn field không cần thiết khỏi object trước khi gửi API | [📄 `26-...fore.js`](examples/26-vi-du-7-delete-trong-object-cleanup-before.js) |
| 8 | Void trong HTML attribute | Dùng `void 0` trong HTML attribute như `href="javascript:void(0)"` | [📄 `27-...bute.js`](examples/27-vi-du-8-void-trong-html-attribute.js) |
| 9 | Combine typeof + !! — safe type check | Kết hợp `typeof` và `!!` để kiểm tra kiểu an toàn | [📄 `28-...heck.js`](examples/28-vi-du-9-combine-typeof-safe-type-check.js) |
| 10 | Unary operators trong real-world pattern | Áp dụng unary operators trong pattern thực tế | [📄 `29-...orld.js`](examples/29-vi-du-10-unary-operators-trong-real-world.js) |

> **Tóm gọn 1 câu:** 10 ví dụ như 10 buổi tập gym: từ bài đơn cử `typeof` đến bài tổng hợp real-world.

## 🔬 So sánh với alternatives

Mục này đặt từng toán tử cạnh phương án thay thế — đọc để chọn đúng công cụ cho từng tình huống thay vì dùng một kiểu cho mọi việc.

| Toán tử | Alternative | Khi nào dùng alternative |
|---|---|---|
| `typeof x` | `x instanceof Constructor` | `instanceof` cho object type check, `typeof` cho primitive |
| `void 0` | `undefined` | `void 0` an toàn hơn nếu `undefined` bị override |
| `+str` | `Number(str)` | `+` ngắn gọn hơn, `Number()` rõ nghĩa hơn |
| `!!x` | `Boolean(x)` | Tương đương — `!!` ngắn hơn, `Boolean()` rõ hơn |
| `delete obj.prop` | `obj.prop = undefined` | `delete` xóa property thật sự, `= undefined` chỉ set value |
| `typeof null === "object"` | `value === null` | Luôn dùng `=== null` để check null |

> **Cách đọc bảng này:** cột **Toán tử** là cách bạn đang viết, cột **Alternative** là phương án thay thế, cột cuối trả lời "khi nào nên đổi". Dòng cuối (`=== null`) là quy tắc đáng nhớ nhất.

## 📊 Performance & Best Practices

**Performance**: Unary operators **rất nhanh** — đều là native engine operations, không có function call overhead. `typeof` đặc biệt tối ưu vì engine có thể check type tag trực tiếp.

**Best practices**:
- **Luôn dùng `null === null`** thay `typeof x === "object"` để check null.
- **Dùng `Array.isArray(x)`** thay `typeof x === "object"` để check array.
- **Dùng `Number.isNaN(x)`** thay `typeof x === "number" && isNaN(x)` — chính xác hơn.
- **Prefix `++i` trong vòng for** — convention phổ biến, performance tương đương postfix.
- **Dùng `??` thay `||`** cho default values — `||` treat `0`, `""`, `false` như null.
- **Hạn chế `delete`** — có thể de-optimize V8 engine, dùng immutable patterns thay thế.
- **Dùng `void 0`** thay `undefined` trong minified code — an toàn hơn.

**Quy tắc "3 nên — 3 không"**:
- ✅ Nên dùng `typeof` để check type trước khi process.
- ✅ Nên dùng `!!` để ép rõ ràng thành boolean.
- ✅ Nên dùng `void 0` để get guaranteed undefined.
- ❌ Không nên dùng `typeof null === "object"` để check null.
- ❌ Không nên lạm dụng `delete` — dùng spread/copy thay thế.
- ❌ Không nên dùng `+` với object/array phức tạp — kết quả không dự đoán được.

> **Tóm gọn 1 câu:** Unary operators chạy rất nhanh vì là phép gốc của engine — chỉ cần nhớ: check null bằng `=== null`, check mảng bằng `Array.isArray`, hạn chế `delete`.

## 🔗 Liên kết chéo

- Tổng quan Operators: `08_expressions-and-operators/README.md` — all operator groups.
- Prefix/Postfix: `08_expressions-and-operators/01_operators/6_toan-tu-prefix-postfix.js` — `++`/`--` chi tiết.
- Bitwise: `08_expressions-and-operators/02_bitwise/app.js` — `~` operator chi tiết.
- Comparison: `08_expressions-and-operators/01_operators/4_toan-tu-so-sanh.js` — `===` vs `==`.
- Arrow functions: `09_functions/01_parameters-and-arrow/03_arrow-functions/` — arrow function với unary operators.
- Strict mode: `09_functions/02_scope-closure-strict-mode/01_strict-mode/` — strict mode ảnh hưởng `delete`.
- callbacks: `09_functions/01_parameters-and-arrow/01_callbacks/` — callback pattern.
