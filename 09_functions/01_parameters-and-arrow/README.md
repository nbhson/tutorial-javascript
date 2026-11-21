# Hàm — Tham số và Arrow (Parameters & Arrow) — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Nhóm này bao gồm **cách tạo hàm và truyền dữ liệu vào hàm** trong JavaScript. Sáu thư mục con lần lượt giải quyết các khía cạnh từ cơ bản đến nâng cao:

| Thư mục | Nội dung | File chính |
|---|---|---|
| `01_callbacks/` | Callback — truyền hàm làm đối số; tự tái tạo `forEach`, `filter`, `some`, `every`, `map` | 6 file JS |
| `02_builtin-functions/` | Các hàm built-in có sẵn: `alert`, `confirm`, `prompt`, `setTimeout`, `setInterval`... | `app.js` |
| `03_arrow-functions/` | Cú pháp arrow `() => {}` và sự khác biệt so với hàm thường (`this`, return ngầm) | `app.js` + `index.html` |
| `04_recursion/` | Đệ quy — hàm gọi chính nó: giai thừa, Fibonacci | `app.js` + `index.html` |
| `05_arguments-object/` | Đối tượng `arguments` array-like ẩn trong hàm thường, dùng rest `...args` thay thế | `app.js` + `index.html` |
| `06_function-parameters/` | Khái niệm tham số/tham đối, default value, rest parameter | `app.js` + `index.html` |

> **Cách đọc bảng này:** mỗi dòng là một thư mục con của nhóm; cột **Nội dung** cho biết thư mục đó dạy gì, cột **File chính** cho biết mở đâu để chạy thử. Đọc từ trên xuống là đi đúng thứ tự từ dễ đến khó.

**Hai kiến thức đáng chú ý nhất**:

1. **Params vs Arguments**: *tham số* (parameter) là biến trong khai báo hàm; *tham đối* (argument) là giá trị thực sự truyền khi gọi.
   > 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

2. **Function declaration vs expression vs arrow**: cách thứ nhất được hoisted (dùng được trước khai báo), hai cách còn lại không.
   > 📄 **Code ví dụ:** [`examples/02-khai-niem-cot-loi.js`](examples/02-khai-niem-cot-loi.js)

> **Tóm gọn 1 câu:** Nhóm này dạy "tạo hàm và cho hàm ăn": callback là truyền hành vi, arrow là cách viết gọn, còn lại là các kỹ thuật nhận dữ liệu vào hàm.

## 📐 Cấu trúc / Cú pháp

Mục này dẫn đường tới code mẫu của từng chủ đề — coi như mục lục: cần học phần nào thì mở đúng file ví dụ của phần đó.

### Callback
> 📄 **Code ví dụ:** [`examples/03-callback.js`](examples/03-callback.js)

### Arrow Function
> 📄 **Code ví dụ:** [`examples/04-arrow-function.js`](examples/04-arrow-function.js)

### Recursion
> 📄 **Code ví dụ:** [`examples/05-recursion.js`](examples/05-recursion.js)

### Arguments Object
> 📄 **Code ví dụ:** [`examples/06-arguments-object.js`](examples/06-arguments-object.js)

### Default + Rest Parameters
> 📄 **Code ví dụ:** [`examples/07-default-rest-parameters.js`](examples/07-default-rest-parameters.js)

> **Tóm gọn 1 câu:** Năm chủ đề, năm "ngăn kéo": callback, arrow, đệ quy, arguments, default/rest — mỗi ngăn một kỹ năng tạo và nuôi hàm.

## ✅ Điểm mạnh

Mục này tóm lại vì sao lộ trình sáu thư mục này dễ học — sắp xếp từ dễ đến khó, mỗi phần đều có code chạy được ngay.

