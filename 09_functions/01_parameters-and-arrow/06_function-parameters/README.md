# Tham số hàm (Function Parameters) — Thực hành chi tiết — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Đây là bài về **cách khai báo và truyền dữ liệu vào hàm** trong JavaScript. Hãy hình dung hàm như chiếc máy ép nước: parameter là "khe đặt nguyên liệu" trên máy, argument là "trái cây bạn thực sự thả vào". Bài có ba khái niệm quan trọng:

### 1. Parameters vs Arguments
- **Parameter (tham số)**: biến khai báo trong dấu `()` của hàm — `function greet(name, age)`.
- **Argument (tham đối)**: giá trị thực sự truyền vào khi gọi — `greet("A", 20)`.
- Nếu gọi thiếu, tham số nhận `undefined` (không lỗi như một số ngôn ngữ khác).

### 2. Default parameters (ES6)
Tham số có **giá trị mặc định** khi không truyền hoặc truyền `undefined`:

> 📄 **Code ví dụ:** [`examples/01-2-default-parameters-es6.js`](examples/01-2-default-parameters-es6.js)

### 3. Rest parameters (`...rest`)
Gom **các đối số còn lại** thành một **mảng thật**:

> 📄 **Code ví dụ:** [`examples/02-3-rest-parameters-rest.js`](examples/02-3-rest-parameters-rest.js)

File `app.js` demo tổng hợp cả ba + một hàm cộng ba số.

**Điểm then chốt**: default parameter chỉ áp dụng khi argument là `undefined` — **không áp dụng** cho `null`, `0`, `""`, `false`. Đây là khác biệt quan trọng so với pattern cũ `arg = arg || defaultValue`.

> **Tóm gọn 1 câu:** Parameter là "khe đặt nguyên liệu", argument là "trái cây thật" — default parameter chỉ thay khi khe trống (`undefined`), rest parameter thì gom phần thừa thành mảng thật.

## 📐 Cấu trúc / Cú pháp

Mục này demo ba kỹ thuật khai báo tham số: default, rest, và so sánh parameters vs arguments — đọc để nắm cú pháp chính xác của từng kiểu.

### Default Parameters
> 📄 **Code ví dụ:** [`examples/03-default-parameters.js`](examples/03-default-parameters.js)

### Rest Parameters
> 📄 **Code ví dụ:** [`examples/04-rest-parameters.js`](examples/04-rest-parameters.js)

### Parameters vs Arguments
> 📄 **Code ví dụ:** [`examples/05-parameters-vs-arguments.js`](examples/05-parameters-vs-arguments.js)

> **Tóm gọn 1 câu:** Default parameter là "giá trị dự phòng khi khe trống", rest `...args` là "chiếc túi gom phần thừa thành mảng thật".

## ✅ Điểm mạnh

Mục này tóm lại vì sao bộ ba default/rest/destructuring làm hàm JS thân thiện với người dùng API của bạn.

1. **Default parameter** giúp bỏ đi hàng trăm dòng kiểu `age = age ?? 18` thủ công — cú pháp cleaner hẳn.
2. **Rest `...args`** thay thế `arguments` object gọn và là mảng thật (có `map`, `filter`...) — modern approach.
3. **Cú pháp rõ ràng, đọc là hiểu mục đích** — `...rest` tự nói "phần còn lại" — self-documenting.
4. **Gọi thiếu đối số không gây lỗi** — JS linh hoạt cho đối số tùy chọn, rất thân thiện với API design.
5. **Kết hợp được**: default và rest dùng chung trong một hàm — `function f(a, b = 1, ...rest)`.
6. **Rest trả mảng rỗng** nếu không có đối số thừa, không sợ `undefined` — an toàn hơn arguments.
7. **Default parameter evaluation** — evaluated tại call time, không tại definition time (khác nhiều ngôn ngữ).
8. **Destructuring trong parameters** — `function fn({ name, age })` hay `function fn([first, second])`.
9. **Works with arrow functions** — `const fn = (a, b = 1, ...rest) => {}`.
10. **Cross-environment** — supported từ ES6 (2015) trên mọi browser và Node.js hiện đại.

> **Tóm gọn 1 câu:** Default và rest parameter là "bộ la bàn cho API hàm": người gọi thiếu đối số cũng không lỗi, phần thừa tự gom gọn thành mảng.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" của tham số hàm — đọc để biết `null` khác `undefined` ở đâu và rest phải đứng ở đâu.

1. **Rest phải nằm cuối cùng** trong danh sách tham số — `(...rest, a)` là cú pháp sai (SyntaxError).
   > 📄 **Code ví dụ:** [`examples/06-bay-thuong-gap-han-che.js`](examples/06-bay-thuong-gap-han-che.js)

