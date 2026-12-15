# Call Stack và Scope Chain (Function Stack) — Thực hành chi tiết — [Level: Advanced]

## 🔑 Khái niệm cốt lõi

**Call stack** (ngăn xếp gọi hàm) là cơ chế JavaScript dùng để theo dõi "đang chạy hàm nào, hàm nào chờ kết quả". Hoạt động theo nguyên tắc **LIFO** (Last In, First Out): hàm nào được gọi sau cùng thì chạy xong và **pop** ra trước, hàm gọi trước "đứng chờ". Hãy hình dung một chồng đĩa: đĩa nào xếp sau cùng nằm trên đỉnh và được lấy ra trước — ai gọi sau cùng thì xong trước.

> 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

Thứ tự khi chạy: `a` → `b` → `c` (push lần lượt), rồi `c` xong → pop, `b` xong → pop, `a` xong → pop. Mỗi lần gọi hàm tạo **một execution context** (bối cảnh thực thi) — chứa biến cục bộ, `this`, phạm vi — và context đó nằm trên ngăn xếp cho đến khi hàm trả về.

**Scope chain** (chuỗi phạm vi) là chuỗi các phạm vi mà JavaScript **dò tìm biến** từ trong ra ngoài. Hàm con nhìn thấy biến của mình, rồi của hàm cha, rồi global — nhưng không phải ngược lại.

> 📄 **Code ví dụ:** [`examples/02-khai-niem-cot-loi.js`](examples/02-khai-niem-cot-loi.js)

Khi tìm biến `g` trong `inner`: không có trong `inner` → nhìn lên `outer` → không có → nhìn ra global → thấy `g = 1`. Đó chính là scope chain.

**Hai khái niệm này kết hợp**: call stack quản lý execution context (ai đang chạy), scope chain quản lý variable lookup (biến tìm ở đâu). Cùng nhau chúng tạo nên **dynamic scoping model** của JavaScript.

> **Tóm gọn 1 câu:** Call stack là "chồng đĩa" quản lý ai đang chạy, scope chain là "thang tìm đồ" từ phòng trong ra ngoài nhà — hai cơ chế này chi phối toàn bộ việc hàm chạy và tìm biến.

## 📐 Cấu trúc / Cú pháp

Mục này demo cơ chế stack và scope chain trên code thật, kèm công cụ xem stack (`console.trace`, stack trace) — đọc để biết "ai gọi ai" khi debug.

### Call Stack mechanics
> 📄 **Code ví dụ:** [`examples/03-call-stack-mechanics.js`](examples/03-call-stack-mechanics.js)

### Scope chain lookup
> 📄 **Code ví dụ:** [`examples/04-scope-chain-lookup.js`](examples/04-scope-chain-lookup.js)

### console.trace() — inspect call stack
> 📄 **Code ví dụ:** [`examples/05-console-trace-inspect-call-stack.js`](examples/05-console-trace-inspect-call-stack.js)

### Error stack trace
> 📄 **Code ví dụ:** [`examples/06-error-stack-trace.js`](examples/06-error-stack-trace.js)

> **Tóm gọn 1 câu:** Call stack là "chồng đĩa" (vào sau ra trước), scope chain là "thang tìm đồ" (từ trong ra ngoài) — hai cơ chế quản lý thực thi và tìm biến của JS.

## ✅ Điểm mạnh

Mục này tóm lại vì sao hiểu stack/scope chain nâng hẳn kỹ năng debug của bạn.

1. **Giúp debug stack trace** dễ dàng: đọc từ dưới lên biết "ai gọi ai" — xác định origen lỗi nhanh.
2. **`console.trace()` là công cụ in call stack chuẩn**, sẵn có — không cần thư viện bên ngoài, debug inline.
3. **Hiểu call stack giải thích được lỗi "Maximum call stack size exceeded"** (đệ quy vô hạn) — known limitation.
4. **Scope chain giải thích cơ chế closure** và phạm vi biến một cách trực quan — closure = function + reference to outer scope.
5. **Nhận biết được giới hạn**: đệ quy sâu bao nhiêu có thể nổ ngăn xếp — thường ~10k-15k frames trong V8.
6. **Là nền tảng để hiểu bất đồng bộ** (event loop) và `this` binding — call stack empty = event loop processing callbacks.
7. **Visualizing execution** — vẽ call stack giúp understanding flow, đặc biệt với recursive functions.
8. **Profiler integration** — Chrome DevTools Performance tab hiển thị call stack timeline — identify bottlenecks.
9. **Error boundaries in React** — error stack trace giúp component identify where error originated.
10. **Understanding hoisting** — call stack + scope chain explain why function declarations hoisted but not expressions.

