# async / await — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này nói về cú pháp async/await — cách viết code bất đồng bộ "đọc như đồng bộ". Đọc để hiểu vì sao nó trở thành chuẩn viết code async hiện đại.

`async/await` là cú pháp (ES2017) giúp làm việc với promise **như code đồng bộ** — dễ đọc hơn nhiều so với chuỗi `.then()`.

- Thêm `async` trước một hàm → hàm trở thành **async function**, luôn trả về một Promise.
- Bên trong async function, dùng `await` trước một lời gọi trả về promise: code **chờ** tại điểm đó cho đến khi promise settle. If fulfilled → nhận được giá trị; if rejected → lỗi được **ném ra** như throw.

Ví von: nếu promise chain là viết thư qua nhiều tầng trung gian (`.then()` này gửi tiếp `.then()` kia), thì `await` như ngồi đợi trực tiếp tại quầy — từng bước một, đọc từ trên xuống như code bình thường.

> 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

**Điểm cốt lõi:** `await` chỉ hợp lệ **bên trong async function**. Có thể dùng `try/catch` quen thuộc để bắt lỗi thay vì `.catch`.

**Lưu ý quan trọng:** `await` **không chặn thread** — nó tạm dừng execution của async function, cho phép event loop xử lý task khác, rồi tiếp tục khi promise settle.

> **Tóm gọn 1 câu:** async/await = "viết async mà đọc như sync": `await` dừng hàm (không dừng thread), lỗi bắt bằng try/catch quen thuộc.

## 📐 Cấu trúc / Cú pháp

Mục này nói về 3 dạng khai báo: async function, await expression, và top-level await. Đọc để nắm cú pháp từ cơ bản đến mới nhất (ES2022+).

### Async function declaration

> 📄 **Code ví dụ:** [`examples/02-async-function-declaration.js`](examples/02-async-function-declaration.js)

### Await expression

> 📄 **Code ví dụ:** [`examples/03-await-expression.js`](examples/03-await-expression.js)

### Top-level await (ES2022+)

> 📄 **Code ví dụ:** [`examples/04-top-level-await-es2022.js`](examples/04-top-level-await-es2022.js)

> **Tóm gọn 1 câu:** Ba tầng cú pháp: `async` khai báo hàm, `await` chờ bên trong, top-level await (ES2022+) chờ ngay ở module — không cần IIFE bọc ngoài.

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này liệt kê lợi thế của async/await so với promise chain. Đọc để thấy nó "ăn điểm" ở độ đọc và debug.

1. **Code nhìn tuần tự, dễ đọc**, dễ bảo trì cho chuỗi nhiều bước.
2. **Lỗi xử lý bằng `try/catch` truyền thống** — quen thuộc với đa số dev.
3. **Vẫn đầy đủ sức mạnh promise**: `Promise.all` kết hợp được với `await`.
4. **Giảm "callback hell" và chain `.then()` dài ngoằng**.
5. **Debug dễ hơn** — stack trace rõ ràng, không bị mất như callback.
6. **Conditional await** — có thể `await` trong if/else, loop, v.v.
7. **Value extraction straightforward** — không cần `.then(value => ...)`.

> **Tóm gọn 1 câu:** async/await biến "chuỗi then dài ngoằng" thành code đọc từ trên xuống — và vẫn giữ toàn bộ sức mạnh của promise bên dưới.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này nói về 5 bẫy của async/await. Đọc để tránh quên await, chờ tuần tự vô ích và lỗi bỏ rơi.

### Bẫy 1: Quên `await` — nhận về Promise thay vì value

Ví von: quên `await` giống nhận tờ phiếu gửi đồ nhưng tưởng đó là món đồ — bạn cầm phiếu (Promise) mà đi tìm giá trị bên trong thì... không có.

> 📄 **Code ví dụ:** [`examples/05-bay-1-quen-await-nhan-ve-promise-thay.js`](examples/05-bay-1-quen-await-nhan-ve-promise-thay.js)

### Bẫy 2: `await` ngoài async function → SyntaxError

> 📄 **Code ví dụ:** [`examples/06-bay-2-await-ngoai-async-function-syntaxerror.js`](examples/06-bay-2-await-ngoai-async-function-syntaxerror.js)

### Bẫy 3: `await` tuần tự nhiều tác vụ độc lập → chậm

> 📄 **Code ví dụ:** [`examples/07-bay-3-await-tuan-tu-nhieu-tac-vu.js`](examples/07-bay-3-await-tuan-tu-nhieu-tac-vu.js)

### Bẫy 4: Unhandled rejection — lỗi bỏ rơi nếu không try/catch

> 📄 **Code ví dụ:** [`examples/08-bay-4-unhandled-rejection-loi-bo-roi-neu.js`](examples/08-bay-4-unhandled-rejection-loi-bo-roi-neu.js)

