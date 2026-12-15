# Type Casting & Coercion (Ép kiểu tường minh và ngầm định) — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

JavaScript là ngôn ngữ **kiểu động (dynamic typing)** — kiểu của biến được xác định tại runtime, và cùng một biến có thể đổi kiểu. Ví von: JS như một hũ đựng chung — đổ gì vào cũng nhận, nhưng đổ "5" với 3 thì đôi lúc ra thứ bạn không gọi. Hệ quả tất yếu: JavaScript **tự động chuyển đổi kiểu dữ liệu** khi cần, gọi chung là **type conversion**. Có hai "hình thức":

1. **Conversion (explicit — tường minh):** lập trình viên **chủ động** gọi `String()`, `Number()`, `Boolean()`... để quy đổi kiểu:
   > 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

2. **Coercion (implicit — ngầm định):** **engine tự ép kiểu** trong các phép toán/bối cảnh mà không ai chủ động chuyển:
   > 📄 **Code ví dụ:** [`examples/02-khai-niem-cot-loi.js`](examples/02-khai-niem-cot-loi.js)

> **Tóm gọn 1 câu:** Conversion là bạn chủ động đổi kiểu, coercion là engine tự đổi kiểu sau lưng bạn — toàn bộ chủ đề này xoay quanh phân biệt và chế ngự "cánh tay phải" của JS.

**Tại sao phải nắm vững?** `"5" + 3` cho `"53"` còn `"5" - 3` cho `2` — cùng toán hạng, kết quả khác hoàn toàn tùy theo toán tử. Nắm vững quy tắc này tránh vô số bug "khó hiểu" nhất của JavaScript.

### General về truthy/falsy (dùng trong `if`, `&&`, `||`, `!`)

Mục này chuẩn bị cho bạn "thực đơn 8 món falsy" — nền để đọc mọi câu điều kiện JS.

- **Falsy (đúng 8 giá trị):** `false`, `0`, `-0`, `0n`, `""` (chuỗi rỗng), `null`, `undefined`, `NaN`.
- **Truthy:** mọi thứ còn lại — bao gồm `[]`, `{}`, `"0"`, `"false"`, `Infinity`, `Symbol()`, `function(){}`.

> Xem chi tiết truthy/falsy ở `02_data-types/01_primitive-types/06_null-undefined-boolean/`.

## 📐 Cấu trúc nhóm

```
02_data-types/03_type-casting-and-coercion/
├── README.md                      ← bài tổng quan này
├── 01_conversion-vs-coercion/     ← phân biệt conversion vs coercion
├── 02_explicit/                   ← explicit type casting
└── 03_implicit/                   ← implicit coercion rules
```

## ✅ Điểm mạnh — Tại sao nên học topic này

Mục này trả lời "học ép kiểu để làm gì": 4 lợi ích, hai cái nằm ở tốc độ code, hai cái nằm ở tư duy thiết kế.

| # | Lợi ích | Lý do |
|---|---------|-------|
| 1 | **Code gọn, linh hoạt** | Không cần khai báo kiểu, dữ liệu "tự thích nghi" theo ngữ cảnh |
| 2 | **Coercion đôi lúc tiện** | Nối chuỗi với số, kiểm tra truthy/falsy nhanh — viết code ngắn hơn |
| 3 | **Duck typing** | Chỉ cần đối tượng "đi như vịt" thì dùng được — flexible API design |
| 4 | **Rapid prototyping** | Không bị ràng buộc kiểu ở giai đoạn đầu — phát triển nhanh |

> **Cách đọc bảng này:** bảng ngắn 4 dòng, đọc liền mạch từ trên xuống — điểm chung là "linh hoạt nhanh, đổi bằng sự an toàn kiểu".

> **Tóm gọn 1 câu:** Dynamic typing + coercion cho bạn tốc độ giai đoạn đầu — nhưng chỉ khi bạn nắm luật, otherwise tốc độ biến thành tốc độ sinh bug.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "sổ tay tai nạn giao thông" của kiểu động: 6 vụ va chạm kinh điển — điều kiện, NaN, và `==`.

| # | Bẫy | Ví dụ | Cách tránh |
|---|-----|-------|-----------|
| 1 | **Ép kiểu ngầm gây bug** | `[] + []` → `""`, `{} + []` → `0` — kết quả không đoán trước | Ưu tiên explicit conversion trong production |
| 2 | **`Number("abc")` → NaN, không lỗi** | Ép số thất bại im lặng, downstream tính toán lỗi | Kiểm tra `isNaN()` sau khi chuyển |
| 3 | **`Number("  ")` → 0** | Chuỗi chỉ whitespace thành 0 — khó debug | Dùng `parseInt()` hoặc regex validation trước |
| 4 | **`null == undefined` → true** | Loose equality bắt cả null và undefined | Dùng `===` hoặc `value != null` pattern |
| 5 | **Dùng `==` dễ sai** | `"5" == 5`, `0 == false`, `"" == 0` — tất cả true | Luôn dùng `===` trừ khi chủ đích dùng `==` |
| 6 | **JSON serialization mất data** | `undefined`, `function` → bị bỏ qua | Chuyển kiểu trước khi `JSON.stringify` |

> **Cách đọc bảng này:** bẫy 2–3 là "lỗi im lặng" (chạy không báo lỗi nhưng sai kết quả), bẫy 4–5 là nhóm `==` — nếu chỉ nhớ một điều từ bảng, hãy nhớ "đổi `==` thành `===`".

