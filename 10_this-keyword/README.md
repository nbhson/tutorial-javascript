# Từ khóa `this` trong JavaScript — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này trả lời câu hỏi "theo cái gì mà `this` lại đổi giá trị liên tục?". Đọc để nắm quy tắc chung trước khi đi vào từng case chi tiết.

`this` là một trong những khái niệm **phức tạp và gây nhầm lẫn nhất** trong JavaScript. Khác với nhiều ngôn ngữ khác (Java, C#, Python), `this` trong JS **không phụ thuộc vào nơi hàm được khai báo**, mà phụ thuộc vào **cách hàm được gọi** (call-site). Điều này có nghĩa cùng một hàm, gọi theo 4 cách khác nhau sẽ cho 4 giá trị `this` khác nhau.

Hãy hình dung `this` như băng đảng "người thân": ai đứng gần bạn nhất lúc gọi (call-site) thì `this` đó. Cùng một hàm, gọi như method của A thì `this` là A, gọi trần thì `this` thành `window` — giống cùng một nhân viên, ai thuê thì thuộc phòng người đó.

Cơ chế hoạt động bên trong JavaScript engine: mỗi khi hàm được gọi, engine tạo ra một **execution context** (bối cảnh thực thi). Trong bối cảnh đó, `this` được gán giá trị dựa trên 4 quy tắc binding theo thứ tự ưu tiên. Engine không "đọc" `this` từ scope chain (như biến thông thường) — nó là một cơ chế đặc biệt, được thiết kế để hỗ trợ lập trình hướng đối tượng kiểu duck-typing.

**Arrow function là ngoại lệ duy nhất**: arrow function **không tạo execution context mới** cho `this`, mà kế thừa `this` từ scope lexical (văn cảnh tĩnh) nơi nó được khai báo. Đây là lý do arrow function không bao giờ hoạt động đúng khi dùng làm method của object hay event handler.

> **Tóm gọn 1 câu:** `this` không phải "thuộc tính của hàm" mà là "quà của người gọi" — ai gọi thì `this` thuộc về người đó, trừ arrow function "mượn của cha".

## 📐 Cấu trúc / Cú pháp

Mục này nói về "luật chơi" của `this`: 4 quy tắc binding và bảng cú pháp chi tiết. Đọc để có bản đồ tra cứu khi gặp `this` lạ.

### Bốn quy tắc `this` (từ ưu tiên thấp đến cao)

| # | Quy tắc | Điều kiện | `this` trỏ tới |
|---|---------|-----------|----------------|
| 1 | **Default binding** | Gọi hàm trần: `fn()`, `var x = fn; x()` | `window`/`globalThis` (non-strict) hoặc `undefined` (strict mode) |
| 2 | **Implicit binding** | Gọi qua object: `obj.method()` | Chính `obj` — object đứng trước dấu chấm cuối cùng |
| 3 | **Explicit binding** | Dùng `call`, `apply`, `bind` | Object bạn truyền vào làm `thisArg` |
| 4 | **`new` binding** | Gọi qua constructor: `new Fn()` | Object instance mới được tạo |

> **Cách đọc bảng này:** đọc từ dòng 1 lên 4 (từ ít ưu tiên đến nhiều ưu tiên). Khi phân vân `this` là gì, đi từ dưới lên: có `new` không? có `call/apply/bind` không? có `obj.` phía trước không? Còn lại → default.

**Thứ tự ưu tiên:** `new` > `explicit` (`call`/`apply`/`bind`) > `implicit` > `default`.

### Bảng cú pháp chi tiết

| Cú pháp | Kiểu gọi | `this` là gì | Lưu ý |
|---------|----------|---------------|-------|
| `fn()` | Default | `window` hoặc `undefined` (strict) | Hàm trần, không gắn object |
| `obj.method()` | Implicit | `obj` | Chỉ object đứng ngay trước dấu chấm cuối cùng |
| `fn.call(obj, a, b)` | Explicit | `obj` | Gọi ngay, đối số truyền rời rạc |
| `fn.apply(obj, [a, b])` | Explicit | `obj` | Gọi ngay, đối số truyền mảng |
| `fn.bind(obj)` | Explicit | `obj` (hàm mới) | Trả về hàm mới, không gọi ngay |
| `new Fn()` | New | Object instance mới | Tự động gọi constructor |
| `() => {}` | Arrow | Kế thừa từ scope bao bọc | Không có `this` riêng, `call/apply/bind` vô dụng |

> **Cách đọc bảng này:** cột 1 là cú pháp viết trong code, cột 2 là "tên quy tắc", cột 3 trả lời trực tiếp "this là gì". Khi debug, soi cú pháp của call-site rồi tra cột 3.

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này nói về giá trị mà `this` mang lại: khả năng tái sử dụng và code hướng object. Đọc để hiểu vì sao JS thiết kế `this` kiểu động chứ không phải vì thích làm khó người học.

1. **Tái sử dụng method cho nhiều object** — cùng một hàm có thể chạy với `this` khác nhau nhờ implicit/explicit binding.
2. **Viết code hướng object tự nhiên** — method truy cập dữ liệu của object chứa nó (`this.name`, `this.price`).
3. **Event handler trực quan** — `this` trong callback mặc định là element kích hoạt sự kiện, không cần `event.target`.
4. **Constructor pattern mạnh mẽ** — `new` + `this` tạo instance riêng biệt, mỗi instance có state riêng.
5. **Function borrowing linh hoạt** — mượn method của object này cho object khác bằng `call`/`apply`/`bind`.
6. **Arrow function ổn định context** — giữ `this` của scope ngoài trong callback bất đồng bộ, không bị mất context.
7. **Dễ hiểu prototype chaining** — `this` giúp truy cập methods trên prototype của instance.
8. **Tích hợp tốt với DOM** — event listener gán `this` = element, tiện cho thao tác DOM.
9. **Phân biệt rõ method vs function** — `obj.method()` khác `const f = obj.method; f()` về `this`.
10. **Foundation cho class** — class trong JS thực chất là syntactic sugar trên constructor + prototype, và `this` là cầu nối.

> **Tóm gọn 1 câu:** `this` là "chìa khóa vạn năng" truy cập dữ liệu của object đang gọi — nhờ nó, một method dùng chung được cho cả nghìn object.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này nói về 8 cái bẫy khiến `this` "đổi lòng" ngoài ý muốn. Đọc để nhận diện sớm bug mất context — nguyên nhân hàng đầu của developer mới.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Mất context khi tách method khỏi object** | `const fn = obj.method; fn()` → `this` = `undefined`/global | Dùng `bind`, arrow wrapper, hoặc gọi `obj.method()` |
| 2 | **Arrow function không có `this` riêng** | `this` kế thừa từ scope ngoài, không trỏ object gọi | Dùng function thường khi cần `this` động |
| 3 | **`new` binding ép `this` thành instance mới** | Gọi hàm không có `new` mà `this` bất ngờ là instance | Nhớ quy tắc: `new` luôn tạo object mới |
| 4 | **Arrow function không bind được bằng `call`/`apply`/`bind`** | Truyền `thisArg` vào arrow bị bỏ qua | Không dùng arrow khi cần bind `this` tường minh |
| 5 | **Event handler là function thường, `this` = element; arrow thì sai** | Arrow trong `addEventListener` mất `this` element | Dùng function thường cho DOM handler |
| 6 | **Strict mode khiến default binding trả về `undefined`** | `fn()` không có context → `this` = `undefined` thay vì global | Bật strict mode và luôn gọi method qua object |
| 7 | **Nested object — `this` là object trực tiếp chứa method** | `this` không trỏ object cha lồng ngoài | Trỏ tường minh hoặc dùng closure |
| 8 | **Callback truyền vào array method mất `this`** | `arr.map(this.method)` → `this` mất context | Dùng `arr.map(this.method.bind(this))` hoặc arrow |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/01-bay-1-mat-context-khi-tach-method-khoi.js) · [Bẫy 2](examples/02-bay-2-arrow-function-khong-co-this-rieng.js) · [Bẫy 3](examples/03-bay-3-new-binding-ep-this-thanh-instance.js) · [Bẫy 4](examples/04-bay-4-arrow-function-khong-bind-uoc-bang.js) · [Bẫy 5](examples/05-bay-5-event-handler-la-function-thuong-this.js) · [Bẫy 6](examples/06-bay-6-strict-mode-khien-default-binding-tra.js) · [Bẫy 7](examples/07-bay-7-nested-object-this-la-object-truc.js) · [Bẫy 8](examples/08-bay-8-callback-truyen-vao-array-method-mat.js)

