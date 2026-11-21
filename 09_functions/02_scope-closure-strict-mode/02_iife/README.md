# IIFE — Hàm được gọi ngay lập tức (Thực hành chi tiết) — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

**IIFE** (Immediately Invoked Function Expression) là một hàm được **định nghĩa và gọi ngay lập tức** trong cùng một biểu thức — như nồi cơm điện vừa cắm là vừa nấu luôn: định nghĩa xong là chạy ngay, không cần gọi lần hai. Cú pháp điển hình:

> 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

Giải thích các phần:
- `(function () { ... })` — bọc hàm trong `()` để nó được hiểu là một **expression** (không phải khai báo hàm thông thường).
- `()` ngay sau đó — **gọi hàm** luôn.

IIFE còn được gọi là **self-invoking function** và tạo ra một **phạm vi riêng (private scope)**: biến bên trong không truy cập được từ ngoài, nhưng bên trong có thể dùng mọi thứ bên ngoài. Đó chính là công cụ "che giấu dữ liệu" cổ điển trước khi ES6 có module system.

Ví dụ mạnh nhất trong README — mô-đun `app2` bằng IIFE: biến `cars` giữ kín bên trong, bên ngoài chỉ thao tác qua các hàm `all`, `add`, `delete`, `update` được trả về. Điểm lợi: bên ngoài không thể đặt `app.cars = null` làm hỏng dữ liệu như phiên bản `app` thường.

**Cơ chế**: IIFE tạo một execution context mới, push lên call stack, thực thi, rồi pop ra. Biến local trong IIFE bị discard sau khi hàm return — chỉ những gì được trả về qua closure mới sống sót.

> **Tóm gọn 1 câu:** IIFE là "hàm bốc cháy": định nghĩa và chạy ngay một lần, để lại đúng những gì nó trả về — còn lại thì biến bên trong biến mất sạch.

## 📐 Cấu trúc / Cú pháp

Mục này đi từ cú pháp cơ bản đến module pattern với IIFE — đọc để nắm hai dấu `()` (bọc và gọi) là hai "chìa khóa" của IIFE.

### Cú pháp cơ bản
> 📄 **Code ví dụ:** [`examples/02-cu-phap-co-ban.js`](examples/02-cu-phap-co-ban.js)

### IIFE với parameters
> 📄 **Code ví dụ:** [`examples/03-iife-voi-parameters.js`](examples/03-iife-voi-parameters.js)

### IIFE trả về giá trị — module pattern
> 📄 **Code ví dụ:** [`examples/04-iife-tra-ve-gia-tri-module-pattern.js`](examples/04-iife-tra-ve-gia-tri-module-pattern.js)

### IIFE với return object (enhanced)
> 📄 **Code ví dụ:** [`examples/05-iife-voi-return-object-enhanced.js`](examples/05-iife-voi-return-object-enhanced.js)

> **Tóm gọn 1 câu:** IIFE = bọc hàm trong `()` + gọi ngay bằng `()` — và mọi thứ bên trong "đóng cửa" với thế giới bên ngoài trừ phần return.

## ✅ Điểm mạnh

Mục này tóm lại vì sao IIFE từng là "vua đóng gói" trước thời ES modules — private scope thật sự không cần thư viện.

1. **Tạo phạm vi riêng** — không tạo biến global, không xung đột tên khi dùng nhiều thư viện — solve namespace pollution problem.
2. **Private dữ liệu thật sự** — dễ dàng giấu trạng thái nội bộ và chỉ lộ API cần thiết qua returned object.
3. **Gọi ngay, trả về luôn kết quả/object** — gọn cho khởi tạo một lần, setup code.
4. **Là nền tảng của pattern "module pattern"** trước ES6 modules — giải pháp encapsulation đầu tiên trong JS.
5. **Gom được logic khởi tạo** — ví dụ gắn sự kiện, khởi tạo state, one-time setup — một chỗ, một lần duy nhất.
6. **Trả về object/function qua biến gán** — `const app = (function(){ ... return {...} })();` — clean assignment.
7. **Closure-based privacy** — biến private được closure giữ lại, không accessible từ external scope.
8. **No global leakage** — mọi biến trong IIFE là local, không rò rỉ ra global scope.
9. **Self-documenting** — IIFE structure signals "this is a module, here's its public API".
10. **Works in all JS environments** — browser, Node.js, strict/non-strict mode đều hoạt động.

> **Tóm gọn 1 câu:** IIFE là "phòng kín chạy một lần": không rò rỉ biến ra ngoài, chỉ giao API qua return — đúng chất đóng gói.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" của IIFE — đọc để biết dấu `;` và dấu `()` gọi là hai chỗ dễ mất ngủ nhất.

