# Promise — Khái niệm và 3 trạng thái — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này nói về promise ở góc nhìn khái niệm: ra đời để thay callback, có 3 trạng thái rõ ràng. Đọc để hiểu "vì sao promise tồn tại" trước khi học cách chain.

Promise sinh ra (từ ES6) để **giải quyết các vấn đề bất đồng bộ**. Trước promise, người ta dùng callback — và callback sinh ra **callback hell**, nên promise ra đời để thay thế.

Ví von: callback hell như gửi thư nhờ người này nhờ người kia nhờ người nữa — mỗi người một phong bì lồng nhau, mở càng sâu càng chóng mặt. Promise là đổi sang hệ thống "bưu điện có mã vận đơn": mỗi bước có trạng thái rõ ràng, lỗi đi về một chỗ.

Một promise được tạo bằng `new Promise(executor)` — **executor chạy ngay lập tức**, trước khi bạn nhận được biến promise, và nhận 2 hàm:

- `resolve(value)` → promise chuyển sang **fulfilled**; các `.then()` được gọi.
- `reject(error)` → promise chuyển sang **rejected**; `.catch()` được gọi.

Ba trạng thái:

1. **Pending** — không gọi `resolve`/`reject`.
2. **Fulfilled** — gọi `resolve()` → `.then()` chạy.
3. **Rejected** — gọi `reject()` → `.catch()` chạy.

Sau một trong hai, `.finally()` luôn chạy bất kể thành công hay thất bại. Lưu ý: nếu **không gọi** cả `resolve` và `reject`, promise rơi vào pending vĩnh viễn → **memory leak**.

Trong file demo: các tác vụ bất đồng bộ điển hình gồm `setTimeout`, `setInterval`, `fetch`, `XMLHttpRequest`, file reading, requestAnimationFrame.

> **Tóm gọn 1 câu:** Promise là "vận đơn có trạng thái": pending → fulfilled (then) hoặc rejected (catch), luôn khép lại bằng finally — và quên settle là rò rỉ bộ nhớ.

## 📐 Cấu trúc / Cú pháp

Mục này nói về executor và sơ đồ chuyển trạng thái. Đọc để nắm "bản đồ đường đi" của một promise từ pending đến kết thúc.

### Promise executor

> 📄 **Code ví dụ:** [`examples/01-promise-executor.js`](examples/01-promise-executor.js)

### State transition diagram

```
         ┌──────────────┐
         │   pending    │
         └──────┬───────┘
                │
        ┌───────┴───────┐
        ▼               ▼
 ┌─────────────┐   ┌─────────────┐
 │  fulfilled  │   │  rejected   │
 │  .then()    │   │  .catch()   │
 └──────┬──────┘   └──────┬──────┘
        └────────┬────────┘
                 ▼
          ┌─────────────┐
          │  .finally() │
          │  (always)   │
          └─────────────┘
```

> **Tóm gọn 1 câu:** Sơ đồ trạng thái: pending là "ngã ba" — rẽ trái fulfilled (then), rẽ phải rejected (catch), và hai nhánh đều đi qua finally.

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này liệt kê lợi thế của promise so với callback. Đọc để thấy 3 trạng thái tách bạch giúp suy luận code dễ hơn thế nào.

1. **Tách rõ 3 trạng thái** → dễ suy luận hành vi của code.
2. **`.then/.catch/.finally`** xử lý lỗi tập trung, tránh callback lồng nhau.
3. **Executor chạy ngay** giúp khởi tạo tác vụ đúng lúc.
4. **Nền tảng để ghép nối** (`Promise.all`) và viết `async/await`.
5. **Settled once** — state không thay đổi sau khi fulfill/reject, đảm bảo consistency.
6. **Chainable** — `.then()` trả về promise mới, nối tiếp vô hạn.

> **Tóm gọn 1 câu:** Promise thắng callback ở "trật tự": trạng thái tách bạch, lỗi về một chỗ, settle một lần không đổi ý.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này nói về 4 bẫy ở tầng khái niệm promise. Đọc để tránh pending vĩnh viễn và hiểu executor chạy ngay.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Không gọi resolve/reject → pending forever (memory leak)** | Promise pending mãi — `.then`/`.catch` không bao giờ chạy, bộ nhớ đầy dần | Đảm bảo mọi nhánh đều gọi resolve/reject; thêm timeout khi cần |
| 2 | **Gọi cả resolve lẫn reject — chỉ lần đầu có effect** | `reject(2)` sau `resolve(1)` bị bỏ qua — chỉ lần settle đầu được tính | Dùng if/else hoặc early return để chỉ gọi một trong hai |
| 3 | **Executor chạy đồng bộ ngay** | Executor chạy ngay lúc `new Promise` — in ra trước dòng code kế tiếp | Nhớ executor chạy tức thì; kết quả mới đến sau qua microtask |
| 4 | **`.then()` luôn trả về promise mới** | `p1 === p2` là false — mỗi `.then` tạo promise object mới | Chain qua promise trả về; đừng so sánh reference giữa các promise |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/02-bay-1-khong-goi-resolve-reject-pending-forever.js) · [Bẫy 2](examples/03-bay-2-goi-ca-resolve-lan-reject-chi.js) · [Bẫy 3](examples/04-bay-3-executor-chay-ong-bo-ngay.js) · [Bẫy 4](examples/05-bay-4-then-luon-tra-ve-promise-moi.js)

