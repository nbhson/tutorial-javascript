# Number (Kiểu số) — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu kiểu number — trong JS chỉ có MỘT kiểu số duy nhất cho cả nguyên lẫn thực — và những "giới hạn vật lý" của nó. Đọc để hiểu vì sao số trong JS đôi khi "lệch" bất ngờ.

**Number** là kiểu primitive biểu diễn **mọi loại số** trong JavaScript: nguyên, thực, dương, âm, dương vô cực (`Infinity`), không xác định số (`NaN`), và các giá trị đặc biệt như `Number.EPSILON`. JavaScript dùng chuẩn **IEEE-754 double-precision floating-point** (64-bit) — nên có giới hạn: số nguyên an toàn lớn nhất là `Number.MAX_SAFE_INTEGER` = `9007199254740991` (2⁵³ − 1). Ví von: number JS giống cây thước dài nhưng chia vạch theo kiểu nhị phân — phần lớn số vẽ được chính xác, nhưng một số ít (như 0.1, 0.2) rơi vào "khe hở vạch" nên bị sai lệch li tí.

### Tạo giá trị number

Mục con này cho biết các cách tạo số — từ literal đến hàm chuyển đổi.

> 📄 **Code ví dụ:** [`examples/01-tao-gia-tri-number.js`](examples/01-tao-gia-tri-number.js)

> **Lưu ý:** `typeof NaN` trả `"number"` — "Not-a-Number" là giá trị đặc biệt thuộc kiểu number, không phải kiểu khác.

### Các giá trị đặc biệt của Number

Mục con này giới thiệu 5 "nhân vật phụ" của kiểu number — gặp chúng trong code cũ hoặc kết quả phép tính là chuyện thường.

| Giá trị | Ý nghĩa | Cách kiểm tra |
|---------|---------|---------------|
| `Infinity` | Dương vô cực (`1 / 0`) | `Number.isFinite(x)` → false |
| `-Infinity` | Âm vô cực (`-1 / 0`) | `Number.isFinite(x)` → false |
| `NaN` | Not-a-Number (`0/0`, `parseInt("abc")`) | `Number.isNaN(x)` → true |
| `-0` | Âm không (khác `+0` về mặt bit) | `Object.is(0, -0)` → false |
| `Number.EPSILON` | Độ chính xác nhỏ nhất (~2.2e-16) | So sánh số thực: `Math.abs(a-b) < Number.EPSILON` |

> 📄 **Code ví dụ:** [`examples/02-cac-gia-tri-ac-biet-cua-number.js`](examples/02-cac-gia-tri-ac-biet-cua-number.js)

> **Cách đọc bảng này:** cột "Giá trị" là tên nhân vật, "Ý nghĩa" cho biết nó là gì, "Cách kiểm tra" là công cụ nhận diện — quan trọng nhất là dòng `NaN`, vì cách kiểm tra nó có "bẫy lồng bẫy".

### Kiểm tra giá trị đặc biệt

Mục con này luyện tập nhận diện các giá trị dị ở trên bằng code.

> 📄 **Code ví dụ:** [`examples/03-kiem-tra-gia-tri-ac-biet.js`](examples/03-kiem-tra-gia-tri-ac-biet.js)

### Các hàm số học quan trọng trên `Math`

Mục con này là "hộp dụng cụ toán học" có sẵn của JS — không cần cài gì, mở là dùng.

| Thuộc tính/Hàm | Ý nghĩa | Ví dụ |
|----------------|---------|-------|
| `Math.PI` | số π ≈ 3.14159... | `Math.PI` → 3.141592653589793 |
| `Math.E` | số e ≈ 2.71828... | `Math.E` → 2.718281828459045 |
| `Math.round(x)` | làm tròn (bỏ 0.5 trở lên thành 1) | `Math.round(3.5)` → 4 |
| `Math.ceil(x)` | làm tròn lên | `Math.ceil(3.1)` → 4 |
| `Math.floor(x)` | làm tròn xuống | `Math.floor(3.9)` → 3 |
| `Math.abs(x)` | giá trị tuyệt đối | `Math.abs(-15.41)` → 15.41 |
| `Math.min(a, b, ...)` | nhỏ nhất trong các đối số | `Math.min(5, 9, 4)` → 4 |
| `Math.max(a, b, ...)` | lớn nhất trong các đối số | `Math.max(5, 9, 4)` → 9 |
| `Math.random()` | số ngẫu nhiên `>= 0` và `< 1` | `Math.random()` → 0.738... |
| `Math.pow(x, y)` / `x ** y` | lũy thừa | `Math.pow(2, 3)` → 8 |
| `Math.sqrt(x)` | căn bậc hai | `Math.sqrt(16)` → 4 |
| `Math.trunc(x)` | bỏ phần thập phân | `Math.trunc(3.9)` → 3 |
| `Math.sign(x)` | dấu: 1, -1, 0, -0, NaN | `Math.sign(-5)` → -1 |

