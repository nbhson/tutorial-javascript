# Khai báo biến (Declarations) — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này phân biệt 3 hành động dễ nhầm: khai báo, khởi tạo, gán lại — và giới thiệu 3 từ khóa `var`/`let`/`const`. Đọc để có "từ vựng nền" cho toàn bộ nhóm biến.

**Khai báo biến (declaration)** là hành động tạo ra một biến trong scope hiện tại. **Khởi tạo (initialization)** là gán giá trị đầu tiên cho biến. **Gán lại (assignment)** là đổi giá trị đã có của biến. Ví von: khai báo là "đăng ký hộ khẩu", khởi tạo là "dọn vào ở lần đầu", gán lại là "đổi đồ đạc trong nhà". JavaScript có **3 từ khóa khai báo**: `var`, `let`, `const` — mỗi từ khóa có behavior khác nhau về scope, hoisting, và khả năng gán lại.

> 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

### Bảng so sánh 3 từ khóa

Mục con này là bảng "tra cứu nhanh" dùng nhiều nhất của bài — khi quên var/let/const khác nhau chỗ nào, quay lại đây.

| Đặc điểm | `var` | `let` | `const` |
|----------|-------|-------|---------|
| **Scope** | function scope | block scope `{}` | block scope `{}` |
| **Khai báo lại** | được (không lỗi) | không — SyntaxError | không — SyntaxError |
| **Gán lại giá trị** | được | được | **không** — TypeError |
| **Hoisting** | khai báo kéo lên, giá trị `undefined` | có TDZ → ReferenceError nếu dùng trước | có TDZ → ReferenceError nếu dùng trước |
| **Phải khởi tạo ngay** | không | không | **bắt buộc** |
| **Global object property** | `var x = 1` trong browser → `window.x` | `let x = 1` → không attach vào `window` | same as `let` |

> **Cách đọc bảng này:** mỗi dòng là một tiêu chí so sánh, mỗi cột là một từ khóa — đọc theo hàng ngang để thấy `let`/`const` giống nhau ở đâu và khác nhau duy nhất ở dòng "Gán lại giá trị".

### Dynamic typing trong JavaScript

Mục con này giải thích "biến không có giấy khai báo kiểu" — JS là ngôn ngữ kiểu động, biến mang kiểu theo giá trị đang giữ.

JS là ngôn ngữ **kiểu động** — biến không khai báo kiểu, và có thể đổi kiểu trong lúc chạy: giống như một chiếc túi không ghi nhãn, hôm nay đựng sách (số), mai bỏ giày (chuỗi) vào vẫn được.

> 📄 **Code ví dụ:** [`examples/02-dynamic-typing-trong-javascript.js`](examples/02-dynamic-typing-trong-javascript.js)

### Gán cho biến chưa khai báo — strict mode bảo vệ bạn

> 📄 **Code ví dụ:** [`examples/03-gan-cho-bien-chua-khai-bao-strict-mode.js`](examples/03-gan-cho-bien-chua-khai-bao-strict-mode.js)

### `const` với object/array — khóa tham chiếu, không khóa nội dung

> 📄 **Code ví dụ:** [`examples/04-const-voi-object-array-khoa-tham-chieu-khong.js`](examples/04-const-voi-object-array-khoa-tham-chieu-khong.js)

### Kiểm tra biến có tồn tại — dùng `typeof`

Mục con này chỉ cách "gõ cửa" an toàn: `typeof` hỏi thăm biến mà không gây lỗi ngay cả khi biến chưa từng tồn tại.

> 📄 **Code ví dụ:** [`examples/05-kiem-tra-bien-co-ton-tai-dung-typeof.js`](examples/05-kiem-tra-bien-co-ton-tai-dung-typeof.js)

## 📐 Cấu trúc nhóm

Mục này cho biết nhóm bài gồm những file nào — lướt qua để có bản đồ trước khi đọc tiếp.

```
01_variables/01_declarations/
├── README.md                 ← bài tổng quan var/let/const
└── 01_let-and-const/         ← let/const chi tiết hơn
    ├── README.md
    ├── app.js
    └── index.html
```

## ✅ Điểm mạnh — Tại sao nên học kỹ

Mục này nêu lợi ích của việc nắm chắc phần khai báo biến — nền móng mà mọi code JS đều đi qua.

