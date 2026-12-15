# Lập trình Bất đồng bộ (Asynchronous JavaScript) — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này trả lời câu hỏi gốc: tại sao JS cần bất đồng bộ, và nó giải quyết bằng cơ chế nào — đọc xong bạn sẽ hình dung được toàn bộ "hành trình" của một tác vụ chờ.

Vậy làm sao để một ngôn ngữ chỉ có **một luồng** mà vẫn xử lý được hàng trăm việc cùng lúc? Hãy hình dung một nhân viên quầy **đơn độc nhưng giỏi ủy thác**: anh ta không thể làm hai việc song song, nhưng biết gửi việc khó (gọi API, chờ timer) sang bộ phận khác (Web APIs), rồi nhận kết quả về đúng hàng đợi và xử lý khi tay rảnh — đó chính là toàn bộ triết lý bất đồng bộ của JavaScript.

**JavaScript là ngôn ngữ đơn luồng (single-threaded)**: engine chỉ xử lý một câu lệnh tại một thời điểm trong một luồng duy nhất. Điều này có nghĩa nếu có một tác vụ chạy lâu (gọi API, đọc file, chờ timer...), toàn bộ chương trình sẽ **bị chặn (block)** — UI đơ, không phản hồi. Giống như nhân viên quầy cứ đứng đợi khách gọi xong cuộc điện thoại mới phục vụ người tiếp theo — cả quán ù lì.

**Lập trình bất đồng bộ (asynchronous)** giải quyết vấn đề đó: chương trình có thể **bắt đầu** một tác vụ dài và **tiếp tục đáp ứng các sự kiện khác** ngay lập tức, thay vì đứng chờ. Khi tác vụ hoàn thành, kết quả được thông báo lại qua callback, promise, hoặc event.

JavaScript hiện thực điều này bằng kiến trúc **Event Loop + Call Stack + Web APIs + hàng đợi (queue)**. Cơ chế hoạt động:

1. Code đồng bộ chạy trên **Call Stack** (LIFO).
2. Gặp tác vụ bất đồng bộ → đẩy sang **Web APIs** (timer, network, DOM...).
3. Web APIs xử lý xong → đưa callback vào **Task Queue** (macrotask) hoặc **Microtask Queue**.
4. **Event Loop** liên tục kiểm tra: nếu Call Stack trống → lấy callback từ queue đưa vào stack.
5. Lặp lại vô tận.

Thứ tự ưu tiên trong mỗi tick của event loop: **sync code → microtasks (Promise) → macrotasks (setTimeout)**.

> **Tóm gọn 1 câu:** JS đơn luồng nhưng "giỏi ủy thác" — Event Loop + hàng đợi là hệ thống chuyển việc, giúp chương trình không bao giờ đứng hình khi chờ kết quả.

Các kỹ thuật bất đồng bộ chính trong JS:
1. **Callbacks** — truyền hàm xử lý sau khi tác vụ xong (nền tảng, nhưng dễ thành callback hell).
2. **Promises (ES6)** — đối tượng đại diện kết quả tương lai, giải quyết callback hell.
3. **async/await (ES2017)** — cú pháp viết code bất đồng bộ nhìn như đồng bộ.

## 📐 Cấu trúc / Cú pháp

Mục này phác lại timeline của một tác vụ bất đồng bộ kèm bảng so sánh kỹ thuật và thứ tự ưu tiên hàng đợi — đọc để nắm "luật chơi" của event loop.

### Timeline của một tác vụ bất đồng bộ

```
Time →
[Sync code runs on Call Stack]
         ↓
[setTimeout/fetch → Web API (đồng hồ/rõ mạng)]
         ↓ (khi xong)
[Callback vào Macrotask Queue hoặc Microtask Queue]
         ↓
[Event Loop: Call Stack trống? → đưa callback vào Stack]
         ↓
[Callback chạy → trả về kết quả]
```

### Bảng so sánh kỹ thuật