1. **Sắp xếp logic từ dễ đến khó**: callback → built-in → arrow → đệ quy → arguments → params — học từng bước, không bị quá tải.
2. **Các file bài tập tự viết lại phương thức mảng** (`forEach2`, `filter2`...) giúp hiểu cơ chế sâu, không chỉ dùng "thuộc lòng".
3. **Có cả lý thuyết nhẹ** (arguments object) lẫn thực hành (6 file callback) — cân bằng giữa hiểu và làm.
4. **Đa số thư mục con có `app.js` + `index.html`** để chạy ngay trong browser hoặc Node.js.
5. **Bao gồm cả cách viết gọn của arrow** và cách thoát khỏi giới hạn của nó (rest, return object dùng `()`).
6. **Default parameter** loại bỏ hàng trăm dòng kiểu `age = age || 18` thủ công.
7. **Rest parameter `...args`** thay thế `arguments` object — là mảng thật, có `map`, `filter`.
8. **Callback pattern** là nền tảng của event handling, async code, và functional programming.
9. **Recursion giải quyết bài toán phân cấp** tự nhiên hơn loop — tree traversal, flatten, factorial.
10. **Built-in functions** (`setTimeout`, `setInterval`) mở rộng khả năng của JS ra khỏi synchronous execution.
11. **Arrow function implicit return** — code cực kỳ gọn cho transformations: `arr.map(x => x * 2)`.
12. **Mỗi file chạy độc lập** — `node <file>.js` kiểm tra kết quả ngay lập tức.

> **Tóm gọn 1 câu:** Lộ trình này giống học bơi từng độ sâu: bắt đầu từ callback, kết thúc ở đệ quy — không nhảy sông mà biết bơi từ từ.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" chung của cả nhóm — đọc để biết bẫy nào thuộc về arrow, bẫy nào thuộc về đệ quy hay built-in.

1. **Arrow function không có `arguments`, không làm constructor**, và `this` trong arrow là `this` của nơi định nghĩa (không phải nơi gọi).
   > 📄 **Code ví dụ:** [`examples/08-bay-thuong-gap-han-che.js`](examples/08-bay-thuong-gap-han-che.js)

2. **`arguments` chỉ là array-like**: không có `map`, `filter`... muốn dùng phải `Array.from(arguments)` hoặc chuyển sang rest.
   > 📄 **Code ví dụ:** [`examples/09-bay-thuong-gap-han-che.js`](examples/09-bay-thuong-gap-han-che.js)

3. **Đệ quy phải có base case** — nếu không sẽ `Maximum call stack size exceeded`.
   > 📄 **Code ví dụ:** [`examples/10-bay-thuong-gap-han-che.js`](examples/10-bay-thuong-gap-han-che.js)

4. **Các hàm built-in như `alert`, `confirm`, `prompt` chỉ dùng được trong trình duyệt** — không chạy được trong Node.js thuần.
   > 📄 **Code ví dụ:** [`examples/11-bay-thuong-gap-han-che.js`](examples/11-bay-thuong-gap-han-che.js)

5. **`eval` được nhắc như hàm built-in nhưng hiện "tránh dùng"** — độc hại (code injection) và chậm (không được JIT optimize).
   > 📄 **Code ví dụ:** [`examples/12-bay-thuong-gap-han-che.js`](examples/12-bay-thuong-gap-han-che.js)

6. **Default parameter_EVALUATED mỗi lần gọi** — tránh dùng mutable default (object/array).
   > 📄 **Code ví dụ:** [`examples/13-bay-thuong-gap-han-che.js`](examples/13-bay-thuong-gap-han-che.js)

7. **Rest parameter phải đứng cuối** — `function f(a, ...rest, b)` là SyntaxError.
8. **Arrow function không thể dùng `new`** — `new (() => {})()` throw TypeError.

> **Tóm gọn 1 câu:** Ba "pháp danh" thường gặp: arrow không có `this`/`arguments` riêng, đệ quy thiếu base case là nổ stack, và `eval` là cửa nhà xí — đừng đi vào.

## 💡 Khi nào dùng

