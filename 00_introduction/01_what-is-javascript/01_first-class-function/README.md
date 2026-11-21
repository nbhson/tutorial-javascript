# First-class Function (Hàm hạng nhất) — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này giải thích "hàm hạng nhất" nghĩa là gì và tại sao nó là nền móng của gần như mọi thứ trong JavaScript — đọc để hiểu trước khi bước vào các ví dụ bên dưới.

Một ngôn ngữ được gọi là có **first-class function** (hàm hạng nhất) khi các hàm trong ngôn ngữ đó được đối xử như **bất kỳ giá trị nào khác** — tức hàm "bình đẳng" với số, chuỗi, boolean, object. Hãy hình dung hàm giống như một món đồ nhỏ trong hộp đồ chơi: bạn có thể cầm nó, bỏ vào túi (biến), đưa cho người khác (truyền đối số), hay nhét vào hộp khác để gửi đi (trả về). Trong JavaScript, điều này có nghĩa bạn có thể:

1. **Gán hàm cho một biến** — hàm không cần tên (anonymous function), được lưu vào biến giống như số hay chuỗi.
2. **Truyền hàm như một đối số** cho một hàm khác — đây chính là nền tảng của **callback**, giúp bạn "gửi hành vi" chứ không chỉ "gửi dữ liệu".
3. **Trả về một hàm từ một hàm khác** — nền tảng của **higher-order function** và **closure**, cho phép hàm "ghi nhớ" trạng thái từ scope ngoài.

Cơ chế này được JavaScript engine xử lý như thế nào? Khi bạn viết `const fn = () => {}`, engine tạo một **function object** trong bộ nhớ — function object cũng là object (xem thêm `02_data-types/02_objects-and-prototype/02_functions-as-objects/`), nên nó có thể được gán, truyền, trả về y hệt một object bình thường. Giống như một tấm danh thiếp: bất kể ai cầm nó, nó vẫn là tấm danh thiếp — có thể bỏ túi, gửi đi, hoặc chép ra bản khác. Mỗi khi hàm được gọi `fn()`, engine đẩy một **execution context** mới lên call stack, thực thi thân hàm, rồi pop context đó ra.

> **Tóm gọn 1 câu:** First-class function nghĩa là hàm được coi như một món đồ bình thường — gán vào biến được, đưa cho hàm khác được, hàm khác trả lại bạn cũng được.

## 📐 Cấu trúc / Cú pháp

> 📄 **Code ví dụ:** [`examples/01-cau-truc-cu-phap.js`](examples/01-cau-truc-cu-phap.js)

Lưu ý quan trọng: khi truyền hàm làm đối số, viết **tên hàm không có `()`** — viết `greet()` là gọi hàm và truyền kết quả, viết `greet` mới là truyền **tham chiếu hàm**. Ví von: `greet` là địa chỉ nhà, còn `greet()` là việc bạn chạy tới nhà ấy ngay và mang kết quả về — hai chuyện hoàn toàn khác nhau.

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này liệt kê những gì first-class function mở ra cho bạn — đọc để biết vì sao nó đáng học kỹ ngay từ đầu.

| # | Điểm mạnh | Lý do & Khi nào |
|---|-----------|----------------|
| 1 | **Callback & asynchronous** | `setTimeout(() => {...}, 1000)`, `fetch(url).then(...)`, `addEventListener` — tất cả đều dựa trên first-class function |
| 2 | **Higher-order functions** | `map`, `filter`, `reduce` nhận function làm đối số, trả về kết quả mới — code ngắn gọn, dễ đọc |
| 3 | **Closure** | Hàm trả về "nhớ" biến của scope ngoài, tạo private state, factory function |
| 4 | **Function composition** | Ghép nhiều hàm nhỏ thành pipeline phức tạp: `compose(f, g, h)(x)` |
| 5 | **Event-driven programming** | Gắn handler vào sự kiện DOM (`click`, `submit`, `keydown`) một cách tự nhiên |
| 6 | **Middleware pattern** | Truyền hàm vào hàm để mở rộng hành vi — phổ biến trong Express, Redux |
| 7 | **Strategy pattern** | Đóng gói thuật toán khác nhau thành hàm, chọn lúc runtime |
| 8 | **Memoization** | Lưu kết quả tính toán theo đối số, tránh tính lại — dùng closure + object cache |

