# Scope (Phạm vi biến) — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này giải thích scope — "phạm vi sống" của biến — và scope chain. Đọc để hiểu vì sao cùng một biến có thể nhìn thấy được ở chỗ này mà "mù" ở chỗ kia.

**Scope** là "phạm vi sống" của một biến — nơi biến tồn tại và có thể được truy cập. Hãy hình dung các scope như những căn phòng lồng vào nhau: đứng trong phòng trong cùng, bạn nhìn thấy đồ của chính phòng đó, và nhìn xuyên qua các phòng ngoài; nhưng đứng ngoài thì không nhìn thấy gì bên trong. JavaScript có **3 loại scope chính** được sắp xếp thành **scope chain** (chuỗi phạm vi):

1. **Global scope** — khai báo ngoài cùng (top-level), mọi nơi đều truy cập được.
2. **Block scope** — `{}`, `if`, `for`, `while`... — **`let`/`const`** chỉ tồn tại trong khối; **`var` thì không** (nhảy ra ngoài khối!).
3. **Function scope** — biến khai báo trong hàm (**`var`**, `function`, `let`/`const`) không truy cập được từ bên ngoài hàm.

### Cơ chế lookup trong JavaScript engine

Mục con này đi từng bước "hành trình tìm biến" của engine — đọc để hiểu chính xác khi nào lỗi ReferenceError xuất hiện.

Khi bạn viết `console.log(tênBiến)`, engine thực hiện **scope chain lookup** theo các bước:

1. Kiểm tra scope hiện tại — có biến `tênBiến` không? Nếu có → dùng, dừng.
2. Nếu không, leo lên **outer scope** (scope bao quanh) — lặp lại bước 1.
3. Tiếp tục leo lên cho đến **global scope**.
4. Nếu không tìm thấy ở bất kỳ scope nào → **ReferenceError**.

```
Global scope
  └── Function scope A
        └── Block scope B (if/for)
              └── Block scope C (nested if)
```

> **Quy tắc quan trọng:** Mỗi lần **GỌI hàm** là một **scope mới** được tạo. Cùng một hàm nhưng gọi 3 lần sẽ tạo 3 phạm vi độc lập — biến local không "dính" nhau giữa các lần gọi.

### 3 loại scope chi tiết

#### 1. Global scope

> 📄 **Code ví dụ:** [`examples/01-1-global-scope.js`](examples/01-1-global-scope.js)

#### 2. Block scope — let/const vs var

> 📄 **Code ví dụ:** [`examples/02-2-block-scope-let-const-vs-var.js`](examples/02-2-block-scope-let-const-vs-var.js)

#### 3. Function scope

> 📄 **Code ví dụ:** [`examples/03-3-function-scope.js`](examples/03-3-function-scope.js)

### Lexical scoping (static scoping) — quy tắc "trong ra ngoài"

Mục con này giải thích quy tắc vàng của JS: scope được xác định bởi "nơi code được viết", không phải "nơi code được gọi" — nền móng để hiểu closure sau này.

Hàm (hay block) có thể truy cập biến của chính nó **và** của mọi scope bên ngoài nó — đó là vì sao `logger2` đọc được `myName` ở global:

> 📄 **Code ví dụ:** [`examples/04-lexical-scoping-static-scoping-quy-tac-trong-ra.js`](examples/04-lexical-scoping-static-scoping-quy-tac-trong-ra.js)

**Khi tìm một biến, JS đi từ trong ra ngoài** (nested scope chain): gặp biến trùng tên ở scope gần nhất thì dừng; tìm hết global, không có thì `ReferenceError`.

> 📄 **Code ví dụ:** [`examples/05-lexical-scoping-static-scoping-quy-tac-trong-ra.js`](examples/05-lexical-scoping-static-scoping-quy-tac-trong-ra.js)

### Shadowing — khi nào biến "che" biến ngoài?

Mục con này mô tả tình huống hai biến cùng tên ở hai tầng scope — giống như hai người cùng tên ở phòng trong và phòng ngoài, bạn luôn gặp người gần mình trước.

Biến cùng tên ở scope trong **che** biến scope ngoài (shadowing). Đây là tính năng hợp lệ nhưng dễ gây bug nếu không để ý:

> 📄 **Code ví dụ:** [`examples/06-shadowing-khi-nao-bien-che-bien-ngoai.js`](examples/06-shadowing-khi-nao-bien-che-bien-ngoai.js)

### Khi nào biến bị xóa khỏi bộ nhớ? (Garbage Collection)

