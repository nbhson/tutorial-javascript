# Giới thiệu Synchronous và Asynchronous — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này đặt nền móng: synchronous là gì, asynchronous là gì, và tại sao JS single-threaded vẫn làm được nhiều việc. Đọc để hiểu đúng bản chất trước khi học event loop.

**Lập trình đồng bộ (synchronous)**: code chạy từng dòng một theo thứ tự viết; mỗi dòng phải xử lý xong mới đến dòng tiếp theo. Nếu một hàm chạy lâu (ví dụ đọc file, gọi mạng), mọi thứ phía sau phải **đứng chờ** — chương trình bị chặn.

**Lập trình bất đồng bộ (asynchronous)**: chương trình có thể **bắt đầu** một tác vụ dài rồi **trả quyền điều khiển ngay lập tức**, tiếp tục đáp ứng các sự kiện khác. Khi tác vụ hoàn thành, kết quả được thông báo qua callback/promise.

Ví von: sync là đi xếp hàng mua từng món — món nào cũng chờ xong mới qua món sau; async là đặt món ở quầy, nhận "số thứ tự" (callback/promise) rồi đi làm việc khác, tới lượt thì máy gọi tên.

JavaScript là ngôn ngữ **single-threaded** — chỉ có một call stack. Để xử lý bất đồng bộ mà không chặn luồng chính, JS dựa vào **Web APIs** (browser) hoặc **libuv** (Node.js) để offload các tác vụ dài, rồi đưa callback vào queue khi xong.

Cơ chế này hoạt động như sau:
1. Code đồng bộ chạy trên **Call Stack** (ngăn xếp LIFO).
2. Gặp tác vụ bất đồng bộ → đẩy sang **Web APIs** (timer, network, DOM).
3. Web APIs xử lý xong → đưa callback vào **Task Queue** hoặc **Microtask Queue**.
4. **Event Loop** liên tục kiểm tra: nếu Call Stack trống → lấy callback từ queue đưa vào stack.
5. Lặp lại vô tận.

**Hiểu đúng bản chất:** asynchronous KHÔNG có nghĩa là "chạy song song nhiều thread" — JS vẫn đơn luồng. Nó có nghĩa là **không chặn** — trong lúc chờ tác vụ dài, engine có thể làm việc khác.

> **Tóm gọn 1 câu:** Async = "đặt món nhận số, không đứng chờ ở quầy" — một luồng duy nhất nhưng không bao giờ bị kẹt vì một tác vụ dài.

## 📐 Cấu trúc / Cú pháp

Mục này nói về so sánh sync vs async và các dạng async phổ biến. Đọc để có bảng tra cứu nhanh cho từng loại tác vụ.

### So sánh sync vs async

| Đặc tính | Synchronous | Asynchronous |
|----------|-------------|--------------|
| Thứ tự thực thi | Theo dòng code | Không theo dòng code |
| Chặn thread | Có | Không |
| UI response | Đứng hình khi chờ | Vẫn responsive |
| Complexity | Thấp | Cao (cần hiểu event loop) |
| Error handling | Try/catch | `.catch()` / `try/catch` async |
| Readability | Cao | Thấp hơn (callback hell) |
| Debugging | Dễ | Khó hơn (stack trace phức tạp) |
| Resource usage | Idle thời gian chờ | Tận dụng thời gian chờ |

> **Cách đọc bảng này:** mỗi dòng là một "trọng tài" giữa hai phe — sync đơn giản nhưng chặn, async hiệu quả nhưng phức tạp. Đọc ngang để cân nhắc cái giá phải trả của từng lựa chọn.

### Timeline visual — so sánh rõ ràng

```
SYNC:   [──── A ────][──── B ────][──── C ────]
        thời gian →

ASYNC:  [── A start ──][── B start ──][── C start ──]
                              ↓              ↓
         [── A result ───────────────────────][── B result ──][── C result ──]
                              thời gian →
```

### Các dạng async phổ biến trong JS

| Dạng | Ví dụ | Cơ chế |
|------|-------|--------|
| **Timer** | `setTimeout`, `setInterval` | Macrotask queue |
| **Network** | `fetch`, `XMLHttpRequest` | Web API → callback |
| **DOM Event** | `addEventListener` | Event queue |
| **Promise** | `.then()`, `await` | Microtask queue |
| **I/O** | `fs.readFile` (Node) | libuv thread pool |
| **Animation** | `requestAnimationFrame` | Browser repaint cycle |

> **Tóm gọn 1 câu:** 6 dạng async = 6 "quầy số" khác nhau trong cùng một nhà hàng: timer, network, DOM event, promise, I/O, animation — mỗi quầy xếp hàng theo queue riêng.

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này nói về lợi ích của bất đồng bộ. Đọc để hiểu vì sao mọi ứng dụng hiện đại đều "sống nhờ" async.

