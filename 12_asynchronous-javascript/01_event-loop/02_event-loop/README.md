# Event Loop — cơ chế lõi của async JavaScript — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này nói về "trái tim" của JS bất đồng bộ: event loop — vòng lặp quyết định callback nào chạy lúc nào. Đọc để hiểu tại sao `setTimeout(fn, 0)` không chạy ngay và promise "nhanh hơn" timer.

JS là ngôn ngữ **đơn luồng**: chỉ một nhiệm vụ thực thi tại một thời điểm. Để không bị chặn bởi các tác vụ lâu (timer, request mạng), trình duyệt cung cấp **Web APIs** — các API bất đồng bộ, non-blocking (DOM API, HTTP request, `setTimeout`...).

Hãy hình dung event loop như một nhân viên soát vé đứng giữa sân khấu (Call Stack) và hàng chờ (Queue): ông ta liên tục liếc xem sân khấu còn ai biểu diễn không — còn thì đứng im, trống thì bế một người từ hàng chờ lên sân khấu. Không bao giờ có hai người cùng lên.

Hành trình của một callback qua event loop:

1. Hàm được gọi → đẩy vào **Call Stack** (LIFO). Hàm xong thì lấy ra.
2. Gặp `setTimeout`/`fetch` → callback được đưa sang **Web APIs**, nơi có đồng hồ riêng chờ cho tới khi đủ thời gian.
3. Hết thời gian → callback **không vào thẳng Call Stack** mà nằm ở **Callback Queue** (FIFO) chờ lượt.
4. **Event Loop** chỉ có một việc: khi **Call Stack trống** thì lấy callback từ Queue đưa vào Stack để chạy.

Vì vậy `setTimeout(fn, 0)` **không** chạy ngay sau khi hết 0ms — nó phải chờ stack trống. Càng xếp nhiều setTimeout/setInterval thì càng chờ lâu.

**Microtask (Promise) có priority cao hơn macrotask (setTimeout)** — sau mỗi macrotask, event loop dọn hết microtask trước khi lấy macrotask tiếp.

> **Tóm gọn 1 câu:** Event loop là "soát vé một người một lượt": stack trống mới mời callback vào — microtask được ưu tiên dọn trước, macrotask xếp sau.

## 📐 Cấu trúc / Cú pháp

Mục này nói về chu trình event loop và độ ưu tiên của các queue trong mỗi tick. Đọc để thuộc "lịch trình" mà mọi callback phải tuân theo.

### Chu trình event loop chi tiết

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  Call Stack  │ ←── │ Event Loop  │ ──→ │  Queues     │
│  (executing) │     │  (checking) │     │  (waiting)  │
└─────────────┘     └─────────────┘     └─────────────┘
       ↑                                       │
       │              ┌──────────────┐         │
       └──────────────│ Microtask    │         │
                      │  Queue       │         │
                      │  (Promise)   │─────────┘
                      └──────────────┘
                               ↑
                      ┌──────────────┐
                      │ Macrotask    │
                      │  Queue       │
                      │  (setTimeout)│
                      └──────────────┘