> 📄 **Code ví dụ:** [`examples/04-cac-ham-so-hoc-quan-trong-tren-math.js`](examples/04-cac-ham-so-hoc-quan-trong-tren-math.js)

> **Cách đọc bảng này:** mỗi dòng là một dụng cụ toán học; nhóm `round/ceil/floor/trunc` là bốn kiểu làm tròn khác nhau — cột "Ví dụ" cho thấy khác biệt cụ thể, so từng dòng là nhớ ngay.

### Chuyển số thành chuỗi

Mục con này dạy cách "biến số thành chữ" để hiển thị — quan trọng vì mọi thứ hiện lên màn hình đều là string.

> 📄 **Code ví dụ:** [`examples/05-chuyen-so-thanh-chuoi.js`](examples/05-chuyen-so-thanh-chuoi.js)

### NaN — giá trị "dị" cần hiểu rõ

Mục con này dành riêng cho NaN — "kẻ đặc biệt nhất" của kiểu number: nó thuộc kiểu number nhưng không bằng bất kỳ số nào, kể cả chính nó.

> 📄 **Code ví dụ:** [`examples/06-nan-gia-tri-di-can-hieu-ro.js`](examples/06-nan-gia-tri-di-can-hieu-ro.js)

> **Tóm gọn 1 câu:** JS chỉ có một kiểu số (IEEE-754 64-bit) — tiện vì đơn giản, nhưng phải nhớ giới hạn: 0.1 + 0.2 ≠ 0.3 và NaN không bằng chính nó.

## ✅ Điểm mạnh — Tại sao nên dùng number

Mục này nêu lợi thế của kiểu number — đọc để thấy nó "chiếm trọn" mọi phép tính trong app.

| # | Điểm mạnh | Lý do |
|---|-----------|-------|
| 1 | **Chi phối hầu hết phép tính** | API, function luôn dùng number — không thể tránh |
| 2 | **`Math` API mạnh mẽ** | Đủ dùng cho phép tính cơ bản đến phức tạp |
| 3 | **`isNaN` / `Number.isNaN`** | Kiểm tra phép tính thất bại (chia cho 0, PARSE thất bại) |
| 4 | **`toString()` + `toFixed()` linh hoạt** | Hiển thị số theo dạng văn bản, format tiền tệ |
| 5 | **Number literal ngắn gọn** | Dễ đọc, dễ viết — `42`, `3.14`, `1e10` |

> **Cách đọc bảng này:** mỗi dòng là một lợi thế; dòng 1 nhấn mạnh number là "ngôn ngữ chung" của mọi API — cột "Lý do" giải thích vì sao.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là bản đồ mìn của number — bẫy 1 (sai số floating point) là "cú lừa" nổi tiếng nhất của JavaScript, xuất hiện trong gần như mọi buổi phỏng vấn.

| # | Bẫy | Ví dụ | Cách tránh |
|---|-----|-------|-----------|
| 1 | **`0.1 + 0.2 !== 0.3`** | Sai số IEEE-754 floating point | So sánh với epsilon: `Math.abs(a-b) < Number.EPSILON` |
| 2 | **`new Number(23)` tạo object** | `typeof new Number(23)` → `"object"` | Dùng literal `23` thay `new Number(23)` |
| 3 | **`NaN === NaN` là false** | Không thể dùng `===` kiểm tra NaN | Dùng `Number.isNaN(x)` |
| 4 | **`isNaN("x")` là true** | Global `isNaN` ép kiểu trước check | Dùng `Number.isNaN(x)` — strict, không ép kiểu |
| 5 | **`Math.random()` chỉ `[0, 1)`** | Không bao giờ bằng 1 | Kết hợp `Math.floor(Math.random() * n)` cho integer range |
| 6 | **`(3).toString()` cần parentheses** | `3..toString()` parse lỗi | `(3).toString()` hoặc `String(3)` |
| 7 | **Không an toàn cho tiền tệ** | Floating point precision loss | Dùng integer cents hoặc library như `decimal.js` |

> **Cách đọc bảng này:** bảng có 4 cột — "Bẫy" nêu vấn đề, "Ví dụ" là hiện trường, "Cách tránh" là đơn thuốc; bẫy 1 và 3 là hai lỗi "thi cử kinh điển", bẫy 7 là bài học thực tế cho app bán hàng.

> **Tóm gọn 1 câu:** Đừng so sánh float bằng `===`, đừng tin tiền tệ với float, và kiểm NaN bằng `Number.isNaN` — ba quy tắc này tránh được phần lớn "vụ nổ" về số.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này gom các việc đời thực với number — đọc để biết hàm nào "đúng việc" cho từng tình huống.

