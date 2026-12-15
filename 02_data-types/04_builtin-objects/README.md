# Built-in Objects — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

JavaScript đi kèm với hàng tá **built-in objects** (đối tượng có sẵn) được engine tích hợp sẵn — bạn không cần viết lại. Ví von: đây là "tủ đồ công cụ tặng kèm" khi bạn cài JavaScript — mở ngăn nào dùng nấy, không phải tự rèn. Chúng cung cấp functionality cốt lõi cho mọi program: số học, thời gian, regex, error handling, serialization...

### Danh sách các built-in object quan trọng

Bảng dưới đây là "danh mục tủ đồ": 18 built-in object xếp theo nhóm — constructor (có thể `new`), wrapper, namespace (không `new`), và primitive factory.

| Đối tượng | Loại | Ghi chú |
|-----------|------|---------|
| **`Object`** | Constructor | Base class của mọi object — `Object.create()`, `Object.keys()` |
| **`Function`** | Constructor | Base class của mọi function — `fn.call()`, `fn.apply()`, `fn.bind()` |
| **`Array`** | Constructor | List ordered — `push`, `pop`, `map`, `filter`, `reduce` |
| **`String`** | Wrapper | Cho primitive string — `toUpperCase`, `split`, `includes` |
| **`Number`** | Wrapper | Cho primitive number — `toFixed`, `toExponential` |
| **`Boolean`** | Wrapper | Cho primitive boolean — `toString`, `valueOf` |
| **`Math`** | Namespace object | **KHÔNG có constructor** — chỉ access properties/methods via `Math.xxx` |
| **`Date`** | Constructor | Thời gian — `new Date()`, `toISOString()`, `getTime()` |
| **`RegExp`** | Constructor | Pattern matching — `/pattern/flags`, `test()`, `match()` |
| **`Error`** | Constructor | Exception types — `TypeError`, `ReferenceError`, `SyntaxError`... |
| **`JSON`** | Namespace object | Parse/stringify — `JSON.parse()`, `JSON.stringify()` |
| **`Map`** | Constructor | Key-value with any key type — `set()`, `get()`, `has()`, `size` |
| **`Set`** | Constructor | Unique values collection — `add()`, `has()`, `delete()` |
| **`Promise`** | Constructor | Async operation — `.then()`, `.catch()`, `async/await` |
| **`Symbol`** | Primitive factory | Unique values — `Symbol()`, `Symbol.iterator` |
| **`BigInt`** | Primitive factory | Large integers — `BigInt()`, `123n` literal |
| **`Proxy`** | Constructor | Intercept object operations — `new Proxy(target, handler)` |
| **`Reflect`** | Namespace object | Reflection API — `Reflect.get()`, `Reflect.apply()` |

> **Cách đọc bảng này:** đọc cột Loại để biết "tạo instance kiểu gì" — Constructor thì được `new`, Wrapper/Namespace thì không; cột Ghi chú liệt kê method dùng nhiều nhất của mỗi object để tra nhanh.

> **`Math` là duy nhất trong nhóm này:** nó **không có constructor** (`new Math()` sẽ lỗi), chỉ là "namespace" chứa hàm/hằng số. Tất cả các đối tượng còn lại đều có constructor function — có thể `new Math()` là lỗi, `new Date()` là OK.

### Nhóm này gồm 4 bài nhỏ

Mục này là "lộ trình trong tủ": 4 ngăn quan trọng nhất sẽ được học kỹ ở 4 bài con dưới đây.

Mỗi bài tập trung vào một built-in object quan trọng nhất:
- `01_math/` — Math API: hằng số, hàm số học.
- `02_date/` — Date API: tạo, định dạng, tính toán thời gian.
- `03_regexp/` — RegExp API: pattern matching, validation.
- `04_error/` — Error API: throw, catch, error types.

