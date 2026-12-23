# Promise — Lý thuyết nền tảng — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này nói về lý thuyết nền của Promise: nó là gì, có mấy trạng thái, settle như thế nào. Đọc để hiểu "tấm vé" mà mọi hàm bất đồng bộ đưa cho bạn.

**Promise** là đối tượng được trả về bởi một hàm bất đồng bộ, **đại diện cho trạng thái hiện tại** của hoạt động đó. Promises chính là nền tảng của lập trình bất đồng bộ hiện đại trong JavaScript.

Hãy hình dung promise như phiếu gửi đồ ở tiệm giặt ủi: bạn đưa đồ (bắt đầu tác vụ), nhận tấm phiếu — phiếu đó có thể "đang xử lý" (pending), "đã xong" (fulfilled, nhận lại đồ qua `.then()`), hoặc "có sự cố" (rejected, xử lý qua `.catch()`). Tấm phiếu chỉ kết thúc một lần duy nhất, không đổi ý được nữa.

Một promise có 3 trạng thái:
- `pending` — promise đã được tạo, tác vụ chưa thành công hoặc thất bại.
- `fulfilled` — tác vụ **thành công**; khi đó handler `.then()` được gọi.
- `rejected` — tác vụ **thất bại**; khi đó handler `.catch()` được gọi.

**Đặc tính quan trọng:** Promise **chỉ settle một lần** — trạng thái không bao giờ quay lại `pending` sau khi đã fulfilled hoặc rejected. Một khi settled, giá trị/lý do bị đóng băng.

 executor function chạy **ngay lập tức** khi `new Promise()` được gọi — không đợi ai gọi `.then()`. Đây là điểm khác biệt then chốt so với lazy evaluation.

> **Tóm gọn 1 câu:** Promise là "phiếu gửi đồ" của tác vụ bất đồng bộ: 3 trạng thái, settle một lần duy nhất, và executor chạy ngay khi tạo.

## 📐 Cấu trúc / Cú pháp

Mục này nói về cách tạo promise và bảng chuyển trạng thái. Đọc để nắm luật "một chiều" của trạng thái promise.

### Promise constructor

> 📄 **Code ví dụ:** [`examples/01-promise-constructor.js`](examples/01-promise-constructor.js)

### Promise methods chain

> 📄 **Code ví dụ:** [`examples/02-promise-methods-chain.js`](examples/02-promise-methods-chain.js)

### Bảng trạng thái transitions

| State hiện tại | Gọi `resolve()` | Gọi `reject()` | Không gọi gì |
|----------------|-----------------|----------------|--------------|
| `pending` | → `fulfilled` | → `rejected` | Giữ `pending` (memory leak!) |
| `fulfilled` | No-op | No-op | Giữ `fulfilled` |
| `rejected` | No-op | No-op | Giữ `rejected` |

> **Cách đọc bảng này:** đọc theo hàng từ `pending` — đó là trạng thái duy nhất còn "được phép đổi". Khi đã fulfilled/rejected, mọi lời gọi resolve/reject đều vô hiệu (no-op). Dòng đầu, cột cuối là cảnh báo: quên settle = phiếu treo vĩnh viễn.

> **Tóm gọn 1 câu:** Luật trạng thái là "một chiều, một lần": pending có thể đi tiếp, đã settle thì đóng băng mãi mãi — đừng để promise nào "lạc trôi" ở pending.

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này nói về lợi thế của promise so với callback thuần. Đọc để thấy vì sao promise trở thành chuẩn chung của async JS.

1. **Ưu tiên cao (microtask)**: kết quả được xử lý ngay khi call stack trống — chạy trước setTimeout.
2. **Xử lý lỗi tập trung**, tránh lồng callback.
3. **Dễ kết hợp nhiều promise** bằng `Promise.all`, `Promise.race`, `Promise.allSettled`.
4. **Nền tảng cho `async/await`** — async/await là syntactic sugar trên promise.
5. **State là không thể đảo ngược** — promise settled một lần, không thể thay đổi, đảm bảo consistency.
6. **Chainable** — `.then()` trả về promise mới, nối tiếp vô hạn.
7. **Error propagation** — lỗi tự động propagate xuống `.catch()` gần nhất.

> **Tóm gọn 1 câu:** Promise thay "kim tự tháp callback" bằng chuỗi phẳng: lỗi chảy tự nhiên về `.catch()`, và kết quả ưu tiên xử lý sớm.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này nói về 5 bẫy của promise. Đọc để tránh unhandled rejection và promise "treo" vĩnh viễn.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Quên `.catch()` — unhandled rejection** | Promise reject không có `.catch()` → `UnhandledPromiseRejection` — lỗi "mất tích" | Luôn thêm `.catch()` cuối chain, hoặc `try/catch` khi dùng await |
| 2 | **Promise treo vĩnh viễn (memory leak)** | Không gọi resolve/reject → promise pending mãi, callback không bao giờ chạy | Đảm bảo mọi nhánh đều settle; thêm timeout pattern bằng `Promise.race` |
| 3 | **Promise chỉ settle một lần — call resolve nhiều lần chỉ lần đầu có effect** | `resolve(2)`, `resolve(3)` sau đó bị ignore — chỉ lần settle đầu được ghi nhận | Xem resolve/reject là sự kiện một lần; không phụ thuộc vào gọi lặp lại |
| 4 | **Fetch không throw khi HTTP error — phải tự check `response.ok`** | 404 vẫn resolved — `.then` vẫn chạy với `res.status` 404 | Kiểm tra `res.ok` trong `.then` rồi `throw new Error` thủ công |
| 5 | **`.then()` luôn trả về promise mới — chain không tự động await** | `p1 === p2` là false — mỗi `.then` tạo promise object mới | Hiểu chain nối tiếp qua promise trả về; đừng so sánh reference |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/03-bay-1-quen-catch-unhandled-rejection.js) · [Bẫy 2](examples/04-bay-2-promise-treo-vinh-vien-memory-leak.js) · [Bẫy 3](examples/05-bay-3-promise-chi-settle-mot-lan-call.js) · [Bẫy 4](examples/06-bay-4-fetch-khong-throw-khi-http-error.js) · [Bẫy 5](examples/07-bay-5-then-luon-tra-ve-promise-moi.js)

