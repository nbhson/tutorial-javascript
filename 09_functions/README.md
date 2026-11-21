# Hàm (Functions) — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

**Hàm** (function) là **khối code có tên**, nhận tham số đầu vào, thực thi logic, và trả về kết quả — giúp **tái sử dụng** và **chia nhỏ chương trình** thành các phần độc lập, dễ hiểu, dễ test. Hãy hình dung hàm như máy xay sinh tố có gắn tên biển: bỏ nguyên liệu vào (tham số), bấm nút (gọi hàm), nhận lại ly nước ép (kết quả) — muốn bao nhiêu ly thì bấm bấy nhiêu lần, không phải dựng lại máy. Trong JavaScript, hàm là **first-class citizens**: có thể gán cho biến, truyền làm đối số, trả về từ hàm khác, và có properties/methods riêng.

JavaScript có **3 cách khai báo hàm** cơ bản, mỗi cách có hành vi khác nhau về **hoisting** (nâng lên đầu scope):

| Cách khai báo | Cú pháp | Hoisted? | `this` | `arguments` |
|---|---|---|---|---|
| Function Declaration | `function name() {}` | ✅ Có | Dynamic | Có |
| Function Expression | `const fn = function() {}` | ❌ Không | Dynamic | Có |
| Arrow Function | `const fn = () => {}` | ❌ Không | Lexical (from parent) | Không |

> **Cách đọc bảng này:** mỗi dòng là một cách khai báo hàm; cột **Hoisted?** trả lời "gọi được trước khi khai báo không", hai cột cuối cho biết hành vi `this` và `arguments`. So ngang từng dòng để chọn đúng cách khai báo cho nhu cầu của bạn.

**Lộ trình học hàm** trong repo này chia làm hai nhóm lớn, đi theo đúng thứ tự roadmap.sh:

### 01_parameters-and-arrow — cách tạo và dùng hàm
| Thư mục | Nội dung | File chính |
|---|---|---|
| `01_callbacks/` | Callback — truyền hàm làm đối số; tự tái tạo `forEach`, `filter`, `some`, `every`, `map` | 6 file JS |
| `02_builtin-functions/` | Các hàm có sẵn của ngôn ngữ/môi trường | `app.js` |
| `03_arrow-functions/` | Cú pháp mũi tên `() => {}` và sự khác biệt với function thường (`this`, return ngầm) | `app.js` + `index.html` |
| `04_recursion/` | Đệ quy — hàm gọi chính nó: giai thừa, Fibonacci | `app.js` + `index.html` |
| `05_arguments-object/` | Object `arguments` ẩn giấu bên trong hàm thường, dùng rest `...args` thay thế | `app.js` + `index.html` |
| `06_function-parameters/` | Tham số: default value, rest parameter `...args` | `app.js` + `index.html` |

### 02_scope-closure-strict-mode — vòng đời và phạm vi của hàm
| Thư mục | Nội dung | File chính |
|---|---|---|
| `01_strict-mode/` | Chế độ nghiêm ngặt `"use strict"` — bật kiểm tra gắt gao | `app.js` + `index.html` |
| `02_iife/` | Hàm được gọi ngay lập tức (IIFE) và tính private | `app.js` + `index.html` |
| `03_closure/` | Hàm nhớ được biến của phạm vi bên ngoài | `app.js` + `index.html` |
| `04_non-blocking-io/` | Lý thuyết: cách JavaScript xử lý bất đồng bộ, không chặn luồng | README only |
| `05_function-stack/` | Call stack (ngăn xếp gọi hàm) và scope chain | `app.js` + `index.html` |

> **Cách đọc bảng này:** mỗi dòng là một thư mục con; cột **Nội dung** cho biết thư mục đó dạy gì, cột **File chính** cho biết mở đâu để chạy thử. Hai bảng trên dưới là hai nửa của lộ trình: tạo hàm, rồi hiểu vòng đời hàm.

**Tại sao học theo thứ tự này?** Vì mỗi khái niệm xây dựng trên cái trước: callback → hiểu được event handler; arrow function → hiểu được `this`; recursion → hiểu được call stack; closure → hiểu được module pattern; strict mode → hiểu được rules chặt chẽ hơn.

> **Tóm gọn 1 câu:** Hàm là "máy xay có tên biển" dùng đi dùng lại — chương này dạy bạn tạo máy (parameters, arrow) và hiểu vòng đời máy (scope, closure, stack).

## 📐 Cấu trúc / Cú pháp

Mục này dẫn đường tới code mẫu của từng kiểu hàm và pattern — coi như mục lục: cần ôn phần nào thì mở đúng file ví dụ.

### Function Declaration
> 📄 **Code ví dụ:** [`examples/01-function-declaration.js`](examples/01-function-declaration.js)