> **Tóm gọn 1 câu:** Hiểu stack là hiểu "chuyện gì đang chạy", hiểu scope chain là hiểu "biến sống ở đâu" — hai chìa khóa debug của mọi lỗi khó.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" của stack/scope chain — đọc để biết vì sao đệ quy nổ stack và thứ tự thực thi dễ nhầm chỗ nào.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|---|---|---|
| 1 | Call stack có giới hạn độ sâu | Đệ quy không kiểm soát sẽ tràn ngăn xếp (stack overflow) | Luôn có base case; depth > 1000 thì convert to iterative — [📄 `07-...che.js`](examples/07-bay-thuong-gap-han-che.js) |
| 2 | Mỗi lần gọi hàm đều tốn bộ nhớ cho execution context | Lồng/đệ quy quá nhiều gây tốn tài nguyên | Giới hạn lồng 2-3 cấp function calls — [📄 `08-...che.js`](examples/08-bay-thuong-gap-han-che.js) |
| 3 | Scope chain giúp truy cập biến ngoài nhưng cũng là nơi closure giữ tham chiếu | Memory leak risk (xem `03_closure`) | Thám chiếu khi không còn cần; hiểu closure để kiểm soát |
| 4 | Thứ tự "ngược" của stack (hàm gọi sau chạy trước) | Người mới dễ nhầm thứ tự thực thi | Vẽ call stack hoặc dùng `console.trace()` để quan sát — [📄 `09-...che.js`](examples/09-bay-thuong-gap-han-che.js) |
| 5 | Không thể nhìn trực tiếp call stack khi code chưa chạy | Cần breakpoint hoặc `console.trace()` tại runtime | Dùng `console.trace()` inline hoặc breakpoint trong DevTools |
| 6 | Async callbacks không nằm trên call stack cùng lúc | Chúng enqueue vào callback queue, chỉ push khi stack empty | Hiểu event loop model trước khi debug luồng async — [📄 `10-...che.js`](examples/10-bay-thuong-gap-han-che.js) |
| 7 | Stack trace bị truncate trong một số environment | Deep recursion chỉ hiển thị top frames | Dùng source maps / error grouping (Sentry) để truy vết |

> **Tóm gọn 1 câu:** Chồng đĩa có giới hạn số tầng: đệ quy không phanh là tràn stack, và hàm lồng quá sâu vừa tốn bộ nhớ vừa khó debug.

## 💡 Khi nào dùng

Mục này là thực đơn tình huống — từ debug "ai gọi ai" đến profiling và giải thích stack overflow.

1. **Debug 1 lỗi "hàm này được gọi từ đâu"** — mở DevTools Sources/Console stack trace, đọc từ dưới lên.
2. **Kiểm tra ngăn xếp trong thời gian chạy** bằng `console.trace()` — inline debugging, no breakpoint needed.
3. **Giải thích lỗi tràn ngăn xếp** khi đệ quy — identify missing base case hoặc depth too large.
4. **Tối ưu vòng lặp/đệ quy** để tránh gọi hàm lồng quá sâu — convert to iterative nếu depth > 1000.
5. **Học closure, bất đồng bộ và event loop** — mọi thứ đều xoay quanh call stack (ai đang chạy) và scope chain (biến ở đâu).
6. **Performance profiling** — Chrome DevTools Call Tree xem function call hierarchy, identify hot paths.
7. **Error monitoring** (Sentry, LogRocket) — stack trace giúp group và prioritize errors by origin.
8. **Code review** — understand call depth and potential stack overflow risks in recursive code.

> **Tóm gọn 1 câu:** Bất cứ khi nào cần trả lời "ai gọi ai" hoặc "biến này từ đâu ra" — stack trace và scope chain là hai công cụ đầu tiên phải mở ra.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này gồm 10 ví dụ xếp từ cơ bản đến nâng cao — đọc code theo thứ tự là thấy được lộ trình từ trace đến custom stack.

| # | Ví dụ | Nội dung | Code |
|---|---|---|---|
| 1 | Call stack trace (file `app.js`) | Quan sát thứ tự push/pop hàm qua stack trace | [📄 `11-...app.js`](examples/11-vi-du-1-call-stack-trace-file-app.js) |
| 2 | Scope chain — inner tìm biến qua chuỗi phạm vi | Lookup biến inner → outer → global | [📄 `12-...bien.js`](examples/12-vi-du-2-scope-chain-inner-tim-bien.js) |
| 3 | Stack overflow — đệ quy không base case | Đệ quy thiếu base case gây tràn stack | [📄 `13-...khong.js`](examples/13-vi-du-3-stack-overflow-e-quy-khong.js) |
| 4 | Stack depth test — giới hạn bao nhiêu? | Test độ sâu stack V8 cho phép (~10k-15k frames) | [📄 `14-...han.js`](examples/14-vi-du-4-stack-depth-test-gioi-han.js) |
| 5 | Async — call stack vs callback queue | Callback enqueue và chỉ chạy khi stack empty | [📄 `15-...back.js`](examples/15-vi-du-5-async-call-stack-vs-callback.js) |
| 6 | Understanding "who called whom" with trace | Dùng trace để xác định "ai gọi ai" | [📄 `16-...with.js`](examples/16-vi-du-6-understanding-who-called-whom-with.js) |
| 7 | Scope chain với block scope (let/const) | Block scope ảnh hưởng variable lookup | [📄 `17-...cope.js`](examples/17-vi-du-7-scope-chain-voi-block-scope.js) |
| 8 | Execution context creation steps | Các bước tạo execution context khi gọi hàm | [📄 `18-...teps.js`](examples/18-vi-du-8-execution-context-creation-steps.js) |
| 9 | Stack visualization — recursive factorial | Trực quan hóa stack với đệ quy factorial | [📄 `19-...rial.js`](examples/19-vi-du-9-stack-visualization-recursive-factorial.js) |
| 10 | Using new Error().stack for custom tracing | Tự lấy stack bằng `new Error().stack` | [📄 `20-...for.js`](examples/20-vi-du-10-using-new-error-stack-for.js) |