> **Tóm gọn 1 câu:** Bẫy của kiểu động không nằm ở việc nó sai, mà ở việc nó *im lặng sai* — NaN và `==` là hai "hung thủ" chính.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này là "sổ tay công việc": 6 tình huống thật bạn sẽ xử lý kiểu dữ liệu mỗi ngày.

1. **Đọc input từ form/API (luôn là string) và cần tính toán** → `Number(input.value)`.
2. **Gửi dữ liệu lên server** → chuyển object về chuỗi JSON, số về string: `JSON.stringify(data)`.
3. **Kiểm tra một giá trị "có đáng tin" hay không** → rely truthy/falsy trong điều kiện `if (data)`.
4. **Khi cần so sánh lỏng thật sự có chủ đích** → `== null` để bắt cả null lẫn undefined.
5. **Parse CSS value có đơn vị** → `parseInt(style.width)` → `100` từ `"100px"`.
6. **Validate user input** → `Number.isFinite(Number(input))` trước khi xử lý.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

5 ví dụ đi từ phân biệt hai "hình thức" ép kiểu tới case study validate form thật.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Explicit vs Implicit — khác nhau ở "ai quyết định" | Phân biệt lập trình viên chủ động ép kiểu vs engine tự ép kiểu | [📄 `03-...hau.js`](examples/03-vi-du-1-explicit-vs-implicit-khac-nhau.js) |
| 2 | Toán tử quyết định hướng ép kiểu | Cùng toán hạng nhưng mỗi toán tử ép kiểu theo hướng khác (`+` nối chuỗi, `-` về số) | [📄 `04-...uong.js`](examples/04-vi-du-2-toan-tu-quyet-inh-huong.js) |
| 3 | Bẫy kinh điển — kết quả không đoán trước | Các case coercion dễ gây bug nhất (`[] + []`, `{} + []`...) | [📄 `05-...qua.js`](examples/05-vi-du-3-bay-kinh-ien-ket-qua.js) |
| 4 | Thực hành thực tế — validate form input | Case study validate input form thật trước khi ép kiểu | [📄 `06-...date.js`](examples/06-vi-du-4-thuc-hanh-thuc-te-validate.js) |
| 5 | Coercion với đối tượng — valueOf vs toString | Object ép kiểu qua `valueOf`/`toString` khi tham gia phép toán | [📄 `07-...alue.js`](examples/07-vi-du-5-coercion-voi-oi-tuong-valueof.js) |

## 🔬 So sánh với alternatives

Mục này mở rộng khung nhìn: ngoài explicit/implicit, còn 3 cách "gác kiểu" khác — từ TypeScript cho tới schema validation.

| Phương án | Ưu điểm | Nhược điểm |
|-----------|---------|------------|
| **Explicit conversion** (`Number()`, `String()`) | Rõ ràng, dễ đọc, đoán trước kết quả |Verbose hơn |
| **Implicit coercion** (engine tự ép) | Code ngắn, tự nhiên trong điều kiện | Dễ gây bug, khó debug |
| **TypeScript strict types** | Compile-time type safety | Cần transpile, learning curve |
| **JSONSchema validation** | Schema-driven, self-documenting | Heavy setup for simple cases |
| **Manual type checking** (`typeof`, `instanceof`) | Control exactly what types accepted | Verbose, must check every input |

> **Cách đọc bảng này:** 5 dòng xếp từ "nhẹ nhất" xuống "nặng nhất" về công cụ — dự án càng nhiều người/lớn, càng nên đi xuống dưới.

> **Tóm gọn 1 câu:** Bắt đầu với explicit conversion, lớn dần thì nâng cấp lên TypeScript/schema — dynamic typing không mâu thuẫn với việc kiểm soát kiểu.

## 📊 Performance & Best Practices

Mục này là "luật phòng cháy" 8 điều — áp dụng từ ngày đầu dự án sẽ tiết kiệm hàng chục giờ debug sau này.

- **Production: ưu tiên explicit conversion** — `Number(value)` thay vì đinh ninh `+value` luôn đúng ý bạn.
- **Luôn dùng `===`** trừ khi chủ định dùng `==` để bắt cả null và undefined (`value != null`).
- **Kiểm tra `Number.isNaN()` sau khi convert** — `Number("abc")` → `NaN`, không lỗi, downstream sẽ lỗi.
- **Dùng `parseInt(str, 10)`** thay implicit number convert cho string-parse — rõ intent, base 10 explicit.
- **Validate before coerce** — `if (typeof input === "string" && /^\d+$/.test(input))` trước khi `Number()`.
- **Avoid coercion in comparisons** — `"5" == 5` là true nhưng dễ gây hiểu lầm; dùng `===`.
- **Know the coercion table** — đọc MDN "Abstract Equality Comparison" để hiểu luật `==`.
- **Use ESLint `no-coercion` or `eqeqeq`** — enforce `===` instead of `==`.

## 🔗 Liên kết chéo

- Xem thêm: `02_data-types/03_type-casting-and-coercion/01_conversion-vs-coercion/` — phân biệt explicit vs implicit
- Xem thêm: `02_data-types/03_type-casting-and-coercion/02_explicit/` — hàm ép kiểu tường minh
- Xem thêm: `02_data-types/03_type-casting-and-coercion/03_implicit/` — quy tắc implicit coercion
- Xem thêm: `02_data-types/01_primitive-types/06_null-undefined-boolean/` — truthy/falsy 8 values
- Xem thêm: `04_equality-comparisons/` — `==` vs `===` vs `Object.is`
- Tài liệu: [MDN — Type coercion](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators), [javascript.info/type-conversions](https://javascript.info/type-conversions)