Mục này là thực đơn tình huống — truyền hành vi, hẹn giờ, viết callback gọn hay duyệt cấu trúc phân cấp đều nằm ở đây.

1. **Truyền hành vi cho hàm khác** (callback) — xử lý sự kiện, xử lý danh sách, async completion.
2. **Dùng hàm có sẵn của trình duyệt** cho UI thông báo, hẹn giờ — `alert`, `setTimeout`, `setInterval`.
3. **Viết arrow cho callback ngắn gọn** — tránh mất `this` ở ngoài: `arr.map(x => x * 2)`.
4. **Đệ quy** cho bài toán chia nhỏ lặp lại: thư mục, cây DOM, giai thừa, Fibonacci.
5. **Khai báo tham số mặc định** khi giá trị có thể không truyền vào — `function open(size = 10)`.
6. **Gom thừa số vào `...rest`** khi số lượng đối số không xác định — `function sum(...nums)`.
7. **Dùng `arguments`** trong code legacy hoặc khi cần truy xuất tất cả đối số theo index.
8. **Arrow implicit return** khi hàm chỉ có một biểu thức — code gọn, functional style.

> **Tóm gọn 1 câu:** Mỗi tình huống "cho hàm làm việc" đều có đúng một thư mục trong nhóm này chịu trách nhiệm — tra bảng là ra.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này gồm 10 ví dụ xếp từ cơ bản đến nâng cao — đọc code theo thứ tự là ôn lại toàn bộ nhóm bằng thực hành.

### Ví dụ 1: Callback cơ bản (file `1_call-back.js`)
> 📄 **Code ví dụ:** [`examples/14-vi-du-1-callback-co-ban-file-1.js`](examples/14-vi-du-1-callback-co-ban-file-1.js)

### Ví dụ 2: Arrow function + map (file `app.js` trong `03_arrow-functions/`)
> 📄 **Code ví dụ:** [`examples/15-vi-du-2-arrow-function-map-file-app.js`](examples/15-vi-du-2-arrow-function-map-file-app.js)

### Ví dụ 3: Default + Rest parameters (file `app.js` trong `06_function-parameters/`)
> 📄 **Code ví dụ:** [`examples/16-vi-du-3-default-rest-parameters-file-app.js`](examples/16-vi-du-3-default-rest-parameters-file-app.js)

### Ví dụ 4: Recursion — factorial (file `app.js` trong `04_recursion/`)
> 📄 **Code ví dụ:** [`examples/17-vi-du-4-recursion-factorial-file-app-js.js`](examples/17-vi-du-4-recursion-factorial-file-app-js.js)

### Ví dụ 5: Arguments object (file `app.js` trong `05_arguments-object/`)
> 📄 **Code ví dụ:** [`examples/18-vi-du-5-arguments-object-file-app-js.js`](examples/18-vi-du-5-arguments-object-file-app-js.js)

### Ví dụ 6: Self-reproduce array methods — forEach2 (file `2_foreach.js`)
> 📄 **Code ví dụ:** [`examples/19-vi-du-6-self-reproduce-array-methods-foreach2.js`](examples/19-vi-du-6-self-reproduce-array-methods-foreach2.js)

### Ví dụ 7: Tự viết map2 (file `6_map.js`)
> 📄 **Code ví dụ:** [`examples/20-vi-du-7-tu-viet-map2-file-6.js`](examples/20-vi-du-7-tu-viet-map2-file-6.js)

### Ví dụ 8: Builtin functions — setTimeout (file `app.js` trong `02_builtin-functions/`)
> 📄 **Code ví dụ:** [`examples/21-vi-du-8-builtin-functions-settimeout-file-app.js`](examples/21-vi-du-8-builtin-functions-settimeout-file-app.js)

### Ví dụ 9: Arrow function trong object method — this behavior
> 📄 **Code ví dụ:** [`examples/22-vi-du-9-arrow-function-trong-object-method.js`](examples/22-vi-du-9-arrow-function-trong-object-method.js)