| # | Điểm mạnh | Lý do |
|---|-----------|-------|
| 1 | **`let`/`const` an toàn hơn `var`** | Block scope + chống khai báo trùng → ít bug hơn hẳn |
| 2 | **`const` biểu đạt ý định rõ ràng** | Người đọc biết ngay "đây là tham chiếu không đổi" |
| 3 | **Dynamic typing linh hoạt** | Không cần viết boilerplate kiểu, rapid prototyping nhanh |
| 4 | **`typeof` an toàn** | Kiểm tra biến tồn tại mà không gây ReferenceError |
| 5 | **Strict mode bảo vệ** | Ngăn accidental global variables, phát hiện lỗi sớm |
| 6 | **3 từ khóa ngắn gọn** | Phù hợp cả script ngắn lẫn dự án lớn (kết hợp TypeScript khi cần) |

> **Cách đọc bảng này:** mỗi dòng là một lợi thế, cột "Lý do" cho biết nó thực chất nghĩa là gì — dòng 1–2 là lý do cộng đồng thống nhất bỏ `var`.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là bản đồ mìn của khai báo biến — bẫy 1 (`var` thoát block) là lỗi "kinh điển" nhất của người chuyển từ ngôn ngữ khác sang.

| # | Bẫy | Ví dụ code | Cách tránh |
|---|-----|-----------|-----------|
| 1 | **`var` nhảy ra khỏi block `{}`** | `if(true){ var x=1 }; console.log(x)` → `1` — `var` thoát block! | Dùng `let`/`const` |
| 2 | **TDZ với `let`/`const`** | `console.log(x); let x = 1;` → `ReferenceError` | Khai báo trước khi dùng |
| 3 | **`const` object vẫn mutate được** | `const a = {}; a.x = 1;` — OK! Không phải "bất biến" | Dùng `Object.freeze()` nếu cần immutable thật sự |
| 4 | **Dynamic typing ẩn bug** | `let x = 5; x = "hello"; x + 1` → `"hello1"` | Dùng TypeScript hoặc `typeof` check trước khi cộng |
| 5 | **Không khởi tạo `const`** | `const x;` → `SyntaxError` | Luôn gán giá trị ngay khi khai báo `const` |
| 6 | **Khai báo lại `let` trong cùng scope** | `let x = 1; let x = 2;` → `SyntaxError` | Gán lại `x = 2` thay vì `let x = 2` |

> **Cách đọc bảng này:** bảng có 4 cột — "Bẫy" nêu vấn đề, "Ví dụ code" là hiện trường, "Cách tránh" là đơn thuốc; bẫy 1 và 3 gặp nhiều nhất khi bảo trì code cũ.

> **Tóm gọn 1 câu:** Khai báo là đăng ký hộ khẩu, khởi tạo là dọn vào ở, gán lại là đổi đồ — `var` thì lỏng lẻo, `let`/`const` có "cảnh sát" chặn sai ngay.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này là "công thức chọn từ khóa" theo từng loại biến — đọc để hình thành phản xạ const → let → (hiếm khi) var.

1. **Giá trị không đổi tham chiếu** (config, DOM element, hằng số) → `const`.
2. **Biến cần gán lại** (bộ đếm, biến lặp, trạng thái thay đổi) → `let`.
3. **Không bao giờ dùng `var`** trong code mới — trừ khi bảo trì legacy code hoặc hỗ trợ trình duyệt rất cũ (IE11).
4. **Kiểm tra biến tồn tại hay không** → `typeof` (an toàn hơn `if (x)` vì `typeof undeclaredVar` không lỗi).
5. **Strict mode project** → `"use strict";` ở đầu file để ngăn accidental globals.
6. **Immutable data cần thiết** → `const` + `Object.freeze()` cho object, hoặc array copy trước mutate.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là phòng tập 5 ví dụ: từ so sánh ba từ khóa đến strict mode — làm tuần tự để thấy lý thuyết sống dần.

### Ví dụ 1: So sánh var, let, const trong cùng scenario

> 📄 **Code ví dụ:** [`examples/06-vi-du-1-so-sanh-var-let-const.js`](examples/06-vi-du-1-so-sanh-var-let-const.js)

