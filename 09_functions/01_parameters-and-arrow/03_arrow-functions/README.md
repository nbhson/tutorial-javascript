# Arrow Functions (Hàm mũi tên) — Thực hành chi tiết — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

**Arrow function** là cú pháp viết hàm **ngắn gọn** với ký hiệu `=>`, ra đời từ **ES6 (ECMAScript 2015)**. Ví von: nếu function thường là thủ tục giấy tờ đầy đủ, thì arrow là bản viết tắt — bỏ bớt chữ, giữ nguyên việc, nhưng cũng bỏ luôn vài "quyền" (như `this` riêng). Có ba cách viết function cho cùng một việc (file `app.js`):

> 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

**Ba quy tắc viết ngắn của arrow** (file `app.js` demo đầy đủ):

| Trường hợp | Cú pháp | Ghi chú |
|---|---|---|
| Có thân `{}` | `(a, b) => { return a + b; }` | cần `return` như thường |
| Thân một biểu thức | `(a, b) => a + b` | **tự trả về** (implicit return) |
| Trả về object | `(a, b) => ({ a, b })` | phải bọc `()` vì `{}` bị hiểu là thân hàm |
| Một tham số | `log => console.log(log)` | có thể bỏ ngoặc `()` |
| Không tham số | `() => 42` | bắt buộc có `()` |

> **Cách đọc bảng này:** mỗi dòng là một trường hợp viết ngắn của arrow; cột **Cú pháp** cho thấy cách viết, cột **Ghi chú** trả lời "quy tắc gì áp dụng". Dòng trả về object đáng nhớ nhất — phải bọc `()`.

**Khu vực nguy hiểm** (được demo ở cuối `app.js`):

1. **Arrow không có `this` riêng** — `this` trong arrow chính là `this` ở nơi hàm được *định nghĩa* (lexical this). Nên với object method dùng arrow, `this` sẽ không phải object đó.
2. **Arrow không thể dùng làm constructor**: `new funcConstruct(1, 2)` với arrow → lỗi (`TypeError: funcConstruct is not a constructor`).
3. **Arrow không có `arguments`** riêng — kế thừa `arguments` của scope ngoài (xem `05_arguments-object`).

**Cơ chế `this` lexical**: arrow function không tự tạo `this` mới — nó **giữ nguyên `this` từ môi trường bao quanh** (where it's defined, not where it's called). Điều này khác biệt căn bản so với regular function có `this` dynamic (dựa vào cách gọi).

> **Tóm gọn 1 câu:** Arrow function là "bản viết tắt của function": ngắn gọn, tự return — nhưng không có `this`, `arguments` riêng và không làm constructor được.

## 📐 Cấu trúc / Cú pháp

Mục này demo cú pháp arrow từ cơ bản đến các tình huống nhạy cảm với `this` và `arguments` — đọc để nắm "bản viết tắt" và giới hạn của nó.

### Cú pháp cơ bản
> 📄 **Code ví dụ:** [`examples/02-cu-phap-co-ban.js`](examples/02-cu-phap-co-ban.js)

### Arrow trong array methods
> 📄 **Code ví dụ:** [`examples/03-arrow-trong-array-methods.js`](examples/03-arrow-trong-array-methods.js)

### Arrow giữ this từ outer scope
> 📄 **Code ví dụ:** [`examples/04-arrow-giu-this-tu-outer-scope.js`](examples/04-arrow-giu-this-tu-outer-scope.js)

### Arrow không có arguments
> 📄 **Code ví dụ:** [`examples/05-arrow-khong-co-arguments.js`](examples/05-arrow-khong-co-arguments.js)

> **Tóm gọn 1 câu:** Arrow là "hàm không ký hợp đồng riêng": mượn `this` của nơi sinh ra, không có `arguments`, và không nhận `new`.

## ✅ Điểm mạnh

Mục này tóm lại vì sao arrow trở thành chuẩn viết hiện đại — gọn, tự return, và "ổn định" về `this`.

1. **Ngắn gọn** — đặc biệt với callback `value => value * 2` — code sạch, ít characters hơn nhiều so với `function(value) { return value * 2; }`.
2. **Implicit return** — viết tỉnh bất kỳ biểu thức nào là hàm trả về luôn — không cần `return` keyword.
3. **`this` tĩnh (lexical)** — rất tiện khi làm việc với event handler, timer, promise: không lo bị đổi `this` như function thường.
4. **Bọc `({...})` để trả object gọn và đẹp** — phù hợp kiểu "functional" với array methods.
5. **Không ghi từ khóa `function`** — code sạch hơn, giảm boilerplate.
6. **Là chuẩn viết hiện đại** trong phần lớn dự án JS/React/Vue — codebase hiện đại đều dùng arrow.
7. **Perfect cho one-liner callbacks** — `arr.map(x => x.id)` đọc như ngôn ngữ tự nhiên.
8. **Arrow property trong object literal** — ngắn gọn cho utility functions (nhưng lưu ý `this` limitation).
9. **Default parameters work** với arrow — `const add = (a = 0, b = 0) => a + b;`.
10. **Rest parameters work** — `const sum = (...nums) => nums.reduce((a, b) => a + b, 0);`.