1. **Tính toán hiển thị** — `toFixed(2)` cho giá tiền, phần trăm.
2. **Làm tròn, giá trị tuyệt đối, min/max** — `Math.round`, `Math.ceil`, `Math.floor`, `Math.min`, `Math.max`.
3. **Lấy số ngẫu nhiên trong khoảng** — `Math.floor(Math.random() * (max - min + 1)) + min`.
4. **Kiểm tra NaN trên kết quả phép toán** — dùng `Number.isNaN()` thay `isNaN()`.
5. **Đếm, index, loop counter** — số nguyên `0, 1, 2...`
6. **Timestamp** — `Date.now()` trả number ms từ epoch.
7. **Math/geometry calculations** — `Math.PI`, `Math.sqrt`, `Math.pow`, `Math.sin/cos/tan`.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là phòng tập 5 ví dụ: từ Math cơ bản đến bẫy floating point — làm tuần tự để "nhìn thấy" các lỗi số bằng mắt.

### Ví dụ 1: Các hàm Math cơ bản

> 📄 **Code ví dụ:** [`examples/07-vi-du-1-cac-ham-math-co-ban.js`](examples/07-vi-du-1-cac-ham-math-co-ban.js)

### Ví dụ 2: Random number trong khoảng [min, max]

> 📄 **Code ví dụ:** [`examples/08-vi-du-2-random-number-trong-khoang-min.js`](examples/08-vi-du-2-random-number-trong-khoang-min.js)

### Ví dụ 3: Kiểm tra NaN và giá trị đặc biệt

> 📄 **Code ví dụ:** [`examples/09-vi-du-3-kiem-tra-nan-va-gia.js`](examples/09-vi-du-3-kiem-tra-nan-va-gia.js)

### Ví dụ 4: Floating point precision — bẫy kinh điển

> 📄 **Code ví dụ:** [`examples/10-vi-du-4-floating-point-precision-bay-kinh.js`](examples/10-vi-du-4-floating-point-precision-bay-kinh.js)

### Ví dụ 5: Chuyển số thành chuỗi có định dạng

> 📄 **Code ví dụ:** [`examples/11-vi-du-5-chuyen-so-thanh-chuoi-co.js`](examples/11-vi-du-5-chuyen-so-thanh-chuoi-co.js)

## 🔬 So sánh với alternatives

Mục này đặt Number cạnh các phương án xử lý số khác — đọc để biết khi nào number "không đủ dùng".

| Phương án | Ưu điểm | Nhược điểm | Phù hợp khi |
|-----------|---------|------------|-------------|
| **Native Number** | Built-in, fast, no dependency | Floating point precision loss | General math, non-financial |
| **BigInt** | Exact integer arithmetic, arbitrary size | Slower, can't mix with Number | Cryptography, large IDs |
| **decimal.js / big.js** | Arbitrary precision decimal | Extra dependency, API cần học | Financial calculations |
| **Integer cents** | Exact for currency, simple | Must convert back/forth | Small-scale money handling |
| **Math.js** | Full math library (matrix, unit, complex) | Heavy dependency | Scientific computing |

> **Cách đọc bảng này:** cột "Phù hợp khi" bên phải là "lời khuyên tóm tắt" — đọc nó trước; quy tắc nhớ nhanh: tính toán thường → Number, tiền tệ → integer cents hoặc decimal library, số siêu lớn → BigInt.

## 📊 Performance & Best Practices

Mục này gom thói quen tốt khi làm việc với số — đọc để tránh các lỗi precision và so sánh sai.

- **Dùng `Number.isNaN()`** thay `isNaN()` — không ép kiểu, chính xác hơn.
- **Dùng `Math.abs(a-b) < epsilon`** thay `a === b` cho float comparison.
- **Dùng `Number()` hoặc `parseInt(str, 10)`** thay implicit coercion — explicit hơn, dễ debug.
- **Tránh `new Number()`** — tạo object wrapper, typeof = "object", performance overhead.
- **Base 10 cho `parseInt`** — luôn viết `parseInt(str, 10)` tránh octal interpretation trong old browsers.
- **Tiền tệ dùng integer** — làm việc với cents (integer) thay dollars (float) để tránh precision loss.
- **`Math.random()` không an toàn cho mật mã** — dùng `crypto.getRandomValues()` thay thế khi cần cryptographic security.

> **Tóm gọn 1 câu:** `Number.isNaN` để check NaN, epsilon để so float, integer cents cho tiền tệ — bộ ba quy tắc giúp bạn không "mất tiền oan" vì sai số số học.

## 🔗 Liên kết chéo

Mục này chỉ đường sang các bài liên quan — đọc khi number "không đủ dùng" hoặc cần đào sâu phép tính.

- Xem thêm: `02_data-types/01_primitive-types/` — overview primitive types
- Xem thêm: `02_data-types/01_primitive-types/04_bigint/` — bigint khi number không đủ lớn
- Xem thêm: `02_data-types/03_type-casting-and-coercion/02_explicit/` — Number() explicit conversion
- Xem thêm: `02_data-types/04_builtin-objects/01_math/` — Math API deep dive
- Xem thêm: `08_expressions-and-operators/01_operators/` — arithmetic operators
- Tài liệu: [MDN — Number](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number), [MDN — Math](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math)
