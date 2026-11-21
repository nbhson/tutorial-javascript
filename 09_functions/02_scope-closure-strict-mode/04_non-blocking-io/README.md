# Non-blocking I/O — Xử lý không chặn (Thực hành chi tiết) — [Level: Advanced]

## 🔑 Khái niệm cốt lõi

**Non-blocking I/O** là cơ chế *không chặn* luồng xử lý khi chờ thao tác nhập/xuất (I/O). Nghĩa là: khi chương trình đang chờ dữ liệu (đọc file, gọi API, nhập liệu), nó **vẫn tiếp tục chạy các công việc khác** thay vì đứng yên chờ. Ví von: người phục vụ quán cà phê giỏi không đứng chờ một ly pha xong mới đi tiếp — ghi đơn xong thì đi bàn khác, ly nào xong thì bưng ly đó lên.

Hai khái niệm đối lập:

| | Blocking I/O | Non-blocking I/O |
|---|---|---|
| Hành vi | Đợi thao tác xong rồi mới chạy tiếp | Bắt đầu thao tác, quay lại khi có kết quả |
| Hệ quả | Lãng phí thời gian chờ | Tận dụng thời gian để làm việc khác |
| Nhiều việc cùng lúc | Không (đơn luồng, tuần tự) | "Đa nhiệm" trên cùng một luồng |

> **Cách đọc bảng này:** mỗi cột là một chế độ xử lý I/O; đọc ngang từng dòng để thấy sự đối lập — từ hành vi, hệ quả cho đến khả năng đa nhiệm.

Tác giả liên hệ trực quan: hệ điều hành Windows xử lý "đa luồng" vì bạn có thể vừa copy, vừa xóa, vừa chạy nhiều chương trình dù thao tác trước chưa xong. Ngược lại, JavaScript là ngôn ngữ **đơn luồng** — một main thread xử lý mọi việc. Vì vậy JS dùng cơ chế **bất đồng bộ và sự kiện** (async + event loop) để không bị "đứng hình" khi gặp thao tác I/O chậm.

**Điểm mấu chốt cần hiểu**:
- JavaScript **một luồng** nhưng **không chặn** — nhờ `setTimeout`, `fetch`, sự kiện, event loop.
- Khi gặp I/O, gọi hàm **callback / promise** và rời đi làm việc khác; khi xong, tác vụ quay lại thực thi.
- Lập trình hướng sự kiện: chỉ khi có tác động (click, dữ liệu về...) mới xử lý thêm → **tiết kiệm tài nguyên hệ thống** so với chạy quá nhiều luồng thật.

**Sự thật quan trọng**: thư mục này **không có file code** — chỉ có README lý thuyết. Bạn cần tự chạy các ví dụ trong console để cảm nhận behavior.

> **Tóm gọn 1 câu:** Non-blocking I/O là "nghề phục vụ quán đông": một luồng duy nhất nhưng không đứng chờ ai — xong việc nào quay lại việc đó nhờ event loop.

## 📐 Cấu trúc / Cú pháp

Mục này vẽ sơ đồ event loop và đưa pattern async phổ biến — đọc để hiểu "ai xếp hàng, ai được phục vụ trước" trong JavaScript.

### Event Loop cơ bản
```
┌─────────────────────────────────────────┐
│         Call Stack                      │
│  (sync code chạy ở đây)                 │
└─────────────────────────────────────────┘
              ↓ push/pop
┌─────────────────────────────────────────┐
│      Web APIs / Node APIs               │
│  (setTimeout, fetch, fs.readFile...)    │
└─────────────────────────────────────────┘
              ↓ callback enqueue
┌─────────────────────────────────────────┐
│      Callback Queue                     │
│  (đợi call stack rỗng mới chạy)         │
└─────────────────────────────────────────┘
              ↓ process
┌─────────────────────────────────────────┐
│      Event Loop (vòng lặp vô tận)       │
│  "Call stack rỗng chưa? Nếu có,        │
│   đẩy callback từ queue vào stack"      │
└─────────────────────────────────────────┘
```

### Async patterns
> 📄 **Code ví dụ:** [`examples/01-async-patterns.js`](examples/01-async-patterns.js)

