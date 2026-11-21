# 02. Kiểu dữ liệu (Data Types) — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mọi giá trị trong JavaScript đều thuộc một trong **8 kiểu dữ liệu** (7 primitive + 1 reference type group). Ví von: primitive là "tiền mặt" — mỗi tờ là một giá trị độc lập, còn reference type là "tài khoản ngân hàng" — bạn đang nắm thẻ trỏ đến một nơi lưu trữ chung. Chúng được chia làm hai nhóm lớn:

### Kiểu nguyên thủy (Primitive types) — 7 kiểu

Mục này là "danh mục 7 tờ tiền mặt" của JS — bảng dưới liệt kê từng kiểu kèm cú pháp và ghi chú cần nhớ.

| Kiểu | Cú pháp | Ví dụ | Ghi chú |
|------|---------|-------|---------|
| **`string`** | `"text"`, `'text'`, `` `template` `` | `"Xin chào"`, `` `Hi ${name}` `` | Chuỗi ký tự bất biến |
| **`number`** | `42`, `3.14`, `NaN`, `Infinity` | `3.14159`, `-0`, `1e10` | IEEE-754 double precision |
| **`bigint`** | `9007199254740993n` | `123n`, `BigInt("999")` | Số nguyên không giới hạn |
| **`boolean`** | `true`, `false` | `true`, `false` | Đúng/sai |
| **`undefined`** | `let x;` | `x === undefined` | Engine tự đặt khi chưa gán |
| **`null`** | `null` | `user = null` | Lập trình viên đặt "rỗng có chủ đích" |
| **`symbol`** | `Symbol("desc")` | `Symbol.iterator` | Giá trị duy nhất, dùng làm key |

> **Cách đọc bảng này:** đọc cột Ghi chú là chính — đó là bản chất từng kiểu; khi cần cú pháp thì ngược lên cột giữa. 5 kiểu đầu ai cũng dùng, `bigint` và `symbol` gặp ít hơn nhưng cần biết tồn tại.

### Kiểu tham chiếu (Reference types) — object và các biến thể

Mục này giới thiệu "tài khoản ngân hàng": object và các biến thể của nó — mọi cấu trúc phức tạp đều từ đây mà ra.

- **`object`** — tập hợp key-value: `{ name: "Sơn", age: 23 }`
- **`array`** — object đặc biệt với index numeric: `[1, "a", true]` → `typeof [] === "object"`
- **`function`** — object đặc biệt có thể gọi: `function() {}` → `typeof fn === "function"`
- **Built-in objects**: `Date`, `RegExp`, `Map`, `Set`, `Promise`, `Error`...

### Hai quy luật nền tảng

Mục này là "luật chơi" quan trọng nhất của data types — hiểu được 2 luật dưới đây là hiểu được 80% bug liên quan tới kiểu trong JS.

1. **Primitive so sánh và được gán theo giá trị (value)**. Object so sánh và được gán theo **tham chiếu (reference)**. Xem chi tiết: `02_data-types/01_primitive-types/03_value-vs-reference/`.
2. **JavaScript có khả năng ép kiểu (coercion)** — tự chuyển đổi kiểu khi cần: `"1" + 1` → `"11"`, `"5" - 3` → `2`. Học kỹ ở: `02_data-types/03_type-casting-and-coercion/`.

### `typeof` operator — công cụ kiểm tra kiểu cơ bản

> 📄 **Code ví dụ:** [`examples/01-typeof-operator-cong-cu-kiem-tra-kieu-co.js`](examples/01-typeof-operator-cong-cu-kiem-tra-kieu-co.js)

> **Lưu ý:** `typeof null === "object"` là bug lịch sử từ ES1. Nếu muốn kiểm tra null chính xác, dùng `value === null` thay vì `typeof`.

> **Tóm gọn 1 câu:** JS có 7 "tiền mặt" (primitive) + 1 nhóm "tài khoản" (reference) — nhớ luật so sánh khác nhau của 2 nhóm và bug `typeof null` là đủ đi đường dài.

## 📐 Cấu trúc nhóm

