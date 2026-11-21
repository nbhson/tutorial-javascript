# Primitive Types (Kiểu nguyên thủy) — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu "7 nguyên tử dữ liệu" của JavaScript — đọc để có bức tranh toàn cảnh trước khi đi vào từng kiểu chi tiết ở các bài con.

**Primitive (nguyên thủy)** là giá trị **không phải object** và **không có phương thức** riêng — chúng là "nguyên tử" dữ liệu của JavaScript. Hãy hình dung như bảng chữ cái: đơn giản, nhỏ gọn, nhưng mọi "câu văn" phức tạp (object, array) đều được lắp từ các nguyên tử này. Có **7 kiểu nguyên thủy** được định nghĩa trong ECMAScript spec:

1. **`string`** — chuỗi ký tự: `"Sơn"`, `'a'`, `` `template ${x}` ``.
2. **`number`** — số dấu phẩy động IEEE-754: `42`, `3.14`, các giá trị đặc biệt `NaN`, `Infinity`, `-Infinity`.
3. **`bigint`** — số nguyên lớn không giới hạn: `9007199254740993n`.
4. **`boolean`** — `true` / `false`.
5. **`undefined`** — *chưa được gán giá trị* (engine tự đặt khi khai báo biến không gán, hoặc hàm không return).
6. **`symbol`** — giá trị duy nhất, bất biến, dùng làm khóa object — xem `05_symbol/`.
7. **`null`** — *cố ý rỗng* (lập trình viên đặt). Lưu ý: `typeof null` trả `"object"` — **bug lịch sử** không sửa được vì sẽ phá hàng tỉ trang web.

### Bản chất của primitive — 4 đặc tính quan trọng

| Đặc tính | Mô tả | Ví dụ |
|----------|-------|-------|
| **So sánh theo giá trị** | `===` so sánh nội dung, không phải tham chiếu | `"a" === "a"` → `true`, `1 === 1` → `true` |
| **Tại một thời điểm chỉ chứa một giá trị** | Không có "phương thức" đi kèm | `5.toFixed(2)` là syntax error (cần `(5).toFixed(2)`) |
| **Bất biến (immutable)** | Không "sửa" được; mọi thao tác tạo giá trị mới | `"abc".toUpperCase()` → `"ABC"`, chuỗi gốc không đổi |
| **Gán theo value copy** | `let b = a` sao chép giá trị vào ô nhớ mới | `a = 2; b vẫn là 1` |

> **Cách đọc bảng này:** mỗi dòng là một "tính cách" của primitive, cột "Ví dụ" cho thấy tính cách đó hiện ra trong code như thế nào — dòng 1 và 4 là hai tính cách quyết định khác biệt với object.

### Boxing — tại sao primitive lại "có" phương thức?

Mục con này giải thích nghịch lý "primitive không có method nhưng vẫn gọi được method" — cơ chế auto-boxing của engine.

Khi bạn gọi `"abc".toUpperCase()`, engine thực hiện cơ chế **auto-boxing**:

1. Tạo một **wrapper object** tạm thời: `new String("abc")`.
2. Gọi phương thức trên wrapper: `"abc".toUpperCase()`.
3. Vứt bỏ wrapper object — GC thu hồi.

> 📄 **Code ví dụ:** [`examples/01-boxing-tai-sao-primitive-lai-co-phuong-thuc.js`](examples/01-boxing-tai-sao-primitive-lai-co-phuong-thuc.js)

### Primitive vs Reference — bảng so sánh nền tảng

Mục con này đối chiếu "hai thế giới" bộ nhớ trong một bảng — đây là bảng nền móng, quay lại nhiều nhất khi đọc các bài sau.

| Đặc điểm | Primitive (7 kiểu) | Reference (object, array, function) |
|----------|-------------------|-------------------------------------|
| **Gán** | Copy giá trị | Copy tham chiếu (address) |
| **So sánh** | So sánh nội dung (`===`) | So sánh tham chiếu (cùng object?) |
| **Mutable** | Bất biến | Thay đổi được |
| **Memory** | Stack (trực tiếp) | Heap (tham chiếu qua stack pointer) |
| **Example** | `let a = 1; let b = a;` | `let a = {x:1}; let b = a;` |

> **Cách đọc bảng này:** đọc theo hàng ngang từng tiêu chí, so 2 cột là thấy khác biệt — dòng "Gán" là khác biệt quan trọng nhất, kéo theo mọi dòng còn lại.

> **Tóm gọn 1 câu:** Primitive là "7 nguyên tử dữ liệu" — so theo giá trị, bất biến, copy bản sao khi gán; hiểu chúng là hiểu nền móng trước khi chạm vào object.

