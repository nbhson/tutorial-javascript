# Hoisting — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này giải thích hoisting — hành vi "kéo khai báo lên đầu" của JS engine — đọc để hiểu vì sao code đôi khi chạy được (hoặc lỗi) theo thứ tự không ngờ tới.

**Hoisting** (nâng lên) là hành vi của JavaScript engine: khi phân tích một phạm vi (scope), nó **"kéo" các khai báo** — biến `var`, `let`, `const` và **function declaration** — lên **đầu phạm vi** trước khi thực thi bất kỳ dòng code nào. Hãy hình dung engine như một người dọn phòng trước tiệc: trước khi khách (code thực thi) vào, người ấy đã sắp sẵn chỗ cho mọi "đồ đạc" (khai báo) — nhưng có món được bày sẵn nguyên bộ, có món chỉ để một tấm thẻ trống chờ được điền. Tuy nhiên, cách "kéo" của từng loại rất khác nhau, và đây là nguồn gốc của nhiều bug khó hiểu.

### Cơ chế hoạt động trong JavaScript engine

Mục con này đi vào hai bước "chuẩn bị → thực thi" của engine — đọc để hiểu chính xác từng loại khai báo được xử lý thế nào.

Khi engine gặp một scope (global script, function body, hoặc block `{}`), nó thực hiện **hai bước**:

1. **Creation phase**: quét toàn bộ scope, tạo các binding (biến/function) và khởi tạo chúng.
2. **Execution phase**: thực thi từng dòng code theo thứ tự.

Trong creation phase:
- `var` → binding được tạo, khởi tạo thành `undefined`.
- `let`/`const` → binding được tạo, nhưng **không khởi tạo** — nằm trong **TDZ (Temporal Dead Zone)** cho đến dòng khai báo.
- `function declaration` → binding được tạo và khởi tạo với **full function body** (hoisted trọn vẹn).
- `class declaration` → binding được tạo nhưng không khởi tạo (giống `let`/`const`, có TDZ).

### 4 loại hoisting khác nhau

#### 1. Hoisting với `var` — khai báo kéo lên, giá trị `undefined`

> 📄 **Code ví dụ:** [`examples/01-1-hoisting-voi-var-khai-bao-keo-len.js`](examples/01-1-hoisting-voi-var-khai-bao-keo-len.js)

#### 2. Hoisting với `let`/`const` — có TDZ, truy cập trước gây ReferenceError

> 📄 **Code ví dụ:** [`examples/02-2-hoisting-voi-let-const-co-tdz-truy.js`](examples/02-2-hoisting-voi-let-const-co-tdz-truy.js)

**TDZ (Temporal Dead Zone)**: "vùng chết tạm thời" — biến *đã tồn tại* trong phạm vi nhưng **chưa thể dùng** cho đến khi dòng khai báo được thực thi. Nhờ vậy, `let`/`const` giúp tránh lỗi logic khi vô tình dùng biến trước khi khai báo — thay vì in `undefined` im lặng, engine ném `ReferenceError` ngay.

#### 3. Hoisting với function declaration — kéo lên TRọn vẹn

> 📄 **Code ví dụ:** [`examples/03-3-hoisting-voi-function-declaration-keo-len-tron.js`](examples/03-3-hoisting-voi-function-declaration-keo-len-tron.js)

> ⚠️ **Arrow function và function expression KHÔNG được hoist** — chúng là biến, nên rơi vào TDZ như `let`/`const`:

> 📄 **Code ví dụ:** [`examples/04-3-hoisting-voi-function-declaration-keo-len-tron.js`](examples/04-3-hoisting-voi-function-declaration-keo-len-tron.js)

#### 4. Hoisting trong closure — function declaration bên trong hàm khác vẫn được hoist

> 📄 **Code ví dụ:** [`examples/05-4-hoisting-trong-closure-function-declaration-ben-trong.js`](examples/05-4-hoisting-trong-closure-function-declaration-ben-trong.js)

> **Tóm gọn 1 câu:** Hoisting là việc engine "kéo khai báo lên trước" — function declaration kéo trọn vẹn, `var` kéo nhưng để trống, còn `let`/`const` kéo nhưng khóa cửa chờ tới dòng khai báo (TDZ).

## 📐 Cấu trúc nhóm