```
02_data-types/
├── README.md                     ← bài tổng quan này
├── 01_primitive-types/
│   ├── README.md                 ← tổng quan 7 primitive
│   ├── 01_string/                ← string operations
│   ├── 02_number/                ← number, NaN, Infinity
│   ├── 03_value-vs-reference/    ← value vs reference assignment
│   ├── 04_bigint/                ← bigint large numbers
│   ├── 05_symbol/                ← symbol unique keys
│   └── 06_null-undefined-boolean/← null, undefined, boolean, truthy/falsy
├── 02_objects-and-prototype/
│   ├── README.md
│   ├── 01_object-basics/         ← object literal, constructor, prototype
│   ├── 02_functions-as-objects/  ← hàm cũng là object
│   └── 03_shallow-deep-clone/    ← copy object đúng cách
├── 03_type-casting-and-coercion/
│   ├── README.md
│   ├── 01_conversion-vs-coercion/← phân biệt conversion vs coercion
│   ├── 02_explicit/              ← ép kiểu tường minh
│   └── 03_implicit/              ← ép kiểu ngầm định
└── 04_builtin-objects/
    ├── README.md
    ├── 01_math/                  ← Math API
    ├── 02_date/                  ← Date API
    ├── 03_regexp/                ← RegExp API
    └── 04_error/                 ← Error API
```

## ✅ Điểm mạnh — Tại sao nên học kỹ

Mục này lý giải vì sao "data types" là chương nền của cả khóa học: 7 lý do, từ đọc typeof cho tới debug TypeError.

| # | Lợi ích | Lý do |
|---|---------|-------|
| 1 | **Nắm 7 primitive + object** | Đọc `typeof` đúng, hiểu mọi giá trị trong JS |
| 2 | **Hiểu tham trị/tham chiếu** | Tránh vô số bug clone/sửa dữ liệu — nguyên nhân số 1 của state bug |
| 3 | **Hiểu ép kiểu** | Đoán chính xác kết quả của `"5" + 3`, `1 == "1"`, `[] + []` |
| 4 | **Biết built-in objects** | Viết code ngắn, đúng chuẩn — không tự viết hàm thay cho `Math`, `Date`, `RegExp` |
| 5 | **Nền tảng vững cho topic nâng cao** | Asynchronous, class, module đều dựa trên hiểu biết data types |
| 6 | **Debug lỗi type-related** | `TypeError: Cannot read properties of undefined` — hiểu nguyên nhân từ data type |
| 7 | **Viết type-safe code (dù dynamic)** | `typeof`, `instanceof`, `Array.isArray` giúp validate trước khi xử lý |

> **Cách đọc bảng này:** dòng 2–3 (tham trị/tham chiếu, ép kiểu) là hai "móng" quan trọng nhất — hiểu hai dòng này là phần còn lại tự sáng ra; dòng 7 là kỹ năng vệ sinh code dùng mỗi ngày.

> **Tóm gọn 1 câu:** Học kỹ data types = nắm bản đồ toàn bộ giá trị trong JS — mọi bug kiểu "cannot read properties of undefined" đều tra về được đây.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "phòng trưng bày 7 vụ tai nạn kinh điển" của kiểu dữ liệu — mỗi vụ đều có thuốc giải ở cột cuối.

| # | Bẫy | Ví dụ | Cách tránh |
|---|-----|-------|-----------|
| 1 | **`typeof null === "object"`** | Bug lịch sử không sửa được | Dùng `=== null` thay vì `typeof` để kiểm tra null |
| 2 | **`number` không chính xác tuyệt đối** | `0.1 + 0.2 !== 0.3` — IEEE-754 floating point | So sánh với epsilon: `Math.abs(a - b) < Number.EPSILON` |
| 3 | **Object so sánh theo tham chiếu** | `{} === {}` → `false` (2 object khác nhau) | Dùng `JSON.stringify` hoặc deep equal library |
| 4 | **`typeof [] === "object"`** | Array là object đặc biệt, không phải type riêng | Dùng `Array.isArray(arr)` để kiểm tra |
| 5 | **Ép kiểu ngầm định gây bug** | `"9" > "10"` → `true` (so sánh chuỗi ký tự đầu) | Dùng `===` thay `==`, ép kiểu tường minh `Number()` |
| 6 | **`new String()` tạo object, không primitive** | `typeof new String("x")` → `"object"` | Dùng `String(x)` thay `new String(x)` |
| 7 | **`NaN !== NaN`** | NaN không bằng chính nó | Dùng `Number.isNaN(value)` thay `value === NaN` |