> **Tóm gọn 1 câu:** Built-in objects là "tủ đồ tặng kèm" của JS — biết tủ nào để mở (constructor vs namespace) là tiết kiệm được hàng tá dòng code tự viết.

## 📐 Cấu trúc nhóm

```
02_data-types/04_builtin-objects/
├── README.md                          ← bài tổng quan này
├── 01_math/
│   ├── README.md
│   ├── app.js
│   └── index.html
├── 02_date/
│   ├── README.md
│   ├── app.js
│   └── index.html
├── 03_regexp/
│   ├── README.md
│   ├── app.js
│   └── index.html
└── 04_error/
    ├── README.md
    ├── app.js
    └── index.html
```

## ✅ Điểm mạnh — Tại sao dùng built-in objects

Mục này lý giải nguyên tắc "đừng tự chế lại bánh xe": 5 lý do dùng built-in trước khi nghĩ tới thư viện.

| # | Điểm mạnh | Lý do |
|---|-----------|-------|
| 1 | **Tái sử dụng code chuẩn** | Không tự viết `sin()`, `random()`, `parseISO()` — engine tối ưu sẵn |
| 2 | **Math API mạnh mẽ** |PI, round, abs, random... giải quyết đúng việc thường gặp |
| 3 | **Date chuẩn hóa toàn cầu** | Timestamp ms, ISO string — so sánh/trừ ngày bằng số rất an toàn |
| 4 | **RegExp & Error được tối ưu nguyên bản** | Nhanh hơn thư viện bên ngoài, tích hợp engine |
| 5 | **Hiểu built-in → đọc code hiện đại** | Mọi codebase đều dùng Date, RegExp, Error, JSON |

> **Cách đọc bảng này:** 5 dòng có chung tinh thần "được tặng, tối ưu, phổ biến" — đọc nhanh là đủ; chi tiết từng object nằm ở 4 bài con.

> **Tóm gọn 1 câu:** Built-in objects là phần miễn phí, nhanh và chuẩn của JS — học chúng trước, kéo thư viện sau.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này cảnh báo 6 bẫy của "tủ đồ tặng kèm" — đáng chú ý nhất là `new String(1)` tạo object và Date mutable.

| # | Bẫy | Ví dụ | Cách tránh |
|---|-----|-------|-----------|
| 1 | **`new String(1)` tạo object, không primitive** | `typeof new String(1)` → `"object"` | Dùng `String(1)` thay `new String(1)` |
| 2 | **Date tháng bắt đầu từ 0** | `new Date(2024, 1, 1)` → tháng 2, không phải tháng 1! | Nhớ `month = actualMonth - 1` |
| 3 | **RegExp slash syntax dễ nhầm** | `/ab+c/g` vs `new RegExp("ab+c", "g")` — cần escape khác nhau | Dùng regex literal cho static patterns |
| 4 | **Math không có constructor** | `new Math()` → TypeError | Dùng `Math.PI`, `Math.max()` thay |
| 5 | **Date mutable** | `d.setDate(d.getDate() + 1)` sửa object gốc | Clone trước: `new Date(d.getTime())` |
| 6 | **Error properties differ by type** | `e.name`, `e.message`, `e.stack` — không phải lỗi nào cũng có đủ | Dùng `instanceof` check types |

> **Cách đọc bảng này:** mỗi dòng là một bẫy của một built-in object khác nhau — tra theo object bạn đang dùng; bẫy 1 và 2 là hai lỗi gặp nhiều nhất với người mới.

> **Tóm gọn 1 câu:** Bẫy lớn nhất của built-in objects là lạm dụng `new` — `new Math()` lỗi ngay, `new String()` sai typeof, còn Date thì mutable.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này là "menu gọi món nhanh": 7 nhu cầu thực tế và built-in object tương ứng.

