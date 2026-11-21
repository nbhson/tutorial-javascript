# let và const — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này giải thích cặp từ khóa `let`/`const` — chuẩn khai báo biến hiện đại mà bạn sẽ dùng 99% thời gian — đọc để hiểu rõ khác biệt cốt lõi trước khi xem ví dụ.

`let` và `const` là hai từ khóa khai báo biến hiện đại (có từ **ES6/2015**), được thiết kế để thay thế `var` đầy rắc rối của JavaScript cũ. Cả hai có **block scope** (`{}`, `if`, `for`, `while`...) và **không thể khai báo lại** trong cùng một scope. Điểm khác nhau duy nhất: `let` cho phép **gán lại giá trị**, còn `const` **không** — nó khóa **tham chiếu (reference)** của biến. Ví von: `const` giống như sổ tiết kiệm đứng tên không đổi được chủ — tiền trong sổ vẫn nạp/rút được, nhưng chính sổ thì không chuyển nhượng.

> 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

### Vì sao phải phân biệt `let` và `const`?

Mục con này cho thấy khai báo biến còn là cách "giao tiếp với người đọc code sau bạn" — từ khóa chính là lời tuyên bố ý định.

Vì nó ghi lại **ý định của lập trình viên**:
- `const` nói: *"tham chiếu này là cố định, không được trỏ sang nơi khác"*
- `let` nói: *"biến này có thể thay đổi giá trị trong tương lai"*

Trình biên dịch sẽ chặn bạn nếu vô tình gán lại `const`:

> 📄 **Code ví dụ:** [`examples/02-vi-sao-phai-phan-biet-let-va-const.js`](examples/02-vi-sao-phai-phan-biet-let-va-const.js)

Nguyên nhân: `const` chỉ khóa **tham chiếu (reference)** của biến trỏ đến object, **không "đóng băng" object đó**. Đây chính là sự khác biệt giữa **tham trị (primitive)** và **tham chiếu (object/reference)** — sẽ học kỹ ở `02_data-types/01_primitive-types/03_value-vs-reference`.

### Block scope — sức mạnh cốt lõi của let/const

Mục con này trình diễn "điểm mạnh số 1": biến chỉ sống trong cặp ngoặc `{}` chứa nó — đọc để hiểu vì sao ít bug hơn `var`.

> 📄 **Code ví dụ:** [`examples/03-block-scope-suc-manh-cot-loi-cua-let.js`](examples/03-block-scope-suc-manh-cot-loi-cua-let.js)

### Temporal Dead Zone (TDZ)

Mục con này giải thích "vùng chết tạm thời" — khái niệm nghe đáng sợ nhưng thật ra là một người gác cổng bảo vệ bạn.

`let` và `const` đều có **TDZ** — vùng chết tạm thời từ đầu scope đến dòng khai báo. Truy cập biến trong TDZ gây `ReferenceError` (khác với `var` chỉ in `undefined`): hãy hình dung TDZ như dải băng cảnh báo "chưa khai trương" phía trước cửa hàng — bạn đi vào dải đó là bị "la" (báo lỗi) ngay, thay vì lặng lẽ được phục vụ một đơn hàng trống (undefined) gây bug âm thầm.

> 📄 **Code ví dụ:** [`examples/04-temporal-dead-zone-tdz.js`](examples/04-temporal-dead-zone-tdz.js)

> TDZ là tính năng **an toàn**: giúp phát hiện lỗi "dùng biến trước khi khai báo" ngay khi chạy, thay vì im lặng và gây bug logic.

> **Tóm gọn 1 câu:** `const` khóa tham chiếu, `let` cho gán lại — cả hai đều block-scoped và có TDZ "gác cổng" chống dùng biến trước khi khai báo.

## 📐 Cấu trúc nhóm

Mục này cho biết nhóm bài gồm những file nào — lướt qua để có bản đồ trước khi đọc tiếp.

```
01_variables/01_declarations/
├── README.md             ← var vs let vs const so sánh rộng
└── 01_let-and-const/
    ├── README.md         ← bài này
    ├── app.js            ← demo scope, hoisting, assignment
    └── index.html
```

## ✅ Điểm mạnh — Tại sao nên dùng let/const thay var

Mục này liệt kê lợi thế của let/const so với `var` — đọc để có lý do cụ thể khi khuyên đồng nghiệp bỏ `var`.