> **Tóm gọn 1 câu:** Từ đọc stack trace đến tự lấy stack bằng `new Error().stack` — mỗi ví dụ là một mức "soi" sâu hơn vào chồng đĩa gọi hàm.

## 🔬 So sánh với alternatives

Mục này đặt call stack và scope chain cạnh các công cụ/phương pháp thay thế — đọc để biết khi nào dùng cái nào để truy vết.

| Khái niệm | Call Stack | Scope Chain | Alternative |
|---|---|---|---|
| **Execution tracking** | Call stack (LIFO) | — | Debuggers, profilers |
| **Variable lookup** | — | Scope chain (inner→outer) | Symbol tables, AST analysis |
| **Error origin** | Stack trace | — | Source maps, error boundaries |
| **Memory management** | Stack allocation | Closure heap allocation | GC traces, heap snapshots |

> **Cách đọc bảng này:** mỗi dòng là một loại câu hỏi (truy vết thực thi, tìm biến, tìm nguồn lỗi, quản lý bộ nhớ); đọc ngang để biết công cụ nào trả lời câu hỏi đó — call stack, scope chain hay công cụ bên ngoài.

## 📊 Performance & Best Practices

Mục này nói về chi phí và thói quen viết tốt — đọc để code không tự đào hố stack overflow.

**Performance**:
- Call stack push/pop: ~nanoseconds — negligible overhead.
- Scope chain lookup: O(depth) — deeper scopes = slightly slower variable access.
- Stack depth limit: ~10k-15k frames in V8 — recursive functions should respect this.
- `console.trace()` overhead: moderate — avoid in hot loops, use for debugging only.

**Best practices**:
- **Luôn có base case** trong recursive functions — prevent stack overflow.
- **Giới hạn recursion depth** — nếu > 1000, convert to iterative hoặc dùng tail recursion (không được JS optimize).
- **Dùng `console.trace()`** khi debug gọi hàm — hiểu flow, identify unexpected calls.
- **Profile call stack** trong DevTools — Performance tab → Call Tree — identify hot functions.
- **Avoid deep nesting** — max 2-3 cấp function calls cho readability và performance.
- **Use tail-call optimization** (theoretical) — viết recursive function dạng tail call, mặc dù JS engines chưa optimize.
- **Understand async call stack** — callbacks không nằm trên stack cùng lúc, chúng enqueue vào queue.
- **Monitor stack size** trong production — error boundary, retry logic cho deep recursion.
- **Source maps** — debug minified code với stack trace readable.
- **Error.stack parsing** — automate error grouping by stack trace patterns.

**Quy tắc "3 nên — 3 không"**:
- ✅ Nên dùng `console.trace()` để debug call flow.
- ✅ Nên giới hạn recursion depth < 1000 — convert to iterative khi cần.
- ✅ Nên hiểu scope chain để debug closure và variable lookup bugs.
- ❌ Không nên đệ quy không có base case — stack overflow guaranteed.
- ❌ Không nên nest function calls quá 3 cấp — khó debug, maintain.
- ❌ Không nên dùng `console.trace()` trong production hot path — performance hit.

> **Tóm gọn 1 câu:** Stack sinh ra để "chồng" và scope chain sinh ra để "tìm" — kiểm soát độ sâu của cả hai là giữ cho code không tràn và dễ truy vết.

## 🔗 Liên kết chéo

- Tổng quan Scope & Closure: `09_functions/02_scope-closure-strict-mode/README.md` — overview.
- Closure: `09_functions/02_scope-closure-strict-mode/03_closure/` — closure dựa trên scope chain.
- IIFE: `09_functions/02_scope-closure-strict-mode/02_iife/` — IIFE execution context trên stack.
- Strict mode: `09_functions/02_scope-closure-strict-mode/01_strict-mode/` — strict mode effect on execution.
- Recursion: `09_functions/01_parameters-and-arrow/04_recursion/` — recursion stack overflow.
- Non-blocking I/O: `09_functions/02_scope-closure-strict-mode/04_non-blocking-io/` — event loop + call stack interaction.
- Arrow functions: `09_functions/01_parameters-and-arrow/03_arrow-functions/` — lexical this trong scope chain.
- Arguments object: `09_functions/01_parameters-and-arrow/05_arguments-object/` — arguments trong execution context.
- Exceptional handling: `07_exceptional-handling/` — error stack trace trong try/catch.
- Callbacks: `09_functions/01_parameters-and-arrow/01_callbacks/` — callback queue vs call stack.
