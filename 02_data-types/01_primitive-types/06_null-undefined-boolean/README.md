# null / undefined / boolean — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này soi kỹ 3 kiểu "nhỏ mà có võ" — null, undefined, boolean — nguyên nhân của nhiều nhầm lẫn nhất trong JS. Đọc để phân biệt đúng "không có" kiểu nào thuộc về ai.

Ba kiểu nguyên thủy này có vẻ "nhỏ" nhưng **gây nhiều nhầm lẫn nhất** trong JavaScript. Cần phân biệt rõ bản chất và cách dùng của từng loại. Ví von: `undefined` như **chỗ trống trong form chưa ai điền** (engine tự để trống), còn `null` như **ô bạn cố ý gạch ngang** ghi "không áp dụng" — một cái là "chưa có", một cái là "chủ động không có".

### 1. `undefined` — giá trị do engine tự đặt

Mục con này liệt kê 4 tình huống engine "để trống" giá trị — đọc để hiểu undefined là dấu vết máy móc, không phải quyết định của bạn.

`undefined` là giá trị mặc định khi:
- Biến được khai báo nhưng **chưa gán giá trị**.
- Truy cập **thuộc tính không tồn tại** trên object.
- Truy cập **phần tử mảng bỏ trống** (sparse array).
- Hàm **không trả về gì** (không có `return` hoặc `return` không có giá trị).

> 📄 **Code ví dụ:** [`examples/01-1-undefined-gia-tri-do-engine-tu-at.js`](examples/01-1-undefined-gia-tri-do-engine-tu-at.js)

### 2. `null` — giá trị do lập trình viên cố ý đặt

Mục con này phân biệt "rỗng có chủ đích" — một quyết định của bạn chứ không phải của engine.

`null` biểu thị **"rỗng có chủ đích"** — lập trình viên chủ động set để nói "không có giá trị gì ở đây".

> 📄 **Code ví dụ:** [`examples/02-2-null-gia-tri-do-lap-trinh-vien.js`](examples/02-2-null-gia-tri-do-lap-trinh-vien.js)

> ⚠️ **Bug lịch sử:** `typeof null` trả `"object"` (engine tạo từ năm đầu, không sửa được vì sẽ phá hàng tỉ trang web). Trên thực tế `null` **KHÔNG phải object** — nó là primitive. Luôn dùng `=== null` để kiểm tra.

### So sánh null và undefined

> 📄 **Code ví dụ:** [`examples/03-so-sanh-null-va-undefined.js`](examples/03-so-sanh-null-va-undefined.js)

### 3. `boolean` — `true` / `false`

Mục con này giới thiệu kiểu "đèn bật/tắt" — kết quả của mọi phép so sánh, và cách ép giá trị bất kỳ về true/false.

Boolean là kết quả của biểu thức so sánh (`5 > 3` → `true`). Có thể chuyển đổi bằng `Boolean(value)` hoặc toán tử `!!`:

> 📄 **Code ví dụ:** [`examples/04-3-boolean-true-false.js`](examples/04-3-boolean-true-false.js)

## 📐 Truthy / Falsy — bảng đầy đủ 8 giá trị falsy

Mục này là "danh sách đen" của JS: chỉ đúng 8 giá trị bị coi là false trong điều kiện — tất cả còn lại đều truthy. Đọc để đoán đúng kết quả của mọi câu `if`.

Trong JavaScript, mọi giá trị đều có thể được "ép" thành boolean trong ngữ cảnh điều kiện (`if`, `&&`, `||`, `!`). Có đúng **8 giá trị falsy** — tất cả còn lại đều là **truthy**: giống như một câu lạc bộ "đặc biệt" chỉ có 8 thành viên, ai không nằm trong danh sách này đều được vào cửa.

| Falsy (đúng 8 giá trị) | Truthy (mọi thứ còn lại) |
|------------------------|--------------------------|
| `false` | mọi `number` khác 0, kể cả `Infinity`, `-0` |
| `0`, `-0`, `0n` (BigInt zero) | `"0"`, `"false"`, `" "` (chuỗi chứa ký tự) |
| `""` (chuỗi rỗng) | `[]`, `{}`, `function(){}` |
| `null` | `Symbol()`, `new Date()` |
| `undefined` | |
| `NaN` | |

> **Cách đọc bảng này:** cột trái là "danh sách đen" (8 falsy) — học thuộc từng dòng; cột phải là ví dụ tiêu biểu của "mọi thứ còn lại" — chú ý mấy cái phản trực giác: `"0"`, `" "`, `[]`, `{}` đều truthy.

> **Mẹo nhớ:** "**F**alse, **Z**ero, **N**aN, **N**ull, **U**ndefined, **E**mpty string" → **"FZNNUE"** → đọc trại thành "Phải nhớ_null_undefined" trong đầu.