- **Biến global**: chỉ bị giải phóng khi chương trình kết thúc (đóng tab, F5, thoát trình duyệt).
- **Biến trong block/hàm**: bị giải phóng khi thoát khỏi block hoặc sau khi hàm chạy xong → **ưu tiên khai báo biến trong hàm/block để tiết kiệm bộ nhớ**.
- **Biến trong hàm được tham chiếu bởi hàm khác (closure)**: **không bị xóa ngay**, vì closure còn giữ reference — xem bài `02_hoisting/` (mục closure) và `09_functions/02_scope-closure-strict-mode/03_closure/`.

> **Tóm gọn 1 câu:** Scope là "bức tường" quanh biến: trong nhìn ra ngoài được, ngoài không nhìn vào được — và khai báo càng hẹp thì bộ nhớ càng sớm được trả về.

## 📐 Cấu trúc nhóm

Mục này cho biết nhóm bài gồm những file nào — lướt qua để có bản đồ trước khi đọc tiếp.

```
01_variables/03_scopes/
├── README.md         ← bài này
└── app.js            ← demo global, block, function scope
    └── index.html
```

## ✅ Điểm mạnh — Tại sao nên hiểu scope kỹ

Mục này nêu lợi ích của việc hiểu scope — đọc để thấy nó là nền móng của closure, module, và debug.

| # | Lợi ích | Lý do |
|---|---------|-------|
| 1 | **Khai báo càng hẹp càng an toàn** | Tránh "ô nhiễm" biến toàn cục giữa các module |
| 2 | **Scope chain cho phép closure** | Nền tảng của hàm ghi nhớ trạng thái, memoization, factory |
| 3 | **Giải phóng bộ nhớ tự động** | Biến ra khỏi scope → GC thu hồi — tiết kiệm RAM |
| 4 | **Block scope của let/const** | Biến lặp `for` không rò rỉ ra ngoài — tránh bug kinh điển |
| 5 | **Debug dễ hơn** | Biết scope nào đang xét → tìm nhanh nguyên nhân "undefined" |
| 6 | **Viết module encapsulation** | IIFE + scope cô lập — pattern quan trọng cho library development |

> **Cách đọc bảng này:** mỗi dòng là một lợi ích; dòng 1 và 4 là "quy tắc sống còn" cho người mới, dòng 2 là nền móng của cả chủ đề closure lớn phía sau.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là bản đồ mìn của scope — bẫy 1 (`var` leak khỏi vòng lặp) là bug kinh điển xuất hiện trong cả phỏng vấn lẫn production.

| # | Bẫy | Ví dụ code | Cách tránh |
|---|-----|-----------|-----------|
| 1 | **`var` không có block scope** | `for(var i=0;i<3;i++){}; console.log(i)` → `3` (i leak ra ngoài!) | Luôn dùng `let` cho vòng lặp |
| 2 | **Biến global giữ bộ nhớ lâu** | `let data = fetchData();` ở top-level — GC không thu hồi được | Đưa vào function scope khi không dùng nữa |
| 3 | **Shadowing tinh vi** | `let x = 1; if(true){ let x = 2; } console.log(x)` → `1` — không lỗi nhưng dễ nhầm | Tránh đặt tên trùng trong nested scope |
| 4 | **Implicit global (không khai báo)** | `count = 0;` (thiếu `let`) → tạo global ngầm | `"use strict"` + ESLint `no-undef` |
| 5 | **Closure giữ reference lâu** | `function makeHandler() { let largeData = ...; return () => largeData; }` | Giải phóng reference khi không cần |
| 6 | **`this` binding phụ thuộc scope** | Arrow function kế thừa `this` từ outer scope — không phải object gọi | Hiểu `this` rules ở `10_this-keyword/` |

> **Cách đọc bảng này:** bảng có 4 cột — "Bẫy" nêu vấn đề, "Ví dụ code" là hiện trường, "Cách tránh" là đơn thuốc; bẫy 1–3 gặp ngay khi mới viết vòng lặp và nested scope.

> **Tóm gọn 1 câu:** Hạn chế dùng biến global như hạn chế để tiền rải khắp nhà — khai báo hẹp vừa đủ, biến sống ngắn vừa đủ là cách an toàn nhất.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này gom các pattern thực tế dựa trên scope — đọc để biết "chọn tầng nào" cho từng loại biến.

1. **Khai báo cấu hình/dữ liệu dùng chung toàn app** → global (nhưng hạn chế — prefer module exports).
2. **Biến tạm trong vòng lặp, điều kiện** → block scope (`let`).
3. **Encapsulation: gói logic trong IIFE hoặc hàm** → ngăn lộ biến ra ngoài global namespace.
4. **Closure: tạo "state riêng" cho mỗi lần gọi function factory** — mỗi instance có scope riêng.
5. **Module pattern** — export chỉ những gì cần, giữ private state trong module scope.
6. **Event handler với captured variables** — closure giữ biến từ outer scope.
7. **Memoization cache** — object cache trong function scope, truy cập qua closure.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là phòng tập 6 ví dụ: từ global vs block đến loop + closure — làm tuần tự để thấy scope "sống" qua từng tình huống.