> **Tóm gọn 1 câu:** Arrow "đốt cháy giai đoạn" ở callback ngắn: một mũi tên là đủ — gọn chữ, tự return, `this` không đổi.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" của arrow — đọc để biết arrow không thay thế được function thường ở những vai trò nào.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|---|---|---|
| 1 | Không có `this`, `arguments`, `new.target` riêng | `this` trỏ về outer scope; không phù hợp làm method, constructor, hoặc khi cần dynamic `this` | Dùng function thường cho method/constructor — [📄 `06-...che.js`](examples/06-bay-thuong-gap-han-che.js) |
| 2 | Implicit return gây nhầm lẫn | Muốn trả object mà quên `()` → lỗi `SyntaxError` | Luôn bọc object trong `()`: `() => ({ key: value })` — [📄 `07-...che.js`](examples/07-bay-thuong-gap-han-che.js) |
| 3 | Không hoisted như function declaration | Dùng arrow trước khi khai báo → lỗi | Khai báo arrow trước khi gọi — [📄 `08-...che.js`](examples/08-bay-thuong-gap-han-che.js) |
| 4 | Không dùng được với `new` | `new arrowFn()` → `TypeError: not a constructor` | Dùng function declaration hoặc class — [📄 `09-...che.js`](examples/09-bay-thuong-gap-han-che.js) |
| 5 | Không dùng làm method trong object literal nếu cần `this` | `this` không trỏ về object chứa nó | Dùng method shorthand của object — [📄 `10-...che.js`](examples/10-bay-thuong-gap-han-che.js) |
| 6 | Arrow trong object property | `this` trỏ outer scope — `undefined` (strict) hoặc `window` (non-strict) | Tránh hoặc `.bind(this)` — [📄 `11-...che.js`](examples/11-bay-thuong-gap-han-che.js) |
| 7 | Khó debug stack trace | Arrow không có tên trong stack (trừ khi gán cho variable có tên) | Gán cho biến có tên hoặc dùng named function — [📄 `12-...che.js`](examples/12-bay-thuong-gap-han-che.js) |
| 8 | Không thể dùng `yield` | Arrow không thể là generator function | Dùng `function*` generator thường |

> **Tóm gọn 1 câu:** Arrow "được một thứ, mất nhiều thứ": mất `this` riêng, `arguments`, `new`, hoisting và generator — dùng nhầm vai trò là lỗi ngay.

## 💡 Khi nào dùng

Mục này là thực đơn tình huống — arrow tỏa sáng ở callback, và "chết tại trận" ở method cần `this`.

1. **Callback ngắn**: `arr.map(x => x * 2)`, `arr.filter(c => c.price > 100)` — gọn, rõ ràng.
2. **Truyền hàm cho `setTimeout`**, event listener, promise chain — giữ `this` từ outer scope.
3. **Hàm tiện ích không cần thay đổi `this`** — pure function, utility helpers.
4. **Viết hàm một biểu thức** để tăng tính biểu cảm — functional style.
5. **React props handlers**: `onClick={(e) => handleClick(e)}` — giữ context.
6. **Array method callbacks** — `map`, `filter`, `reduce`, `sort` đều perfect với arrow.
7. **IIFE arrow** — ``(a, b) => a + b ``(1, 2)`` — immediate invoke ngắn gọn.
8. **Default/REST parameters** — arrow support đầy đủ như regular function.

> **Tóm gọn 1 câu:** Callback ngắn, giữ `this` outer scope, one-liner functional — ba tình huống này arrow là "vua"; method object và constructor thì nhường lại cho function thường.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này gồm 10 ví dụ xếp từ cơ bản đến nâng cao — đọc code theo thứ tự là thấy được lộ trình từ cú pháp đến curry và IIFE.

| # | Ví dụ | Nội dung | Code |
|---|---|---|---|
| 1 | Ba cách viết hàm (file `app.js`) | Function expression, named function và arrow function cho cùng một việc | [📄 `13-...file.js`](examples/13-vi-du-1-ba-cach-viet-ham-file.js) |
| 2 | Implicit return (file `app.js`) | Arrow tự trả về biểu thức không cần từ khóa `return` | [📄 `14-...js.js`](examples/14-vi-du-2-implicit-return-file-app-js.js) |
| 3 | Arrow trong array methods | Callback arrow cho `map`, `filter`, `reduce` | [📄 `15-...methods.js`](examples/15-vi-du-3-arrow-trong-array-methods.js) |
| 4 | this trong arrow — lexical binding (file `app.js`) | `this` trong arrow giữ nguyên từ outer scope nơi hàm được định nghĩa | [📄 `16-...binding.js`](examples/16-vi-du-4-this-trong-arrow-lexical-binding.js) |
| 5 | Arrow không dùng được làm constructor | `new` với arrow function gây `TypeError` | [📄 `17-...lam.js`](examples/17-vi-du-5-arrow-khong-dung-uoc-lam.js) |
| 6 | Object return với () — trick quan trọng | Phải bọc object trong `()` khi implicit return | [📄 `18-...quan.js`](examples/18-vi-du-6-object-return-voi-trick-quan.js) |
| 7 | this trong object method — so sánh | So sánh `this` của method thường vs arrow property | [📄 `19-...so.js`](examples/19-vi-du-7-this-trong-object-method-so.js) |
| 8 | Arrow với default + rest parameters | Arrow hỗ trợ tham số mặc định và rest đầy đủ | [📄 `20-...parameters.js`](examples/20-vi-du-8-arrow-voi-default-rest-parameters.js) |
| 9 | Curry với arrow function | Curry hóa hàm bằng arrow function lồng nhau | [📄 `21-...function.js`](examples/21-vi-du-9-curry-voi-arrow-function.js) |
| 10 | IIFE với arrow | Immediately-invoked arrow function `(a, b) => a + b` | [📄 `22-...arrow.js`](examples/22-vi-du-10-iife-voi-arrow.js) |

