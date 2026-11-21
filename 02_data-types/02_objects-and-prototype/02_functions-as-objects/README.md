# Functions as Objects (Hàm cũng là object) — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Ở JavaScript, **hàm về bản chất cũng là một object đặc biệt** — bạn có thể "gọi" nó như hàm, nhưng nó vẫn mang đầy đủ đặc tính của object: có property, phương thức, có thể gán vào biến, truyền vào hàm khác. Hãy hình dung hàm như một viên đạn có gắn tem: thân là logic để "bắn" (gọi), nhưng bên hông viên đạn còn dán sẵn nhãn (`name`), số liệu (`length`) — đều là property. Vì vậy JS có **first-class functions** (xem `00_introduction/01_what-is-javascript/01_first-class-function`).

> **Tóm gọn 1 câu:** Hàm trong JS = object + khả năng "bấm nút gọi" — ngoài việc chạy, nó còn được gán, truyền, gắn property như mọi object khác.

### Cơ chế hoạt động trong JavaScript engine

Mục này lật "tấm nắp máy" xem bên trong engine tạo ra gì khi bạn viết một hàm — hiểu được 5 chi tiết dưới đây sẽ giúp các bài về closure, `this` sau này đỡ bí ẩn.

Khi tạo một function, engine tạo một **Function object** trên heap với:
1. **Internal slot `[[Call]]`** — đánh dấu object là callable (có thể gọi `()`).
2. **`prototype` property** — object chứa method sẽ chia sẻ cho instances qua `new`.
3. **`[[Environment]]`** — reference đến lexical scope nơi function được tạo (nền tảng của **closure**).
4. **`name` property** — tên hàm (từ function name hoặc variable name khi assign).
5. **`length` property** — số lượng formal parameters.

> 📄 **Code ví dụ:** [`examples/01-co-che-hoat-ong-trong-javascript-engine.js`](examples/01-co-che-hoat-ong-trong-javascript-engine.js)

### 3 cách tạo hàm

Ba "lối vào" cho cùng một đích: declaration, expression và constructor — mỗi lối có tính chất hoisting và `this` khác nhau, code ví dụ sẽ cho thấy.

> 📄 **Code ví dụ:** [`examples/02-3-cach-tao-ham.js`](examples/02-3-cach-tao-ham.js)

### Truyền tham số — Function có `arguments` object

Hàm nhận được nhiều hơn số tham số bạn khai báo? Đúng vậy — `arguments` là "cái túi" chứa toàn bộ những gì người gọi nhét vào, khai báo thiếu bao nhiêu cũng không mất.

Bên trong một function (không phải arrow), `arguments` là một **array-like object** chứa tất cả đối số đã truyền:

> 📄 **Code ví dụ:** [`examples/03-truyen-tham-so-function-co-arguments-object.js`](examples/03-truyen-tham-so-function-co-arguments-object.js)

> **Lưu ý:** `arguments` **chỉ tồn tại trong regular function**. Arrow function **không có `arguments`** — dùng rest parameter `(...args)` thay thế.

### Return — mặc định là `undefined`

Nếu hàm không có `return`, kết quả trả về mặc định là **`undefined`**.

> 📄 **Code ví dụ:** [`examples/04-return-mac-inh-la-undefined.js`](examples/04-return-mac-inh-la-undefined.js)

### Các dạng hàm trong object

> 📄 **Code ví dụ:** [`examples/05-cac-dang-ham-trong-object.js`](examples/05-cac-dang-ham-trong-object.js)

## 📐 Cấu trúc nhóm

```
02_data-types/02_objects-and-prototype/02_functions-as-objects/
├── README.md                 ← bài này
├── 1_app.js                  ← function cơ bản, arguments, return undefined
└── 2_Cac-loai-function.js    ← declaration, expression, anonymous, method
```

## ✅ Điểm mạnh — Tại sao hàm là object

Mục này điểm danh 7 lợi ích đạt được khi coi hàm như object — từ hoisting cho đến higher-order function.

