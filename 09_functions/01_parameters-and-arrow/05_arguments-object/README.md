# Đối tượng arguments (arguments object) — Thực hành chi tiết — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Bên trong **hàm thường** (không phải arrow), JavaScript tự tạo sẵn một biến đặc biệt tên là **`arguments`** — chứa tất cả tham đối (arguments) bạn truyền vào khi gọi hàm, **dù khai báo bao nhiêu tham số**. Ví von: nó giống chiếc giỏ đặt ở cửa tiệm — khách đưa bao nhiêu món cũng nhét hết vào giỏ, dù bạn không hề dán nhãn sẵn từng món.

> 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

**Đặc điểm quan trọng**:

- **Array-like**: có `length` và truy cập bằng index `arguments[0]`, nhưng **không phải mảng thật** — không có `map`, `filter`, `push`...
- Chỉ tồn tại trong **function thường**, **không có trong arrow function** — arrow kế thừa `arguments` của phạm vi bên ngoài nếu có.
- Muốn dùng như mảng → `Array.from(arguments)` hoặc `[...arguments]`.
- **Cách hiện đại hơn**: dùng rest parameter `(...args)` — nhận về **mảng thật** và hoạt động cả trong arrow.

File `app.js` demo cả hai cách: arguments object trong hàm thường và rest parameter trong arrow.

**Sự khác biệt then chốt**: `arguments` là object được JavaScript tự động tạo, còn `...args` (rest parameter) là syntax ECMAScript 6 cho phép gom các đối số thừa thành mảng thật. Cả hai đều cho phép hàm nhận **số lượng đối số không xác định**, nhưng rest parameter hiện đại hơn, sạch hơn, và hoạt động trong arrow.

> **Tóm gọn 1 câu:** `arguments` là "chiếc giỏ tự động" chứa mọi đối số nhưng không phải mảng thật — muốn giỏ thật, hiện đại, dùng được trong arrow thì dùng rest parameter `...args`.

## 📐 Cấu trúc / Cú pháp

Mục này demo cả hai cách nhận đối số không xác định (`arguments` và rest parameter) kèm so sánh trực tiếp — đọc để thấy khác biệt trên code thật.

### Arguments object
> 📄 **Code ví dụ:** [`examples/02-arguments-object.js`](examples/02-arguments-object.js)

### Rest parameter (ES6+)
> 📄 **Code ví dụ:** [`examples/03-rest-parameter-es6.js`](examples/03-rest-parameter-es6.js)

### So sánh arguments vs rest
> 📄 **Code ví dụ:** [`examples/04-so-sanh-arguments-vs-rest.js`](examples/04-so-sanh-arguments-vs-rest.js)

> **Tóm gọn 1 câu:** Hai cách nhận "bao nhiêu cũng được": `arguments` cho code cũ, `...args` cho code mới — chọn giỏ nào thì biết rõ giỏ đó là mảng thật hay chỉ "trông như mảng".

## ✅ Điểm mạnh

Mục này tóm lại giá trị của `arguments` — chủ yếu nằm ở việc đọc được legacy code và hiểu khái niệm "array-like".

1. **Hàm thường nhận được vô hạn tham số** qua `arguments` mà không cần khai báo rest — legacy codebase quen thuộc.
2. **`arguments.length`** hữu ích để kiểm tra số lượng đối số thực tế truyền vào — validation pattern.
3. **Hỗ trợ tương thích với code cũ** (các thư viện viết trước ES6 dùng khá nhiều `arguments`) — cần biết để đọc legacy code.
4. **`arguments[0]` truy cập nhanh** như mảng — index access O(1).
5. **Minh họa rõ khái niệm "array-like"** — kiến thức gặp lại ở `NodeList`, `HTMLCollection`, `DOMTokenList`.
6. **Rest parameter thay thế hiện đại** — mảng thật, dùng được trong arrow, cú pháp rõ ràng hơn.
7. **Kết hợp với spread** — `[...arguments]` convert nhanh thành mảng thật.
8. **`Array.from(arguments)`** — convert có mapper function: `Array.from(arguments, x => x * 2)`.
9. **Default parameters work with arguments** — arguments.length vẫn đúng kể cả khi dùng default.
10. **Named parameters vẫn synchronized** với arguments (trong non-strict mode) — `arguments[0] === a`.

> **Tóm gọn 1 câu:** `arguments` giúp hàm "ăn được bao nhiêu món cũng nhận" — giá trị lớn nhất là đọc legacy code và hiểu khái niệm array-like gặp lại ở DOM.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" của `arguments` — đọc để biết vì sao nó không phải mảng thật và khi nào nó "rục rịch đổi giá trị" sau lưng bạn.

