# Built-in: Math — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

**`Math`** là một built-in object "namespace" chứa **hàm toán học và hằng số** dùng ngay mà không cần khởi tạo. Ví von: `Math` là một tủ dụng cụ treo tường — mở ngăn nào dùng dụng cụ đó, không phải "mua thêm bộ nào". Đặc điểm riêng độc nhất: `Math` **không có constructor** — gọi `new Math()` sẽ ném `TypeError`. Bạn chỉ truy cập `Math.hàm` hoặc `Math.hằng_số`.

### Vì sao Math không có constructor?

Mục này giải thích một điều có vẻ vô lý ("sao không `new` được?") — nhưng hóa ra là thiết kế rất hợp lý của spec.

Trong ECMAScript spec, `Math` được định nghĩa là một **ordinary object** bình thường (không phải function object) — nó không có internal slot `[[Construct]]` nên không thể `new`. Đây là thiết kế có chủ đích: không có lý do gì để tạo "một instance Math" — các hàm toán học là **pure functions** dùng chung toàn cục. Giống như bảng cửu chương: không ai "mua thêm một cuốn bảng cửu chương riêng" — ai cũng dùng chung một bản.

Ngược lại, `Date`, `RegExp`, `Error` là constructor vì chúng tạo instance đại diện cho giá trị cụ thể.

### Các hằng số & hàm thường dùng

Mục này là "menu chính" của tủ dụng cụ Math — 17 thành viên dùng nhiều nhất, kèm ví dụ kết quả ngay tại chỗ.

| Thành viên | Ý nghĩa | Ví dụ |
|---|---|---|
| `Math.PI` | số π ≈ 3.14159 | `Math.PI` → 3.141592653589793 |
| `Math.E` | số e ≈ 2.71828 | `Math.E` → 2.718281828459045 |
| `Math.max(a, b, ...)` | giá trị lớn nhất trong các đối số | `Math.max(1, 5, 3)` → 5 |
| `Math.min(a, b, ...)` | giá trị nhỏ nhất | `Math.min(1, 5, 3)` → 1 |
| `Math.round(x)` | làm tròn (0.5 làm tròn lên) | `Math.round(3.5)` → 4 |
| `Math.ceil(x)` | làm tròn lên | `Math.ceil(3.1)` → 4 |
| `Math.floor(x)` | làm tròn xuống | `Math.floor(3.9)` → 3 |
| `Math.trunc(x)` | bỏ phần thập phân | `Math.trunc(-3.9)` → -3 |
| `Math.abs(x)` | giá trị tuyệt đối | `Math.abs(-15.41)` → 15.41 |
| `Math.random()` | số ngẫu nhiên `>= 0` và `< 1` | `Math.random()` → 0.xxxxx |
| `Math.pow(x, y)` / `x ** y` | lũy thừa | `Math.pow(2, 3)` → 8 |
| `Math.sqrt(x)` | căn bậc hai | `Math.sqrt(16)` → 4 |
| `Math.cbrt(x)` | căn bậc ba | `Math.cbrt(27)` → 3 |
| `Math.hypot(...)` | căn bậc 2 tổng bình phương | `Math.hypot(3, 4)` → 5 |
| `Math.sign(x)` | dấu: 1, -1, 0, -0, NaN | `Math.sign(-5)` → -1 |
| `Math.log(x)` | logarit tự nhiên | `Math.log(Math.E)` → 1 |
| `Math.sin/cos/tan(x)` | lượng giác (radian) | `Math.sin(Math.PI / 2)` → 1 |

> **Cách đọc bảng này:** bảng chia tự nhiên thành 3 nhóm đọc: hằng số (PI, E), nhóm làm tròn (`round/ceil/floor/trunc` — hay bị nhầm nhất), và nhóm tính toán (sqrt, pow, random...). Cột Ví dụ cho kết quả chính xác — hãy đọc kỹ 4 dòng nhóm làm tròn vì chúng khác nhau chỉ ở "chiều làm tròn".

> 📄 **Code ví dụ:** [`examples/01-cac-hang-so-ham-thuong-dung.js`](examples/01-cac-hang-so-ham-thuong-dung.js)

### Công thức random integer trong khoảng `[min, max]`

Mục này trao cho bạn công thức "quốc dân" nhất của Math.random — dùng mọi lúc cần xúc xắc, random màu, random vị trí.

> 📄 **Code ví dụ:** [`examples/02-cong-thuc-random-integer-trong-khoang-min-max.js`](examples/02-cong-thuc-random-integer-trong-khoang-min-max.js)

> **Tóm gọn 1 câu:** `Math` là tủ dụng cụ toán dùng chung không cần `new` — nhớ nhóm 4 hàm làm tròn và công thức random integer là giải quyết 80% công việc.

## 📐 Cấu trúc nhóm

```
02_data-types/04_builtin-objects/01_math/
├── README.md         ← bài này
├── app.js            ← demo Math.PI, Math.max, Math.floor, Math.random
└── index.html
```

## ✅ Điểm mạnh — Tại sao dùng Math