| # | Điểm mạnh | Lý do |
|---|-----------|-------|
| 1 | **Hoisting cho function declaration** | Gọi trước khi định nghĩa — tổ chức code linh hoạt hơn |
| 2 | **Function có property/method** | `name`, `length`, `call()`, `apply()`, `bind()` — introspection hữu ích |
| 3 | **First-class citizen** | Gán, truyền, trả về — nền tảng functional programming |
| 4 | **Closure** | Function giữ reference đến lexical scope — state persistence |
| 5 | **Higher-order functions** | `map(fn)`, `filter(fn)`, `reduce(fn)` — nhận/return function |
| 6 | **Method shorthand (ES6)** | `{ greet() {} }` — clean syntax, cùng behavior |
| 7 | **Named function expressions** | `const fn = function name() {}` — tên function cho stack trace |

> **Cách đọc bảng này:** mỗi dòng là một "siêu năng lực" của hàm trong JS; nếu mới học, chỉ cần nhớ dòng 1 (hoisting) và dòng 3 (first-class) trước — 5 dòng còn lại sẽ "bật đèn" khi bạn gặp chúng trong code thật.

> **Tóm gọn 1 câu:** Coi hàm là object thì JS mở khoá cả một thành phố: truyền hàm, trả hàm, gắn property — nền tảng của mọi code hiện đại.

## ⚠️ Bẫy thường gặp & Hạn chế

Trước khi hào hứng dùng, đọc qua 7 bẫy kinh điển — hầu hết đều xoay quanh hoisting, `arguments` và `this`.

| # | Bẫy | Ví dụ | Cách tránh |
|---|-----|-------|-----------|
| 1 | **Declaration hoisted, expression NOT** | `foo(); const foo = () => {};` → ReferenceError | Dùng `function` keyword cho hoisted functions |
| 2 | **Arrow function không có `arguments`** | `const f = () => arguments` → ReferenceError | Dùng rest params `(...args)` trong arrow |
| 3 | **Không có `return` → `undefined`** | `function f(){ "hello"; }` → `undefined` — thiếu `return` keyword | Luôn kiểm tra return statement |
| 4 | **`this` different between function types** | Arrow: lexical `this`; function: dynamic `this` | Hiểu `this` binding rules |
| 5 | **`typeof fn === "function"` special case** | `typeof` trả "function", không "object" | `instanceof Function` để kiểm tra callable |
| 6 | **Named function expression name leak** | `var f = function foo(){};` → `foo` accessible only inside function | Not a bug, but can confuse |
| 7 | **Function `length` excludes rest/default** | `function f(a, b=1, ...rest){}` → `f.length === 1` | Remember: only up to first non-simple param |

> **Cách đọc bảng này:** cột Bẫy nêu hiện tượng, cột Ví dụ là code "dính đòn", cột Cách tránh là "thuốc" — nên thử gõ từng ví dụ vào console một lần cho nhớ lâu.

> **Tóm gọn 1 câu:** Bẫy lớn nhất của hàm JS là "đoán sai cái nòng": declaration được nâng lên còn arrow thì không, và `this` mỗi loại hàm neo ở chỗ khác nhau.

## 💡 Khi nào dùng — Tình huống thực tế

6 tình huống dưới đây là những chỗ kiến thức "hàm cũng là object" trả tiền thật — callback, IIFE, factory function đều đứng trên nền tảng này.

1. **Tổ chức code có mục** — function declaration hoisted, utility functions đặt dưới, logic chính ở trên.
2. **Callback pattern** — `setTimeout(fn, ms)`, `addEventListener(event, handler)`, `arr.map(transform)`.
3. **Function là object** — dùng `fn.name`, `fn.length` cho debugging, library introspection.
4. **Method shorthand** — `const api = { getUser() {}, setUser() {} }` — clean API objects.
5. **IIFE pattern** — `(function() { /* private scope */ })()` — encapsulation.
6. **Factory functions** — `function createValidator(rules) { return (value) => {...} }` — returns configured function.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

6 ví dụ, mỗi cái minh họa đúng một mục lý thuyết phía trên — nên chạy song song: đọc mục nào, chạy ví dụ đó.

### Ví dụ 1: Function declaration vs expression — hoisting difference

> 📄 **Code ví dụ:** [`examples/06-vi-du-1-function-declaration-vs-expression-hoisting.js`](examples/06-vi-du-1-function-declaration-vs-expression-hoisting.js)

