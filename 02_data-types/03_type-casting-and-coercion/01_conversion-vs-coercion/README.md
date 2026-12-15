# Type Conversion vs Coercion — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Cả hai đều là "chuyển đổi kiểu dữ liệu", nhưng khác nhau ở **ai là người chủ động làm**: conversion là bạn tự nấu ăn (chọn nguyên liệu, quyết định món), coercion là nhà hàng tự chế biến theo công thức nội bộ (bạn chỉ đặt món, món gì ra thì chịu). Bảng dưới đây đối chiếu 2 "vũ trụ" này:

| Tiêu chí | **Conversion** (Explicit — Tường minh) | **Coercion** (Implicit — Ngầm định) |
|----------|----------------------------------------|--------------------------------------|
| **Ai thực hiện** | Lập trình viên (bạn chủ động gọi) | Engine (máy chạy JS tự động) |
| **Hình thức** | Gọi trực tiếp `String()`, `Number()`, `Boolean()`... | Xảy ra tự động trong phép tính/điều kiện |
| **Ví dụ** | `String(123)` → `"123"` | `"5" + 3` → `"53"` |
| **Đọc code** | Rõ ràng, dễ hiểu intent | Phải nắm quy tắc thì mới đoán được |
| **Rủi ro bug** | Thấp | Cao nếu không hiểu luật |

> **Cách đọc bảng này:** mỗi hàng là một tiêu chí so sánh — đọc cột Conversion trước (dễ hiểu), rồi ngược sang cột Coercion để thấy "mặt tối" của sự tự động.

> **Tóm gọn 1 câu:** Conversion là bạn tự ép kiểu, coercion là engine tự ép kiểu — sự khác biệt nằm ở quyền quyết định, và quyền quyết định quyết định cả độ rủi ro bug.

### Conversion (explicit) — bạn chủ động quyết định kiểu đích

Mục này cho thấy cách "ra lệnh" cho JavaScript đổi kiểu: bạn gọi hàm, engine nghe lệnh — kết quả luôn đoán trước được.

> 📄 **Code ví dụ:** [`examples/01-conversion-explicit-ban-chu-ong-quyet-inh-kieu.js`](examples/01-conversion-explicit-ban-chu-ong-quyet-inh-kieu.js)

### Coercion (implicit) — engine tự ép khi cần

Engine tự ép kiểu trong 4 bối cảnh chính:

1. **Toán tử `==` (loose equality)** — nếu hai vế khác kiểu, engine ép kiểu trước khi so sánh:
   > 📄 **Code ví dụ:** [`examples/02-coercion-implicit-engine-tu-ep-khi-can.js`](examples/02-coercion-implicit-engine-tu-ep-khi-can.js)

2. **Toán tử `+` với có string** — `+` ưu tiên nối chuỗi nếu có ít nhất một operand là string:
   > 📄 **Code ví dụ:** [`examples/03-coercion-implicit-engine-tu-ep-khi-can.js`](examples/03-coercion-implicit-engine-tu-ep-khi-can.js)

3. **Toán tử số học `-`, `*`, `/`** — luôn ép sang number:
   > 📄 **Code ví dụ:** [`examples/04-coercion-implicit-engine-tu-ep-khi-can.js`](examples/04-coercion-implicit-engine-tu-ep-khi-can.js)

4. **Ngữ cảnh điều kiện (`if`, `&&`, `||`, `!`)** — mọi giá trị bị quy về boolean theo bảng truthy/falsy:
   > 📄 **Code ví dụ:** [`examples/05-coercion-implicit-engine-tu-ep-khi-can.js`](examples/05-coercion-implicit-engine-tu-ep-khi-can.js)

> **Tóm gọn 1 câu:** Coercion "rình rập" ở 4 chỗ: `==`, `+`, toán tử số học, và điều kiện if — nhớ 4 cửa ngõ này là đoán được engine đang làm gì sau lưng bạn.