### Function Expression
> 📄 **Code ví dụ:** [`examples/02-function-expression.js`](examples/02-function-expression.js)

### Arrow Function
> 📄 **Code ví dụ:** [`examples/03-arrow-function.js`](examples/03-arrow-function.js)

### Default Parameters & Rest
> 📄 **Code ví dụ:** [`examples/04-default-parameters-rest.js`](examples/04-default-parameters-rest.js)

### Callback Pattern
> 📄 **Code ví dụ:** [`examples/05-callback-pattern.js`](examples/05-callback-pattern.js)

### Closure
> 📄 **Code ví dụ:** [`examples/06-closure.js`](examples/06-closure.js)

### IIFE
> 📄 **Code ví dụ:** [`examples/07-iife.js`](examples/07-iife.js)

> **Tóm gọn 1 câu:** Ba cách khai báo (declaration, expression, arrow) cộng bốn pattern (callback, closure, IIFE, default/rest) — đây là "trại hàm" đầy đủ nhất về function.

## ✅ Điểm mạnh

Mục này tóm lại vì sao chương hàm này đáng học kỹ — nó là xương sống của mọi code JavaScript phía sau.

1. **Tái sử dụng code**: viết một lần, gọi nhiều nơi — giảm trùng lặp khủng khiếp.
2. **Chia nhỏ logic**: hàm nhỏ giúp test, sửa, đọc hiểu dễ hơn — mỗi hàm một trách nhiệm (SRP).
3. **Bóc tách rõ ràng giữa khai báo, biểu thức gán, và arrow** — so sánh trực tiếp từng cách trong cùng repo.
4. **Kèm ví dụ chạy ngay được** trong từng thư mục con — phần lớn có `app.js` + `index.html`.
5. **Đi theo đúng lộ trình roadmap.sh**: từ callback → built-in → arrow → recursion → arguments → params → strict → IIFE → closure → async.
6. **Hệ thống luôn bổ sung kiến thức nền** (strict mode, call stack, closure) — giúp hiểu "tại sao" chứ không chỉ "làm gì".
7. **Callback pattern là nền tảng** của event-driven programming, async code, và functional programming.
8. **Arrow function gọn gàng** — implicit return, lexical `this`, perfect cho callback ngắn.
9. **Closure cho phép private state** — module pattern, counter, cache mà không cần class.
10. **Recursion giải quyết bài toán phân cấp** — duyệt cây, thư mục, JSON lồng nhau tự nhiên hơn loop.
11. **Strict mode phát hiện lỗi sớm** — prevent silent bugs từ khâu viết code.
12. **Call stack + scope chain** — hiểu tại sao code chạy theo thứ tự nào, biến tìm thấy ở đâu.

> **Tóm gọn 1 câu:** Hàm giúp code "viết một lần, dùng cả trăm nơi" — và chương này phủ đủ từ cách tạo đến vòng đời nên không lỗ kiến thức nào hở ra.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" chung của chương — đọc để biết bẫy nào thuộc cách khai báo nào, bẫy nào thuộc pattern nào.

1. **Function declaration được hoisted** (dùng được trước khi khai báo), còn function expression và arrow thì **không**.
   > 📄 **Code ví dụ:** [`examples/08-bay-thuong-gap-han-che.js`](examples/08-bay-thuong-gap-han-che.js)

2. **Arrow function không có `this`, `arguments` riêng**, không dùng làm constructor — đọc kỹ `03_arrow-functions` trước khi áp dụng.
   > 📄 **Code ví dụ:** [`examples/09-bay-thuong-gap-han-che.js`](examples/09-bay-thuong-gap-han-che.js)

3. **Callback dễ dẫn tới "callback hell"** (lồng nhau quá sâu) nếu không tổ chức tốt — gợi ý dùng Promise/async sau này.
   > 📄 **Code ví dụ:** [`examples/10-bay-thuong-gap-han-che.js`](examples/10-bay-thuong-gap-han-che.js)

4. **Đệ quy cần base case rõ ràng** — nếu không sẽ tràn bộ nhớ (stack overflow).
   > 📄 **Code ví dụ:** [`examples/11-bay-thuong-gap-han-che.js`](examples/11-bay-thuong-gap-han-che.js)

5. **`arguments` chỉ có trong hàm thường**, không có trong arrow function — arrow kế thừa `arguments` của scope ngoài.
   > 📄 **Code ví dụ:** [`examples/12-bay-thuong-gap-han-che.js`](examples/12-bay-thuong-gap-han-che.js)

6. **Default parameter chỉ áp dụng cho `undefined`**, không áp dụng cho `null` hay `0`.
   > 📄 **Code ví dụ:** [`examples/13-bay-thuong-gap-han-che.js`](examples/13-bay-thuong-gap-han-che.js)

