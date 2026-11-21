# 01. Biến (Variables) — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này là "cổng vào" nhóm biến: giải thích biến là gì và nhóm bài sẽ trả lời 4 câu hỏi nào. Đọc để có bản đồ trước khi đi vào từng bài con.

**Biến (variable)** là một "chiếc hộp có tên" dùng để **lưu trữ giá trị** trong chương trình: số, chuỗi, mảng, object… Thay vì viết đi viết lại một giá trị, bạn gán nó vào biến và dùng tên biến ở mọi nơi. Biến là **đơn vị cơ bản nhất** của mọi ngôn ngữ lập trình — hiểu biến là hiểu nền tảng để viết code đúng và an toàn. Ví von: biến giống như cái hộp có dán nhãn trong kho — muốn tìm "giày đá bóng" chỉ cần nhìn nhãn, không phải lục cả kho.

> 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

**Lưu ý quan trọng:** Biến **không phải là giá trị** — nó là chỗ đứng (container/reference) chứa giá trị. Khi bạn viết `let a = 1; let b = a;`, với primitive thì `b` nhận **bản sao giá trị**, thay đổi `a` sau đó không ảnh hưởng `b`. Với object thì `b` nhận **tham chiếu** đến cùng object — sửa `b` sẽ thấy ở `a`. Xem chi tiết ở `02_data-types/01_primitive-types/03_value-vs-reference/`.

Nhóm này trả lời 4 câu hỏi cốt lõi:

1. **Khai báo như thế nào?** — `var` (ES5, nên tránh), `let`, `const` (ES6, ưu tiên dùng). Xem: `01_declarations/`.
2. **Hoisting hoạt động ra sao?** — vì sao `var` in ra `undefined` còn `let`/`const` báo `ReferenceError`. Xem: `02_hoisting/`.
3. **Scope (phạm vi) ảnh hưởng thế nào?** — global, block scope, function scope. Xem: `03_scopes/`.
4. **Đặt tên thế nào cho chuẩn?** — camelCase, tránh keyword, mô tả đúng ý nghĩa. Xem: `04_naming-and-practices/`.

Bởi JavaScript là **ngôn ngữ kiểu động** (dynamic typing), một biến có thể đổi kiểu khi chạy: `let x = 5; x = "hello";` hợp lệ. Việc khai báo đúng cách (ưu tiên `const`/`let`) là nền tảng để tránh vô số bug về sau.

> **Tóm gọn 1 câu:** Biến là "chiếc hộp có nhãn" chứa giá trị — khai báo đúng cách (`const`/`let`, tên rõ nghĩa) là cách rẻ nhất để phòng bug từ gốc.

## 📐 Cấu trúc nhóm

Mục này vẽ sơ đồ thư mục của nhóm — lướt qua để biết bài nào nằm ở đâu khi cần quay lại tra cứu.

```
01_variables/
├── README.md                 ← bài tổng quan này
├── 01_declarations/
│   ├── README.md             ← var vs let vs const
│   └── 01_let-and-const/     ← let/const chi tiết, block scope, TDZ
├── 02_hoisting/              ← hoisting mechanism, TDZ
├── 03_scopes/                ← global, block, function scope
└── 04_naming-and-practices/  ← quy tắc đặt tên, best practices
```

## ✅ Điểm mạnh — Tại sao nên học kỹ

Mục này nêu lợi ích của việc nắm chắc phần biến — nền móng mà mọi dòng code JS đều đi qua.

| # | Lợi ích | Khi nào quan trọng |
|---|---------|-------------------|
| 1 | **Code rõ ràng hơn** | Tên biến mô tả đúng dữ liệu nó chứa → đọc code như đọc văn |
| 2 | **`const`/`let` có block scope** | Thay thế `var` rối rắm — biến chỉ tồn tại trong khối `{}` mong muốn |
| 3 | **Hiểu hoisting + TDZ** | Tránh được các lỗi `ReferenceError` khó hiểu khi debug |
| 4 | **Nắm scope** | Viết được hàm không bị "ô nhiễm" biến toàn cục |
| 5 | **Tái sử dụng giá trị** | Dễ bảo trì, dễ gỡ lỗi — log tên biến rõ nghĩa thay vì hardcode |
| 6 | **Phân biệt giá trị/tham chiếu** | Tránh bug "sửa copy làm đổi gốc" — cần biết primitive vs object |
| 7 | **Viết code an toàn hơn** | `const` ngăn gán lại vô tình — phát hiện lỗi sớm |