> **Cách đọc bảng này:** bẫy 1, 4, 6 cùng chủ đề "typeof nhầm", bẫy 2 và 7 cùng chủ đề "số đặc biệt", bẫy 3 và 5 cùng chủ đề "tham chiếu/ép kiểu" — nhớ theo 3 cụm này thay vì học thuộc 7 dòng rời rạc.

> **Tóm gọn 1 câu:** Bẫy của data types đều "im lặng": NaN, typeof null, ép kiểu ngầm — không throw, chỉ cho kết quả sai lặng lẽ, nên phải chủ động kiểm tra.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này ánh xạ 7 nhu cầu thật sang đúng kiểu dữ liệu/công cụ — như "tra bảng thuốc theo triệu chứng".

1. **Kiểm tra kiểu dữ liệu của biến** → `typeof` / `Array.isArray()` / `instanceof Constructor`.
2. **Tính toán số an toàn** → `number`; số cực lớn (ID, timestamp nano) → `bigint`.
3. **Khóa duy nhất/hidden trong object** → `symbol` — tránh collision với key string.
4. **Biểu diễn "chưa có gì"** → `undefined` (engine tự đặt), `null` (lập trình viên đặt có chủ đích).
5. **Thao tác thời gian** → `Date` built-in object, `toISOString()`, `getTime()`.
6. **Validate format** → `RegExp.test()` cho email, phone, zip code.
7. **Xử lý lỗi runtime** → `try/catch` + `Error` subclasses (`TypeError`, `ReferenceError`...).

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

5 ví dụ đi từ "điểm danh 8 kiểu" tới "kiểm tra kiểu an toàn" — nên chạy song song với lý thuyết phía trên.

### Ví dụ 1: 8 kiểu dữ liệu với typeof

> 📄 **Code ví dụ:** [`examples/02-vi-du-1-8-kieu-du-lieu-voi.js`](examples/02-vi-du-1-8-kieu-du-lieu-voi.js)

### Ví dụ 2: Value vs Reference — sự khác biệt quan trọng nhất

> 📄 **Code ví dụ:** [`examples/03-vi-du-2-value-vs-reference-su-khac.js`](examples/03-vi-du-2-value-vs-reference-su-khac.js)

### Ví dụ 3: Ép kiểu ngầm định (coercion)

> 📄 **Code ví dụ:** [`examples/04-vi-du-3-ep-kieu-ngam-inh-coercion.js`](examples/04-vi-du-3-ep-kieu-ngam-inh-coercion.js)

### Ví dụ 4: Truthy/Falsy — 8 giá trị falsy

> 📄 **Code ví dụ:** [`examples/05-vi-du-4-truthy-falsy-8-gia-tri.js`](examples/05-vi-du-4-truthy-falsy-8-gia-tri.js)

### Ví dụ 5: Kiểm tra kiểu an toàn

> 📄 **Code ví dụ:** [`examples/06-vi-du-5-kiem-tra-kieu-an-toan.js`](examples/06-vi-du-5-kiem-tra-kieu-an-toan.js)

## 🔬 So sánh với alternatives

Mục này so 5 cách "kiểm tra kiểu" với nhau — mỗi cách chính xác ở mức khác nhau, cột Nhược điểm là giới hạn cần nhớ.

| Phương án | Ưu điểm | Nhược điểm |
|-----------|---------|------------|
| **`typeof`** | Nhanh, đơn giản, built-in | `typeof null === "object"`, không phân biệt object/array/function chi tiết |
| **`instanceof`** | Kiểm tra prototype chain | Không hoạt động qua iframe, chỉ kiểm tra constructor |
| **`Array.isArray()`** | Chính xác cho array | Chỉ check array, không dùng cho object general |
| **`Object.prototype.toString.call()`** | Chính xác nhất (`[object Array]`, `[object Date]`) |Verbose, ít dùng trong code hiện đại |
| **TypeScript `typeof`/`is`** | Compile-time type checking | Cần transpile, thêm complexity |