> **Tóm gọn 1 câu:** `this` mất context ở mọi chỗ hàm bị "tách khỏi chủ" — tách method, truyền callback, hoặc rơi vào strict mode; nhớ quy tắc 4 bước để bắt bệnh.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này nói về các tình huống thật nơi `this` được dùng đúng nghề. Đọc để chọn pattern phù hợp cho dự án của bạn.

1. **DOM event handler** — dùng function thường trong `addEventListener` để `this` trỏ element, tránh phải viết `event.target` mọi nơi.
2. **Object method truy cập dữ liệu riêng** — `this.name`, `this.items` trong method của object literal hoặc class instance.
3. **Constructor pattern** — `new Person(name)` dùng `this.name = name` để gán property cho instance mới.
4. **Function borrowing** — mượn `Array.prototype.push.call(arguments, ...)` để biến `arguments` (object-like array) thành array thật.
5. **Callback bất đồng bộ giữ context** — dùng arrow function trong `setTimeout`, `Promise.then`, `fetch().then()` để `this` không bị mất.
6. **Event delegation** — gán một listener trên container, dùng `this` (element) hoặc `e.target` (phần tử con) để xử lý.
7. **Partial application với `bind`** — tạo hàm chuyên biệt từ hàm tổng quát: `const greet = say.bind(person, "Hello")`.
8. **Polyfill built-in methods** — tự viết `myCall`/`myBind` để hiểu rõ cơ chế này.