## 📐 Cấu trúc nhóm

Mục này vẽ sơ đồ thư mục của nhóm — lướt qua để biết bài nào nằm ở đâu khi cần quay lại tra cứu.

```
02_data-types/01_primitive-types/
├── README.md                 ← bài tổng quan này
├── 01_string/                ← string type details
├── 02_number/                ← number type details
├── 03_value-vs-reference/    ← value vs reference comparison
├── 04_bigint/                ← bigint type details
├── 05_symbol/                ← symbol type details
└── 06_null-undefined-boolean/← null, undefined, boolean details
```

## ✅ Điểm mạnh — Tại sao primitive quan trọng

Mục này nêu lợi thế của primitive — đọc để hiểu vì sao nên ưu tiên nó cho dữ liệu đơn giản.

| # | Điểm mạnh | Lý do |
|---|-----------|-------|
| 1 | **Nhỏ gọn, di chuyển nhanh** | Copy theo value, không dính dáng tham chiếu — predictable behavior |
| 2 | **So sánh trực quan và chính xác** | `1 === 1`, `"a" === "a"` — dễ đoán kết quả |
| 3 | **Bất biến → an toàn** | Truyền vào hàm, hàm sửa đổi cũng không phá giá trị gốc |
| 4 | **Đủ 7 kiểu cho nhu cầu cơ bản** | Chữ, số, đúng/sai, rỗng, khóa duy nhất — cover mọi use case |
| 5 | **Boxing tự động** | Vẫn có đủ helper methods tiện lợi dù là primitive |
| 6 | **Performance cao** | Primitive lưu trên stack, truy cập nhanh hơn heap object |

> **Cách đọc bảng này:** mỗi dòng là một lợi thế; dòng 1–3 là bộ ba "an toàn, dễ đoán, không sợ bị sửa" — cột "Lý do" giải thích cơ chế đằng sau.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là bản đồ mìn của primitive — bẫy 1 (typeof null) là bug lịch sử nổi tiếng, bẫy 3 (typeof không phân biệt array) là lỗi hay gặp nhất khi kiểm tra kiểu.

| # | Bẫy | Ví dụ | Cách tránh |
|---|-----|-------|-----------|
| 1 | **`typeof null === "object"`** | Bug lịch sử từ ES1 | Dùng `value === null` thay `typeof` |
| 2 | **`number` IEEE-754 sai số** | `0.1 + 0.2 !== 0.3` | So sánh với epsilon: `Math.abs(a-b) < Number.EPSILON` |
| 3 | **`typeof` không phân biệt array/object** | `typeof [] === "object"`, `typeof {} === "object"` | Dùng `Array.isArray(arr)` |
| 4 | **`new String/Number/Boolean` tạo object** | `typeof new String("x")` → `"object"` | Dùng hàm chuyển đổi `String(x)` thay `new String(x)` |
| 5 | **Primitive bất biến — hiểu nhầm mutable** | `let s = "hello"; s[0] = "H"; console.log(s)` → `"hello"` (không đổi) | Hiểu rằng string là immutable, mọi method trả về string mới |
| 6 | **`(5).toFixed(2)` cần parentheses** | `5.toFixed(2)` → SyntaxError | `(5).toFixed(2)` hoặc `Number(5).toFixed(2)` |

> **Cách đọc bảng này:** bảng có 4 cột — "Bẫy" nêu vấn đề, "Ví dụ" là hiện trường, "Cách tránh" là đơn thuốc; bẫy 1–3 liên quan đến `typeof`, bẫy 4–6 liên quan đến boxing và bất biến.

> **Tóm gọn 1 câu:** `typeof null` nói dối, `typeof []` cũng vậy — nhớ dùng `=== null` và `Array.isArray()` là tránh được hai cú lừa kiểm tra kiểu lớn nhất.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này gom tình huống chọn kiểu dữ liệu — đọc để biết dùng nguyên tử nào cho loại thông tin nào.

1. **Mọi dữ liệu đơn giản**: tên, số tuổi, cờ đúng/sai → `string` / `number` / `boolean`.
2. **Số vượt `Number.MAX_SAFE_INTEGER`** (ID, hash, timestamp nano) → `bigint`.
3. **Cần giá trị duy nhất làm khóa** → `symbol` — tránh collision với key string.
4. **Biểu đạt "chưa có"** → `undefined` (engine tự đặt), `null` (lập trình viên đặt có chủ đích).
5. **Tạo constant configuration** → `const` + primitive value — immutable reference.
6. **Key trong Map/Set** → `symbol` đảm bảo uniqueness, không bị override.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là phòng tập 5 ví dụ: từ typeof check đến null vs undefined — làm tuần tự để thấy từng kiểu "sống" trong code.

