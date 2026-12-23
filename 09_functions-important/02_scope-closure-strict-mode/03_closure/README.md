# Closure (Bao đóng) — Thực hành chi tiết — [Level: Advanced]

## 🔑 Khái niệm cốt lõi

**Closure** là một hàm có khả năng **"ghi nhớ" nơi nó được tạo** và **truy cập được các biến ở phạm vi bên ngoài** của chính nó — ngay cả sau khi hàm ngoài đã chạy xong. Hãy hình dung như chiếc vali: hàm con rời khỏi nhà (hàm ngoài) nhưng mang theo trong vali những món đồ (biến) được đóng vào lúc xuất phát — dù ngôi nhà cũ đã "đóng cửa", vali vẫn mở ra được. Nói cách khác: hàm con "đóng gói" (bao đóng) môi trường nơi nó sinh ra.

Khái niệm này có **3 yếu tố cùng xuất hiện**:
1. Có **hàm lồng trong hàm** (`increase` nằm trong `createCounter`).
2. Hàm trong **tham chiếu biến của hàm ngoài** (`counter`).
3. Hàm trong được **trả ra ngoài** hoặc giữ lại → "sống sót" sau khi hàm ngoài kết thúc.

Ví dụ kinh điển trong `app.js`:

> 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

Bạn gọi `createCounter()` **một lần** → tạo **một phạm vi** riêng với biến `counter = 0`. Hàm `increase` trả về được giữ ở biến ngoài, nhờ closure mà nó vẫn "nhìn thấy" `counter` và mỗi lần gọi lấy **giá trị mới nhất** của biến đó → `1, 2, 3`.

**Cơ chế bên trong engine**: khi `createCounter()` return, normally scope của nó sẽ bị GC destroy. Nhưng vì `increase` (được trả về) còn reference đến `counter`, V8/SpiderMonkey **giữ lại scope object** đó trong memory — đây chính là closure. Scope object chứa `counter` và mọi biến outer scope mà `increase` cần access.

README cũ còn cho hai ứng dụng thực tế:
- **`createLogger(namespace)`** — trả về hàm log "nhớ" namespace, ra `[Info] Bắt đầu gửi mail!`, `[Error] Có lỗi!`.
- **`createStorage(key)`** — trả về module đọc/ghi localStorage; `store` được closure giữ kín.

> **Tóm gọn 1 câu:** Closure là "chiếc vali của hàm con": rời khỏi nhà vẫn mang theo biến nơi mình sinh ra — đó là cách JS làm state private mà không cần class.

## 📐 Cấu trúc / Cú pháp

Mục này đi từ closure cơ bản đến module pattern — đọc để thấy ba yếu tố (hàm lồng, tham chiếu biến ngoài, trả ra ngoài) hiện diện trong từng ví dụ.

### Basic closure
> 📄 **Code ví dụ:** [`examples/02-basic-closure.js`](examples/02-basic-closure.js)

### Closure với mutable state
> 📄 **Code ví dụ:** [`examples/03-closure-voi-mutable-state.js`](examples/03-closure-voi-mutable-state.js)

### Closure factory
> 📄 **Code ví dụ:** [`examples/04-closure-factory.js`](examples/04-closure-factory.js)

### Closure with IIFE — module pattern
> 📄 **Code ví dụ:** [`examples/05-closure-with-iife-module-pattern.js`](examples/05-closure-with-iife-module-pattern.js)

> **Tóm gọn 1 câu:** Ba "mảnh ghép" — hàm lồng, dùng biến ngoài, trả ra ngoài — thiếu một mảnh là closure không hình thành.

## ✅ Điểm mạnh

Mục này tóm lại vì sao closure là kỹ thuật nền của JavaScript hiện đại — từ private state đến React hooks đều có dáng bóng của nó.

1. **Viết code gọn**: tạo function factory (hàm sản xuất hàm) mà không cần class — functional style, less boilerplate.
2. **Biểu diễn tính private trong OOP**: biến nội bộ không lộ ra ngoài, chỉ lộ API trả về — encapsulation mà không cần class.
3. **Lưu giữ trạng thái** giữa các lần gọi (counter, cache, storage) một cách tự nhiên — stateful function without class.
4. **Giữ giá trị mới nhất** của biến (như `counter` tăng dần) — không bị snapshot cũ, closure luôn access current value.
5. **Là nền tảng của các pattern hiện đại**: currying, memoization, module, hooks (React `useState`/`useEffect` về bản chất dựa trên closure).
6. **Tạo ra nhiều "instance" độc lập**: mỗi lần gọi `createX()` có phạm vi riêng — như factory tạo objects mà không cần `new`.
7. **Data hiding without class** — trước ES2022 private fields (`#field`), closure là cách duy nhất để private state.
8. **Function composition friendly** — closures dễ compose thành pipeline: `pipe(f, g, h)(x)`.
9. **Event handler state retention** — mỗi listener có state riêng qua closure — không cần global variables.
10. **Memoization natural** — cache trong closure persist across calls, no external state needed.