> **Cách đọc bảng này:** mỗi dòng là một lợi ích, cột phải cho biết nó "cứu" bạn ở tình huống nào — dòng 3 và 6 là hai lợi ích người mới cảm nhận rõ nhất khi bắt đầu debug.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là bản đồ mìn của nhóm biến — bẫy 1–3 là "bộ ba kinh điển" (var, TDZ, const object) xuất hiện trong cả phỏng vấn lẫn production.

| # | Bẫy | Ví dụ code | Cách tránh |
|---|-----|-----------|-----------|
| 1 | **Dùng `var` trong code hiện đại** | `for(var i=0;i<3;i++){}; console.log(i)` → `i` vẫn tồn tại sau loop | Luôn dùng `let`/`const`, config ESLint `no-var` |
| 2 | **Truy cập biến `let`/`const` trước khai báo** | `console.log(x); let x = 1;` → `ReferenceError` (TDZ) | Khai báo biến trước khi dùng |
| 3 | **Hiểu sai `const` với object** | `const obj = {}; obj.x = 1;` — vẫn đổi được thuộc tính! | `const` chỉ khóa **tham chiếu**, không khóa nội dung |
| 4 | **Gán cho biến chưa khai báo trong strict mode** | `"use strict"; num = 5;` → `ReferenceError` | Luôn khai báo `let`/`const` trước khi gán |
| 5 | **Khai báo trùng trong cùng scope** | `let x = 1; let x = 2;` → `SyntaxError` | Dùng tên khác hoặc gán lại `x = 2` |
| 6 | **Biến global vô tình leaking** | `count = 0;` (thiếu `let`) → tạo biến global ngầm | `"use strict"` + ESLint `no-undef` |
| 7 | **Shadowing vô tình** | `let x = 1; if(true){ let x = 2; } console.log(x)` → `1` — không lỗi nhưng dễ nhầm | Tránh đặt tên trùng trong nested scope |

> **Cách đọc bảng này:** bảng có 4 cột — "Bẫy" nêu vấn đề, "Ví dụ code" là hiện trường, "Cách tránh" là đơn thuốc; đọc theo hướng bẫy → cách tránh là đủ xử lý.

> **Tóm gọn 1 câu:** Đa số bug về biến đến từ 3 nguồn: dùng `var` cũ kỹ, hiểu sai `const` là "bất biến", và để biến global lộ liễu — nhóm bài này dập tắt cả 3.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này gom các tình huống hằng ngày mà bạn chọn từ khóa khai báo — đọc để hình thành phản xạ const → let.

1. **Bất kỳ lúc nào cần lưu và tái sử dụng một giá trị** — bộ đếm, trạng thái, config.
2. **Đếm số lần lặp, đếm số click** — dùng `let` vì cần gán lại.
3. **Lưu cấu hình không đổi** — `const API_URL = "https://...";` dùng `const`.
4. **Lưu kết quả DOM query** — `const btn = document.querySelector('#btn');` dùng nhiều lần.
5. **Lặp qua mảng bằng `for...of`** — `for (const item of arr)` — `const` đủ vì không gán lại.
6. **State trong React component** — `const [count, setCount] = useState(0);` — hook pattern dùng const cho state variable.
7. **Configuration constants** — `const MAX_RETRIES = 3;` — `const` + UPPER_SNAKE_CASE.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là phòng tập 5 ví dụ: từ khai báo cơ bản đến TDZ — làm tuần tự để thấy lý thuyết sống dần.

### Ví dụ 1: Khai báo + khởi tạo + gán lại

> 📄 **Code ví dụ:** [`examples/02-vi-du-1-khai-bao-khoi-tao-gan.js`](examples/02-vi-du-1-khai-bao-khoi-tao-gan.js)

### Ví dụ 2: const với object — hiểu rõ "tham chiếu" vs "giá trị"