> **Cách đọc bảng này:** cột "Điểm mạnh" nêu tên khả năng, cột "Lý do & Khi nào" cho biết nó hữu ích ở đâu — đọc lướt tên trước, buông tầm mắt sang cột phải khi thấy cái tên nào quen thuộc với việc bạn đang làm.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" — đọc trước để không giẫm trúng khi bắt tay viết code với callback và closure.

| # | Bẫy | Ví dụ code |
|---|-----|-----------|
| 1 | **Truyền hàm sai**: viết `greeting(sayHello())` thay vì `greeting(sayHello)` | Truyền kết quả thay vì bản thân hàm — `TypeError` nếu kết quả không phải hàm |
| 2 | **Closure giữ biến lâu hơn dự kiến** | Vòng lặp `for` với `var` + setTimeout: tất cả callback cùng đọc biến cuối cùng |
| 3 | **Memory leak qua closure** | Giữ tham chiếu tới DOM element lớn trong closure lâu — GC không thu hồi được |
| 4 | **Callback hell** | Lồng quá nhiều callback → code khó đọc, khó debug; dùng Promise/async-await thay thế |
| 5 | **`this` bị mất** | `const obj = { fn: function(){ return this } }`, truyền `obj.fn` vào setTimeout → `this` trỏ `window` |
| 6 | **Arrow function không có `arguments`** | `const f = () => arguments` → `ReferenceError`; dùng rest params `(...args)` thay thế |
| 7 | **Hàm trả về arrow với body block** | `const fn = (x) => { return x * 2; }` — `{}` là block, phải có `return` tường minh |
| 8 | **Nesting sâu gây overhead** | Function creation cost trong vòng lặp — mỗi lần lặp tạo function object mới |

> **Cách đọc bảng này:** mỗi dòng là một bẫy, cột "Ví dụ code" mô tả tình huống hay lỗi dẫn đến; đọc từ trên xuống theo thứ tự hay gặp nhất (bẫy 1 và 2 là cái người mới gặp ngay tuần đầu), còn bẫy 5–8 gặp khi code đã phức tạp hơn.

> **Tóm gọn 1 câu:** First-class function mạnh như dao mới sharpened — nhưng quên `()`, quên `this`, hay lồng callback quá sâu là ba vết cắt phổ biến nhất.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này gom các tình huống đời thực mà bạn sẽ tay nghề dùng first-class function — đọc để biết khi nào nên nhớ tới khái niệm này.

1. **Xử lý bất đồng bộ** — `setTimeout`, `setInterval`, `Promise.then()`, `fetch().catch()` đều nhận callback.
2. **Biến đổi mảng** — `arr.map(fn)`, `arr.filter(fn)`, `arr.reduce(fn, init)` là 3 method phổ biến nhất.
3. **Event handling** — `element.addEventListener('click', handler)` truyền handler function.
4. **Factory function** — `function tạoUser(role) { return { role, isAdmin: role === 'admin' }; }`
5. **Middleware / HOC** — Express middleware, React Higher-Order Component, Redux enhancer.
6. **Debounce / Throttle** — giới hạn tần suất gọi hàm (tìm kiếm tự động hoàn thành).
7. **Memoization** — cache kết quả hàm expensive tính toán (Fibonacci, recursive).
8. **Strategy pattern** — chọn thuật toán sort/search tại runtime qua hàm được truyền vào.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập": 6 ví dụ đi từ gán hàm cho biến đến debounce thực tế — làm tuần tự sẽ thấy từng khái niệm ở trên "sống" dần.

### Ví dụ 1: Gán hàm cho biến + gọi qua biến

> 📄 **Code ví dụ:** [`examples/02-vi-du-1-gan-ham-cho-bien-goi.js`](examples/02-vi-du-1-gan-ham-cho-bien-goi.js)

### Ví dụ 2: Truyền hàm làm đối số (callback)

> 📄 **Code ví dụ:** [`examples/03-vi-du-2-truyen-ham-lam-oi-so.js`](examples/03-vi-du-2-truyen-ham-lam-oi-so.js)

### Ví dụ 3: Trả về hàm từ hàm (closure cơ bản)

> 📄 **Code ví dụ:** [`examples/04-vi-du-3-tra-ve-ham-tu-ham.js`](examples/04-vi-du-3-tra-ve-ham-tu-ham.js)