Mục này nói về vì sao nên dùng Math có sẵn thay vì tự viết hoặc kéo thư viện — câu trả lời ngắn: nhanh, chuẩn, không tốn một byte dependency.

| # | Điểm mạnh | Lý do |
|---|-----------|-------|
| 1 | **Không cần cài thư viện** | Math có sẵn ở mọi môi trường JS — browser, Node, Deno, Bun |
| 2 | **Được engine tối ưu native** | V8 compile `Math.floor` thành 1 instruction CPU — nhanh hơn tay viết |
| 3 | **Pure functions** | Không side effect — an toàn dùng trong functional pipeline |
| 4 | **Đủ cho 90% nhu cầu** | round, abs, min/max, random, sqrt — giải quyết việc thường gặp |
| 5 | **Kết hợp toFixed() format hiển thị** | `(42.678).toFixed(2)` → "42.68" cho UI |
| 6 | **Hằng số chuẩn** | `Math.PI`, `Math.E` chính xác double-precision |
| 7 | **`Math.hypot` tránh overflow** | Tính khoảng cách an toàn hơn `sqrt(x²+y²)` thủ công |

> **Cách đọc bảng này:** 7 dòng đều thuộc nhóm "miễn phí dùng ngay" — chỉ cần quét cột Điểm mạnh, không cần đọc kỹ lý do trừ khi bạn đang tối ưu hiệu năng.

> **Tóm gọn 1 câu:** Math là "tiện ích được tặng sẵn" — nhanh, chuẩn, miễn phí; chỉ khi cần số học nâng cao (matrix, decimal chính xác) bạn mới cần thư viện.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "cảnh báo an toàn lao động" của Math: 8 bẫy, nặng nhất là nhóm `Math.random()` (không an toàn mật mã, không bao giờ trả 1) và giới hạn mảng lớn.

| # | Bẫy | Ví dụ | Cách tránh |
|---|-----|-------|-----------|
| 1 | **`Math.random()` không an toàn mật mã** | Có thể predict seed | Dùng `crypto.getRandomValues()` cho token/password |
| 2 | **`Math.random()` không bao giờ trả 1** | Range `[0, 1)` — quên `+1` mất giá trị max | Dùng công thức `floor(random() * (max - min + 1)) + min` |
| 3 | **Không thể `new Math()`** | `new Math()` → `TypeError: Math is not a constructor` | Chỉ access static: `Math.xxx` |
| 4 | **`Math.round(-1.5)` → -1 (không phải -2)** | Round luôn "lên" theo hướng dương | Dùng `Math.floor(x + 0.5)` nếu muốn banker rounding |
| 5 | **`Math.max()` không nhận mảng** | `Math.max([1,2,3])` → `NaN` | Spread: `Math.max(...arr)` hoặc `arr.reduce()` |
| 6 | **`Math.max(...hugeArr)` stack overflow** | Mảng > 100K phần tử tràn call stack | Dùng `arr.reduce((a,b) => Math.max(a,b))` |
| 7 | **Không hoạt động với BigInt** | `Math.abs(10n)` → `TypeError` | Convert `Number()` hoặc xử lý tay |
| 8 | **Float precision** | `Math.round(0.49999999999999994 + 0.5)` → 1 sai | Cộng epsilon nhỏ trước khi round |

> **Cách đọc bảng này:** 2 bẫy đầu là "bảo mật + logic", 6 bẫy sau là "kiểu dữ liệu + giới hạn kỹ thuật" — nếu bạn làm tính năng random, đọc dòng 1–2 là bắt buộc.

> 📄 **Code ví dụ:** [`examples/03-bay-thuong-gap-han-che.js`](examples/03-bay-thuong-gap-han-che.js)

> **Tóm gọn 1 câu:** Math nhanh và chuẩn, nhưng `Math.random()` không dùng được cho bảo mật và mảng lớn làm `Math.max` sập — biết giới hạn để dùng đúng chỗ.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này liệt kê 8 "công việc nhà" mà Math xử lý hằng ngày — từ giá tiền, pagination cho tới vẽ canvas.

1. **Hiển thị giá tiền** — `Math.round(price * 100) / 100` giữ number type, `toFixed(2)` khi cần string.
2. **Max/min trong danh sách** — `Math.max(...scores)` với mảng nhỏ; `reduce` với mảng lớn.
3. **Sinh số ngẫu nhiên** — game xúc xắc `randomInt(1, 6)`, shuffle, sampling.
4. **Tính khoảng cách 2 điểm** — `Math.hypot(x2 - x1, y2 - y1)` an toàn overflow.
5. **Clamp giá trị** — `Math.min(Math.max(value, 0), 100)` cho progress bar, opacity.
6. **Vẽ tròn trong Canvas** — `Math.cos/sin` + `Math.PI` tính tọa độ điểm trên đường tròn.
7. **Đếm trang pagination** — `Math.ceil(total / perPage)`.
8. **Truncate text/scroll position** — `Math.floor` cho index, offset.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

7 ví dụ đi từ "dao thớt" (làm tròn, random) tới "món ăn nhà hàng" (canvas, crypto, đo hiệu năng).