### Ví dụ 2: Function properties — name, length

> 📄 **Code ví dụ:** [`examples/07-vi-du-2-function-properties-name-length.js`](examples/07-vi-du-2-function-properties-name-length.js)

### Ví dụ 3: `arguments` object — access all passed args

> 📄 **Code ví dụ:** [`examples/08-vi-du-3-arguments-object-access-all-passed.js`](examples/08-vi-du-3-arguments-object-access-all-passed.js)

### Ví dụ 4: Functions in objects — method patterns

> 📄 **Code ví dụ:** [`examples/09-vi-du-4-functions-in-objects-method-patterns.js`](examples/09-vi-du-4-functions-in-objects-method-patterns.js)

### Ví dụ 5: Higher-order function — function as parameter

> 📄 **Code ví dụ:** [`examples/10-vi-du-5-higher-order-function-function-as.js`](examples/10-vi-du-5-higher-order-function-function-as.js)

### Ví dụ 6: Function as object — adding properties dynamically

> 📄 **Code ví dụ:** [`examples/11-vi-du-6-function-as-object-adding-properties.js`](examples/11-vi-du-6-function-as-object-adding-properties.js)

## 🔬 So sánh với alternatives

Cùng "tạo được một hàm", nhưng 5 dạng hàm dưới đây hành xử khác nhau ra sao? Bảng này là bảng tra nhanh để chọn đúng dạng cho từng tình huống.

| Loại function | Hoisted? | Has `this`? | Has `arguments`? | Prototype? | Use when |
|--------------|----------|-------------|------------------|------------|----------|
| **Declaration** `function f() {}` | ✅ Yes | Dynamic | ✅ Yes | ✅ Yes | Utility functions, methods |
| **Expression** `var f = function() {}` | ❌ No | Dynamic | ✅ Yes | ✅ Yes | Assigned functions, conditional |
| **Arrow** `const f = () => {}` | ❌ No | Lexical | ❌ No | ❌ No | Callbacks, lexical `this`, concise |
| **Method shorthand** `{ f() {} }` | ❌ No | Dynamic | ✅ Yes | ❌ No | Object methods |
| **Constructor** `function F() {}` | ✅ Yes | New instance | ✅ Yes | ✅ Yes | Class pattern (with `new`) |

> **Cách đọc bảng này:** đọc theo hàng của dạng hàm bạn đang định dùng, đối chiếu 4 cột ✅/❌ ở giữa; dấu ✅/❌ trả lời đúng câu "hành vi này có xảy ra không?" — cột cuối là khuyến nghị dùng.

> **Tóm gọn 1 câu:** Declaration để hoisting, arrow để giữ `this` theo lexical, method shorthand để viết gọn — chọn dạng hàm cũng là chọn hành vi.

## 📊 Performance & Best Practices

Mục này tổng hợp 7 quy ước "viết hàm kiểu người giàu kinh nghiệm" — áp dụng được ngay vào code thường ngày.

- **Dùng function declaration** cho helper/utility functions — hoisting giúp tổ chức code tự nhiên.
- **Dùng arrow function** cho short callbacks và khi muốn lexical `this`.
- **Dùng rest parameter** `(...args)` thay `arguments` object — cleaner, real array.
- **Dùng ES6 method shorthand** cho object methods — concise syntax.
- **Tránh `arguments` trong arrow function** — không có `arguments`, sẽ ReferenceError.
- **Dùng `Array.from(arguments)`** nếu cần full Array methods trên arguments.
- **Method chaining** — return `this` từ mỗi method để tạo fluent API.

## 🔗 Liên kết chéo

- Xem thêm: `00_introduction/01_what-is-javascript/01_first-class-function/` — first-class function concept
- Xem thêm: `01_variables/02_hoisting/` — function hoisting chi tiết
- Xem thêm: `02_data-types/02_objects-and-prototype/01_object-basics/` — constructor function
- Xem thêm: `09_functions/01_parameters-and-arrow/03_arrow-functions/` — arrow function deep dive
- Xem thêm: `10_this-keyword/` — `this` binding trong regular function vs arrow
- Tài liệu: [MDN — Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions), [javascript.info/function-basics](https://javascript.info/function-basics)