7. **Rest parameter phải nằm cuối cùng** — `function f(...args, last)` là SyntaxError.
   > 📄 **Code ví dụ:** [`examples/14-bay-thuong-gap-han-che.js`](examples/14-bay-thuong-gap-han-che.js)

8. **Top-level `03_this-and-binding` trong roadmap.sh chưa có thư mục** trong repo này — kiến thức `this` được đề cập sơ bộ trong `03_arrow-functions` và `01_strict-mode`.

> **Tóm gọn 1 câu:** Bẫy nhiều nhất nằm ở "khác biệt giữa ba cách khai báo": hoisting, `this`, `arguments` — mỗi cách một tính khí, dùng nhầm là lỗi.

## 💡 Khi nào dùng

Mục này là thực đơn tình huống — từ đóng gói thao tác lặp lại đến chọn đúng kiểu hàm cho từng vai trò.

1. **Đóng gói các thao tác lặp lại**: format dữ liệu, tính toán, gọi API — viết một lần, dùng nhiều nơi.
2. **Xử lý danh sách bằng callback/map/filter** thay vì viết vòng lặp tay — code functional, dễ đọc.
3. **Tổ chức ứng dụng theo hướng hàm nhỏ ghép lại** (functional programming style) — mỗi hàm pure, testable.
4. **Hiểu đệ quy** cho các bài toán chia nhỏ: duyệt cây, thư mục, JSON lồng nhau, backtracking.
5. **Làm quen với closure** cho các pattern như counter, module, memoization, React hooks.
6. **Dùng arrow function** cho callback ngắn, event handler, promise chain — giữ `this` từ outer scope.
7. **Dùng IIFE** khi cần private scope trong script cũ (trước ES6 modules).
8. **Bật strict mode** cho mọi file mới — prevent silent bugs, enforce better coding practices.

> **Tóm gọn 1 câu:** Bất cứ khi nào thấy logic lặp lại hoặc cần "giao việc" cho code khác — đó là lúc hàm xuất hiện.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này gồm 10 ví dụ xếp từ cơ bản đến nâng cao — đọc code theo thứ tự là đi hết lộ trình hai nhóm thư mục của chương.

### Ví dụ 1: Callback cơ bản (file `1_call-back.js`)
> 📄 **Code ví dụ:** [`examples/15-vi-du-1-callback-co-ban-file-1.js`](examples/15-vi-du-1-callback-co-ban-file-1.js)

### Ví dụ 2: Arrow function (file `app.js` trong `03_arrow-functions/`)
> 📄 **Code ví dụ:** [`examples/16-vi-du-2-arrow-function-file-app-js.js`](examples/16-vi-du-2-arrow-function-file-app-js.js)

### Ví dụ 3: Recursion — giai thừa (file `app.js` trong `04_recursion/`)
> 📄 **Code ví dụ:** [`examples/17-vi-du-3-recursion-giai-thua-file-app.js`](examples/17-vi-du-3-recursion-giai-thua-file-app.js)

### Ví dụ 4: Arguments object (file `app.js` trong `05_arguments-object/`)
> 📄 **Code ví dụ:** [`examples/18-vi-du-4-arguments-object-file-app-js.js`](examples/18-vi-du-4-arguments-object-file-app-js.js)

### Ví dụ 5: Default + Rest parameters (file `app.js` trong `06_function-parameters/`)
> 📄 **Code ví dụ:** [`examples/19-vi-du-5-default-rest-parameters-file-app.js`](examples/19-vi-du-5-default-rest-parameters-file-app.js)

### Ví dụ 6: Closure — biến đếm (file `app.js` trong `03_closure/`)
> 📄 **Code ví dụ:** [`examples/20-vi-du-6-closure-bien-em-file-app.js`](examples/20-vi-du-6-closure-bien-em-file-app.js)

### Ví dụ 7: IIFE — module private (file `app.js` trong `02_iife/`)
> 📄 **Code ví dụ:** [`examples/21-vi-du-7-iife-module-private-file-app.js`](examples/21-vi-du-7-iife-module-private-file-app.js)

### Ví dụ 8: Strict mode (file `app.js` trong `01_strict-mode/`)
> 📄 **Code ví dụ:** [`examples/22-vi-du-8-strict-mode-file-app-js.js`](examples/22-vi-du-8-strict-mode-file-app-js.js)

### Ví dụ 9: Non-blocking I/O concept (file `04_non-blocking-io/` README)
> 📄 **Code ví dụ:** [`examples/23-vi-du-9-non-blocking-i-o-concept.js`](examples/23-vi-du-9-non-blocking-i-o-concept.js)