> **Tóm gọn 1 câu:** Dùng `this` khi cần method "dùng chung cho nhiều object" — event handler, constructor, function borrowing là ba "sân khấu" chính của nó.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 8 ví dụ, mỗi ví dụ thắp sáng một quy tắc binding. Đọc kèm file code để tự tay in `this` ra và quan sát.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Default binding (hàm trần) | `this` mặc định khi gọi hàm độc lập | [📄 `09-...tran.js`](examples/09-vi-du-1-default-binding-ham-tran.js) |
| 2 | Implicit binding (method call) | `this` trỏ object gọi method | [📄 `10-...call.js`](examples/10-vi-du-2-implicit-binding-method-call.js) |
| 3 | Explicit binding — call và apply | Truyền `this` tường minh | [📄 `11-...apply.js`](examples/11-vi-du-3-explicit-binding-call-va-apply.js) |
| 4 | Explicit binding — bind (tạo hàm mới) | Ràng buộc `this` vĩnh viễn | [📄 `12-...ham.js`](examples/12-vi-du-4-explicit-binding-bind-tao-ham.js) |
| 5 | New binding (constructor) | `new` tạo instance với `this` mới | [📄 `13-...ctor.js`](examples/13-vi-du-5-new-binding-constructor.js) |
| 6 | Arrow function kế thừa lexical this | Arrow không có `this` riêng | [📄 `14-...this.js`](examples/14-vi-du-6-arrow-function-ke-thua-lexical.js) |
| 7 | this trong event handler | `this` trỏ element DOM | [📄 `15-...andler.js`](examples/15-vi-du-7-this-trong-event-handler.js) |
| 8 | Priority test — tất cả 4 quy tắc cùng lúc | Phân biệt binding nào thắng | [📄 `16-...4.js`](examples/16-vi-du-8-priority-test-tat-ca-4.js) |