### Ví dụ 4: Higher-order function — map / filter / reduce

> 📄 **Code ví dụ:** [`examples/05-vi-du-4-higher-order-function-map-filter.js`](examples/05-vi-du-4-higher-order-function-map-filter.js)

### Ví dụ 5: Promise callback — real-world example

> 📄 **Code ví dụ:** [`examples/06-vi-du-5-promise-callback-real-world-example.js`](examples/06-vi-du-5-promise-callback-real-world-example.js)

### Ví dụ 6: Debounce — hạn chế tần suất gọi hàm

> 📄 **Code ví dụ:** [`examples/07-vi-du-6-debounce-han-che-tan-suat.js`](examples/07-vi-du-6-debounce-han-che-tan-suat.js)

## 🔬 So sánh với alternatives

Mục này đặt first-class function cạnh các cách xử lý bất đồng bộ khác — đọc để biết nên chọn "công cụ nào" cho việc nào.

| Cách tiếp cận | Ưu điểm | Nhược điểm |
|--------------|---------|------------|
| **First-class function (JS native)** | Không cần thư viện, performance tối ưu | Dễ gây callback hell nếu lồng quá sâu |
| **Callback tradisional** | Đơn giản, hiểu rõ flow | Không xử lý được error dễ dàng trong chain |
| **Promise + async/await** | Code tuần tự, xử lý error rõ ràng, không lồng sâu | Cần hiểu event loop và microtask queue |
| **RxJS Observable** | Xử lý stream event phức tạp, compose mạnh | Learning curve cao, overhead lớn |
| **Events (EventEmitter)** | Decoupling tốt giữa producer/consumer | Khó debug event flow, leak memory nếu unlisten sai |

> **Cách đọc bảng này:** mỗi dòng là một cách tiếp cận; đọc cột "Ưu điểm" trước để thấy điểm mạnh, rồi cân với "Nhược điểm" — không có dòng nào "thắng tuyệt đối", chọn theo bài toán của bạn.

## 📊 Performance & Best Practices

Mục này là cẩm nang "chạy mượt": những thói quen nhỏ giúp code dùng hàm gọn nhẹ và ít lỗi `this` bất ngờ.

- **Tránh tạo function trong vòng lặp** nếu không cần — mỗi lần tạo là một function object mới, tốn bộ nhớ.
- **Dùng arrow function cho callback ngắn** — code gọn, nhưng lưu ý arrow không có `this` riêng.
- **Dùng function declaration cho hàm chính** — được hoist trọn vẹn, gọi trước khi định nghĩa.
- **Arrow function `=>` có `this` lexical** — kế thừa từ scope bao quanh, phù hợp callback DOM.
- **Regular function `function` có `this` dynamic** — thay đổi tùy cách gọi, phù hợp object method.
- **Kiểm tra `typeof fn === 'function'`** trước khi gọi callback — phòng tránh runtime error.
- **Dùng rest parameter `...args`** thay vì `arguments` object trong arrow function.

> **Tóm gọn 1 câu:** Gọn thì dùng arrow, hàm chính dùng declaration, kiểm tra kiểu trước khi gọi — ba thói quen này giúp code hàm chạy mượt và ít "đau đầu vì `this`".

## 🔗 Liên kết chéo

Mục này chỉ đường sang các bài liên quan — đọc khi muốn đi sâu hơn về từng mảnh ghép.

- Xem thêm: `00_introduction/01_what-is-javascript/02_prototype-based-programming/` — prototype chain và hàm là object
- Xem thêm: `01_variables/02_hoisting/` — function declaration được hoist, arrow function thì không
- Xem thêm: `02_data-types/02_objects-and-prototype/02_functions-as-objects/` — hàm cũng là object, có property/method
- Xem thêm: `09_functions/01_parameters-and-arrow/01_callbacks/` — callbacks chi tiết hơn
- Xem thêm: `09_functions/01_parameters-and-arrow/03_arrow-functions/` — arrow function sâu hơn
- Xem thêm: `09_functions/02_scope-closure-strict-mode/03_closure/` — closure nâng cao
- Xem thêm: `10_this-keyword/` — `this` binding trong first-class function
- Tài liệu: [MDN — First-class Function](https://developer.mozilla.org/en-US/docs/Glossary/First-class_Function), [javascript.info/function-basics](https://javascript.info/function-basics)