### Microtask vs Macrotask
> 📄 **Code ví dụ:** [`examples/02-microtask-vs-macrotask.js`](examples/02-microtask-vs-macrotask.js)

> **Tóm gọn 1 câu:** Event loop là "người điều phối": stack rỗng thì kéo callback từ hàng đợi vào — microtask được ưu tiên trước macrotask.

## ✅ Điểm mạnh

Mục này tóm lại vì sao mô hình non-blocking là "vũ khí" của JavaScript và Node.js — một luồng nhưng phục vụ được hàng nghìn kết nối.

1. **Không lãng phí thời gian chờ**: một luồng vẫn phục vụ được rất nhiều tác vụ I/O — hiệu quả tài nguyên cao.
2. **Hiệu năng phục vụ đồng thời tốt** (đặc biệt Node.js cho Web server: nhiều request cùng lúc) — single-threaded nhưng high throughput.
3. **Tiết kiệm tài nguyên**: không cần tạo hàng trăm luồng như các ngôn ngữ khác (Java, C++) — giảm memory overhead.
4. **Mô hình dựa trên sự kiện tự nhiên**, dễ hiểu với UI: click → xử lý — event-driven architecture fit cho web.
5. **Hệ sinh thái async hiện đại**: Promise, `async/await` làm code bất đồng bộ gần như code đồng bộ — readable, maintainable.
6. **Non-blocking UI**: browser không "đơ" khi gọi API — main thread vẫn responsive cho user interactions.
7. **Backpressure handling**: stream API (Node.js) xử lý dữ liệu lớn mà không overflow memory.
8. **Fan-out/fan-in patterns**: `Promise.all`, `Promise.race` — parallel async operations với control.
9. **Coroutine-like behavior**: async/await gives sequential appearance to async code — easier to reason about.
10. **Event emitter pattern**: publish/subscribe decoupled architecture — loose coupling between components.

> **Tóm gọn 1 câu:** Non-blocking cho phép "một nhân viên phục vụ cả quán đông": không lãng phí thời gian chờ, không cần thêm luồng.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" của async — đọc để biết việc gì làm "đứng hình" cả luồng và lỗi nào dễ rơi khi code bất đồng bộ.

1. **Đơn luồng + không chặn nghĩa là một tác vụ nặng** (tính toán lớn, vòng lặp dài) **sẽ "chiếm" luồng** và làm mọi thứ khác đứng hình — phải chia nhỏ hoặc dùng Worker.
   > 📄 **Code ví dụ:** [`examples/03-bay-thuong-gap-han-che.js`](examples/03-bay-thuong-gap-han-che.js)

2. **Tư duy bất đồng bộ khó hơn** — dễ viết gián đoạn logic, thiếu await, quên xử lý lỗi.
   > 📄 **Code ví dụ:** [`examples/04-bay-thuong-gap-han-che.js`](examples/04-bay-thuong-gap-han-che.js)

3. **Thứ tự thực thi không theo thứ tự viết code** — cần hiểu event loop để predict behavior.
   > 📄 **Code ví dụ:** [`examples/05-bay-thuong-gap-han-che.js`](examples/05-bay-thuong-gap-han-che.js)

4. **Không phải "đa luồng thật sự"** như C++/Java — song song CPU-bound không tốt, cần Web Worker hoặc child_process.
   > 📄 **Code ví dụ:** [`examples/06-bay-thuong-gap-han-che.js`](examples/06-bay-thuong-gap-han-che.js)

5. **Callback sâu gây callback hell** nếu không dùng Promise/async — code khó đọc, khó error handle.
   > 📄 **Code ví dụ:** [`examples/07-bay-thuong-gap-han-che.js`](examples/07-bay-thuong-gap-han-che.js)

6. **Unhandled promise rejection** — lỗi không bắt gây crash trong Node.js, warning trong browser.
   > 📄 **Code ví dụ:** [`examples/08-bay-thuong-gap-han-che.js`](examples/08-bay-thuong-gap-han-che.js)

> **Tóm gọn 1 câu:** Bẫy số một là "quên rằng chỉ có một luồng": việc nặng chặn cả quán, còn promise không catch là khách giận bỏ về — luôn chia nhỏ và luôn `.catch()`.

## 💡 Khi nào dùng