Mục này cho biết nhóm bài gồm những file nào — lướt qua để có bản đồ trước khi đọc tiếp.

```
01_variables/02_hoisting/
├── README.md         ← bài này
└── app.js            ← demo hoisting thực tế
    └── index.html
```

## ✅ Điểm mạnh — Tại sao nên hiểu hoisting

Mục này nêu những việc bạn làm được khi hiểu hoisting — đọc để thấy nó không phải kiến thức "học cho biết".

| # | Điểm mạnh | Lý do |
|---|-----------|-------|
| 1 | **Function declaration gọi trước định nghĩa** | Code có thể sắp xếp "ý nghĩa" trước, chi tiết sau — tổ chức file tự nhiên hơn |
| 2 | **TDZ bắt lỗi sớm** | `let`/`const` dùng trước khai báo → `ReferenceError` thay vì `undefined` im lặng |
| 3 | **Đọc được code cũ viết bằng `var`** | Biết `var` hoisted về undefined → không bị lừa bởi `console.log(x)` in `undefined` |
| 4 | **Closure hoạt động đúng cách** | Function declaration trong closure được hoist đúng scope — hiểu được behavior này |
| 5 | **Debug lỗi "undefined is not a function"** | Recognize pattern: function expression dùng trước khi khai báo |

> **Cách đọc bảng này:** mỗi dòng là một lợi ích; dòng 2–3 dùng thường xuyên nhất khi debug code mới và code cũ — cột "Lý do" giải thích chính xác cơ chế đằng sau.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là bản đồ mìn của hoisting — bẫy 1 (`var` in `undefined` im lặng) là cái "lừa" người mới nhiều nhất vì không báo lỗi.

| # | Bẩy | Ví dụ code | Cách tránh |
|---|-----|-----------|-----------|
| 1 | **`var` hoisted về undefined — không báo lỗi** | `console.log(age); var age = 16;` → in `undefined` | Dùng `let`/`const` — TDZ sẽ báo lỗi ngay |
| 2 | **Arrow function không hoisted** | `const fn = () => {}; fn();` trước khai báo → ReferenceError | Viết function declaration hoặc đặt khai báo trước gọi |
| 3 | **Class declaration có TDZ** | `new Person(); class Person {}` → ReferenceError | Đặt class trước khi dùng hoặc dùng function declaration pattern |
| 4 | **Function expression vs declaration confusion** | `var fn = function(){};` (expression) không hoisted | Phân biệt `function fn(){} ` (declaration) vs `var fn = function(){}` (expression) |
| 5 | **IIFE lợi dụng hoisting** | `(function(){...})()` chạy ngay — hiểu scope để tránh leak | Dùng `let`/`const` trong IIFE, không `var` |

> **Cách đọc bảng này:** bảng có 4 cột — "Bẩy" nêu vấn đề, "Ví dụ code" là hiện trường, "Cách tránh" là đơn thuốc; bẫy 1–4 đều xoay quanh câu hỏi "khai báo này được kéo lên hay không".

> **Tóm gọn 1 câu:** `var` im lặng trả về `undefined`, còn `let`/`const` hét to bằng `ReferenceError` — lỗi to là lỗi tốt, vì bạn thấy nó ngay.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này gom các tình huống hoisting phát huy tác dụng — đọc để biết khi nào có thể "dựa" vào nó và khi nào không nên.

1. **Tổ chức file có mục** — hàm "tiện ích" đặt dưới, logic chính gọi ở trên (function declaration hoist giúp được).
2. **Debug lỗi `Cannot access 'fullName' before initialization`** — nhận ra dấu hiệu TDZ, nguyên nhân do dùng `let`/`const` trước khai báo.
3. **Nhận diện code cũ** — thấy `console.log(x)` in `undefined` mà không lỗi → xem có phải `var` không.
4. **Viết recursive function** — function declaration hoist cho phép gọi tên hàm bên trong thân hàm (cần `function` keyword).
5. **Setup test fixtures** — các helper function declaration được hoist, test code gọn hơn.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là phòng tập 6 ví dụ: từ var vs let đến thực nghiệm trong DevTools — làm tuần tự để "nhìn thấy" hoisting bằng mắt.

### Ví dụ 1: var vs let hoisting difference