| # | Điểm mạnh | Lý do & Khi nào |
|---|-----------|----------------|
| 1 | **Block scope** | Biến chỉ tồn tại trong khối `{}`, không "rò rỉ" ra ngoài như `var` — an toàn hơn hẳn |
| 2 | **Không khai báo trùng** | `let x = 1; let x = 2;` → SyntaxError — bắt lỗi sớm |
| 3 | **`const` truyền tải ý định rõ** | "đừng gán lại cho biến này" — người đọc hiểu ngay |
| 4 | **Code an toàn hơn, dễ đoán** | Không hoisting kiểu gây `undefined` bất ngờ như `var` |
| 5 | **Shadowing hợp lệ** | Block lồng nhau có thể tạo biến trùng tên dùng riêng |
| 6 | **JIT compiler tối ưu tốt hơn** | V8 compile `let`/`const` nhanh hơn `var` vì scope xác định rõ |
| 7 | **Phù hợp với strict mode** | Kết hợp `"use strict"` ngăn accidental globals |

> **Cách đọc bảng này:** mỗi dòng là một lợi thế; dòng 1 (block scope) và dòng 3 (`const` truyền ý định) là hai lý do lớn nhất — cột "Lý do & Khi nào" cho biết lợi thế đó áp dụng vào hoàn cảnh nào.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là bản đồ mìn của let/const — bẫy 1 và 5 là hai mặt của cùng hiểu lầm "const = bất biến", hiểu lầm phổ biến nhất.

| # | Bẫy | Ví dụ code | Cách tránh |
|---|-----|-----------|-----------|
| 1 | **`const` không làm object bất biến** | `const obj = {}; obj.x = 1;` — vẫn đổi được! | Dùng `Object.freeze(obj)` nếu cần immutable thật sự |
| 2 | **TDZ — dùng biến trước khai báo** | `console.log(x); let x = 1;` → ReferenceError | Luôn khai báo biến trước dòng dùng lần đầu |
| 3 | **Khai báo lại `let` trong cùng scope** | `let x = 1; let x = 2;` → SyntaxError | Gán lại `x = 2` thay vì `let x = 2` |
| 4 | **`const` buộc khởi tạo ngay** | `const x;` → SyntaxError | Luôn gán giá trị: `const x = 10;` |
| 5 | **Hiểu nhầm const = immutable** | `const arr = []; arr.push(1);` — mảng vẫn thay đổi! | `const` khóa tham chiếu, không khóa nội dung |
| 6 | **Shadowing gây nhầm lẫn** | `let x = 1; { let x = 2; } console.log(x)` → `1` | Tránh đặt tên trùng trong nested scope |

> **Cách đọc bảng này:** bảng có 4 cột — "Bẫy" nêu vấn đề, "Ví dụ code" là hiện trường, "Cách tránh" là đơn thuốc; đọc theo hướng bẫy → cách tránh là đủ xử lý.

> **Tóm gọn 1 câu:** `const` chỉ khóa "cái chốt" tham chiếu chứ không khóa nội dung object — muốn bất biến thật sự thì cần `Object.freeze`.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này gom "công thức chọn từ khóa" — đọc để hình thành thói quen `const` mặc định.

1. **Mặc định dùng `const`** cho MỌI biến — vì ràng buộc chặt chẽ nhất, ngăn gán lại vô tình.
2. **Chuyển sang `let`** chỉ khi chắc chắn biến cần gán lại: bộ đếm (`let i = 0`), biến lặp `for`, trạng thái thay đổi.
3. **`var` còn dùng** trong các đoạn script rất cũ, hoặc khi must support IE11 — nhưng ưu tiên transpile.
4. **Hằng số cấu hình** → `const API_URL = "https://...";` — `const` + UPPER_SNAKE_CASE.
5. **DOM elements cố định** → `const btn = document.querySelector('#btn');` — không gán lại element.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là phòng tập 6 ví dụ: từ const với DOM đến Object.freeze — làm tuần tự để thấy từng bẫy "sống dần".

### Ví dụ 1: const với DOM element — tham chiếu cố định, nội dung thay đổi

> 📄 **Code ví dụ:** [`examples/05-vi-du-1-const-voi-dom-element-tham.js`](examples/05-vi-du-1-const-voi-dom-element-tham.js)

### Ví dụ 2: let cho biến thay đổi — bộ đếm