## 📐 Cấu trúc nhóm

```
02_data-types/03_type-casting-and-coercion/01_conversion-vs-coercion/
├── README.md         ← bài này
└── app.js            ← demo explicit vs implicit
    └── index.html
```

## ✅ Điểm mạnh — Tại sao nên phân biệt rõ

Mục này lý giải vì sao kiến thức "ai làm chủ việc ép kiểu" đáng giá: nó quyết định cả cách bạn viết lẫn tốc độ bạn debug.

| # | Điểm mạnh | Lý do |
|---|-----------|-------|
| 1 | **Nắm được "quyền chủ động"** | Bạn kiểm soát kết quả khi dùng explicit, không bị bất ngờ bởi implicit |
| 2 | **Explicit giúp code tự giải thích** | Người đọc biết ngay dòng này đang đổi kiểu — dễ review |
| 3 | **Coercion khi hiểu luật giúp viết ngắn** | `if (username)` thay vì `if (username !== null && username !== undefined && username !== "")` |
| 4 | **Phân biệt rõ 2 khái niệm** | Trả lời được câu hỏi phỏng vấn kinh điển: "Conversion vs Coercion là gì?" |
| 5 | **Debug nhanh hơn** | Khi thấy `"abc" - 1` trả `NaN` → nhận ra engine đã coerce string → number (và thất bại) |

> **Cách đọc bảng này:** mỗi dòng là một "cổ tức" bạn nhận khi hiểu bài; dòng 3 thú vị nhất — biết luật coercion giúp code ngắn mà vẫn an toàn.

> **Tóm gọn 1 câu:** Phân biệt conversion/coercion là biết lúc nào mình lái xe, lúc nào xe tự lái — và vá được bug "khó hiểu" nhanh gấp đôi.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này phơi bày 4 "cái bẫy chụp ảnh" kinh điển của coercion — đọc để nhận diện chứ không cần học thuộc.

| # | Bẫy | Ví dụ | Cách tránh |
|---|-----|-------|-----------|
| 1 | **Coercion làm code "kỳ lạ"** | `"5" + 3` khác `"5" - 3` dù cùng toán hạng | Hiểu rõ coercion rules theo toán tử |
| 2 | **`+` quyết định theo string presence** | Có string → concat, không có → add | Nhìn vào toán hạng đầu tiên để đoán |
| 3 | **`==` ép kiểu phức tạp** | `0 == false` → true, `"" == 0` → true | Dùng `===` trừ khi chủ đích dùng `==` |
| 4 | **Đọc code có coercion khó cho người mới** | Junior dev khó đoán kết quả implicit | Thêm comment giải thích intent |

> **Cách đọc bảng này:** cột Ví dụ là "câu đố" — thử đoán kết quả trước khi đọc cột Bẫy; đúng hết thì bạn đã nắm bài.

> **Tóm gọn 1 câu:** Bẫy lớn nhất của coercion là hai toán tử cùng toán hạng cho hai kết quả khác nhau — luật nằm ở toán tử, không nằm ở giá trị.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này chỉ ra 5 tình huống "dùng cái nào, khi nào" — chia làm 2 nhóm: chủ động ép kiểu, và chủ động *không* ép kiểu.

1. **Muốn kiểm soát hoàn toàn kiểu** → **explicit**: `Number(input)`, `String(id)`.
2. **Viết điều kiện "có giá trị trả về hay không"** → **implicit/truthy** có chủ đích: `if (data)`.
3. **Phân tích bug** — khi thấy `"abc" - 1` trả `NaN` → nhận ra engine coercion theo toán tử số học.
4. **Default value pattern** — `const name = user.name ?? "Khách"` — nullish coalescing, rõ intent hơn `||`.
5. **Loose equality chủ đích** — `if (value == null)` để bắt cả null lẫn undefined.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