### Ví dụ 1: Các hàm làm tròn — phân biệt rõ

> 📄 **Code ví dụ:** [`examples/04-vi-du-1-cac-ham-lam-tron-phan.js`](examples/04-vi-du-1-cac-ham-lam-tron-phan.js)

### Ví dụ 2: Random integer — công thức chuẩn + kiểm chứng

> 📄 **Code ví dụ:** [`examples/05-vi-du-2-random-integer-cong-thuc-chuan.js`](examples/05-vi-du-2-random-integer-cong-thuc-chuan.js)

### Ví dụ 3: Max/min với nhiều nguồn dữ liệu

> 📄 **Code ví dụ:** [`examples/06-vi-du-3-max-min-voi-nhieu-nguon.js`](examples/06-vi-du-3-max-min-voi-nhieu-nguon.js)

### Ví dụ 4: Clamp + format — utility functions thực tế

> 📄 **Code ví dụ:** [`examples/07-vi-du-4-clamp-format-utility-functions-thuc.js`](examples/07-vi-du-4-clamp-format-utility-functions-thuc.js)

### Ví dụ 5: Lượng giác — vẽ đa giác đều trên Canvas

> 📄 **Code ví dụ:** [`examples/08-vi-du-5-luong-giac-ve-a-giac.js`](examples/08-vi-du-5-luong-giac-ve-a-giac.js)

### Ví dụ 6: Random secure — crypto thay Math.random

> 📄 **Code ví dụ:** [`examples/09-vi-du-6-random-secure-crypto-thay-math.js`](examples/09-vi-du-6-random-secure-crypto-thay-math.js)

### Ví dụ 7: Đo hiệu năng với timestamp

> 📄 **Code ví dụ:** [`examples/10-vi-du-7-o-hieu-nang-voi-timestamp.js`](examples/10-vi-du-7-o-hieu-nang-voi-timestamp.js)

## 🔬 So sánh với alternatives

Mục này trả lời câu hỏi "khi nào Math không đủ": 5 phương án thay thế, chỉ cần nâng cấp khi bạn chạm tới scientific computing hoặc tiền tệ chính xác cao.

| Phương án | Ưu điểm | Nhược điểm | Phù hợp khi |
|-----------|---------|------------|-------------|
| **Native `Math`** | Built-in, JIT-optimized, zero dependency | Thiếu matrix/complex/units | 95% nhu cầu thông thường |
| **`math.js`** | Big numbers, matrix, unit conversion | ~700KB bundle | Scientific computing |
| **`decimal.js`** | Chính xác decimal tuyệt đối | Chậm hơn float | Tiền tệ chính xác cao |
| **WebAssembly SIMD** | Tính vector cực nhanh | Phức tạp, cần toolchain | ML, xử lý ảnh bulk |
| **Tự viết (`x*x` thay `pow(x,2)`)** | Nhanh hơn cho phép lặp | Duplicate logic | Hot loop micro-optimization |

> **Cách đọc bảng này:** bảng xếp từ "nhẹ" (native Math) xuống "nặng" (WebAssembly) — dòng đầu đáp ứng được đa số nhu cầu, các dòng dưới chỉ gọi khi có bài toán đặc thù.

> **Tóm gọn 1 câu:** Mặc định dùng native Math — chỉ rước thư viện về khi bài toán vượt qua "vùng an toàn" của Math (matrix, decimal chính xác, vector lớn).

## 📊 Performance & Best Practices

Mục này là "túy quyền" của Math: 7 mẹo micro-optimization và lưu ý hiệu năng — dành cho lúc bạn cần vắt thêm từng chút tốc độ.

- **`x * x` nhanh hơn `Math.pow(x, 2)`** — JIT inline multiplication; dùng `**` hoặc `pow` cho số mũ khác.
- **`Math.hypot(x, y)` thay `Math.sqrt(x*x + y*y)`** — an toàn overflow/underflow, engine tối ưu riêng.
- **Tránh spread với mảng lớn** — `Math.max(...arr)` crash với arr > ~125K phần tử; dùng `reduce`.
- **`| 0` hoặc `~~x` thay `Math.floor` cho số dương** — micro-opt bitwise, nhưng `Math.trunc` readable hơn; ưu tiên readability.
- **Cache kết quả lặp** — `Math.sqrt` trong loop 1M+ lần: nếu input lặp lại, memoize.
- **`crypto.getRandomValues` cho security** — token, password, session ID không bao giờ dùng `Math.random()`.
- **ESLint `no-bitwise`** cân nhắc nếu dùng `| 0` trong team cần rõ nghĩa.

## 🔗 Liên kết chéo

- Xem thêm: `02_data-types/01_primitive-types/02_number/` — Number type, NaN, Infinity
- Xem thêm: `02_data-types/04_builtin-objects/` — tổng quan built-in objects
- Xem thêm: `08_expressions-and-operators/01_operators/` — toán tử số học, `**`
- Xem thêm: `21_graphics/04_canvas/` — ứng dụng Math.sin/cos vẽ canvas
- Tài liệu: [MDN — Math](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math)