> 📄 **Code ví dụ:** [`examples/06-vi-du-2-let-cho-bien-thay-oi.js`](examples/06-vi-du-2-let-cho-bien-thay-oi.js)

### Ví dụ 3: const + object — sửa thuộc tính được, gán lại biến thì không

> 📄 **Code ví dụ:** [`examples/07-vi-du-3-const-object-sua-thuoc-tinh.js`](examples/07-vi-du-3-const-object-sua-thuoc-tinh.js)

### Ví dụ 4: Block scope trong if/loop — so sánh var vs let

> 📄 **Code ví dụ:** [`examples/08-vi-du-4-block-scope-trong-if-loop.js`](examples/08-vi-du-4-block-scope-trong-if-loop.js)

### Ví dụ 5: TDZ — thời điểm khai báo quan trọng

> 📄 **Code ví dụ:** [`examples/09-vi-du-5-tdz-thoi-iem-khai-bao.js`](examples/09-vi-du-5-tdz-thoi-iem-khai-bao.js)

### Ví dụ 6: Object.freeze — khi nào thực sự cần immutable

> 📄 **Code ví dụ:** [`examples/10-vi-du-6-object-freeze-khi-nao-thuc.js`](examples/10-vi-du-6-object-freeze-khi-nao-thuc.js)

## 🔬 So sánh với alternatives

Mục này đặt let/const cạnh các phương án khai báo khác — đọc để biết khi nào `var` và freeze còn có chỗ đứng.

| Phương án | Ưu điểm | Nhược điểm | Phù hợp khi |
|-----------|---------|------------|-------------|
| **`const` mặc định** | An toàn, ngăn gán lại vô tình | Không gán lại được — cần đổi sang `let` nếu cần | Mọi biến không đổi tham chiếu |
| **`let` khi cần mutate** | Linh hoạt, gán lại được | Dễ vô tình gán sai | Bộ đếm, biến trạng thái, vòng lặp |
| **`var` (legacy)** | Support mọi browser cũ | Function scope, hoisting confusing | Bảo trì code IE11, legacy systems |
| **`Object.freeze` + `const`** | Shallow immutable | Không freeze nested, overhead nhỏ | Config objects, constants |
| **Deep freeze libraries** | Immutable thật sự | Performance cost, learning curve | State management (Redux, Immer) |

> **Cách đọc bảng này:** cột "Phù hợp khi" bên phải là "lời khuyên tóm tắt" — đọc nó trước; hai dòng đầu là lựa chọn hằng ngày, ba dòng cuối cho tình huống đặc biệt.

## 📊 Performance & Best Practices

Mục này gom thói quen tốt được các style guide lớn khuyến nghị — đọc để viết đúng chuẩn ngay từ đầu.

- **Mặc định `const`, chuyển `let` khi cần gán lại** — pattern được khuyến nghị bởi Airbnb, Google JS style guide.
- **Dùng `for (let i = 0; ...)`** thay `for (var i = 0; ...)` — mỗi iteration có binding riêng, tránh closure bug.
- **Tránh `const` với object mutable dài** — nếu object sẽ thay đổi nhiều, dùng `let` để rõ ý định.
- **Dùng `Object.freeze()`** cho config object — shallow freeze đủ cho object phẳng.
- **Không dùng `var`** — ESLint rule `no-var` enforcement tự động.
- **Arrow function + `const`** là pattern phổ biến nhất trong codebase hiện đại.

> **Tóm gọn 1 câu:** Mặc định `const`, cần gán lại mới `let`, không bao giờ `var` — ba vế này là toàn bộ "tôn giáo khai báo biến" của code hiện đại.

## 🔗 Liên kết chéo

Mục này chỉ đường sang các bài liên quan — đọc khi muốn đào sâu scope, hoisting, hay value vs reference.

- Xem thêm: `01_variables/01_declarations/` — so sánh var/let/const tổng quan
- Xem thêm: `01_variables/02_hoisting/` — TDZ và hoisting mechanism
- Xem thêm: `01_variables/03_scopes/` — block scope chi tiết hơn
- Xem thêm: `02_data-types/01_primitive-types/03_value-vs-reference/` — giá trị vs tham chiếu
- Tài liệu: [MDN — let](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let), [MDN — const](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const), [javascript.info/let-const](https://javascript.info/let-const)