1. **UI không bị "đứng hình"** khi chờ dữ liệu/timer — trải nghiệm người dùng tốt hơn.
2. **Nhiều tác vụ chờ** (network, I/O) có thể chạy đan xen, tận dụng tối đa thời gian rảnh của CPU.
3. **Nền tảng** để hiểu callback, promise, async/await — các khái niệm quan trọng nhất trong JS hiện đại.
4. **Event handler phản ứng tức thì** với người dùng — click, scroll không blocking main thread.
5. **Parallel operations** — nhiều request cùng lúc với `Promise.all`, tiết kiệm thời gian đáng kể.
6. **Better resource utilization** — CPU không idle chờ I/O, tăng throughput.
7. **Scalable** — cùng một server có thể phục vụ nhiều client đồng thời nhờ non-blocking I/O.
8. **Real-time capabilities** — WebSocket, Server-Sent Events cho ứng dụng realtime.

> **Tóm gọn 1 câu:** Async cho phép JS "đa nhiệm kiểu quản gia": nấu trên bếp, giặt máy vẫn chạy, điện thoại vẫn nghe — tất cả trên một cặp tay.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này nói về 6 bẫy của lập trình bất đồng bộ. Đọc để không bị bất ngờ khi kết quả "đến không đúng lúc".

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Kết quả in ra không theo thứ tự khai báo** | `fetch` là async — callback vào microtask queue nên "Data" đến sau "End", không nằm giữa | Đừng suy kết quả theo thứ tự khai báo; chờ kết quả bằng `.then()`/`await` |
| 2 | **Code đồng bộ đơn giản nhưng nguy hiểm khi tác vụ lâu** | Lời gọi blocking (sync XHR) đóng băng browser — UI đơ đến khi xong | Dùng bản async (fetch, async API) cho mọi tác vụ mạng/I/O |
| 3 | **Callback hell — code lồng nhau thành kim tự tháp** | Callback lồng nhiều cấp — pyramid of doom, khó đọc, debug, test | Refactor sang promise chain hoặc async/await cho phẳng code |
| 4 | **`await` chỉ dùng được trong hàm `async`** | Đặt `await` ngoài hàm async → `SyntaxError` | Bọc code trong `async function` hoặc async IIFE |
| 5 | **Async function luôn trả về Promise** | Nhận về `Promise { 'hello' }` chứ không phải giá trị thô | Lấy giá trị bằng `await` hoặc `.then()` |
| 6 | **Race condition — thứ tự không đảm bảo** | Hai fetch chạy song song — thứ tự log phụ thuộc network latency, không chắc | Kiểm soát thứ tự bằng `Promise.all`/`await` hoặc logic nối tiếp |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/01-bay-1-ket-qua-in-ra-khong-theo.js) · [Bẫy 2](examples/02-bay-2-code-ong-bo-on-gian-nhung.js) · [Bẫy 3](examples/03-bay-3-callback-hell-code-long-nhau-thanh.js) · [Bẫy 4](examples/04-bay-4-await-chi-dung-uoc-trong-ham.js) · [Bẫy 5](examples/05-bay-5-async-function-luon-tra-ve-promise.js) · [Bẫy 6](examples/06-bay-6-race-condition-thu-tu-khong-am.js)

> **Tóm gọn 1 câu:** Bẫy async: thứ tự không chắc (race), lỗi lọt lưới (unhandled rejection), và callback lồng như kim tự tháp — cả ba đều chữa được bằng promise/await.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này nói về các tình huống thật cần async. Đọc để biết ranh giới "nên async" và "sync cũng được".

1. **Mọi tác vụ mạng, file, timer** — không nên đồng bộ hóa. Đây là use case phổ biến nhất.
2. **Lắng nghe hành vi người dùng** (click, input, scroll) — async theo bản chất, chờ event.
3. **Khi cần đáp ứng nhanh**: autocomplete (debounce), tải dữ liệu nền, chat realtime.
4. **Batch processing** — xử lý nhiều task song song với `Promise.all`.
5. **Real-time data** — WebSocket, Server-Sent Events cho live updates.
6. **File upload/download** — cần progress tracking, không chặn UI.
7. **Cron jobs / scheduled tasks** — `setInterval` cho polling định kỳ.
8. **Animation** — `requestAnimationFrame` thay vì `setInterval` cho smooth 60fps.