### Ví dụ 10: Call stack trace (file `app.js` trong `05_function-stack/`)
> 📄 **Code ví dụ:** [`examples/24-vi-du-10-call-stack-trace-file-app.js`](examples/24-vi-du-10-call-stack-trace-file-app.js)

> **Tóm gọn 1 câu:** Từ callback đầu tiên đến call stack cuối — 10 ví dụ là 10 trạm trên lộ trình function hoàn chỉnh.

## 🔬 So sánh với alternatives

Mục này đặt ba cách khai báo hàm vào các tình huống cụ thể — đọc để chọn đúng kiểu hàm cho từng vai trò.

| Tình huống | Function Declaration | Arrow Function | Function Expression |
|---|---|---|---|
| Cần hoisting | ✅ Dùng | ❌ Không | ❌ Không |
| Cần `this` dynamic | ✅ Dùng | ❌ Không (lexical) | ✅ Dùng |
| Cần `arguments` object | ✅ Dùng | ❌ Không | ✅ Dùng |
| Callback ngắn gọn | ⚠️ Dài dòng | ✅ Perfect | ⚠️ Dài dòng |
| Constructor / prototype | ✅ Dùng | ❌ Không | ✅ Dùng |
| Method của object | ⚠️ Được | ❌ Mất `this` | ✅ Dùng |

> **Cách đọc bảng này:** mỗi dòng là một tình huống; cột tương ứng trả lời "kiểu hàm nào dùng được" — ✅ là chọn ngay được, ⚠️ là dùng được nhưng có điều kiện, ❌ là không nên. Đọc từng dòng ngang để ra quyết định nhanh.

## 📊 Performance & Best Practices

Mục này nói về tốc độ và thói quen viết tốt — đọc để chọn kiểu hàm hợp vai trò và không tự bẫy hiệu năng.

**Performance**:
- Function declaration slightly faster than expression (engine can optimize).
- Arrow function có overhead nhỏ do lexical binding nhưng negligible trong practice.
- Recursive function không có tail-call optimization trong JavaScript engines hiện tại (trừ Safari).
- Avoid deep recursion (>10k frames) — stack overflow risk.

**Best practices**:
- **Dùng arrow function** cho callback ngắn, event handler, array methods.
- **Dùng function declaration** cho named functions cần hoisting, object methods.
- **Dùng function expression** khi cần `this` dynamic và không muốn hoisting.
- **Always add base case** trong recursive functions.
- **Dùng rest parameter `...args`** thay `arguments` object — modern, array thực sự.
- **Dùng default parameters** thay `arg = arg || default` — xử lý đúng `0`, `""`, `false`.
- **Bật `"use strict"`** ở đầu mọi file mới.
- **Giữ hàm nhỏ** (<30 lines), một trách nhiệm — dễ test, dễ đọc.
- **Avoid callback hell** — dùng Promise/async-await thay thế.
- **Hiểu call stack** để debug stack overflow và tối ưu recursion.

> **Tóm gọn 1 câu:** Arrow cho callback, declaration cho method/constructor, hàm nhỏ một trách nhiệm — ba nguyên tắc này giữ cho codebase sạch và dễ test.

## 🔗 Liên kết chéo

- Callbacks chi tiết: `09_functions/01_parameters-and-arrow/01_callbacks/` — tự viết lại forEach/filter/map.
- Built-in functions: `09_functions/01_parameters-and-arrow/02_builtin-functions/` — alert, setTimeout, setInterval.
- Arrow functions: `09_functions/01_parameters-and-arrow/03_arrow-functions/` — cú pháp, `this`, implicit return.
- Recursion: `09_functions/01_parameters-and-arrow/04_recursion/` — factorial, Fibonacci, flatten.
- Arguments object: `09_functions/01_parameters-and-arrow/05_arguments-object/` — array-like arguments, rest parameter.
- Function parameters: `09_functions/01_parameters-and-arrow/06_function-parameters/` — default, rest params.
- Strict mode: `09_functions/02_scope-closure-strict-mode/01_strict-mode/` — "use strict" rules.
- IIFE: `09_functions/02_scope-closure-strict-mode/02_iife/` — immediate invocation, private scope.
- Closure: `09_functions/02_scope-closure-strict-mode/03_closure/` — closure pattern, memory leak.
- Non-blocking I/O: `09_functions/02_scope-closure-strict-mode/04_non-blocking-io/` — async concept theory.
- Call stack: `09_functions/02_scope-closure-strict-mode/05_function-stack/` — execution context, scope chain.
- Điều kiện: `06_control-flow/01_conditionals/5_condition/` — if/switch/ternary trong function body.
- Loop: `05_loops-and-iterations/01_loops/` — vòng lặp trong function.
- Operators: `08_expressions-and-operators/01_operators/` — toán tử trong function expression.