| Kỹ thuật | Syntax | Error handling | Composition | Readability |
|----------|--------|----------------|-------------|-------------|
| Callback | `fn(callback)` | Try/catch không work | Nested | ❌ Kém |
| Promise | `.then().catch()` | `.catch()` | `.then().then()` | ⚠️ Trung bình |
| Async/Await | `await promise` | `try/catch` | Dòng tuần tự | ✅ Tốt |

> **Cách đọc bảng này:** đọc theo từng hàng để thấy kỹ thuật mới hơn "khắc phục" gì của kỹ thuật trước — ví dụ hàng Error handling cho thấy try/catch chỉ hoạt động với async/await.

### Priority queue order

| Hàng đợi | Ưu tiên | Chứa |
|----------|---------|------|
| **Microtask Queue** | Cao nhất | `Promise.then()`, `queueMicrotask()`, `MutationObserver` |
| **Macrotask Queue** | Thấp hơn | `setTimeout`, `setInterval`, I/O, event handlers |

> **Cách đọc bảng này:** hai hàng là hai hàng đợi — Microtask luôn được rút trước khi Macrotask trong mỗi lượt, nên `Promise.then()` chạy trước `setTimeout` dù được đặt sau.

> **Tóm gọn 1 câu:** Bất đồng bộ JS = đẩy việc chờ sang Web APIs, kết quả xếp vào hai hàng đợi, Event Loop rút ưu tiên microtask trước macrotask.

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này liệt kê những gì bất đồng bộ mua lại cho bạn — đọc để hiểu vì sao mọi web app hiện đại đều "async" từ đầu đến cuối.

1. **Không chặn luồng chính** — trang web luôn phản hồi trong lúc tải dữ liệu.
2. **Xử lý song song các tác vụ độc lập** — `Promise.all` chạy nhiều API cùng lúc.
3. **Cải thiện UX** — UI mượt, không bị "đứng hình" khi chờ dữ liệu.
4. **Promise + async/await giúp code dễ đọc** — dễ debug hơn callback nối chồng.
5. **Mọi tác vụ I/O mạng, timer, DOM event đều tận dụng được** — không giới hạn.
6. **Error handling tập trung** — `.catch()` hoặc `try/catch` bắt lỗi xuyên suốt chain.
7. **Composition linh hoạt** — `Promise.all`, `Promise.race`, `Promise.allSettled` kết hợp nhiều promise.
8. **Native browser support** — fetch, service worker, web transport đều async.

> **Tóm gọn 1 câu:** Bất đồng bộ là lý do trang web của bạn mượt: UI không bao giờ phải đứng chờ một tác vụ I/O nào cả.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" của bất đồng bộ — 7 bẫy kinh điển, mỗi bẫy có code ví dụ để bạn tự tái hiện và tự nhớ lâu hơn.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Thứ tự thực thi không theo thứ tự khai báo** | `setTimeout(0)` vẫn chạy cuối — output 1 → 3 → 2, không như thứ tự viết | Nhớ timer là macrotask — chỉ chạy khi Call Stack trống |
| 2 | **Promise microtask chạy trước setTimeout macrotask** | Promise chạy trước timeout dù `setTimeout` khai báo trước | Nhớ quy tắc ưu tiên: microtask dọn hết trước, macrotask mỗi lượt một cái |
| 3 | **Callback hell — code lồng nhau khó đọc** | Callback lồng kim tự tháp — khó đọc, debug, test | Refactor sang promise chain hoặc async/await |
| 4 | **`await` chỉ hợp lệ trong hàm `async`** | `await` top-level ngoài hàm async → `SyntaxError` | Bọc trong `async function`, hoặc top-level await trong module |
| 5 | **Fetch không throw khi HTTP error — chỉ throw khi mạng hỏng** | 404 không throw — `.catch` không chạy, `.then` vẫn nhận response | Kiểm tra `res.ok` rồi tự `throw new Error` khi status lỗi |
| 6 | **Unhandled promise rejection** | `Promise.reject` không có `.catch` → lỗi ngầm, unhandled rejection | Luôn gắn `.catch()`; có thể bắt sự kiện `unhandledrejection` |
| 7 | **Await tuần tự nhiều tác vụ độc lập — chậm không cần thiết** | Chờ từng fetch lần lượt — thời gian cộng dồn thay vì song song | Gom các tác vụ độc lập vào `Promise.all` rồi mới await |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/01-bay-1-thu-tu-thuc-thi-khong-theo.js) · [Bẫy 2](examples/02-bay-2-promise-microtask-chay-truoc-settimeout-macrotask.js) · [Bẫy 3](examples/03-bay-3-callback-hell-code-long-nhau-kho.js) · [Bẫy 4](examples/04-bay-4-await-chi-hop-le-trong-ham.js) · [Bẫy 5](examples/05-bay-5-fetch-khong-throw-khi-http-error.js) · [Bẫy 6](examples/06-bay-6-unhandled-promise-rejection.js) · [Bẫy 7](examples/07-bay-7-await-tuan-tu-nhieu-tac-vu.js)