> 📄 **Code ví dụ:** [`examples/06-vi-du-1-var-vs-let-hoisting-difference.js`](examples/06-vi-du-1-var-vs-let-hoisting-difference.js)

### Ví dụ 2: Function declaration vs function expression hoisting

> 📄 **Code ví dụ:** [`examples/07-vi-du-2-function-declaration-vs-function-expression.js`](examples/07-vi-du-2-function-declaration-vs-function-expression.js)

### Ví dụ 3: TDZ trong block scope

> 📄 **Code ví dụ:** [`examples/08-vi-du-3-tdz-trong-block-scope.js`](examples/08-vi-du-3-tdz-trong-block-scope.js)

### Ví dụ 4: Closure + hoisting

> 📄 **Code ví dụ:** [`examples/09-vi-du-4-closure-hoisting.js`](examples/09-vi-du-4-closure-hoisting.js)

### Ví dụ 5: Class TDZ — class cũng có TDZ như let/const

> 📄 **Code ví dụ:** [`examples/10-vi-du-5-class-tdz-class-cung-co.js`](examples/10-vi-du-5-class-tdz-class-cung-co.js)

### Ví dụ 6: Thực nghiệm hoisting trong devtools

> 📄 **Code ví dụ:** [`examples/11-vi-du-6-thuc-nghiem-hoisting-trong-devtools.js`](examples/11-vi-du-6-thuc-nghiem-hoisting-trong-devtools.js)

## 🔬 So sánh với alternatives

Mục này so các cách khai báo hàm/biến về mặt hoisting — đọc để chọn đúng kiểu khai báo cho từng mục đích.

| Phương án | Ưu điểm | Nhược điểm |
|-----------|---------|------------|
| **Function declaration (hoisted)** | Gọi trước khi định nghĩa — code tổ chức tự nhiên | Chỉ hoạt động với `function` keyword, không với arrow |
| **Arrow function (không hoisted)** | Cú pháp gọn, `this` lexical | Phải khai báo trước khi dùng — TDZ |
| **Function expression (var)** | Gán động, flexible | Không hoisted — gọi trước sẽ lỗi |
| **ES module top-level** | Import hoisted tự động | Requires module system setup |

> **Cách đọc bảng này:** mỗi dòng là một kiểu khai báo; cột "Ưu điểm" cho biết nó tiện chỗ nào, "Nhược điểm" cảnh báo cái giá — hoisted hay không là câu hỏi đầu tiên khi code gọi trước khai báo.

## 📊 Performance & Best Practices

Mục này gom thói quen tốt về thứ tự khai báo — đọc để code dễ đoán, không "dựa mây" vào hoisting.

- **Ưu tiên khai báo trước khi dùng** — dù `var` hoisted, viết code theo thứ tự tự nhiên giúp đọc dễ hơn.
- **Dùng function declaration cho helper functions** — tận dụng hoist, gọi trước khi định nghĩa.
- **Arrow function nên đặt trước khi gọi** — tránh TDZ confusion.
- **Class declaration nên đặt trước khi instantiate** — class có TDZ như `let`.
- **ESLint `no-use-before-define`** — enforce rule khai báo trước sử dụng, giảm hoisting bug.
- **Không dựa vào hoisting của `var`** — code rely hoisting khó đọc, dễ gây hiểu lầm.

> **Tóm gọn 1 câu:** Viết theo thứ tự khai báo-trước-dùng-sau dù engine có "kéo" giúp bạn — hoisting là kiến thức để hiểu bug, không phải công cụ để dựa.

## 🔗 Liên kết chéo

Mục này chỉ đường sang các bài liên quan — đọc khi muốn đào sâu TDZ, scope, hay closure.

- Xem thêm: `01_variables/01_declarations/` — var vs let vs const so sánh
- Xem thêm: `01_variables/01_declarations/01_let-and-const/` — TDZ chi tiết
- Xem thêm: `01_variables/03_scopes/` — scope chain và hoisting context
- Xem thêm: `09_functions/02_scope-closure-strict-mode/03_closure/` — closure và hoisting trong function scope
- Tài liệu: [MDN — Hoisting](https://developer.mozilla.org/en-US/docs/Glossary/Hoisting), [javascript.info/var](https://javascript.info/var), [javascript.info/let-const](https://javascript.info/let-const)