Mục này là thực đơn tình huống — mọi thao tác "phải chờ bên ngoài" (mạng, file, người dùng) đều thuộc danh sách này.

1. **Gọi API / `fetch`** — UI cần phản hồi ngay dù mạng chậm — não-blocking keep UI responsive.
2. **Đọc/ghi file trong Node.js** (không chặn server) — `fs.readFile`, `fs.writeFile` async versions.
3. **Timer, sự kiện người dùng, socket, realtime** — `setTimeout`, DOM events, WebSocket callbacks.
4. **Query cơ sở dữ liệu**, gọi service bên thứ ba — DB queries, third-party API calls.
5. **Batch xử lý nhiều request đồng thời** (ví dụ gửi nhiều request song song rồi `Promise.all`) — parallel I/O.
6. **File upload/download** — stream processing, progress tracking, cancelable operations.
7. **Server-side rendering** — Node.js serve nhiều requests simultaneously without blocking.
8. **Real-time applications** — chat, live updates, multiplayer games — event-driven architecture.

> **Tóm gọn 1 câu:** Mọi việc phải "chờ thế giới bên ngoài" đều nên chạy non-blocking — đây là lý do JavaScript tồn tại đúng chỗ này.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này gồm 10 ví dụ xếp từ cơ bản đến nâng cao — đọc code theo thứ tự là thấy được lộ trình từ setTimeout đến chunking CPU-bound.

### Ví dụ 1: setTimeout non-blocking demonstration
> 📄 **Code ví dụ:** [`examples/09-vi-du-1-settimeout-non-blocking-demonstration.js`](examples/09-vi-du-1-settimeout-non-blocking-demonstration.js)

### Ví dụ 2: Promise chain — sequential async
> 📄 **Code ví dụ:** [`examples/10-vi-du-2-promise-chain-sequential-async.js`](examples/10-vi-du-2-promise-chain-sequential-async.js)

### Ví dụ 3: Async/await — sequential, looks synchronous
> 📄 **Code ví dụ:** [`examples/11-vi-du-3-async-await-sequential-looks-synchronous.js`](examples/11-vi-du-3-async-await-sequential-looks-synchronous.js)

### Ví dụ 4: Event loop order — microtask vs macrotask
> 📄 **Code ví dụ:** [`examples/12-vi-du-4-event-loop-order-microtask-vs.js`](examples/12-vi-du-4-event-loop-order-microtask-vs.js)

### Ví dụ 5: Error handling in async — try/catch với await
> 📄 **Code ví dụ:** [`examples/13-vi-du-5-error-handling-in-async-try.js`](examples/13-vi-du-5-error-handling-in-async-try.js)

### Ví dụ 6: Parallel vs Sequential — performance comparison
> 📄 **Code ví dụ:** [`examples/14-vi-du-6-parallel-vs-sequential-performance-comparison.js`](examples/14-vi-du-6-parallel-vs-sequential-performance-comparison.js)

### Ví dụ 7: Retry with exponential backoff
> 📄 **Code ví dụ:** [`examples/15-vi-du-7-retry-with-exponential-backoff.js`](examples/15-vi-du-7-retry-with-exponential-backoff.js)

### Ví dụ 8: Async iterator — stream processing
> 📄 **Code ví dụ:** [`examples/16-vi-du-8-async-iterator-stream-processing.js`](examples/16-vi-du-8-async-iterator-stream-processing.js)

### Ví dụ 9: Debounce — non-blocking user input
> 📄 **Code ví dụ:** [`examples/17-vi-du-9-debounce-non-blocking-user-input.js`](examples/17-vi-du-9-debounce-non-blocking-user-input.js)

### Ví dụ 10: CPU-bound work — chunking to avoid blocking
> 📄 **Code ví dụ:** [`examples/18-vi-du-10-cpu-bound-work-chunking-to.js`](examples/18-vi-du-10-cpu-bound-work-chunking-to.js)

> **Tóm gọn 1 câu:** Từ setTimeout đến chunking — 10 ví dụ là 10 bài học "đừng chặn quán": việc chờ thì giao đi, việc nặng thì chia nhỏ.

## 🔬 So sánh với alternatives

Mục này đặt các pattern async cạnh nhau — đọc để chọn đúng công cụ cho từng loại luồng công việc bất đồng bộ.