> **Tóm gọn 1 câu:** Bẫy promise: quên catch lỗi "mất tích", quên settle phiếu treo, và tưởng fetch tự throw khi 404 — cả ba đều chữa được bằng thói quen đúng.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này nói về các tình huống thật của promise. Đọc để thấy nó là "vé thông hành" cho mọi tác vụ chờ đợi.

1. **Fetch dữ liệu**, gọi API, đọc file — bất kỳ tác vụ bất đồng bộ nào.
2. **Xử lý theo giai đoạn**: kiểm tra response → parse JSON → render.
3. **Chờ nhiều tác vụ cùng lúc** (`Promise.all`).
4. **Wrap legacy callback API** thành promise để dùng modern syntax.
5. **Timeout pattern** — `Promise.race([task, timeout])`.

> **Tóm gọn 1 câu:** Dùng promise cho mọi tác vụ chờ đợi: fetch, đọc file, chờ nhiều việc cùng lúc — và wrap legacy callback thành promise để code hiện đại.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 6 ví dụ từ tạo promise đến Promise.all. Đọc kèm file code để xem "phiếu gửi đồ" vận hành thật.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Basic promise create and consume | Wrap `setTimeout` thành promise — chờ 1s rồi `.then` | [📄 `08-...consume.js`](examples/08-vi-du-1-basic-promise-create-and-consume.js) |
| 2 | Promise with resolve/reject | Resolve/reject theo điều kiện — checkAge 20 được, 15 bị denial | [📄 `09-...reject.js`](examples/09-vi-du-2-promise-with-resolve-reject.js) |
| 3 | Promise chain với fetch | fetch → check ok → json → log title, có `.catch` | [📄 `10-...fetch.js`](examples/10-vi-du-3-promise-chain-voi-fetch.js) |
| 4 | Promise.finally — cleanup luôn chạy | `finally` chạy dù thành hay lỗi — tắt isLoading | [📄 `11-...chay.js`](examples/11-vi-du-4-promise-finally-cleanup-luon-chay.js) |
| 5 | Convert callback to promise (wrapping) | Wrap callback `fs.readFile` thành promise hiện đại | [📄 `12-...wrapping.js`](examples/12-vi-du-5-convert-callback-to-promise-wrapping.js) |
| 6 | Promise.all error behavior — fail fast | Một promise reject → `Promise.all` reject ngay với lỗi đó | [📄 `13-...fail.js`](examples/13-vi-du-6-promise-all-error-behavior-fail.js) |

## 🔬 So sánh với alternatives

| Cách | Promise | Callback | Async/Await |
|------|---------|----------|-------------|
| Create | `new Promise()` | `fn(callback)` | `async function` |
| Consume | `.then().catch()` | callback parameter | `await` |
| Compose | `.then()` chain | nested callbacks | sequential `await` |

> **Cách đọc bảng này:** ba cột là ba cách xử lý async — callback (thế hệ 1), promise (thế hệ 2), async/await (thế hệ 3). Đọc ngang để thấy cùng một việc, cú pháp "thế hệ sau" gọn hơn thế hệ trước.

## 📊 Performance & Best Practices

Mục này nói về hiệu năng và thói quen tốt với promise. Đọc để không tạo phiếu thừa hay bỏ quên lỗi.

- **Promise là microtask** — chạy trước setTimeout, sau sync code.
- **Never create promise without settling** — luôn gọi resolve/reject.
- **Always handle errors** — `.catch()` hoặc `try/catch` với async.
- **Use `Promise.all`** cho parallel independent operations.
- **Don't create promise in loop unnecessarily** — memory pressure.

> **Tóm gọn 1 câu:** Best practice promise: luôn settle, luôn catch, dùng Promise.all cho việc độc lập — ba chữ "luôn" này tránh 90% bug async.

## 🔗 Liên kết chéo

- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/03_promise-concept` — 3 states chi tiết
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/04_promise-chain` — chaining pattern
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/05_promise-static-methods` — all/race/any
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/02_async-await` — async/await syntax
- **Xem thêm:** `12_asynchronous-javascript/01_event-loop/02_event-loop` — microtask priority
- **Xem thêm:** `13_working-with-apis/01_fetch` — fetch returns promise