> **Tóm gọn 1 câu:** Closure cho bạn "bộ nhớ riêng của hàm": giữ state giữa các lần gọi mà không cần class hay biến global.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" của closure — đọc để hiểu vì sao closure dễ gây memory leak và bug vòng lặp.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|---|---|---|
| 1 | Biến trong closure không bị dọn | Giữ tham chiếu lâu → **memory leak** — 1 trong 4 nguyên nhân chính gây rò rỉ bộ nhớ trong JS ([`examples/06-bay-thuong-gap-han-che.js`](examples/06-bay-thuong-gap-han-che.js)) | Chủ động null ra tham chiếu khi không còn dùng |
| 2 | Không hiểu rõ "tham chiếu mới nhất" | Bug trong vòng lặp — ví dụ gắn `setTimeout` trong `for` ([`examples/07-bay-thuong-gap-han-che.js`](examples/07-bay-thuong-gap-han-che.js)) | Dùng `let` trong loop để mỗi iteration có scope riêng |
| 3 | Quá nhiều closure lồng nhau | Code khó đọc, khó debug — scope chain dài, khó track variable origin | Giới hạn độ sâu closure tối đa 2-3 cấp |
| 4 | Quên release module lớn | Bộ nhớ bị chiếm mãi khi không còn dùng | Chủ động "release" (null ra tham chiếu) khi xong |
| 5 | Closure overhead | Mỗi closure tạo scope chain mới — memory cost cao hơn plain function | Tránh closure trong hot loops |
| 6 | Debug khó | Stack trace hiện closure function tên anonymous, khó trace origin | Đặt tên hàm rõ ràng, document closure intent |
| 7 | Testing khó | Private state không thể unit test trực tiếp | Test qua public API của closure |
| 8 | Circular reference risk | Closure giữ reference đến object và object giữ reference đến closure → GC không collect được | Dùng `WeakRef` cho retention không bắt buộc |

> **Tóm gọn 1 câu:** Vali của closure "không tự mở trút đồ": biến được giữ sẽ sống theo closure — quên thả tham chiếu là bộ nhớ bị chiếm mãi.

## 💡 Khi nào dùng

Mục này là thực đơn tình huống — từ factory, private state đến React hooks đều là "sân nhà" của closure.

1. **Tạo factory/function riêng với cấu hình cố định** (`createLogger("Info")`) — hàm được customize bởi closure state.
2. **Bộ đếm, cache, storage private** có API nhỏ gọn — counter, memoized function, localStorage wrapper.
3. **Đóng gói state cho widget/module** mà không cần class — lightweight alternative to OOP.
4. **Trong hàm `useState`/`useEffect` của React** — hooks thực chất là closure pattern, tránh bắt được biến cũ — hiểu closure để tránh bug.
5. **Xử lý sự kiện/timer cần nhớ biến tại thời điểm tạo** — each listener có captured state riêng.
6. **Currying và partial application** — `const add = a => b => a + b; const add5 = add(5);`
7. **Middleware pattern** — mỗi middleware có closure state, chainable.
8. **Event bus với private listeners** — module pattern với closure giữ listeners array.

> **Tóm gọn 1 câu:** Cần "trí nhớ riêng" cho hàm — đếm, cache, giữ cấu hình — mà không muốn dựng class: đó chính là lúc closure vào việc.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này gồm 10 ví dụ xếp từ cơ bản đến nâng cao — đọc code theo thứ tự là thấy được lộ trình từ counter đến memory leak detection.

| # | Ví dụ | Nội dung | Code |
|---|---|---|---|
| 1 | Counter kinh điển (file `app.js`) | Hàm `createCounter` giữ `counter` private, mỗi lần gọi tăng dần | [📄 `08-...app.js`](examples/08-vi-du-1-counter-kinh-ien-file-app.js) |
| 2 | Factory nhớ "namespace" (file `app.js`) | `createLogger(namespace)` trả về hàm log "nhớ" namespace đã đóng gói | [📄 `09-...app.js`](examples/09-vi-du-2-factory-nho-namespace-file-app.js) |
| 3 | Multiple independent counters | Mỗi lần gọi factory tạo phạm vi riêng — các counter độc lập, không ảnh hưởng nhau | [📄 `10-...ters.js`](examples/10-vi-du-3-multiple-independent-counters.js) |
| 4 | Memoization với closure | Cache kết quả nằm trong closure, persist giữa các lần gọi | [📄 `11-...sure.js`](examples/11-vi-du-4-memoization-voi-closure.js) |
| 5 | Closure trong vòng lặp — bug và fix | Bug `setTimeout` trong `for` với `var` và cách fix bằng `let` | [📄 `12-...bug.js`](examples/12-vi-du-5-closure-trong-vong-lap-bug.js) |
| 6 | CreateStorage — localStorage wrapper với closure | Module đọc/ghi localStorage với `store` được closure giữ kín | [📄 `13-...sure.js`](examples/13-vi-du-6-createstorage-localstorage-wrapper-voi-closure.js) |
| 7 | Currying với closure | `add = a => b => a + b` — closure giữ tham số đầu để tạo hàm partial | [📄 `14-...sure.js`](examples/14-vi-du-7-currying-voi-closure.js) |
| 8 | Event handler với closure state | Mỗi listener có captured state riêng qua closure — không cần global | [📄 `15-...tate.js`](examples/15-vi-du-8-event-handler-voi-closure-state.js) |
| 9 | Module pattern — complete example | IIFE + closure tạo module hoàn chỉnh với public/private API | [📄 `16-...mple.js`](examples/16-vi-du-9-module-pattern-complete-example.js) |
| 10 | Memory leak detection và prevention | Phát hiện closure bị giữ lại và cách ngăn memory leak | [📄 `17-...tion.js`](examples/17-vi-du-10-memory-leak-detection-va-prevention.js) |