2. **Tham số thiếu nhận `undefined`** chứ không nhất thiết là lỗi — dễ sót điều kiện kiểm tra.
   > 📄 **Code ví dụ:** [`examples/07-bay-thuong-gap-han-che.js`](examples/07-bay-thuong-gap-han-che.js)

3. **Default parameter chỉ áp dụng cho `undefined`**, không áp dụng cho `null` hay `0` (truyền `null` thì `age = null`, không phải 18).
   > 📄 **Code ví dụ:** [`examples/08-bay-thuong-gap-han-che.js`](examples/08-bay-thuong-gap-han-che.js)

4. **Đổi thứ tự tham số khi gọi sẽ đổi nghĩa** (JS không có named parameters sẵn) — dùng destructuring object để giả lập.
   > 📄 **Code ví dụ:** [`examples/09-bay-thuong-gap-han-che.js`](examples/09-bay-thuong-gap-han-che.js)

5. **Nhầm lẫn khai báo nhiều tham số nhưng gọi ít** → biến `undefined`, tính toán ra `NaN`.
   > 📄 **Code ví dụ:** [`examples/10-bay-thuong-gap-han-che.js`](examples/10-bay-thuong-gap-han-che.js)

6. **Default parameter là expression** — nếu dùng mutable object/array, sẽ shared across calls.
   > 📄 **Code ví dụ:** [`examples/11-bay-thuong-gap-han-che.js`](examples/11-bay-thuong-gap-han-che.js)

7. **Default parameter evaluted tại call time** — có thể truy cập variable từ outer scope.
   > 📄 **Code ví dụ:** [`examples/12-bay-thuong-gap-han-che.js`](examples/12-bay-thuong-gap-han-che.js)

> **Tóm gọn 1 câu:** Bẫy lớn nhất là nhầm `null` với `undefined`: default chỉ "lên nhạc" khi khe trống thật sự — truyền `null` hay `0` là nó giữ nguyên.

## 💡 Khi nào dùng

Mục này là thực đơn tình huống — từ tham số tùy chọn, API thân thiện đến destructuring config object.

1. **Hàm có tham số tùy chọn** (page size mặc định 10, role mặc định "user") — default parameters.
2. **Hàm nhận danh sách động đối số** (log, gom giá trị, tính tổng) — rest parameter `...args`.
3. **Truyền cờ/tùy biến qua object destructuring** — `function open({ title = "", mode = "default" } = {})`.
4. **Viết API thư viện thân thiện với người dùng** — optional params với sensible defaults.
5. **Variadic functions** (số đối số không xác định) — `...args` là cách hiện đại nhất.
6. **Object-oriented style với parameters** — destructuring nhận config object thay nhiều params.
7. **Guard clauses** — check `if (arg === undefined) throw` sau default parameter.
8. **Factory functions** — `function createPair(defaultA = 1, defaultB = 2) => [defaultA, defaultB]`.

> **Tóm gọn 1 câu:** Hàm có "cài đặt mặc định" thì dùng default parameter, hàm "nhận bao nhiêu cũng được" thì dùng rest — hai công cụ bổ trợ cho nhau.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này gồm 10 ví dụ xếp từ cơ bản đến nâng cao — đọc code theo thứ tự là thấy được lộ trình từ default thuần đến validate helper.

### Ví dụ 1: Default parameters cơ bản (file `app.js`)
> 📄 **Code ví dụ:** [`examples/13-vi-du-1-default-parameters-co-ban-file.js`](examples/13-vi-du-1-default-parameters-co-ban-file.js)

### Ví dụ 2: Rest parameter — hàm tính tổng
> 📄 **Code ví dụ:** [`examples/14-vi-du-2-rest-parameter-ham-tinh-tong.js`](examples/14-vi-du-2-rest-parameter-ham-tinh-tong.js)

### Ví dụ 3: Default từ expression
> 📄 **Code ví dụ:** [`examples/15-vi-du-3-default-tu-expression.js`](examples/15-vi-du-3-default-tu-expression.js)

### Ví dụ 4: Object destructuring in parameters
> 📄 **Code ví dụ:** [`examples/16-vi-du-4-object-destructuring-in-parameters.js`](examples/16-vi-du-4-object-destructuring-in-parameters.js)

### Ví dụ 5: Default + Rest kết hợp
> 📄 **Code ví dụ:** [`examples/17-vi-du-5-default-rest-ket-hop.js`](examples/17-vi-du-5-default-rest-ket-hop.js)

### Ví dụ 6: Arrow function với default + rest
> 📄 **Code ví dụ:** [`examples/18-vi-du-6-arrow-function-voi-default-rest.js`](examples/18-vi-du-6-arrow-function-voi-default-rest.js)

### Ví dụ 7: Guard clause với default parameter
> 📄 **Code ví dụ:** [`examples/19-vi-du-7-guard-clause-voi-default-parameter.js`](examples/19-vi-du-7-guard-clause-voi-default-parameter.js)