```

### Queue priority trong mỗi tick

```
1. Chạy hết sync code trên Call Stack
2. Dọn hết Microtask Queue (Promise.then, queueMicrotask)
3. Chạy 1 Macrotask (setTimeout callback)
4. Dọn hết Microtask Queue
5. Chạy 1 Macrotask tiếp theo
6. Lặp lại...
```

> **Tóm gọn 1 câu:** Mỗi "tick" của event loop: chạy hết sync → dọn microtask → chạy 1 macrotask → dọn microtask lại → lặp. Thuộc trình tự này là đoán được mọi thứ tự log.

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này nói về lợi ích khi hiểu event loop. Đọc để thấy nó giải thích được mọi "hiện tượng siêu nhiên" trong code async.

1. **Giải thích chính xác mọi thứ tự log bất ngờ** (stack, web API, queue).
2. **Hiểu vì sao setTimeout 0 vẫn chạy sau code đồng bộ**.
3. **Nền tảng để dùng đúng promise** (microtask) và timer (macrotask).
4. **Dự đoán được behavior** của code async phức tạp.
5. **Debug hiệu quả** — biết được tại sao callback chạy lúc này mà không phải lúc khác.
6. **Tối ưu code** — biết khi nào đẩy work ra queue thay vì chặn stack.

> **Tóm gọn 1 câu:** Hiểu event loop = có "đồng hồ đo thứ tự chạy" trong đầu: không còn log nào khiến bạn ngạc nhiên nữa.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này nói về 4 bẫy kinh điển của event loop. Đọc để tránh "tin nhầm" thứ tự chạy của code async.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **`setTimeout(fn, 0)` không tức thì** | Hết 0ms callback vẫn chưa chạy — phải chờ Call Stack trống; như cầm số thứ tự ngân hàng, quầy vắng vẫn phải đợi người đang giao dịch | Nhớ rằng `setTimeout(0)` nghĩa là "chạy sớm nhất có thể sau lượt hiện tại", không phải "chạy ngay"; đừng dùng để đo thời gian chính xác |
| 2 | **Promise chạy trước setTimeout** | `Promise.then` (microtask) luôn được dọn trước callback `setTimeout` (macrotask) trong cùng một lượt | Ghi nhớ quy tắc ưu tiên: microtask chạy hết trước, macrotask mỗi lượt chỉ một cái |
| 3 | **Task nặng trong stack chặn mọi callback** | `while(true)` hoặc tính toán dài chiếm stack — callback timer không bao giờ có cơ hội chạy | Đẩy việc nặng sang Web Worker, hoặc chia nhỏ thành nhiều chunk xen kẽ lượt sự kiện |
| 4 | **Microtask starvation** | Vòng `queueMicrotask` tự reinvoke khiến macrotask bị hoãn vô hạn — trang đứng | Giới hạn microtask mỗi lượt; nếu cần vòng lặp dài, xen `setTimeout` để nhường lượt cho macrotask |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/01-bay-1-settimeout-fn-0-khong-tuc-thi.js) · [Bẫy 2](examples/02-bay-2-promise-chay-truoc-settimeout.js) · [Bẫy 3](examples/03-bay-3-task-nang-trong-stack-chan-moi.js) · [Bẫy 4](examples/04-bay-4-microtask-starvation.js)

> **Tóm gọn 1 câu:** Bẫy event loop: 0ms vẫn phải chờ, promise chen trước timer, và một vòng microtask vô hạn có thể "đói nghèo" cả macrotask.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này nói về các tình huống thật tận dụng event loop. Đọc để thấy nó không chỉ là lý thuyết phỏng vấn.

1. **Chạy trễ một đoạn code sau khi sự kiện hiện tại xử lý xong** (`setTimeout(0)`).
2. **Gộp nhiều thao tác DOM tốn kém** lại chờ lượt render.
3. **Đồng bộ hóa giữa các tác vụ bất đồng bộ độc lập** — `Promise.all`.
4. **Debouncing user input** — `setTimeout` + `clearTimeout`.
5. **Throttling scroll events** — chỉ chạy handler mỗi N ms.

> **Tóm gọn 1 câu:** Event loop được "tận dụng" ở debounce, throttle, và đẩy tác vụ sang lượt sau — biến hạn chế single-thread thành lợi thế xếp lịch.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 6 ví dụ đoán thứ tự log. Đọc kèm file code — cách học tốt nhất là tự đoán trước, chạy sau, so kết quả.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Basic event loop tracing | Đoán thứ tự log khi sync code chạy xen timer | [📄 `05-...tracing.js`](examples/05-vi-du-1-basic-event-loop-tracing.js) |
| 2 | Promise microtask priority | Microtask (promise) được dọn trước macrotask trong cùng một lượt | [📄 `06-...priority.js`](examples/06-vi-du-2-promise-microtask-priority.js) |
| 3 | Nested async operations | Microtask lồng bên trong macrotask — thứ tự log A→E→D→B→C | [📄 `07-...operations.js`](examples/07-vi-du-3-nested-async-operations.js) |
| 4 | Multiple timers competing | Nhiều timer tranh nhau — thứ tự chạy theo thời gian thực, không theo thứ tự khai báo | [📄 `08-...competing.js`](examples/08-vi-du-4-multiple-timers-competing.js) |
| 5 | Async function = promise behind the scene | `await` tạo microtask, chạy sau toàn bộ sync code | [📄 `09-...the.js`](examples/09-vi-du-5-async-function-promise-behind-the.js) |
| 6 | Real-world — render after DOM update | Đọc layout sau khi browser repaint bằng `setTimeout(0)` | [📄 `10-...dom.js`](examples/10-vi-du-6-real-world-render-after-dom.js) |

## 🔬 So sánh với alternatives

| Khái niệm | Vai trò | Queue type |
|-----------|---------|------------|
| Call Stack | Thực thi code | — |
| Web APIs | Chứa tác vụ async | — |
| Microtask Queue | Promise callbacks | Ưu tiên cao |
| Macrotask Queue | Timer/event callbacks | Ưu tiên thấp |
| Event Loop | Chuyển callback từ queue sang stack | Orchestrator |

> **Cách đọc bảng này:** đây là "bản đồ phân vai" của thế giới async — mỗi khái niệm một vai, cột Queue type cho biết ai được ưu tiên. Thuộc bảng này là thuộc hết bài.

## 📊 Performance & Best Practices

Mục này nói về thói quen tốt để event loop chạy mượt. Đọc để không tự tay tạo ra UI giật lag.

- **Giữ sync code ngắn** — stack phải trống nhanh để callback chạy.
- **Dùng `requestAnimationFrame`** cho animation thay vì `setTimeout`.
- **Avoid heavy computation** trong event handler — đẩy ra worker nếu cần.
- **Clear unused timers** — `clearTimeout`/`clearInterval` khi không còn cần.
- **Batch DOM writes** — nhiều thay đổi rồi render một lần.

> **Tóm gọn 1 câu:** Event loop chạy mượt khi stack nhanh trống: sync code ngắn, tính nặng xuống worker, timer nhớ clear.

## 🔗 Liên kết chéo

- **Xem thêm:** `12_asynchronous-javascript/01_event-loop/00_js-runtime-deep-dive` — runtime deep dive
- **Xem thêm:** `12_asynchronous-javascript/01_event-loop/03_settimeout-setinterval` — timer behavior
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/01_promise-theory` — promise microtask
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/02_async-await` — async/await vs event loop
- **Xem thêm:** `17_memory-management/01_memory-lifecycle-gc/01_garbage-collection` — heap + GC