1. **Phải có dấu `;` trước IIFE** — nếu dòng trước kết thúc bằng biểu thức (tự động chèn `;` bị bỏ qua), dễ gây lỗi ghép hai câu lệnh lại với nhau.
   > 📄 **Code ví dụ:** [`examples/06-bay-thuong-gap-han-che.js`](examples/06-bay-thuong-gap-han-che.js)

2. **Có thể ép bằng toán tử khác** thay `()` như `!function(){...}()`, `+`, `-`... nhưng kém đọc — không khuyến khích.
   > 📄 **Code ví dụ:** [`examples/07-bay-thuong-gap-han-che.js`](examples/07-bay-thuong-gap-han-che.js)

3. **IIFE tạo ra một phạm vi qua mỗi lần gọi** — tạo quá nhiều thì tốn bộ nhớ như các hàm thường (mỗi execution context tốn memory).
4. **Bản thân nó không giải quyết hoàn toàn việc chia module lớn** — hiện đại nên dùng ES modules (`import`/`export`) thay IIFE.
5. **Cú pháp dễ quên dấu `()` gọi** — viết sai thành khai báo thường (function declaration) thay vì expression.
   > 📄 **Code ví dụ:** [`examples/08-bay-thuong-gap-han-che.js`](examples/08-bay-thuong-gap-han-che.js)
6. **IIFE không có tên** — khó debug, stack trace sẽ hiện `anonymous`.
7. **Cannot be hoisted** — phải định nghĩa trước khi gọi (nhưng vì gọi ngay nên không có vấn đề).
8. **Return value lost if not assigned** — `(function(){ return 42; })(); // 42 lost!`

> **Tóm gọn 1 câu:** Bẫy số một của IIFE là "quên `;` phía trước" — dòng code ngay trên nó có thể nuốt luôn cả IIFE.

## 💡 Khi nào dùng

Mục này là thực đơn tình huống — chủ yếu xoay quanh code một lần chạy, đóng gói privacy và môi trường không có module system.

1. **Bọc code khởi tạo/khởi tạo một lần** (hide helpers, khởi tạo state) — setup code chạy một lần duy nhất.
2. **Tạo module "private"** cho dữ liệu nhạy cảm — như ví dụ `app2` với `cars` được giữ kín.
3. **Tránh xung đột biến toàn cục** khi nhúng nhiều thư viện — mỗi thư viện trong IIFE riêng.
4. **Khi cần một phạm vi đóng gói nhanh** trong script không có module system — legacy code, browser < ES2015.
5. **Plugin/widget initialization** — encapsulate plugin state, expose public API.
6. **One-time configuration** — read config from DOM/server, compute derived state, return initialized object.
7. **Avoiding global namespace pollution** — trong page có nhiều scripts từ nhiều sources.

> **Tóm gọn 1 câu:** IIFE là lựa chọn số một khi cần "phòng kín nhanh" mà không có hệ thống module — nhưng code mới thì nên ưu tiên ES modules.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này gồm 10 ví dụ xếp từ cơ bản đến nâng cao — đọc code theo thứ tự là thấy được lộ trình từ IIFE thuần đến security sandbox.

### Ví dụ 1: Cơ bản IIFE (file `app.js`)
> 📄 **Code ví dụ:** [`examples/09-vi-du-1-co-ban-iife-file-app.js`](examples/09-vi-du-1-co-ban-iife-file-app.js)

### Ví dụ 2: Module private bằng IIFE (file `app.js`)
> 📄 **Code ví dụ:** [`examples/10-vi-du-2-module-private-bang-iife-file.js`](examples/10-vi-du-2-module-private-bang-iife-file.js)

### Ví dụ 3: IIFE so sánh với regular object — privacy
> 📄 **Code ví dụ:** [`examples/11-vi-du-3-iife-so-sanh-voi-regular.js`](examples/11-vi-du-3-iife-so-sanh-voi-regular.js)

### Ví dụ 4: IIFE với params — module factory
> 📄 **Code ví dụ:** [`examples/12-vi-du-4-iife-voi-params-module-factory.js`](examples/12-vi-du-4-iife-voi-params-module-factory.js)

### Ví dụ 5: IIFE return function — counter pattern
> 📄 **Code ví dụ:** [`examples/13-vi-du-5-iife-return-function-counter-pattern.js`](examples/13-vi-du-5-iife-return-function-counter-pattern.js)

### Ví dụ 6: IIFE — one-time setup
> 📄 **Code ví dụ:** [`examples/14-vi-du-6-iife-one-time-setup.js`](examples/14-vi-du-6-iife-one-time-setup.js)

### Ví dụ 7: IIFE với arrow function
> 📄 **Code ví dụ:** [`examples/15-vi-du-7-iife-voi-arrow-function.js`](examples/15-vi-du-7-iife-voi-arrow-function.js)

### Ví dụ 8: IIFE — avoiding global pollution
> 📄 **Code ví dụ:** [`examples/16-vi-du-8-iife-avoiding-global-pollution.js`](examples/16-vi-du-8-iife-avoiding-global-pollution.js)

