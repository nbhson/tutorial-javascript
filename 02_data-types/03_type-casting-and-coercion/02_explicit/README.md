# Explicit Type Casting (Ép kiểu tường minh) — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

**Explicit type casting** là việc lập trình viên **chủ động** chuyển một giá trị từ kiểu này sang kiểu khác bằng các hàm quy đổi chuẩn của JavaScript. Ví von: thay vì để nhà hàng tự chế biến theo công thức riêng, bạn vào bếp tự nấu — chọn đúng nguyên liệu, ra đúng món. Đây là cách được khuyến nghị nhất trong production vì **code tự mô tả ý định** và không phụ thuộc quy tắc ngầm của engine.

### Bộ 6 hàm quy đổi chính

Mục này là "bộ đồ nghề 6 món" của ép kiểu tường minh — bảng dưới liệt kê từng hàm kèm ví dụ và mấy cạm bẫy nhỏ ở cột Ghi chú.

| Hàm | Ví dụ | Kết quả | Ghi chú |
|-----|-------|---------|---------|
| **`String(x)`** | `String(123)` | `"123"` | `String(null)` → `"null"`, `String(undefined)` → `"undefined"` |
| **`Number(x)`** | `Number("42")` | `42` | `Number("  ")` → `0`; `Number("abc")` → `NaN` |
| **`Boolean(x)`** | `Boolean(0)` | `false` | `Boolean([])` → `true`; `Boolean({})` → `true` |
| **`BigInt(x)`** | `BigInt("123")` | `123n` | Chỉ chuyển số nguyên, không chuyển float |
| **`Symbol(desc)`** | `Symbol("id")` | `Symbol(id)` | Tạo unique symbol — không phải ép kiểu |
| **`parseInt/parseFloat`** | `parseInt("12px")` | `12` | Đọc số từ đầu chuỗi, dừng tại ký tự không phải số |

> **Cách đọc bảng này:** đọc theo hàng từng hàm; cột Ghi chú mới là phần "ăn tiền" — đó là nơi chứa các kết quả trái trực giác mà bạn cần thuộc trước khi dùng thật.

### Bảng kết quả quan trọng — nhớ kỹ

> 📄 **Code ví dụ:** [`examples/01-bang-ket-qua-quan-trong-nho-ky.js`](examples/01-bang-ket-qua-quan-trong-nho-ky.js)

### Các trường hợp "kỳ lạ" bạn phải nhớ

Mục này là "tủ kính trưng bày những hiện tượng lạ" của ép kiểu tường minh — nhìn một lần để không giật mình khi gặp thật.

> 📄 **Code ví dụ:** [`examples/02-cac-truong-hop-ky-la-ban-phai-nho.js`](examples/02-cac-truong-hop-ky-la-ban-phai-nho.js)

> **Tóm gọn 1 câu:** Explicit casting là "tự vào bếp tự nấu" — 6 hàm là dao thớt, và nhớ các kết quả kỳ lạ là cách để không cắt tay.

## 📐 Cấu trúc nhóm

```
02_data-types/03_type-casting-and-coercion/02_explicit/
├── README.md         ← bài này
└── app.js            ← demo explicit conversions
    └── index.html
```

## ✅ Điểm mạnh — Tại sao dùng explicit conversion

Mục này là "hồ sơ lý lịch" của ép kiểu tường minh: 6 lý do khiến nó được ưu ái trong code production.

| # | Điểm mạnh | Lý do |
|---|-----------|-------|
| 1 | **Code rõ ràng, tự giải thích** | Người đọc biết ngay dòng này đang đổi kiểu — đọc code như đọc văn |
| 2 | **Không phụ thuộc quy tắc implicit** | Kết quả đoán trước được 100%, không surprise |
| 3 | **`parseInt("12px")` thực dụng** | Xử lý CSS value có đơn vị — rất phổ biến trong DOM manipulation |
| 4 | **An toàn hơn với dữ liệu ngoài** | Form input, API response luôn cần validate/convert before use |
| 5 | **Debug dễ hơn** | Khi có lỗi, bạn biết ngay chuyển đổi nào thất bại |
| 6 | **Self-documenting** | `Number(input)` nói rõ intent hơn `+input` |

> **Cách đọc bảng này:** dòng 1–2 là lý do chính, dòng 3–6 là lợi ích phát sinh — nếu chỉ nhớ một câu, hãy nhớ "explicit giúp code tự giải thích".

> **Tóm gọn 1 câu:** Ép kiểu tường minh là "nói thẳng ý mình cho máy nghe" — đọc code không cần đoán, debug không cần truy cùng.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "danh sách cạm bẫy của nhà bếp": 6 chỗ tự nấu vẫn có thể sai — chủ yếu quanh NaN, chuỗi rỗng, và sự khác biệt parseInt/Number.

| # | Bẫy | Ví dụ | Cách tránh |
|---|-----|-------|-----------|
| 1 | **`Number("abc")` → NaN, không lỗi** | ép số thất bại im lặng — downstream tính toán sai | Kiểm tra `Number.isNaN(result)` sau khi convert |
| 2 | **`Number("  ")` → 0** | chuỗi whitespace thành 0 — gây hiểu lầm | Kiểm tra `trim()` trước, hoặc dùng `parseInt` |
| 3 | **`Boolean([])`/`Boolean({})` là `true`** | bẫy khi kiểm tra "mảng rỗng" | Dùng `Array.isArray(arr) && arr.length === 0` |
| 4 | **`parseInt` khác `Number`** | `parseInt("12px")` → 12, `Number("12px")` → NaN | Dùng `parseInt` cho CSS, `Number` cho pure number input |
| 5 | **`BigInt("12.3")` throw** | BigInt không chấp nhận float string | Dùng `Number()` cho float, `BigInt()` chỉ cho integer |
| 6 | **`String(undefined)` → `"undefined"`** | có thể gây bug nếu không expect | Check nullish before String() convert |