1. **Tính toán, làm tròn, giá trị tuyệt đối, random trong khoảng** → `Math`.
2. **Hiển thị/lưu lại thời gian** → `Date` + `toISOString()` / `toLocaleDateString()`.
3. **Validate email, tìm text mẫu, replace theo pattern** → `RegExp`.
4. **Bắt và xử lý lỗi runtime** → `try/catch` + `Error` subclasses.
5. **Chuyển object ↔ JSON** → `JSON.parse()` / `JSON.stringify()`.
6. **Map/Set cho key-value hoặc unique collection** → `Map`, `Set`.
7. **Proxy cho intercepting operations** — logging, validation, lazy loading.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

4 ví dụ tương ứng 4 bài con của nhóm — mỗi cái là "mở cửa" một ngăn tủ.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Math namespace — no constructor | Math là namespace không có constructor — dùng `Math.PI`, `Math.max()` | [📄 `01-...tor.js`](examples/01-vi-du-1-math-namespace-no-constructor.js) |
| 2 | Date — timestamp and formatting | Timestamp, format và tính toán ngày tháng với Date | [📄 `02-...ting.js`](examples/02-vi-du-2-date-timestamp-and-formatting.js) |
| 3 | RegExp — pattern matching | Pattern matching và validation với RegExp | [📄 `03-...hing.js`](examples/03-vi-du-3-regexp-pattern-matching.js) |
| 4 | Error — throw and catch | throw/catch và các Error subclass | [📄 `04-...atch.js`](examples/04-vi-du-4-error-throw-and-catch.js) |

## 🔬 So sánh với alternatives

Mục này so built-in object với thư viện thay thế của từng loại — để bạn biết "giới hạn nâng cấp" nằm ở đâu.

| Đối tượng | Thay thế thư viện | Ưu điểm built-in | Nhược điểm |
|-----------|------------------|-----------------|------------|
| **Math** | math.js, numerical | Fast, no dependency | Less advanced (no matrices) |
| **Date** | date-fns, dayjs, luxon | Built-in, no install | API clunky (0-indexed months) |
| **RegExp** | — | Optimized natively | Complex syntax, easy to write wrong |
| **Error** | custom error classes | Standardized, stack trace | Limited customization |

> **Cách đọc bảng này:** mỗi hàng là một trận đấu "built-in vs thư viện" — đọc cột Nhược điểm của built-in để biết khi nào nên "rước đối thủ về nhà".

> **Tóm gọn 1 câu:** Built-in thắng ở tốc độ và zero-dependency; chỉ nâng lên thư viện khi bài toán vượt ra khỏi vùng mạnh của nó.

## 📊 Performance & Best Practices

Mục này là 7 quy tắc dùng built-in "đúng chuẩn nghiệp vụ" — áp dụng được cho mọi dự án.

- **Dùng `Date.now()`** thay `new Date().getTime()` — faster, no object allocation.
- **Dùng regex literal** `/pattern/flags` thay `new RegExp(string, flags)` — cleaner, no double-escaping.
- **Always specify radix in `parseInt`** — `parseInt(str, 10)` tránh octal interpretation.
- **Clone Date before mutating** — `const copy = new Date(d.getTime())` để tránh mutate original.
- **Use specific Error subclasses** — `TypeError` thay vì generic `Error` — easier debugging.
- **Check `instanceof Error`** trong catch — handle different error types differently.
- **Use `JSON.parse` with reviver** — transform data during deserialization.

## 🔗 Liên kết chéo

- Xem thêm: `02_data-types/04_builtin-objects/01_math/` — Math API chi tiết
- Xem thêm: `02_data-types/04_builtin-objects/02_date/` — Date API chi tiết
- Xem thêm: `02_data-types/04_builtin-objects/03_regexp/` — RegExp API chi tiết
- Xem thêm: `02_data-types/04_builtin-objects/04_error/` — Error API chi tiết
- Xem thêm: `07_exceptional-handling/` — try/catch/finally deep dive
- Tài liệu: [MDN — Built-in objects](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects), [ECMAScript Spec — Built-in objects](https://tc39.es/ecma262/#sec-built-in-object-types)