### Ví dụ 9: IIFE với AMD/UMD pattern (legacy module systems)
> 📄 **Code ví dụ:** [`examples/17-vi-du-9-iife-voi-amd-umd-pattern.js`](examples/17-vi-du-9-iife-voi-amd-umd-pattern.js)

### Ví dụ 10: IIFE — security sandbox
> 📄 **Code ví dụ:** [`examples/18-vi-du-10-iife-security-sandbox.js`](examples/18-vi-du-10-iife-security-sandbox.js)

> **Tóm gọn 1 câu:** Từ "nồi cơm nấu ngay" đến security sandbox — mỗi ví dụ là một cách tận dụng phạm vi kín của IIFE.

## 🔬 So sánh với alternatives

Mục này đặt IIFE cạnh các phương án đóng gói hiện đại hơn — đọc để biết IIFE còn "đứng vững" ở đâu.

| Phương án | Ưu điểm | Nhược điểm | Phù hợp khi |
|---|---|---|---|
| **IIFE** | Private scope, no deps | Verbose, manual management | Legacy code, simple modules |
| **ES Modules** | Native, tree-shaking, import/export | Browser/Node support needed | Modern projects (recommended) |
| **Class + #private** | Native privacy, OOP style | ES2022+, no IE support | Class-based architecture |
| **Object literal** | Simple, no boilerplate | No privacy, all public | Simple data containers |
| **Module pattern (Crockford)** | Proven, well-known | Verbose IIFE wrapper | Legacy codebases |

> **Cách đọc bảng này:** mỗi dòng là một cách đóng gói code; cột **Ưu điểm / Nhược điểm** cân nhắc giúp bạn, cột **Phù hợp khi** trả lời trực tiếp "dùng dòng này lúc nào". Dòng ES Modules là hướng khuyến nghị cho code mới.

## 📊 Performance & Best Practices

Mục này nói về chi phí bộ nhớ và thói quen viết tốt — đọc để dùng IIFE đúng chỗ mà không nhớt rộng.

**Performance**:
- IIFE có overhead tương đương function call — negligible.
- Closure trong IIFE giữ reference — memory được giữ until IIFE result GC'd.
- Multiple IIFEs — mỗi IIFE tạo new execution context — acceptable cost.
- IIFE return value assigned to variable — variable holds reference to returned object, not the IIFE scope.

**Best practices**:
- **Luôn có `;` trước IIFE** — phòng ngừa script concatenation issues.
- **Dùng `()` wrap** — clear nhất, readable nhất, recommended pattern.
- **Assign result to named variable** — `const module = (function(){ ... })();` — easier to debug.
- **Prefer ES modules** cho code mới — IIFE là legacy pattern, ES modules cleaner và có tooling support.
- **Keep IIFE small** — nếu logic phức tạp, split thành named functions bên trong.
- **Use arrow IIFE** cho concise one-liners — `const double = ((x) => x * 2)(5);`
- **Don't overuse** — mỗi IIFE thêm complexity, dùng khi thực sự cần privacy.
- **Return only public API** — keep internals truly private, don't expose internal references.
- **Test IIFE module** — ensure private state cannot be mutated from outside.

**Quy tắc "3 nên — 3 không"**:
- ✅ Nên dùng IIFE khi cần private scope trong legacy code.
- ✅ Nên luôn có `;` trước IIFE.
- ✅ Nên assign result to named constant.
- ❌ Không nên dùng IIFE thay ES modules trong project mới.
- ❌ Không nên quên `;` trước IIFE — risk syntax error.
- ❌ Không nên expose internal references qua returned object.

> **Tóm gọn 1 câu:** IIFE là "phòng kín nhanh": nhớ dấu `;` phía trước, gán kết quả vào biến có tên, và để ES modules đảm nhiệm việc đóng gói lớn.

## 🔗 Liên kết chéo

- Tổng quan Scope & Closure: `09_functions/02_scope-closure-strict-mode/README.md` — overview of all concepts.
- Strict mode: `09_functions/02_scope-closure-strict-mode/01_strict-mode/` — strict mode trong IIFE context.
- Closure: `09_functions/02_scope-closure-strict-mode/03_closure/` — closure là cơ chế enabling IIFE privacy.
- Call stack: `09_functions/02_scope-closure-strict-mode/05_function-stack/` — IIFE execution context on stack.
- Arrow functions: `09_functions/01_parameters-and-arrow/03_arrow-functions/` — arrow IIFE pattern.
- Functions overview: `09_functions/README.md` — where IIFE fits in the function learning path.
- Callbacks: `09_functions/01_parameters-and-arrow/01_callbacks/` — callback trong IIFE module.
- Exceptional handling: `07_exceptional-handling/` — error handling trong IIFE.