1. **Không có các phương thức mảng**: gọi `arguments.map(...)` sẽ lỗi — phải chuyển bằng `Array.from`/`...spread` trước.
   > 📄 **Code ví dụ:** [`examples/05-bay-thuong-gap-han-che.js`](examples/05-bay-thuong-gap-han-che.js)

2. **Không tồn tại trong arrow function** — dùng `...args` thay thế.
   > 📄 **Code ví dụ:** [`examples/06-bay-thuong-gap-han-che.js`](examples/06-bay-thuong-gap-han-che.js)

3. **`arguments` bị liên kết với tham số khi không dùng strict mode** — thay đổi tham số ảnh hưởng `arguments` và ngược lại — dễ gây bug.
   > 📄 **Code ví dụ:** [`examples/07-bay-thuong-gap-han-che.js`](examples/07-bay-thuong-gap-han-che.js)

4. **Khái niệm cũ, khó đọc hơn so với rest parameter hiện đại** — codebase mới nên dùng rest.
5. **Arguments object được tạo ngầm** — overhead nhỏ mỗi khi gọi hàm, negligible trong practice.
6. **Không thể dùng destructuring trực tiếp trên arguments** — phải convert sang array trước.
7. **Arrow function kế thừa arguments từ outer scope** — nếu outer là regular function, arrow sẽ thấy arguments của outer.
   > 📄 **Code ví dụ:** [`examples/08-bay-thuong-gap-han-che.js`](examples/08-bay-thuong-gap-han-che.js)

> **Tóm gọn 1 câu:** Ba bẫy lớn: `arguments` không có method mảng, không tồn tại trong arrow, và "ràng buộc sống" với tham số khi không strict mode — đổi sang rest parameter là gọn hết.

## 💡 Khi nào dùng

Mục này là thực đơn tình huống — chủ yếu xoay quanh code legacy, wrapper pattern và việc học khái niệm array-like.

1. **Khi viết hàm nhận số lượng đối số không xác định** (accumulator, function đếm tổng) — rest parameter hiện đại hơn.
2. **Trong code cũ / thư viện legacy đang phải bảo trì** — đọc và hiểu `arguments` object.
3. **Khi cần đếm hoặc truy xuất linh hoạt đối số theo index** — `arguments[i]` truy cập random.
4. **Học phân biệt "array-like" để xử lý các đối tượng DOM dạng list** — NodeList, HTMLCollection.
5. **Wrapper/decorator pattern** — chuyển tiếp arguments tới hàm khác: `fn.apply(this, arguments)`.
6. **Proxy/Reflect pattern** — intercept and forward arguments in proxied functions.

> **Tóm gọn 1 câu:** Code mới dùng `...args`, code cũ phải đọc thì phải biết `arguments` — và luôn convert sang mảng thật trước khi gọi method.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này gồm 10 ví dụ xếp từ cơ bản đến nâng cao — đọc code theo thứ tự là thấy được lộ trình từ `arguments` thuần đến wrapper pattern.

### Ví dụ 1: Cơ bản — arguments object (file `app.js`)
> 📄 **Code ví dụ:** [`examples/09-vi-du-1-co-ban-arguments-object-file.js`](examples/09-vi-du-1-co-ban-arguments-object-file.js)

### Ví dụ 2: Rest parameter trong arrow (file `app.js`)
> 📄 **Code ví dụ:** [`examples/10-vi-du-2-rest-parameter-trong-arrow-file.js`](examples/10-vi-du-2-rest-parameter-trong-arrow-file.js)

### Ví dụ 3: Cộng mọi đối số không cần khai báo (file `app.js`)
> 📄 **Code ví dụ:** [`examples/11-vi-du-3-cong-moi-oi-so-khong.js`](examples/11-vi-du-3-cong-moi-oi-so-khong.js)

### Ví dụ 4: Convert arguments sang mảng thật
> 📄 **Code ví dụ:** [`examples/12-vi-du-4-convert-arguments-sang-mang-that.js`](examples/12-vi-du-4-convert-arguments-sang-mang-that.js)

### Ví dụ 5: Arguments với named parameters — synchronization
> 📄 **Code ví dụ:** [`examples/13-vi-du-5-arguments-voi-named-parameters-synchronization.js`](examples/13-vi-du-5-arguments-voi-named-parameters-synchronization.js)

### Ví dụ 6: Rest parameter — modern replacement
> 📄 **Code ví dụ:** [`examples/14-vi-du-6-rest-parameter-modern-replacement.js`](examples/14-vi-du-6-rest-parameter-modern-replacement.js)

### Ví dụ 7: Argument forwarding — wrapper pattern
> 📄 **Code ví dụ:** [`examples/15-vi-du-7-argument-forwarding-wrapper-pattern.js`](examples/15-vi-du-7-argument-forwarding-wrapper-pattern.js)