> **Tóm gọn 1 câu:** Từ ba cách viết hàm đến IIFE arrow — mỗi ví dụ là một nấc thang trên đường "định hình" arrow function.

## 🔬 So sánh với alternatives

Mục này đặt arrow cạnh regular function theo từng tính năng — đọc để biết chính xác "arrow có gì và không có gì".

| Tính năng | Arrow Function | Regular Function |
|---|---|---|
| `this` binding | Lexical (from definition) | Dynamic (from call) |
| `arguments` object | ❌ Không có | ✅ Có |
| Can be constructor | ❌ Không | ✅ Có |
| Hoisting | ❌ Không | ✅ Có (declaration only) |
| Syntax | Ngắn gọn | Dài dòng hơn |
| Implicit return | ✅ Có | ❌ Không |
| Generator support | ❌ Không | ✅ Có |
| Use in object method | ⚠️ Limitations | ✅ Full support |

> **Cách đọc bảng này:** mỗi dòng là một tính năng so sánh hai kiểu hàm; dấu ✅ là có, ❌ là không, ⚠️ là "có nhưng với điều kiện". Dòng `this` binding là khác biệt gốc tạo ra mọi dòng khác.

## 📊 Performance & Best Practices

Mục này nói về tốc độ và thói quen viết tốt — đọc để chọn đúng kiểu hàm cho từng vai trò.

**Performance**:
- Arrow function có overhead nhỏ do lexical `this` binding — thường <5% so với regular function.
- Không đáng kể trong hầu hết applications — ưu tiên readability.
- V8 JIT optimize cả hai loại similarly sau warm-up.

**Best practices**:
- **Dùng arrow cho callback** — `map`, `filter`, `forEach`, event handlers.
- **Dùng regular function** cho object methods cần `this`, constructors, prototype methods.
- **Luôn bọc object trong `()`** khi implicit return object: `() => ({ key: value })`.
- **Dùng `()` even cho single param** khi có type annotation (TypeScript) hoặc clarity.
- **Tránh arrow trong object property** nếu cần `this` trỏ object — dùng method shorthand.
- **Arrow trong class field** (React component) — giữ `this` của instance: ` handleClick = () => {}`.
- **Named arrow function** cho debug-friendly stack traces: `const fn = function name() {}` hoặc named export.
- **Không dùng arrow làm Promise executor** nếu cần `this` — regular function hoặc bind.
- **Arrow trong reduce accumulator** — `(acc, val) => acc + val` — chuẩn functional pattern.
- **Test arrow vs regular** — nếu `this` behavior sai, switch sang regular function.

**Quy tắc "3 nên — 3 không"**:
- ✅ Nên dùng arrow cho array methods và callbacks.
- ✅ Nên bọc object trong `()` khi implicit return.
- ✅ Nên dùng arrow trong class fields để giữ `this`.
- ❌ Không nên dùng arrow làm object method nếu cần `this`.
- ❌ Không nên dùng arrow làm constructor (`new`).
- ❌ Không nên dùng arrow khi cần `arguments` object.

> **Tóm gọn 1 câu:** Arrow cho callback, regular function cho method/constructor — chọn sai kiểu hàm là lỗi `this` đầu tiên bạn gặp.

## 🔗 Liên kết chéo

- Callbacks: `09_functions/01_parameters-and-arrow/01_callbacks/` — arrow trong callback pattern.
- Arguments object: `09_functions/01_parameters-and-arrow/05_arguments-object/` — arrow không có arguments.
- Function parameters: `09_functions/01_parameters-and-arrow/06_function-parameters/` — default + rest trong arrow.
- Recursion: `09_functions/01_parameters-and-arrow/04_recursion/` — recursive arrow (cần named function).
- IIFE: `09_functions/02_scope-closure-strict-mode/02_iife/` — arrow IIFE pattern.
- Closure: `09_functions/02_scope-closure-strict-mode/03_closure/` — arrow trong closure.
- Strict mode: `09_functions/02_scope-closure-strict-mode/01_strict-mode/` — strict mode + arrow.
- Builtin functions: `09_functions/01_parameters-and-arrow/02_builtin-functions/` — arrow trong setTimeout.
- Operators: `08_expressions-and-operators/01_operators/5_toan-tu-logical.js` — arrow với logical operators.