### Bẫy 5: Catch không bắt lỗi synchronous trong async function

> 📄 **Code ví dụ:** [`examples/09-bay-5-catch-khong-bat-loi-synchronous-trong.js`](examples/09-bay-5-catch-khong-bat-loi-synchronous-trong.js)

> **Tóm gọn 1 câu:** Bẫy await: quên await cầm nhầm phiếu, await tuần tự làm chậm, và không try/catch thì lỗi "bỏ rơi" giữa đường.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này nói về các tình huống thật của async/await. Đọc để chọn đúng lúc dùng await đơn lẻ hay Promise.all song song.

1. **Đọc/ghi dữ liệu tuần tự phụ thuộc nhau** (tạo -> sửa -> hiển thị).
2. **Mọi tác vụ fetch/API** — đặc biệt khi cần xử lý nhiều bước.
3. **Làm sạch callback chain** khi migrate code cũ sang promise.
4. **Parallel operations** — `Promise.all` với `await`.
5. **Sequential with condition** — `if (cond) await step1(); else await step2();`

> **Tóm gọn 1 câu:** Dùng async/await khi các bước "xích nhau" (bước sau cần kết quả bước trước) — còn độc lập thì gom vào Promise.all cho nhanh.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 7 ví dụ từ basic đến error handling pattern. Đọc kèm file code để thấy code async "đọc như sync" thế nào.

### Ví dụ 1: Basic async/await

> 📄 **Code ví dụ:** [`examples/10-vi-du-1-basic-async-await.js`](examples/10-vi-du-1-basic-async-await.js)

### Ví dụ 2: Sequential vs Parallel

> 📄 **Code ví dụ:** [`examples/11-vi-du-2-sequential-vs-parallel.js`](examples/11-vi-du-2-sequential-vs-parallel.js)

### Ví dụ 3: Conditional await

> 📄 **Code ví dụ:** [`examples/12-vi-du-3-conditional-await.js`](examples/12-vi-du-3-conditional-await.js)

### Ví dụ 4: Loop với await

> 📄 **Code ví dụ:** [`examples/13-vi-du-4-loop-voi-await.js`](examples/13-vi-du-4-loop-voi-await.js)

### Ví dụ 5: Retry với async/await

> 📄 **Code ví dụ:** [`examples/14-vi-du-5-retry-voi-async-await.js`](examples/14-vi-du-5-retry-voi-async-await.js)

### Ví dụ 6: Async IIFE (self-executing)

> 📄 **Code ví dụ:** [`examples/15-vi-du-6-async-iife-self-executing.js`](examples/15-vi-du-6-async-iife-self-executing.js)

### Ví dụ 7: Error handling pattern

> 📄 **Code ví dụ:** [`examples/16-vi-du-7-error-handling-pattern.js`](examples/16-vi-du-7-error-handling-pattern.js)

## 🔬 So sánh với alternatives

| Cách | Syntax | Error handling | Readability |
|------|--------|----------------|-------------|
| Promise chain | `.then().catch()` | `.catch()` | ⚠️ Medium |
| Async/await | `await promise` | `try/catch` | ✅ High |
| Callback | `fn(callback)` | error-first | ❌ Poor |

> **Cách đọc bảng này:** ba dòng là ba thế hệ xử lý async, xếp theo độ dễ đọc tăng dần. Async/await thắng ở cả error handling (try/catch quen thuộc) lẫn readability — vì thế nó là mặc định của code hiện đại.

## 📊 Performance & Best Practices

Mục này nói về hiệu năng và thói quen tốt với async/await. Đọc để code vừa dễ đọc vừa không chậm vô ích.

- **Luôn dùng `Promise.all`** cho independent awaits — chạy song song.
- **Always wrap in try/catch** — tránh unhandled rejection.
- **Kiểm tra `response.ok`** sau await fetch.
- **Avoid await in tight loops** — dùng `Promise.all` thay.
- **Top-level await** available in ES2022 modules — dùng trực tiếp không cần IIFE.
- **Async function always returns Promise** — even if you return a plain value.

> **Tóm gọn 1 câu:** Best practice async/await: độc lập thì Promise.all, lỗi thì try/catch, fetch xong nhớ check `response.ok` — ba thói quen giữ code vừa đẹp vừa chắc.

## 🔗 Liên kết chéo

- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/01_promise-theory` — promise foundation
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/03_promise-concept` — promise states
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/04_promise-chain` — chain alternative
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/05_promise-static-methods` — Promise.all với await
- **Xem thêm:** `12_asynchronous-javascript/01_event-loop/02_event-loop` — await = microtask
- **Xem thêm:** `13_working-with-apis/01_fetch` — fetch + async/await pattern