> **Cách đọc bảng này:** xếp theo độ chính xác tăng dần từ trên xuống — typeof dùng hằng ngày, `Object.prototype.toString.call()` là "vũ khí cuối" khi cần chính xác tuyệt đối.

> **Tóm gọn 1 câu:** typeof cho nhanh, `Array.isArray` cho chuẩn array, `toString.call` cho chính xác tuyệt đối — chọn theo mức độ nghiêm túc của bài toán.

## 📊 Performance & Best Practices

Mục này là 7 quy tắc "kiểm tra kiểu không sai, không lạm dụng" — dùng đúng công cụ cho đúng giá trị.

- **Dùng `Array.isArray()`** thay `typeof arr === "object"` để kiểm tra array — chính xác hơn.
- **Dùng `=== null`** thay `typeof x === "object"` để kiểm tra null — tránh bug `typeof null`.
- **Dùng `Number.isNaN()`** thay `isNaN()` — `isNaN("abc")` là `true` (ép kiểu), `Number.isNaN("abc")` là `false`.
- **Ưu tiên ép kiểu tường minh** (`Number()`, `String()`, `Boolean()`) thay vì relies coercion ngầm.
- **Dùng `Object.freeze()`** cho constant objects — shallow immutable, ngăn mutate ngoài ý muốn.
- **Avoid `new String/Number/Boolean`** — tạo object wrapper, `typeof` sẽ là `"object"`.
- **So sánh số thực với epsilon** — `Math.abs(a - b) < Number.EPSILON` thay vì `a === b`.

## 🔗 Liên kết chéo

- Xem thêm: `02_data-types/01_primitive-types/` — 7 primitive types chi tiết
- Xem thêm: `02_data-types/01_primitive-types/01_string/` — string operations
- Xem thêm: `02_data-types/01_primitive-types/02_number/` — number, NaN, Infinity
- Xem thêm: `02_data-types/01_primitive-types/03_value-vs-reference/` — value vs reference
- Xem thêm: `02_data-types/01_primitive-types/04_bigint/` — bigint large integers
- Xem thêm: `02_data-types/01_primitive-types/05_symbol/` — symbol unique keys
- Xem thêm: `02_data-types/01_primitive-types/06_null-undefined-boolean/` — null, undefined, boolean
- Xem thêm: `02_data-types/02_objects-and-prototype/` — object basics, prototype
- Xem thêm: `02_data-types/03_type-casting-and-coercion/` — ép kiểu tường minh/ngầm
- Xem thêm: `04_equality-comparisons/` — `==` vs `===` vs `Object.is`
- Tài liệu: [MDN — Data types](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Data_structures), [javascript.info/types](https://javascript.info/types)

## 🆕 ES2025 & Iterables hiện đại

Một số tính năng mới liên quan đến kiểu dữ liệu / built-in objects (tổng hợp chi tiết: `22_es2025-features/README.md`):

### Iterator Helpers — ES2025 (Chrome 122+, Firefox 131+, Safari 18.4+)

Method functional **lazy** trực tiếp trên `Iterator.prototype` — chi tiết đầy đủ ở `15_iterators-and-generators/`.

> 📄 **Code ví dụ:** [`examples/07-iterator-helpers-es2025-chrome-122-firefox-131-safari.js`](examples/07-iterator-helpers-es2025-chrome-122-firefox-131-safari.js)

> 📖 MDN: [Iterator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator)

### Set Methods — phép toán tập hợp (Chrome 122+, Firefox 127+, Safari 17+)

> 📄 **Code ví dụ:** [`examples/08-set-methods-phep-toan-tap-hop-chrome-122.js`](examples/08-set-methods-phep-toan-tap-hop-chrome-122.js)

> 📖 MDN: [Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set)

### RegExp.escape() (Chrome 123+, Firefox 127+)

Escape chuỗi an toàn trước khi nhúng vào `new RegExp()` — chi tiết ở `02_data-types/04_builtin-objects/03_regexp/`.

> 📄 **Code ví dụ:** [`examples/09-regexp-escape-chrome-123-firefox-127.js`](examples/09-regexp-escape-chrome-123-firefox-127.js)