### Ví dụ 1: 7 primitive types — typeof check

> 📄 **Code ví dụ:** [`examples/02-vi-du-1-7-primitive-types-typeof-check.js`](examples/02-vi-du-1-7-primitive-types-typeof-check.js)

### Ví dụ 2: Value copy — primitive assignment

> 📄 **Code ví dụ:** [`examples/03-vi-du-2-value-copy-primitive-assignment.js`](examples/03-vi-du-2-value-copy-primitive-assignment.js)

### Ví dụ 3: Primitive so sánh theo giá trị

> 📄 **Code ví dụ:** [`examples/04-vi-du-3-primitive-so-sanh-theo-gia.js`](examples/04-vi-du-3-primitive-so-sanh-theo-gia.js)

### Ví dụ 4: Boxing — primitive "có" phương thức

> 📄 **Code ví dụ:** [`examples/05-vi-du-4-boxing-primitive-co-phuong-thuc.js`](examples/05-vi-du-4-boxing-primitive-co-phuong-thuc.js)

### Ví dụ 5: Null vs Undefined — hai trạng thái "không có"

> 📄 **Code ví dụ:** [`examples/06-vi-du-5-null-vs-undefined-hai-trang.js`](examples/06-vi-du-5-null-vs-undefined-hai-trang.js)

## 🔬 So sánh với alternatives

Mục này đặt primitive cạnh các phương án khác — đọc để hiểu vì sao không nên dùng wrapper objects.

| Phương án | Ưu điểm | Nhược điểm |
|-----------|---------|------------|
| **Primitive types (native)** | Performance cao, memory nhỏ, built-in | Immutable — không mutate được trực tiếp |
| **Wrapper objects** (`new String`) | Có thể thêm property | typeof = "object", memory overhead, anti-pattern |
| **TypeScript primitive types** | Type safety compile-time | Cần transpile, thêm config |
| **Rust primitives** | Memory safe, zero-cost abstractions | Learning curve cao, syntax khác |
| **Python primitives** | Dynamic typing tương tự | Different semantics (all objects in Python) |

> **Cách đọc bảng này:** mỗi dòng là một phương án; dòng 2 (wrapper objects) là "lối đi tất cả dẫm nên dở" — nguyên tắc: luôn dùng primitive literal, không dùng `new String/Number/Boolean`.

## 📊 Performance & Best Practices

Mục này gom thói quen tốt khi làm việc với primitive — đọc để code nhanh, nhẹ, và dễ đoán.

- **Ưu tiên primitive** cho dữ liệu đơn giản — performance cao hơn, memory nhỏ hơn object wrapper.
- **Tránh `new String/Number/Boolean`** — tạo object overhead, typeof sai, confusion.
- **Dùng `const` + primitive** cho constants — immutable reference + compiler hint.
- **Hiểu boxing behavior** — `"abc".length` hoạt động vì auto-boxing, nhưng không nên dựa vào việc thêm property cho primitive.
- **So sánh primitive với `===`** — chính xác, không có coercion surprise.
- **Dùng `typeof` + check null separately** — `typeof x === "string" && x !== null` pattern cho validation.
- **BigInt cho cryptographic/ID** — khi số vượt `Number.MAX_SAFE_INTEGER`, dùng `bigint` thay vì `number` để tránh precision loss.

> **Tóm gọn 1 câu:** Ưu tiên primitive cho dữ liệu đơn giản, tránh wrapper object, `===` để so sánh, `Array.isArray()` để nhận diện mảng — bốn thói quen này giữ code luôn "dễ đoán".

## 🔗 Liên kết chéo

Mục này chỉ đường sang các bài con và nhóm kế tiếp — đọc khi muốn đào sâu từng kiểu nguyên tử.

- Xem thêm: `02_data-types/01_primitive-types/01_string/` — string operations chi tiết
- Xem thêm: `02_data-types/01_primitive-types/02_number/` — number, NaN, Infinity
- Xem thêm: `02_data-types/01_primitive-types/03_value-vs-reference/` — value vs reference deep dive
- Xem thêm: `02_data-types/01_primitive-types/04_bigint/` — bigint large integers
- Xem thêm: `02_data-types/01_primitive-types/05_symbol/` — symbol unique keys
- Xem thêm: `02_data-types/01_primitive-types/06_null-undefined-boolean/` — null, undefined, boolean
- Xem thêm: `02_data-types/03_type-casting-and-coercion/` — ép kiểu primitive
- Tài liệu: [MDN — Primitive](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Data_structures#Primitive_values), [javascript.info/primitives](https://javascript.info/primitives)