> **Tóm gọn 1 câu:** Cái giá của bất đồng bộ là thứ tự chạy không như code viết — hiểu ưu tiên microtask/macrotask và luôn xử lý lỗi là bạn né được gần hết bẫy.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này chỉ chỗ nào nên bật chế độ bất đồng bộ — gợi ý: hầu như mọi chỗ có chữ "chờ".

1. **Gọi REST API**, tải dữ liệu từ server (fetch, XHR).
2. **Đặt lịch tác vụ**: `setTimeout`, `setInterval`.
3. **Lắng nghe sự kiện người dùng** (click, scroll...) mà không chặn.
4. **Xử lý file, stream, realtime** (WebSocket), animation.
5. **Mọi tác vụ cần "chờ" kết quả ngoài luồng** mà không muốn đứng im chờ.
6. **Parallel operations** — `Promise.all` cho nhiều request độc lập.
7. **Sequential dependent operations** — async/await cho workflow phụ thuộc.

> **Tóm gọn 1 câu:** Việc nào cần chờ — mạng, timer, sự kiện, file — thì bất đồng bộ; các bước phụ thuộc nhau thì dùng async/await, độc lập thì `Promise.all`.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập": từ thứ tự chạy event loop đến Promise.all/timeout — mỗi ví dụ một file chạy được.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Event loop basic order | Sync → microtask → macrotask: output 1→4→3→2 | [📄 `08-...order.js`](examples/08-vi-du-1-event-loop-basic-order.js) |
| 2 | Promise chain | fetch post → check ok → log title, có `.catch` | [📄 `09-...chain.js`](examples/09-vi-du-2-promise-chain.js) |
| 3 | Async/await với try/catch | `await` fetch trong try/catch — bắt lỗi HTTP | [📄 `10-...catch.js`](examples/10-vi-du-3-async-await-voi-try-catch.js) |
| 4 | Promise.all — parallel fetch | Fetch posts + users song song — log số lượng | [📄 `11-...fetch.js`](examples/11-vi-du-4-promise-all-parallel-fetch.js) |
| 5 | Promise.race — timeout pattern | Đua fetch với timeout promise — reject khi hết giờ | [📄 `12-...pattern.js`](examples/12-vi-du-5-promise-race-timeout-pattern.js) |
| 6 | Sequential dependency với async/await | comments → lấy userIds → fetch users, phụ thuộc nhau | [📄 `13-...await.js`](examples/13-vi-du-6-sequential-dependency-voi-async-await.js) |

## 🔬 So sánh với alternatives

Mục này mở rộng bảng so sánh thêm cả Observable (RxJS) — đọc khi bạn cân nhắc giữa công cụ gốc của JS và thư viện bên ngoài.