| Pattern | Ưu điểm | Nhược điểm | Phù hợp khi |
|---|---|---|---|
| **Callback** | Simple, native | Callback hell, inversion of control | Simple one-off async |
| **Promise** | Chainable, error handling | Verbose without async/await | Complex async flows |
| **async/await** | Sequential-looking, clean | Same as Promise underneath | Modern async (recommended) |
| **Observable** | Streaming, operators | RxJS heavy, learning curve | Real-time data, complex streams |
| **Event Emitter** | Decoupled pub/sub | Manual management | Event-driven architecture |
| **Web Worker** | True parallel CPU | Complex communication | CPU-heavy background tasks |
| **Generator** | Custom iteration control | Lower-level, manual resume | Custom async control flow |

> **Cách đọc bảng này:** mỗi dòng là một pattern xử lý async; cột **Ưu điểm / Nhược điểm** cân nhắc giúp bạn, cột **Phù hợp khi** trả lời trực tiếp "dùng dòng này lúc nào". Dòng async/await là lựa chọn mặc định cho code hiện đại.

## 📊 Performance & Best Practices

Mục này nói về cách event loop phân phối việc và thói quen viết tốt — đọc để code async không tự bẫy performance.

**Event Loop Performance**:
- Macrotask queue (setTimeout, setInterval): processed one per event loop tick.
- Microtask queue (Promise.then, queueMicrotask): ALL processed before next macrotask.
- I/O operations (network, file): handled by OS/libuv, callback enqueued khi xong.
- **CPU-bound work blocks event loop** — dùng Web Worker hoặc chunking.

**Best practices**:
- **Luôn handle promise rejection** — `.catch()` hoặc `try/catch` với `await`.
- **Prefer `async/await`** over promise chains — readable, maintainable.
- **Use `Promise.all`** for parallel independent operations — faster than sequential.
- **Use `Promise.allSettled`** khi cần result of ALL promises regardless of failure.
- **Avoid nested async** — flatten với `await` instead of callback in callback.
- **Chunk CPU-bound work** — dùng `setTimeout` hoặc Web Worker tránh block main thread.
- **Set timeout on long operations** — `AbortController` để cancel stale requests.
- **Use `queueMicrotask`** khi cần chạy sau current sync code nhưng trước next macrotask.
- **Monitor event loop latency** — `performance.mark`/`measure` trong browser, `process.nextTick` in Node.
- **Backpressure awareness** — stream APIs (`ReadableStream`) for large data to avoid memory overflow.

**Quy tắc "3 nên — 3 không"**:
- ✅ Nên dùng `async/await` + `try/catch` cho clean error handling.
- ✅ Nên `Promise.all` cho parallel independent async operations.
- ✅ Nên chunk CPU-heavy work để không block event loop.
- ❌ Không nên quên `.catch()` trên promise — unhandled rejection crash.
- ❌ Không nên CPU-bound operation trên main thread — dùng Worker.
- ❌ Không nên nested async callbacks — flatten với async/await.

> **Tóm gọn 1 câu:** async/await + try/catch cho việc tuần tự, Promise.all cho việc song song, Worker cho việc nặng — đủ ba là event loop của bạn "thở" khỏe.

## 🔗 Liên kết chéo

- Tổng quan Functions: `09_functions/README.md` — callback, async context.
- Callbacks: `09_functions/01_parameters-and-arrow/01_callbacks/` — callback trong async.
- Arrow functions: `09_functions/01_parameters-and-arrow/03_arrow-functions/` — arrow trong async callbacks.
- Built-in functions: `09_functions/01_parameters-and-arrow/02_builtin-functions/` — setTimeout, setInterval.
- Recursion: `09_functions/01_parameters-and-arrow/04_recursion/` — recursive async (promise chain).
- Call stack: `09_functions/02_scope-closure-strict-mode/05_function-stack/` — call stack trong async context.
- Closure: `09_functions/02_scope-closure-strict-mode/03_closure/` — closure trong async callback.
- Exceptional handling: `07_exceptional-handling/02_try-catch-finally/` — try/catch với async/await.
- Strict mode: `09_functions/02_scope-closure-strict-mode/01_strict-mode/` — strict mode trong module/async.