> 📄 **Code ví dụ:** [`examples/03-vi-du-2-const-voi-object-hieu-ro.js`](examples/03-vi-du-2-const-voi-object-hieu-ro.js)

### Ví dụ 3: var vs let — block scope difference

> 📄 **Code ví dụ:** [`examples/04-vi-du-3-var-vs-let-block-scope.js`](examples/04-vi-du-3-var-vs-let-block-scope.js)

### Ví dụ 4: Dynamic typing — biến đổi kiểu linh hoạt

> 📄 **Code ví dụ:** [`examples/05-vi-du-4-dynamic-typing-bien-oi-kieu.js`](examples/05-vi-du-4-dynamic-typing-bien-oi-kieu.js)

### Ví dụ 5: TDZ — Temporal Dead Zone

> 📄 **Code ví dụ:** [`examples/06-vi-du-5-tdz-temporal-dead-zone.js`](examples/06-vi-du-5-tdz-temporal-dead-zone.js)

## 🔬 So sánh với alternatives

Mục này đặt các phương án khai báo cạnh nhau — đọc để biết khi nào từng phương án có chỗ đứng.

| Phương án | Ưu điểm | Nhược điểm |
|-----------|---------|------------|
| **`let`/`const` (ES6+)** | Block scope, TDZ an toàn, hiện đại | Không support IE11 |
| **`var` (ES5)** | Hỗ trợ mọi browser | Function scope, hoisted về undefined, dễ gây bug |
| **TypeScript `let`/`const`** | Static type + block scope | Cần transpile, học curve cao hơn |
| **Global variables** | Truy cập mọi nơi | Ô nhiễm namespace, khó debug, memory leak |
| **Module-scoped const** | Encapsulation tự nhiên | Cần setup module system |

> **Cách đọc bảng này:** mỗi dòng là một phương án; cột "Ưu điểm" cho biết nó tiện chỗ nào, "Nhược điểm" cảnh báo cái giá — dòng 1 là mặc định của code hiện đại.

## 📊 Performance & Best Practices

Mục này gom thói quen tốt được các style guide lớn khuyến nghị — đọc để viết đúng chuẩn ngay từ đầu.

- **Mặc định dùng `const`** — nếu không cần gán lại, `const` là lựa chọn an toàn nhất.
- **Chỉ dùng `let`** khi chắc chắn biến cần gán lại (bộ đếm, biến lặp `for`).
- **Không bao giờ dùng `var`** — block scope của `let`/`const` an toàn hơn hẳn, engine tối ưu tốt hơn.
- **Luôn khởi tạo `const`** — cú pháp bắt buộc, tránh SyntaxError.
- **Dùng `"use strict"`** ở đầu file — phát hiện accidental globals, tăng tốc JIT compilation.
- **Kết hợp ESLint** — rule `prefer-const`, `no-var`, `no-undef` enforce best practices tự động.
- **Tránh dynamic typing lạm dụng** — nếu code liên tục đổi kiểu, cân nhắc TypeScript để catch lỗi compile-time.

> **Tóm gọn 1 câu:** `const` mặc định, `let` khi cần gán lại, không `var`, kèm strict mode và ESLint — bộ luật nhỏ nhưng chặn được cả núi bug.

## 🔗 Liên kết chéo

Mục này chỉ đường sang các bài con và nhóm kế tiếp — đọc để biết lộ trình sau nhóm 01.

- Xem thêm: `01_variables/01_declarations/` — var vs let vs const so sánh chi tiết
- Xem thêm: `01_variables/01_declarations/01_let-and-const/` — let/const block scope, TDZ chi tiết
- Xem thêm: `01_variables/02_hoisting/` — hoisting cơ chế hoạt động
- Xem thêm: `01_variables/03_scopes/` — global, block, function scope
- Xem thêm: `01_variables/04_naming-and-practices/` — quy tắc đặt tên
- Xem thêm: `02_data-types/01_primitive-types/03_value-vs-reference/` — value vs reference assignment
- Tài liệu: [MDN — var](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/var), [MDN — let](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let), [javascript.info/variables](https://javascript.info/variables)