> 📄 **Code ví dụ:** [`examples/05-truthy-falsy-bang-ay-u-8-gia-tri.js`](examples/05-truthy-falsy-bang-ay-u-8-gia-tri.js)

> **Tóm gọn 1 câu:** Chỉ 8 giá trị falsy — `false`, `0`, `""`, `null`, `undefined`, `NaN` (+ `-0`, `0n`) — còn lại mọi thứ đều truthy, kể cả `[]` và `"0"`.

## ✅ Điểm mạnh — Tại sao hiểu rõ 3 kiểu này quan trọng

Mục này nêu lợi ích của việc nắm chắc 3 kiểu "rỗng" — đọc để thấy nó ảnh hưởng tới cả UI lẫn logic validation.

| # | Điểm mạnh | Lý do |
|---|-----------|-------|
| 1 | **Phân biệt null/undefined** | Tránh bug hiển thị "undefined" ra UI thay vì "không có dữ liệu" |
| 2 | **Quy tắc 8 falsy** | Nhớ một lần, dùng mọi nơi — điều kiện, validation, default values |
| 3 | **Boolean/`!` đánh giá nhanh** | `!!value` chuyển mọi thứ về boolean — tiện cho validation |
| 4 | **`Boolean()` tường minh** | Code dễ đọc, tránh coercion ngầm khó đoán |
| 5 | **`value != null` pattern** | Bắt cả null và undefined — thủ thuật phổ biến trong codebase |

> **Cách đọc bảng này:** mỗi dòng là một lợi ích; dòng 1 là bug người mới gặp nhiều nhất (in chữ "undefined" lên màn hình cho user) — cột "Lý do" giải thích tại sao nắm bài này là tránh được.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là bản đồ mìn của null/undefined/boolean — bẫy 3 (mảng rỗng vẫn truthy) là cú lừa kinh điển khi validation.

| # | Bẫy | Ví dụ | Cách tránh |
|---|-----|-------|-----------|
| 1 | **`typeof null === "object"`** | Bug lịch sử, không sửa được | Dùng `=== null` thay `typeof` |
| 2 | **`null == undefined` → true, `null === undefined` → false** | Thường nhầm khi debug | Dùng `===` cho strict comparison |
| 3 | **`Boolean([])` và `Boolean({})` đều `true`** | Bẫy kinh điển khi kiểm tra mảng rỗng | Dùng `Array.isArray(arr) && arr.length === 0` |
| 4 | **`Boolean("0")` là `true`** | Chuỗi "0" không rỗng → truthy | Hiểu rõ falsy chỉ có `""` (empty string) |
| 5 | **JSON serialize bỏ `undefined`** | `{a: undefined}` → `"{}"` | Dùng `null` thay `undefined` nếu cần serialize |
| 6 | **`NaN !== NaN`** | NaN không bằng chính nó | Dùng `Number.isNaN(x)` |
| 7 | **Falsy check `if (arr)` với mảng rỗng** | `if ([])` → true — mảng rỗng vẫn truthy | Dùng `if (arr.length > 0)` thay `if (arr)` |

> **Cách đọc bảng này:** bảng có 4 cột — "Bẫy" nêu vấn đề, "Ví dụ" là hiện trường, "Cách tránh" là đơn thuốc; bẫy 1–4 đều xoay quanh quy tắc "8 giá trị falsy" ở trên.

> **Tóm gọn 1 câu:** `undefined` là "chưa có" do engine, `null` là "không có" do bạn, và mảng/object rỗng luôn truthy — nhớ 3 điều này là tránh được phần lớn nhầm lẫn.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này là "cẩm nang kiểm tra rỗng" — đọc để chọn đúng pattern validation cho từng tình huống.