### Ví dụ 2: const với object và array

> 📄 **Code ví dụ:** [`examples/07-vi-du-2-const-voi-object-va-array.js`](examples/07-vi-du-2-const-voi-object-va-array.js)

### Ví dụ 3: Dynamic typing — biến đổi kiểu tự do

> 📄 **Code ví dụ:** [`examples/08-vi-du-3-dynamic-typing-bien-oi-kieu.js`](examples/08-vi-du-3-dynamic-typing-bien-oi-kieu.js)

### Ví dụ 4: Strict mode — bảo vệ khỏi accidental globals

> 📄 **Code ví dụ:** [`examples/09-vi-du-4-strict-mode-bao-ve-khoi.js`](examples/09-vi-du-4-strict-mode-bao-ve-khoi.js)

### Ví dụ 5: Kiểm tra tồn tại biến với typeof

> 📄 **Code ví dụ:** [`examples/10-vi-du-5-kiem-tra-ton-tai-bien.js`](examples/10-vi-du-5-kiem-tra-ton-tai-bien.js)

## 🔬 So sánh với alternatives

Mục này đặt let/const cạnh các phương án khai báo khác — đọc để biết ranh giới áp dụng của từng phương án.

| Phương án | Ưu điểm | Nhược điểm | Phù hợp khi |
|-----------|---------|------------|-------------|
| **`let`/`const` (ES6+)** | Block scope, TDZ an toàn, hiện đại | Không support IE11 | Mọi project hiện đại |
| **`var` (ES5)** | Hỗ trợ mọi browser | Function scope, hoisted về undefined, dễ gây bug | Legacy codebase, IE11 support |
| **TypeScript `let`/`const`** | Static type + block scope | Cần transpile, học curve cao | Project lớn, enterprise |
| **Global variables** | Truy cập mọi nơi | Ô nhiễm namespace, khó debug, memory leak | Quick prototype, not production |
| **Module-scoped const** | Encapsulation tự nhiên | Cần setup module system | Library, package development |

> **Cách đọc bảng này:** cột "Phù hợp khi" bên phải là "lời khuyên tóm tắt" — đọc nó trước; dòng 1 là lựa chọn mặc định, các dòng còn lại cho tình huống đặc biệt.

## 📊 Performance & Best Practices

Mục này gom thói quen tốt được các style guide lớn khuyến nghị — đọc để viết đúng chuẩn ngay từ đầu.

- **Mặc định dùng `const`** — nếu không cần gán lại, `const` giúp code an toàn hơn và dễ đọc hơn.
- **Chỉ dùng `let`** khi chắc chắn biến cần gán lại (bộ đếm `for`, biến trạng thái).
- **Không bao giờ dùng `var`** — block scope của `let`/`const` an toàn hơn hẳn, engine tối ưu tốt hơn.
- **Luôn khởi tạo `const`** — cú pháp bắt buộc, tránh SyntaxError.
- **Dùng `"use strict"`** ở đầu file — phát hiện accidental globals, tăng tốc JIT compilation.
- **Kết hợp ESLint** — rule `prefer-const`, `no-var`, `no-undef` enforce best practices tự động.
- **Tránh dynamic typing lạm dụng** — nếu code liên tục đổi kiểu, cân nhắc TypeScript để catch lỗi compile-time.

> **Tóm gọn 1 câu:** `const` mặc định, `let` khi cần gán lại, tuyệt đối không `var`, kèm strict mode và ESLint — bộ luật khai báo biến hiện đại.

## 🔗 Liên kết chéo

Mục này chỉ đường sang các bài liên quan — đọc khi muốn đào sâu từng chủ đề về biến.

- Xem thêm: `01_variables/01_declarations/01_let-and-const/` — let/const block scope, TDZ chi tiết
- Xem thêm: `01_variables/02_hoisting/` — hoisting cơ chế hoạt động
- Xem thêm: `01_variables/03_scopes/` — global, block, function scope
- Xem thêm: `01_variables/04_naming-and-practices/` — quy tắc đặt tên
- Xem thêm: `02_data-types/01_primitive-types/03_value-vs-reference/` — value vs reference assignment
- Tài liệu: [MDN — var](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/var), [MDN — let](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let), [javascript.info/var](https://javascript.info/var)