5 ví dụ dưới đây đi từ "kiểm soát" sang "thử thách": ví dụ 1 là thế giới tường minh, ví dụ 4–5 là những case study debug thật.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Explicit conversion — kiểm soát 100% | Tự gọi `String()`/`Number()` để quyết định kiểu đích, kết quả đoán trước được | [📄 `06-...100.js`](examples/06-vi-du-1-explicit-conversion-kiem-soat-100.js) |
| 2 | Implicit coercion — engine tự động | Engine tự ép kiểu trong phép tính/điều kiện mà bạn không ra lệnh | [📄 `07-...ong.js`](examples/07-vi-du-2-implicit-coercion-engine-tu-ong.js) |
| 3 | Truthy/Falsy context — implicit boolean coercion | Giá trị bị quy về boolean theo truthy/falsy trong `if`, `&&`, `||`, `!` | [📄 `08-...boolean.js`](examples/08-vi-du-3-truthy-falsy-context-implicit-boolean.js) |
| 4 | Phân biệt rõ ràng — cùng giá trị, kết quả khác nhau | Cùng toán hạng nhưng khác toán tử cho kết quả khác nhau (ví dụ `+` vs `-`) | [📄 `09-...cung.js`](examples/09-vi-du-4-phan-biet-ro-rang-cung.js) |
| 5 | Debug coercion bug — case study thực tế | Case study truy vết bug do coercion ngầm gây ra trong code thật | [📄 `10-...study.js`](examples/10-vi-du-5-debug-coercion-bug-case-study.js) |

## 🔬 So sánh với alternatives

Mục này cho bạn thấy có 4 "trường phái" xử lý kiểu dữ liệu — không phải chỉ explicit/implicit mà còn có vũ khí nặng như TypeScript.

| Phương án | Ưu điểm | Nhược điểm |
|-----------|---------|------------|
| **Always explicit** | Predictable, self-documenting | More verbose |
| **Rely on coercion** | Concise, idiomatic JS | Hard to predict, debugging painful |
| **TypeScript** | Compile-time safety, no runtime coercion surprises | Build step, learning curve |
| **Runtime type guards** | Explicit at point of use | Boilerplate code |

> **Cách đọc bảng này:** bảng 4 dòng, so sánh theo cặp ưu/nhược — chấp nhận "verbose" là cái giá của sự "predictable" và ngược lại.

> **Tóm gọn 1 câu:** Dùng explicit làm mặc định, coercion có chủ đích ở vài chỗ quen thuộc, và tăng cấp lên TypeScript khi dự án lớn.

## 📊 Performance & Best Practices

Mục này là "quy tắc ứng xử" 6 điều khi làm việc với conversion/coercion trong code production.

- **Trong production, ưu tiên explicit** — `Number(value)` thay vì `+value` — rõ intent, dễ debug.
- **Hiểu coercion rules** — biết `+` concat khi có string, `-` luôn coerce to number.
- **Luôn dùng `===`** trừ khi có lý do chính đáng dùng `==`.
- **Kiểm tra trước khi coerce** — `typeof input === "string" && /^\d+$/.test(input)` trước `Number()`.
- **Sử dụng ESLint `no-coercion`** — warn khi implicit coercion detected.
- **Document expected types** — JSDoc `@param {number} price` giúp reader hiểu intent.

## 🔗 Liên kết chéo

- Xem thêm: `02_data-types/03_type-casting-and-coercion/02_explicit/` — explicit conversion functions detail
- Xem thêm: `02_data-types/03_type-casting-and-coercion/03_implicit/` — implicit coercion rules deep dive
- Xem thêm: `02_data-types/01_primitive-types/06_null-undefined-boolean/` — truthy/falsy 8 values
- Xem thêm: `04_equality-comparisons/` — `==` vs `===` behavior
- Tài liệu: [MDN — Abstract Equality](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Equality), [javascript.info/type-conversions](https://javascript.info/type-conversions)