## 🔬 So sánh với alternatives

Mục này đặt `this` cạnh các cách tiếp cận khác (arrow, bind, class...). Đọc để chọn đúng công cụ thay vì cứ mặc định dùng `this` mọi nơi.

| Cách tiếp cận | Ưu điểm | Nhược điểm | Khi nào dùng |
|---------------|---------|------------|--------------|
| `this` (function method) | Tự động binding theo call-site | Dễ mất context nếu tách method | Object methods, event handlers |
| Arrow function lexical `this` | Dự đoán được, không bị mất context | Không thể dùng làm method | Callbacks, promises, setTimeout |
| `const that = this` / `self = this` | Hoạt động với mọi version JS | Code dài dòng, dễ quên gán | Legacy code, pre-ES6 |
| `.bind(this)` | Tạo hàm mới, ép `this` vĩnh viễn | Tạo thêm object function | Truyền method làm callback |
| `call`/`apply` trực tiếp | Ép `this` một lần, gọi ngay | Không tái sử dụng được | Polyfill, utility functions |
| Class (ES6 syntax sugar) | Gọn gàng, dễ đọc, `this` rõ ràng | Vẫn dùng underlying prototype | OOP modern JS |

> **Cách đọc bảng này:** mỗi dòng là một cách quản lý `this`, đọc từ trái sang phải: ưu điểm → nhược điểm → tình huống nên dùng. Cột cuối cùng là "quyết định" — khi phân vân, soi thẳng vào đó.

## 📊 Performance & Best Practices

Mục này nói về quy tắc code sạch và hiệu năng với `this`. Đọc để có "bộ quy tắc sống còn" khi làm dự án thật.

**Quy tắc coding:**

- Luôn dùng **strict mode** (`"use strict"`) để default binding trả về `undefined` thay vì `window` — dễ bắt lỗi hơn.
- Ưu tiên **arrow function** trong callback bất đồng bộ (`setTimeout`, `Promise.then`, `forEach`) để giữ context.
- Tránh **tách method khỏi object** rồi gọi riêng — nếu cần, dùng `bind` ngay khi gán: `const fn = obj.method.bind(obj)`.
- Event handler dùng **function thường** nếu muốn `this` = element; dùng arrow nếu muốn `this` = outer scope.
- Trong class, **bind constructor method** hoặc dùng arrow field: `method = () => { ... }`.

**Performance:**

- Method trên `prototype` (class) được dùng chung — chỉ tốn 1 bản sao, không tạo lại mỗi instance.
- `bind` tạo một closure function mới — overhead nhỏ nhưng nên tránh bind trong loop.
- Arrow function có overhead tối thiểu — engine tối ưu tốt.

> **Tóm gọn 1 câu:** Best practice của `this`: strict mode + arrow cho callback + bind khi tách method — ba thói quen này xóa 90% bug mất context.

## 🔗 Liên kết chéo

- **Xem thêm:** `11_function-borrowing/01_bind` — `bind()` chi tiết
- **Xem thêm:** `11_function-borrowing/03_call` — `call()` chi tiết
- **Xem thêm:** `11_function-borrowing/04_apply` — `apply()` chi tiết
- **Xem thêm:** `10_this-keyword/05_arrow-function` — arrow function không có `this` riêng
- **Xem thêm:** `10_this-keyword/06_arrow-lexical` — lexical binding sâu hơn
- **Xem thêm:** `14_classes/01_basics` — class là syntactic sugar trên prototype
- **Xem thêm:** `12_asynchronous-javascript/01_event-loop` — tại sao callback cần arrow `this`