### Ví dụ 1: Global vs Block scope

> 📄 **Code ví dụ:** [`examples/07-vi-du-1-global-vs-block-scope.js`](examples/07-vi-du-1-global-vs-block-scope.js)

### Ví dụ 2: Function scope — biến không ra ngoài được

> 📄 **Code ví dụ:** [`examples/08-vi-du-2-function-scope-bien-khong-ra.js`](examples/08-vi-du-2-function-scope-bien-khong-ra.js)

### Ví dụ 3: Scope chain — đọc biến từ scope ngoài

> 📄 **Code ví dụ:** [`examples/09-vi-du-3-scope-chain-oc-bien-tu.js`](examples/09-vi-du-3-scope-chain-oc-bien-tu.js)

### Ví dụ 4: Closure — scope được "nhớ" sau khi hàm return

> 📄 **Code ví dụ:** [`examples/10-vi-du-4-closure-scope-uoc-nho-sau.js`](examples/10-vi-du-4-closure-scope-uoc-nho-sau.js)

### Ví dụ 5: IIFE — Encapsulation pattern

> 📄 **Code ví dụ:** [`examples/11-vi-du-5-iife-encapsulation-pattern.js`](examples/11-vi-du-5-iife-encapsulation-pattern.js)

### Ví dụ 6: Loop + closure — var vs let khác biệt

> 📄 **Code ví dụ:** [`examples/12-vi-du-6-loop-closure-var-vs-let.js`](examples/12-vi-du-6-loop-closure-var-vs-let.js)

## 🔬 So sánh với alternatives

Mục này so các cách "cô lập biến" với nhau — đọc để biết chọn công cụ encapsulation nào cho từng loại dự án.

| Phương án | Ưu điểm | Nhược điểm |
|-----------|---------|------------|
| **Block scope (let/const)** | An toàn, biến không rò rỉ | Không tương thích IE11 |
| **Function scope (var)** | Hỗ trợ mọi browser | Biến rò rỉ ra ngoài block, dễ gây bug |
| **IIFE module pattern** | Encapsulation, private state | Cú pháp verbose, cần hiểu scope chain |
| **ES Module (import/export)** | Encapsulation tự nhiên, tree-shakeable | Cần build tool hoặc module support |
| **Global namespace** | Truy cập mọi nơi | Ô nhiễm, khó debug, memory leak |

> **Cách đọc bảng này:** mỗi dòng là một cách quản lý phạm vi, xếp từ an toàn nhất đến nguy hiểm nhất (dòng cuối — global — nên hạn chế tối đa); dùng bảng để cân nhắc khi thiết kế module.

## 📊 Performance & Best Practices

Mục này gom thói quen tốt về scope — vài quy tắc ngắn giúp code gọn nhẹ và dễ debug.

- **Khai báo biến càng hẹp càng tốt** — trong function scope thay vì global để giảm bộ nhớ tồn tại.
- **Dùng `let`/`const` thay `var`** — block scope an toàn hơn, engine tối ưu tốt hơn.
- **Tránh shadowing** — đặt tên khác nhau trong nested scope để code dễ đọc.
- **Sử dụng IIFE/Module pattern** cho library code — encapsulate private state.
- **Config ESLint** — `no-shadow`, `no-unused-vars`, `no-undef` enforce scope rules tự động.
- **Tận dụng closure cho memoization** — cache trong function scope, tránh global pollution.
- **Giải phóng reference khi không dùng** — `largeObj = null` để GC thu hồi, đặc biệt trong SPA.

> **Tóm gọn 1 câu:** Khai báo hẹp nhất có thể, tránh shadowing, để ESLint gác `no-shadow`/`no-undef` — scope chặt là bộ lọc bug rẻ nhất bạn có.

## 🔗 Liên kết chéo

Mục này chỉ đường sang các bài liên quan — đọc khi muốn đào sâu closure, IIFE, hay `this`.

- Xem thêm: `01_variables/01_declarations/01_let-and-const/` — block scope chi tiết
- Xem thêm: `01_variables/02_hoisting/` — hoisting và TDZ trong scope
- Xem thêm: `09_functions/02_scope-closure-strict-mode/03_closure/` — closure deep dive
- Xem thêm: `09_functions/02_scope-closure-strict-mode/02_iife/` — IIFE encapsulation pattern
- Xem thêm: `10_this-keyword/` — `this` binding phụ thuộc scope
- Tài liệu: [MDN — Scope](https://developer.mozilla.org/en-US/docs/Glossary/Scope), [javascript.info/closure](https://javascript.info/closure), [javascript.info/var](https://javascript.info/var)