| Cách | Ưu điểm | Nhược điểm | Khi nào dùng |
|------|---------|------------|--------------|
| Callback | Đơn giản, mọi browser | Callback hell, khó test | Legacy code, small scripts |
| Promise | Chainable, error handling | Syntax dài hơn async/await | API calls, complex flows |
| Async/Await | Đọc như sync, dễ debug | Chỉ trong async function | Most modern async code |
| Observable (RxJS) | Reactive, powerful | Steep learning curve | Real-time data, complex streams |

> **Cách đọc bảng này:** đi theo cột "Khi nào dùng" trước — nó trả lời trực tiếp câu hỏi chọn công cụ; hai cột ưu/nhược chỉ cần đọc khi bạn muốn hiểu trade-off.

## 📊 Performance & Best Practices

Mục này là danh sách "tắc kíp" cần nhớ trước khi đưa code bất đồng bộ lên production.

- **Luôn dùng `Promise.all`** cho các request độc lập — chạy song song thay vì tuần tự.
- **Dùng `async/await`** cho các bước phụ thuộc nhau — readability tốt hơn chain.
- **Always handle errors** — `.catch()` hoặc `try/catch` để tránh unhandled rejection.
- **Kiểm tra `response.ok`** sau fetch — fetch không throw với HTTP error.
- **Avoid nested async/await** — refactor thành functions riêng.
- **Dùng `queueMicrotask()`** khi cần chạy trước macrotask mà không tạo promise.
- **Giải phóng timer** — `clearTimeout`/`clearInterval` khi component unmount.

> **Tóm gọn 1 câu:** `Promise.all` cho việc độc lập, async/await cho việc phụ thuộc, luôn `.catch()` — ba câu này là bộ xương của mọi code bất đồng bộ tốt.

## 🔗 Liên kết chéo

- **Xem thêm:** `12_asynchronous-javascript/01_event-loop/00_js-runtime-deep-dive` — runtime architecture
- **Xem thêm:** `12_asynchronous-javascript/01_event-loop/02_event-loop` — event loop mechanism
- **Xem thêm:** `12_asynchronous-javascript/01_event-loop/03_settimeout-setinterval` — timer APIs
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/01_promise-theory` — promise fundamentals
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/02_async-await` — async/await syntax
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/04_promise-chain` — promise chaining
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/07_callback-hell` — callback hell solutions

## 🆕 ES2025 — Promise.try() và Promise.withResolvers()

Mục này giới thiệu hai method mới nhất của Promise — đọc để cập nhật công cụ, không cần vội dùng ngay nếu chưa hỗ trợ target của bạn.

### `Promise.try()` — thực thi một function như promise

Chuẩn hóa function có thể throw lỗi **sync** hoặc trả promise — mọi lỗi đều đi vào `.catch()`. Đạt Stage 4 (10/2024), chính thức trong **ES2025**.

**Browser support:** Chrome 122+, Firefox 128+, Safari 17.5+, Node 22+.

> 📄 **Code ví dụ:** [`examples/14-promise-try-thuc-thi-mot-function-nhu-promise.js`](examples/14-promise-try-thuc-thi-mot-function-nhu-promise.js)

> 📖 MDN: [Promise.try()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/try)

### `Promise.withResolvers()` — tạo promise với resolve/reject tách riêng

Cách hiện đại thay cho pattern khai báo biến bên ngoài executor (ES2024, thường được nhắc cùng ES2025).

**Browser support:** Chrome 119+, Firefox 121+, Safari 17.4+, Node 22+.

> 📄 **Code ví dụ:** [`examples/15-promise-withresolvers-tao-promise-voi-resolve-reject-tach.js`](examples/15-promise-withresolvers-tao-promise-voi-resolve-reject-tach.js)

> 📖 MDN: [Promise.withResolvers()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/withResolvers)
>
> Xem thêm tổng hợp: `22_es2025-features/README.md`

> **Tóm gọn 1 câu:** `Promise.try()` bọc cả lỗi sync lẫn async về một chỗ `.catch()`, còn `withResolvers()` tách resolve/reject ra khỏi executor — hai viên "gia vị" làm code promise sạch hơn.