> **Tóm gọn 1 câu:** Từ counter đến memory leak — 10 ví dụ là 10 buổi "sử dụng vali đúng cách": giữ được đồ cần, thả được đồ thừa.

## 🔬 So sánh với alternatives

Mục này đặt closure cạnh các cách tạo private state khác — đọc để biết khi nào closure nhẹ nhàng hơn class.

| Pattern | Ưu điểm | Nhược điểm | So với closure |
|---|---|---|---|
| **Closure** | Private state, no class needed | Memory leak risk, harder debug | Baseline |
| **Class + #private** | Native privacy, better tooling | ES2022+, class overhead | Closure lighter, class more explicit |
| **Module pattern (IIFE)** | Proven, works everywhere | Verbose, manual management | Closure is the mechanism behind it |
| **ES Modules** | Native, tree-shaking | No runtime privacy (all exports public) | Closure for private state, modules for public API |
| **Global variables** | Simple | Namespace pollution, no privacy | Closure: private vs global: public |
| **Object properties** | Accessible, editable | No true privacy | Closure: private vs object: public |

> **Cách đọc bảng này:** mỗi dòng là một pattern cạnh tranh với closure; cột **So với closure** trực tiếp trả lời "dòng này hơn hay kém closure ở điểm gì". Dòng Class + `#private` đáng đọc nhất nếu bạn đến từ nền tảng OOP.

## 📊 Performance & Best Practices

Mục này nói về chi phí bộ nhớ và thói quen viết tốt — đọc để tận dụng closure mà không "nuốt" RAM.

**Performance**:
- Closure có overhead nhỏ do tạo scope chain — ~10-20% slower than plain function.
- Memory cost: mỗi closure giữ reference đến outer scope variables — không GC'd until closure dead.
- Deep closure chains (nested closures) — scope chain lookup slightly slower, negligible.
- **Memory leak là vấn đề thực sự** — closure giữ reference forever unless explicitly released.

**Best practices**:
- **Always null/release closure when done** — prevent memory leak, especially in long-running apps.
- **Prefer primitive capture over object capture** — `const len = arr.length; return () => len;` better than `return () => arr.length;`.
- **Use `let` in loops** — each iteration gets its own closure scope, avoid var sharing bug.
- **Limit closure depth** — max 2-3 cấp, quá sâu = khó debug, memory overhead.
- **Memoization with care** — cache size bounded, clear cache when memory pressure.
- **Document closure intent** — comment why closure is used, what state it captures.
- **Prefer classes for complex state** — class + `#private` fields clearer than deep closures.
- **Use WeakRef for optional retention** — ES2021 `WeakRef` allow GC to collect underlying object.
- **Avoid closure in hot loops** — function call + closure overhead can matter in tight loops.
- **Test for memory leaks** — Chrome DevTools Memory panel, look for retained closures.

**Quy tắc "3 nên — 3 không"**:
- ✅ Nên null reference khi không cần closure nữa.
- ✅ Nên dùng `let` trong loop + async callback.
- ✅ Nên document closure purpose in code.
- ❌ Không nên closure giữ large object không cần thiết.
- ❌ Không nên nested closure quá 3 cấp.
- ❌ Không nên quên release closure trong long-running app.

> **Tóm gọn 1 câu:** Closure mạnh ở "ghi nhớ" và nguy hiểm ở "không quên được": giữ đúng thứ cần giữ, chủ động thả khi xong — đó là toàn bộ nghệ thuật.

## 🔗 Liên kết chéo

- Tổng quan Scope & Closure: `09_functions/02_scope-closure-strict-mode/README.md` — overview.
- IIFE: `09_functions/02_scope-closure-strict-mode/02_iife/` — IIFE + closure = module pattern.
- Strict mode: `09_functions/02_scope-closure-strict-mode/01_strict-mode/` — strict mode effect on closure.
- Call stack: `09_functions/02_scope-closure-strict-mode/05_function-stack/` — closure execution context.
- Arrow functions: `09_functions/01_parameters-and-arrow/03_arrow-functions/` — arrow trong closure.
- Recursion: `09_functions/01_parameters-and-arrow/04_recursion/` — recursive closure (memoization).
- Arguments object: `09_functions/01_parameters-and-arrow/05_arguments-object/` — arguments trong closure.
- Callbacks: `09_functions/01_parameters-and-arrow/01_callbacks/` — callback trong closure context.
- Non-blocking I/O: `09_functions/02_scope-closure-strict-mode/04_non-blocking-io/` — closure trong async callbacks.