### Ví dụ 8: Default mutable object trap
> 📄 **Code ví dụ:** [`examples/20-vi-du-8-default-mutable-object-trap.js`](examples/20-vi-du-8-default-mutable-object-trap.js)

### Ví dụ 9: Simulating named parameters
> 📄 **Code ví dụ:** [`examples/21-vi-du-9-simulating-named-parameters.js`](examples/21-vi-du-9-simulating-named-parameters.js)

### Ví dụ 10: validate parameters helper
> 📄 **Code ví dụ:** [`examples/22-vi-du-10-validate-parameters-helper.js`](examples/22-vi-du-10-validate-parameters-helper.js)

> **Tóm gọn 1 câu:** Từ default đơn giản đến validate helper — mỗi ví dụ là một nấc thang giúp hàm "dễ nuôi" hơn với người gọi.

## 🔬 So sánh với alternatives

Mục này đặt default parameter cạnh các cách đặt giá trị dự phòng khác — đọc để biết vì sao `||` cũ là bẫy.

| Tính năng | Default Parameter | Manual check | Nullish coalescing | Logical OR `||` |
|---|---|---|---|---|
| Cú pháp | `fn(a = 1)` | `if (a === undefined) a = 1` | `a ?? 1` | `a \|\| 1` |
| Xử lý `0` | ✅ Giữ 0 | ✅ Giữ 0 | ✅ Giữ 0 | ❌ Dùng default |
| Xử lý `""` | ✅ Giữ "" | ✅ Giữ "" | ✅ Giữ "" | ❌ Dùng default |
| Xử lý `false` | ✅ Giữ false | ✅ Giữ false | ✅ Giữ false | ❌ Dùng default |
| Readability | Cao nhất | Thấp | Cao | Cao |

> **Cách đọc bảng này:** mỗi dòng là một tiêu chí so sánh; đọc cột **Logical OR `||`** trước để thấy điểm yếu (mất `0`, `""`, `false`), rồi so với cột **Default Parameter** — đó là lý do code mới nên dùng default thay `||`.

## 📊 Performance & Best Practices

Mục này nói về tốc độ và thói quen viết tốt — đọc để chọn đúng cách đặt giá trị dự phòng và tránh mutable default.

**Performance**:
- Default parameters có overhead nhỏ (~5-10%) so với không có default — negligible trong practice.
- Rest parameter tạo array mới mỗi call — overhead nhỏ, acceptably fast.
- Object destructuring trong parameters có overhead nhỏ hơn spread `...args`.

**Best practices**:
- **Ưu tiên default parameters** thay manual `if (a === undefined)` checks.
- **Dùng nullish coalescing `??`** trong function body khi cần phân biệt `null` và `undefined`.
- **Tránh mutable default** (object/array) — dùng rest parameter hoặc factory function.
- **Rest parameter đứng cuối** — không thể đặt ở giữa hoặc đầu.
- **Dùng object destructuring** cho hàm có >3 params — readable hơn, named args simulation.
- **Default từ pure expression** — tránh side-effect trong default value.
- **Document default values** — JSDoc `@param {number} [size=10]` cho biết default.
- **Validate after defaults** — check `if (a === undefined)` sau khi default đã apply.
- **Arrow + default + rest** — pattern phổ biến trong modern React/Vue codebases.

**Quy tắc "3 nên — 3 không"**:
- ✅ Nên dùng default parameters cho optional args.
- ✅ Nên dùng rest parameter thay arguments object.
- ✅ Nên dùng object destructuring cho nhiều params.
- ❌ Không nên dùng mutable object/array làm default.
- ❌ Không nên đặt rest parameter không ở cuối.
- ❌ Không nên nhầm `null` với `undefined` khi dùng default.

> **Tóm gọn 1 câu:** Default cho tham số tùy chọn, rest cho danh sách động, destructuring cho hàm nhiều config — và đừng bao giờ dùng mutable object làm default.

## 🔗 Liên kết chéo

- Arguments object: `09_functions/01_parameters-and-arrow/05_arguments-object/` — arguments vs rest comparison.
- Arrow functions: `09_functions/01_parameters-and-arrow/03_arrow-functions/` — arrow với default + rest.
- Callbacks: `09_functions/01_parameters-and-arrow/01_callbacks/` — callback parameters.
- Recursion: `09_functions/01_parameters-and-arrow/04_recursion/` — recursive function parameters.
- Scope & Closure: `09_functions/02_scope-closure-strict-mode/` — parameters trong closure context.
- Strict mode: `09_functions/02_scope-closure-strict-mode/01_strict-mode/` — strict mode + duplicate params.
- Operators: `08_expressions-and-operators/01_operators/` — toán tử trong default expressions.
- Expressions: `08_expressions-and-operators/06_string-operators/` — template literal trong default.