### Ví dụ 10: Arguments vs Rest — so sánh
> 📄 **Code ví dụ:** [`examples/23-vi-du-10-arguments-vs-rest-so-sanh.js`](examples/23-vi-du-10-arguments-vs-rest-so-sanh.js)

> **Tóm gọn 1 câu:** 10 ví dụ như 10 trạm dừng trên lộ trình sáu thư mục — đi hết là có trong tay trọn bộ kỹ năng tạo hàm.

## 🔬 So sánh với alternatives

Mục này đặt ba cách tạo hàm cạnh nhau theo từng tính năng — đọc để biết khi nào chọn declaration, khi nào chọn arrow.

| Tính năng | Function Declaration | Arrow Function | Function Expression |
|---|---|---|---|
| Hoisting | ✅ | ❌ | ❌ |
| `this` dynamic | ✅ | ❌ (lexical) | ✅ |
| `arguments` object | ✅ | ❌ | ✅ |
| Constructor (`new`) | ✅ | ❌ | ✅ |
| Method shorthand | ✅ (`fn() {}`) | ❌ | ✅ |
| Implicit return | ❌ | ✅ | ❌ |
| Concise syntax | ⚠️ | ✅ | ⚠️ |

> **Cách đọc bảng này:** mỗi dòng là một tính năng; dấu ✅ nghĩa là cách tạo hàm đó có tính năng, ❌ là không có, ⚠️ là "có nhưng với điều kiện". So cột ngang theo từng dòng để chọn đúng kiểu hàm.

## 📊 Performance & Best Practices

Mục này nói về tốc độ và thói quen viết tốt — đọc để chọn đúng kiểu hàm cho từng vai trò (callback, method, constructor).

**Performance**:
- Function declaration slightly faster (engine can hoist and optimize).
- Arrow function has minimal overhead — negligible in practice.
- Recursion without memoization: O(2^n) for naive Fibonacci — use iterative or memoized version.
- Rest parameter slightly faster than `arguments` object access (real array vs array-like).

**Best practices**:
- **Dùng arrow function** cho callback ngắn, array methods, event handlers.
- **Dùng function declaration** cho named functions, object methods, constructors.
- **Luôn có base case** trong recursive functions — test với input nhỏ trước.
- **Dùng rest parameter `...args`** thay `arguments` — modern, real array.
- **Default parameter với immutable values** — tránh object/array default.
- **Arrow implicit return** chỉ cho 1 expression — nhiều câu lệnh dùng `{}` + `return`.
- **Object return trong arrow** cần `()`: `() => ({ key: value })`.
- **Kiểm tra `typeof param === "function"`** trước khi gọi callback — prevent TypeError.
- **Built-in functions** (`alert`, `prompt`) chỉ dùng trong browser — không dùng trong Node.js.
- **Avoid `eval()`** — security risk, performance penalty.

> **Tóm gọn 1 câu:** Arrow cho callback, declaration cho method/constructor, rest thay arguments — ba quy tắc này là kim chỉ nam của cả nhóm.

## 🔗 Liên kết chéo

- Callbacks chi tiết: `09_functions/01_parameters-and-arrow/01_callbacks/` — tự viết forEach/filter/map.
- Arrow functions chi tiết: `09_functions/01_parameters-and-arrow/03_arrow-functions/` — this, implicit return.
- Recursion chi tiết: `09_functions/01_parameters-and-arrow/04_recursion/` — factorial, Fibonacci.
- Arguments object: `09_functions/01_parameters-and-arrow/05_arguments-object/` — arguments vs rest.
- Function parameters: `09_functions/01_parameters-and-arrow/06_function-parameters/` — default, rest deep dive.
- Scope & Closure: `09_functions/02_scope-closure-strict-mode/` — closure, IIFE, strict mode.
- Operators: `08_expressions-and-operators/01_operators/` — toán tử trong function expressions.
- Loops: `05_loops-and-iterations/01_loops/` — loop trong function body.