> **Cách đọc bảng này:** bẫy 1–2 và 6 là "lỗi im lặng" (không throw, chạy tiếp sai âm thầm) — nguy hiểm nhất, đọc kỹ; bẫy 4 là phân biệt hai hàm hay nhầm.

> **Tóm gọn 1 câu:** Explicit không đồng nghĩa "an toàn tuyệt đối" — NaN vẫn âm thầm lọt qua, hãy luôn check `Number.isNaN()` sau khi ép số.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này là "thực đơn gợi ý": 6 món ăn đời thường của ép kiểu tường minh, từ form input cho tới CSS.

1. **Chuyển input form (luôn là string) sang số** — `Number(input.value)` để tính toán.
2. **Hiển thị giá trị động vào chuỗi** — `String(id)` cho template string interpolation.
3. **Chuẩn hóa dữ liệu đầu vào** — validate/convert trước khi lưu vào state hoặc gửi API.
4. **Đọc thuộc tính CSS** — `parseInt(style.width)` bỏ đơn vị `px` → số nguyên.
5. **Parse version string** — `parseInt("v2.3.1".match(/\d+/)[0])` → 2.
6. **Validate boolean flag** — `Boolean(parseInt(rawFlag))` để convert string "true"/"false".

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

5 ví dụ đi từ "công thức cơ bản" tới "nấu trong nhà hàng thật": bắt đầu bằng 6 hàm conversion, kết thúc bằng error handling khi convert thất bại.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | 6 hàm conversion cơ bản | Thực hành đầy đủ 6 hàm quy đổi: String, Number, Boolean, BigInt, Symbol, parseInt/parseFloat | [📄 `03-...ban.js`](examples/03-vi-du-1-6-ham-conversion-co-ban.js) |
| 2 | parseInt vs Number vs parseFloat — so sánh chi tiết | So sánh cách 3 hàm xử lý cùng một chuỗi input, kể cả trường hợp NaN | [📄 `04-...loat.js`](examples/04-vi-du-2-parseint-vs-number-vs-parsefloat.js) |
| 3 | Validate form input — real-world pattern | Pattern thực tế: validate và convert dữ liệu form input trước khi dùng | [📄 `05-...orld.js`](examples/05-vi-du-3-validate-form-input-real-world.js) |
| 4 | CSS parsing — parseInt real use case | Dùng parseInt để đọc giá trị CSS có đơn vị (px) thành số nguyên | [📄 `06-...use.js`](examples/06-vi-du-4-css-parsing-parseint-real-use.js) |
| 5 | Error handling khi convert thất bại | Xử lý an toàn khi convert thất bại — phát hiện NaN, tránh lỗi im lặng | [📄 `07-...that.js`](examples/07-vi-du-5-error-handling-khi-convert-that.js) |

## 🔬 So sánh với alternatives

Mục này cho thấy 5 "cách gọi món" khác nhau đều ra được số/string — từ `Number()` chuẩn mực cho tới `+str` tay hơm.

| Phương án | Ưu điểm | Nhược điểm | Phù hợp khi |
|-----------|---------|------------|-------------|
| **`Number()`** | Handles all types, handles scientific notation | NaN on any non-numeric string | Pure numeric conversion |
| **`parseInt(str, radix)`** | Extracts leading number from string | Ignores decimals, base confusion risk | CSS, version parsing |
| **`parseFloat(str)`** | Extracts decimal number | No radix control, similar to parseInt | Decimal values from strings |
| **Unary `+str`** | Shortest syntax | Same rules as `Number()`, less readable | Quick snippets, not production code |
| **Template literal `` `${x}` ``** | Convert to string, clean | Only for string output | String interpolation |

> **Cách đọc bảng này:** bảng xếp từ "chuẩn" xuống "tùy tiện" — cột Phù hợp khi là cột quyết định, đừng dùng unary `+` cho code production chỉ vì nó ngắn.

> **Tóm gọn 1 câu:** `Number()` cho số thuần, `parseInt/parseFloat` cho chuỗi lẫn ký tự, `+str` chỉ cho đoạn code nháp.

## 📊 Performance & Best Practices

Mục này tổng hợp 8 quy tắc "sạch sẽ" khi ép kiểu — chống NaN lọt lưới và chống lạm dụng object wrapper.

- **Mặc định dùng `Number()`** cho pure numeric conversion — handles edge cases well.
- **Dùng `parseInt(str, 10)`** cho string parse với base 10 explicit — avoid octal in old browsers.
- **Dùng `parseFloat()`** cho decimal values from CSS or mixed strings.
- **Check `Number.isNaN()`** sau khi convert — phát hiện thất bại im lặng.
- **Prefer explicit over implicit** — `Number(input)` đọc rõ hơn `+input`.
- **Avoid `new String/Number/Boolean`** — tạo object wrapper, `typeof` sai.
- **Validate input before convert** — regex check `^\d+$` before `Number()` for strict integer validation.
- **Use TypeScript `as number`** trong project TS — compile-time type assertion.

## 🔗 Liên kết chéo

- Xem thêm: `02_data-types/03_type-casting-and-coercion/01_conversion-vs-coercion/` — phân biệt explicit vs implicit
- Xem thêm: `02_data-types/03_type-casting-and-coercion/03_implicit/` — implicit coercion rules
- Xem thêm: `02_data-types/01_primitive-types/02_number/` — number NaN, Infinity
- Xem thêm: `02_data-types/01_primitive-types/04_bigint/` — BigInt conversion
- Tài liệu: [MDN — Number()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/Number), [javascript.info/type-conversions](https://javascript.info/type-conversions)