1. **Kiểm tra biến có tồn tại/đã gán** → `value != null` (bắt cả null lẫn undefined) hoặc `value !== undefined && value !== null`.
2. **Trả về "không có kết quả" từ hàm** → `null` (có chủ đích) thay vì để lẫn lộn với undefined.
3. **Điều kiện đúng/sai khi validation** → `if (email)` — hiểu rõ email string rỗng là falsy.
4. **Ép sang boolean tường minh** → `Boolean(input.includes("@"))` — rõ ý định hơn `!!input.includes("@")`.
5. **Default value pattern** → `const name = user.name ?? "Khách"` — nullish coalescing (ES2020).
6. **Optional chaining** → `user?.address?.city ?? "Không có"` — kết hợp `?.` và `??`.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là phòng tập 6 ví dụ: từ so sánh null/undefined đến pattern hiện đại `?.` + `??` — làm tuần tự để rèn "trực giác rỗng".

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | So sánh null và undefined | Phân biệt "chưa có" (engine) vs "không có" (cố ý) | [📄 `06-...ned.js`](examples/06-vi-du-1-so-sanh-null-va-undefined.js) |
| 2 | Truthy/Falsy — bảng đầy đủ | 8 giá trị falsy và mọi giá trị còn lại đều truthy | [📄 `07-...y-u.js`](examples/07-vi-du-2-truthy-falsy-bang-ay-u.js) |
| 3 | Bẫy falsy — mảng rỗng và object rỗng | `[]` và `{}` vẫn truthy — cú lừa kinh điển khi kiểm tra rỗng | [📄 `08-...g-va.js`](examples/08-vi-du-3-bay-falsy-mang-rong-va.js) |
| 4 | Default values — các pattern | Gán giá trị mặc định an toàn cho null/undefined | [📄 `09-...rtern.js`](examples/09-vi-du-4-default-values-cac-pattern.js) |
| 5 | Ứng dụng thực tế — validate input | Kiểm tra rỗng trong validation thực tế | [📄 `10-...date.js`](examples/10-vi-du-5-ung-dung-thuc-te-validate.js) |
| 6 | Optional chaining + nullish coalescing — pattern hiện đại | Kết hợp `?.` và `??` theo cách hiện đại (ES2020) | [📄 `11-...rtern.js`](examples/11-vi-du-6-optional-chaining-nullish-coalescing-pattern.js) |

## 🔬 So sánh với alternatives

Mục này so các cách kiểm tra "không có giá trị" — đọc để chọn pattern phù hợp cho từng tình huống.

| Phương án | Ưu điểm | Nhược điểm |
|-----------|---------|------------|
| **`value == null`** | Bắt cả null lẫn undefined — ngắn gọn | Loose equality (nói chung nên tránh `==`) |
| **`value !== null && value !== undefined`** | Strict, rõ ràng | Dài dòng |
| **`value != null`** | Ngắn gọn, strict cho null/undefined | Không bắt các falsy khác (0, "") |
| **`Boolean(value)`** | Tường minh, rõ ý định |Verbose hơn `!!value` |
| **`??` (nullish coalescing)** | ES2020, chỉ nullish → default | Không thay thế falsy khác (0, "", false) |
| **`||` (logical OR)** | Thay mọi falsy → default | Có thể thay thế giá trị hợp lệ (0, "") |

> **Cách đọc bảng này:** mỗi dòng là một cách kiểm tra; dòng 3 và 5 là cặp "chuẩn hiện đại" — `!= null` để kiểm tra, `??` để gán default; quy tắc nhớ: `??` chỉ "đổi" khi nullish, `||` đổi cả khi falsy.

## 📊 Performance & Best Practices

Mục này gom các quy tắc kiểm tra null/undefined "chuẩn mực" — đọc để code validation sạch và rõ ý.

- **Dùng `=== null`** thay `typeof x === "object"` để kiểm tra null — chính xác, tránh bug typeof null.
- **Dùng `value != null`** pattern — bắt cả null và undefined, ngắn gọn, phổ biến trong codebase.
- **Dùng `??` (nullish coalescing)** thay `||` khi muốn default chỉ cho nullish — giữ nguyên 0, "", false.
- **Dùng `Boolean()` hoặc `!!`** khi cần chuyển tường minh về boolean — rõ ý định hơn ngầm định.
- **Kiểm tra mảng rỗng đúng cách** — `Array.isArray(arr) && arr.length === 0` thay vì `if (arr)`.
- **Avoid `if (string)`** để check empty — dùng `string.length > 0` hoặc `string !== ""` rõ ràng hơn.
- **Throw Error thay return null** khi input invalid — fail fast, dễ debug hơn.

> **Tóm gọn 1 câu:** `=== null` để check null, `??` để gá default, `arr.length` để check mảng rỗng — ba cách kiểm tra tường minh thay cho mọi cú lừa truthy/falsy.

## 🔗 Liên kết chéo

Mục này chỉ đường sang các bài liên quan — đọc khi muốn đào sâu coercion, so sánh, hay optional chaining.

- Xem thêm: `02_data-types/01_primitive-types/` — overview 7 primitive types
- Xem thêm: `02_data-types/03_type-casting-and-coercion/03_implicit/` — implicit coercion và truthy/falsy
- Xem thêm: `04_equality-comparisons/01_loose-strict/` — `==` vs `===` detail
- Xem thêm: `20_modern-javascript/03_optional-chaining-nullish/` — `?.` và `??` hiện đại
- Tài liệu: [MDN — null](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/null), [MDN — Undefined](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/undefined), [MDN — Truthy](https://developer.mozilla.org/en-US/docs/Glossary/Truthy)