> **Tóm gọn 1 câu:** Quy tắc nhanh: tác vụ chờ đợi (mạng, file, thời gian, người dùng) → async; tính toán nhanh thuần logic → sync cho đỡ phức tạp.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 8 ví dụ từ sync thuần đến debounce. Đọc kèm file code và tự chạy console để "nhìn thấy" thứ tự bất đồng bộ.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Synchronous — chạy tuần tự | Mỗi dòng xong mới đến dòng sau — thứ tự dễ dự đoán | [📄 `07-...tu.js`](examples/07-vi-du-1-synchronous-chay-tuan-tu.js) |
| 2 | Asynchronous với Promise — kết quả đến sau | `fetch` không chặn; kết quả đến sau sync code qua `.then()` | [📄 `08-...qua.js`](examples/08-vi-du-2-asynchronous-voi-promise-ket-qua.js) |
| 3 | Asynchronous với setTimeout — macrotask | Timer là macrotask — chạy sau toàn bộ microtask | [📄 `09-...macrotask.js`](examples/09-vi-du-3-asynchronous-voi-settimeout-macrotask.js) |
| 4 | Async/await — đọc như synchronous | Code trông như sync nhưng thực chất vẫn async, không chặn | [📄 `10-...synchronous.js`](examples/10-vi-du-4-async-await-oc-nhu-synchronous.js) |
| 5 | Parallel async operations — Promise.all | 3 request độc lập chạy song song, chờ tất cả rồi render | [📄 `11-...all.js`](examples/11-vi-du-5-parallel-async-operations-promise-all.js) |
| 6 | So sánh sequential vs parallel | Sequential 6s vs parallel 3s — `Promise.all` tiết kiệm thời gian | [📄 `12-...parallel.js`](examples/12-vi-du-6-so-sanh-sequential-vs-parallel.js) |
| 7 | Event handler — async tự nhiên | `await` trong handler không chặn — user vẫn click tiếp | [📄 `13-...nhien.js`](examples/13-vi-du-7-event-handler-async-tu-nhien.js) |
| 8 | Debounce pattern — async utility | Hủy timer cũ, chỉ gọi fn sau keystroke cuối — search không spam | [📄 `14-...utility.js`](examples/14-vi-du-8-debounce-pattern-async-utility.js) |

## 🔬 So sánh với alternatives

| Cách tiếp cận | Sync hay Async | Ưu điểm | Nhược điểm | Phù hợp khi |
|---------------|----------------|---------|------------|-------------|
| Direct code | Sync | Đơn giản, dễ đọc | Chặn thread | Tính toán nhanh, không I/O |
| Callback | Async | Simple, mọi browser | Callback hell, khó test | Legacy code, simple cases |
| Promise | Async | Chainable, error handling | Syntax dài hơn async/await | API calls, complex flows |
| Async/Await | Async | Đọc như sync, dễ debug | Chỉ trong async function | Most modern async code |
| Web Worker | Async | Không chặn main thread | Không access DOM | Heavy computation |
| Observable (RxJS) | Async | Reactive, powerful | Steep learning curve | Real-time data, complex streams |

> **Cách đọc bảng này:** mỗi dòng là một công cụ xử lý async, xếp từ đơn giản đến mạnh mẽ. Modern code nên dừng ở Async/Await; Web Worker và RxJS dành cho bài toán đặc biệt.

## 📊 Performance & Best Practices

Mục này nói về thói quen tốt khi viết async. Đọc để có checklist code sạch, không chặn UI.

- **Giữ main thread lightweight** — đẩy tính toán nặng (>50ms) ra Web Worker.
- **Dùng `Promise.all`** cho requests độc lập — parallel thay vì sequential, tiết kiệm thời gian đáng kể.
- **Avoid nested callbacks** — refactor thành promise/async-await ngay khi thấy 2-3 cấp lồng.
- **Always handle errors** — `.catch()` hoặc `try/catch` với async/await để tránh unhandled rejection.
- **Measure real impact** — DevTools Performance tab cho thấy blocked time, main thread load.
- **Dùng `requestAnimationFrame`** cho animation thay vì `setInterval` — sync với browser repaint (~60fps).
- **Debouncing và throttling** — giảm frequency của expensive operations (search, scroll).
- **Async IIFE** — `(async () => { await ... })();` nếu cần top-level await behavior.

> **Tóm gọn 1 câu:** Best practice async: giữ main thread nhẹ, Promise.all cho việc độc lập, luôn có `.catch()` — ba điều này giữ UI mượt và lỗi không lọt.

## 🔗 Liên kết chéo

- **Xem thêm:** `12_asynchronous-javascript/01_event-loop/00_js-runtime-deep-dive` — runtime architecture
- **Xem thêm:** `12_asynchronous-javascript/01_event-loop/02_event-loop` — event loop cơ chế
- **Xem thêm:** `12_asynchronous-javascript/01_event-loop/03_settimeout-setinterval` — timer behavior
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/01_promise-theory` — promise fundamentals
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/02_async-await` — async/await syntax
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/07_callback-hell` — callback hell solutions
- **Xem thêm:** `13_working-with-apis/01_fetch` — fetch API thực tế
- **Xem thêm:** `17_memory-management/01_memory-lifecycle-gc/01_garbage-collection` — memory implications