> **Tóm gọn 1 câu:** Bẫy khái niệm: quên settle = leak, settle hai lần = chỉ lần đầu được tính, executor chạy đồng bộ ngay lúc `new Promise`.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này nói về các tình huống thật dùng promise. Đọc để nhận diện các pattern wrap callback quen thuộc.

1. **Wrapping callback API** thành promise để dùng modern syntax.
2. **Điều khiển luồng**: thành công thì `.then`, thất bại thì `.catch`, luôn kết thúc bằng `.finally`.
3. **Khởi tạo tác vụ bất đồng bộ** ngay lúc tạo promise.
4. **Timer-based operations** — wrap setTimeout trong promise.

> **Tóm gọn 1 câu:** Dùng promise khi cần "đóng gói việc chờ đợi" thành vật thể có trạng thái — wrap callback cũ, điều khiển luồng then/catch/finally.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 6 ví dụ từ setTimeout đến fetch. Đọc kèm file code để thấy resolve/reject hoạt động thật.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Basic promise với setTimeout | Wrap `setTimeout` thành promise delay — `.then` sau 1s | [📄 `06-...settimeout.js`](examples/06-vi-du-1-basic-promise-voi-settimeout.js) |
| 2 | Resolve vs Reject | `reject("404")` → `.catch` chạy; `.finally` luôn chạy | [📄 `07-...reject.js`](examples/07-vi-du-2-resolve-vs-reject.js) |
| 3 | Promise wrapping XMLHttpRequest | Wrap XHR thành promise — resolve/reject theo status | [📄 `08-...xmlhttprequest.js`](examples/08-vi-du-3-promise-wrapping-xmlhttprequest.js) |
| 4 | Promise wrapping setInterval (custom) | `periodicTask` — lặp fn, resolve khi đủ maxCalls | [📄 `09-...custom.js`](examples/09-vi-du-4-promise-wrapping-setinterval-custom.js) |
| 5 | Promise với fetch | Wrap fetch thành `fetchJSON` — reject khi HTTP lỗi | [📄 `10-...fetch.js`](examples/10-vi-du-5-promise-voi-fetch.js) |
| 6 | Promise animation frame | Wrap `requestAnimationFrame` — resolve khi animation xong | [📄 `11-...frame.js`](examples/11-vi-du-6-promise-animation-frame.js) |

## 🔬 So sánh với alternatives

| Cách | State management | Error handling | Readability |
|------|-----------------|----------------|-------------|
| Callback | Manual flags | Error-first param | ❌ Poor |
| Promise | 3 states explicit | `.catch()` | ⚠️ Medium |
| Async/await | Hidden promise | `try/catch` | ✅ Good |

> **Cách đọc bảng này:** ba dòng là ba thế hệ xử lý async; cột "State management" cho biết ai tự quản lý trạng thái (promise làm hộ bạn, callback bạn tự lo bằng flag). Async/await giấu promise đi nhưng vẫn chạy trên nền nó.

## 📊 Performance & Best Practices

Mục này nói về thói quen tốt khi tạo promise. Đọc để không tạo phiếu thừa hay phiếu "mất tích".

- **Executor chạy đồng bộ** — đặt side-effect vào executor cẩn thận.
- **Luôn gọi resolve/reject** — tránh pending forever memory leak.
- **Dùng `.finally()`** cho cleanup code (loading spinner, close modal).
- **Don't create promise just to wrap another promise** — return existing promise directly.

> **Tóm gọn 1 câu:** Best practice promise: luôn settle (tránh leak), dùng finally cho cleanup, và đừng bọc promise trong promise — trả thẳng cái sẵn có.

## 🔗 Liên kết chéo

- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/01_promise-theory` — promise theory overview
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/04_promise-chain` — chaining pattern
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/05_promise-static-methods` — Promise.all/race
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/06_promise-example` — real-world example
- **Xem thêm:** `12_asynchronous-javascript/01_event-loop/02_event-loop` — microtask priority