### Ví dụ 8: Arguments trong nested function
> 📄 **Code ví dụ:** [`examples/16-vi-du-8-arguments-trong-nested-function.js`](examples/16-vi-du-8-arguments-trong-nested-function.js)

### Ví dụ 9: Validator với arguments length check
> 📄 **Code ví dụ:** [`examples/17-vi-du-9-validator-voi-arguments-length-check.js`](examples/17-vi-du-9-validator-voi-arguments-length-check.js)

### Ví dụ 10: Math.max với arguments vs spread
> 📄 **Code ví dụ:** [`examples/18-vi-du-10-math-max-voi-arguments-vs.js`](examples/18-vi-du-10-math-max-voi-arguments-vs.js)

> **Tóm gọn 1 câu:** Từ "cái giỏ tự động" đến rest parameter — mỗi ví dụ là một lần so và một bước tiến về cách viết hiện đại.

## 🔬 So sánh với alternatives

Mục này đặt `arguments` cạnh rest parameter theo từng tiêu chí — đọc để thấy vì sao codebase mới nên chuyển hẳn sang rest.

| Đặc điểm | `arguments` | Rest parameter `...args` |
|---|---|---|
| Loại | Array-like object | Real array |
| Methods | Không có (map, filter...) | Có đầy đủ |
| Arrow function | ❌ Không có | ✅ Có |
| Syntax | Tự động tạo | Khai báo rõ ràng |
| Compatibility | Tất cả JS versions | ES6+ |
| Performance | Slightly slower | Slightly faster |
| Readability | Less clear | More clear |
| Recommended | Legacy code only | Modern code (preferred) |

> **Cách đọc bảng này:** mỗi dòng so `arguments` với `...args` theo một tiêu chí; đọc cột **Rest parameter** là thấy hướng đi khuyến nghị — chỉ quay lại cột `arguments` khi bảo trì code cũ.

## 📊 Performance & Best Practices

Mục này nói về tốc độ và thói quen viết tốt — đọc để chọn rest parameter làm mặc định và dùng `arguments` đúng lúc.

**Performance**:
- `arguments` object creation có overhead nhỏ — engine must create array-like object.
- Rest parameter `...args` generally faster — native array allocation.
- `Array.from(arguments)` thêm overhead ~2x so với direct rest access.
- Trong vòng lặp tight, prefer rest parameter over arguments + conversion.

**Best practices**:
- **Ưu tiên rest parameter `...args`** — modern, real array, works in arrow.
- **Chỉ dùng `arguments`** khi bảo trì legacy code hoặc cần access theo index.
- **Luôn convert arguments** sang mảng thật trước khi dùng array methods.
- **Dùng `"use strict"`** để decouple arguments khỏi named parameters.
- **Arrow function** — dùng rest parameter, không mong đợi arguments.
- **Documentation** — ghi rõ function accepts variable args: `@param {...number} nums`.
- **TypeScript** — rest parameter có type annotation: `...nums: number[]`.
- **Avoid `arguments.callee`** — bị cấm trong strict mode, deprecated, security risk.

**Quy tắc "3 nên — 3 không"**:
- ✅ Nên dùng rest parameter `...args` trong code mới.
- ✅ Nên convert `arguments` to array before using methods.
- ✅ Nên dùng `"use strict"` để avoid arguments-parameter coupling.
- ❌ Không nên dùng `arguments.callee` — deprecated, strict mode forbidden.
- ❌ Không nên mong đợi `arguments` trong arrow function.
- ❌ Không nên rely trên arguments synchronization — dùng strict mode hoặc rest.

> **Tóm gọn 1 câu:** Rest parameter là "cửa ngõ vào mảng thật": nhanh hơn, rõ hơn, chạy cả trong arrow — `arguments` chỉ còn là chìa khóa mở code cũ.

## 🔗 Liên kết chéo

- Tổng quan Functions: `09_functions/README.md` — khái niệm hàm, arguments context.
- Arrow functions: `09_functions/01_parameters-and-arrow/03_arrow-functions/` — arrow không có arguments.
- Function parameters: `09_functions/01_parameters-and-arrow/06_function-parameters/` — default + rest deep dive.
- Callbacks: `09_functions/01_parameters-and-arrow/01_callbacks/` — callback với arguments forwarding.
- Strict mode: `09_functions/02_scope-closure-strict-mode/01_strict-mode/` — strict mode decouples arguments.
- Closure: `09_functions/02_scope-closure-strict-mode/03_closure/` — closure access to arguments.
- Operators: `08_expressions-and-operators/05_unary/app.js` — typeof với arguments object.
- Builtin functions: `09_functions/01_parameters-and-arrow/02_builtin-functions/` — built-in hàm nhận arguments.
