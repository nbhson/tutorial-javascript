# Callbacks & Promises — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu ba "thế hệ" công cụ xử lý bất đồng bộ — đọc để hiểu vì sao Promise ra đời, và vì sao async/await đang là lựa chọn mặc định ngày nay.

Hãy hình dung: callback giống như nhờ hàng xóm "nhớ gọi lại cho mình khi có hàng" — đơn giản nhưng nhờ vài việc chồng lên nhau là bạn rối không biết ai gọi ai; promise thì như cầm **tờ phiếu xuất kho** — hàng chưa về nhưng giấy hẹn đã trong tay, đến giờ ra nhận (`.then`) hoặc nhận thông báo hủy (`.catch`); async/await là cách đọc tờ phiếu ấy sao cho giống như đang xếp hàng mua trực tiếp.

Đây là phần đi sâu vào hai công cụ xử lý bất đồng bộ phổ biến nhất:

- **Callback**: hàm được truyền vào hàm khác và gọi lại sau khi tác vụ hoàn thành. Là nền tảng, nhưng lồng nhau nhiều tầng sẽ thành **callback hell**.
- **Promise**: đối tượng đại diện cho kết quả của một tác vụ bất đồng bộ (đang chờ, thành công hoặc thất bại), với các bước `.then()/.catch()/.finally()`. Ra đời từ ES6 để giải quyết callback hell.
- **async/await**: cú pháp (ES2017) viết promise gọn như code đồng bộ, dễ đọc/dễ bắt lỗi.

Promise có 3 trạng thái — giống một đơn hàng online: đang đóng gói, giao thành công, hoặc giao hủy:
- `pending` — tác vụ chưa xong.
- `fulfilled` — thành công, các `.then()` được gọi.
- `rejected` — thất bại, `.catch()` được gọi.

Promise là **microtask** — chạy trước `setTimeout` (macrotask) trong mỗi tick của event loop. Điều này có nghĩa Promise callback luôn chạy trước timer callback, dù timer được set trước promise. Ví von: microtask là **quầy ưu tiên** ở siêu thị — ai cầm vé promise được thanh toán trước, dù người ở hàng thường (setTimeout) tới xếp hàng sớm hơn.

> **Tóm gọn 1 câu:** Callback là nền móng, Promise là tờ phiếu hẹn nhận kết quả, còn async/await là cách viết để tờ phiếu ấy trông như code chạy tuần tự.

## 📐 Cấu trúc / Cú pháp

Mục này vẽ lại vòng đời của promise, cho xem cú pháp async/await viết ra sao, rồi chốt bằng bảng so sánh ba cách tiếp cận — đọc để chọn đúng công cụ cho từng bài toán.

### Promise lifecycle

```
new Promise(executor)
       │
       ▼
   pending ────────┬──────────────────┐
                   ▼                  ▼
             fulfilled            rejected
               │                    │
               ▼                    ▼
         .then(onFulfilled)   .catch(onRejected)
               │                    │
               └────────┬───────────┘
                        ▼
                   .finally(onSettled)
                        │
                        ▼
                   Promise settles (never changes back)
```

### Async/Await syntax

> 📄 **Code ví dụ:** [`examples/01-async-await-syntax.js`](examples/01-async-await-syntax.js)

### Bảng so sánh 3 approaches

| Đặc tính | Callback | Promise | Async/Await |
|----------|----------|---------|-------------|
| Readability | ❌ Kém (nested) | ⚠️ Trung bình | ✅ Tốt |
| Error handling | Manual pass | `.catch()` | `try/catch` |
| Composition | Hard | `.then().then()` | Sequential |
| Debugging | Stack trace sâu | Clean stack | Clean stack |
| Browser support | All | ES6+ | ES2017+ |

> **Cách đọc bảng này:** mỗi hàng là một tiêu chí đánh giá, so từ trái sang phải để thấy callback → promise → async/await cải thiện dần ở mọi điểm; riêng dòng Browser support giải thích vì sao bạn vẫn bắt gặp code callback trong project cũ.

> **Tóm gọn 1 câu:** Promise ra đời để thay callback, async/await là "lớp áo gọn" của promise — chọn cấp nào tùy độ phức tạp của bài toán.

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này gom lại những gì promise và async/await mang lại — đọc để biết công sức học đền đáp ở chỗ nào.

1. **Promise xử lý lỗi tập trung** qua `.catch`, không phải truyền lỗi lồng nhau — như mọi khiếu nại đều về một bàn tiếp nhận duy nhất.
2. **Chain `.then()`** cho phép nối các bước bất đồng bộ rõ ràng.
3. **`Promise.all`/`Promise.race`** chạy song song, kết hợp nhiều tác vụ.
4. **async/await** làm code gần với suy nghĩ tuần tự, dễ debug.
5. **Giải quyết triệt để "callback hell"** — chuyển pyramid thành dòng thẳng.
6. **Composable** — promise có thể return từ `.then()` để chain tiếp.
7. **Standardized error handling** — lỗi tự động propagate xuống `.catch()`.
8. **Native browser support** — fetch, Web API đều return promise.

> **Tóm gọn 1 câu:** Promise biến "kim tự tháp" callback thành dòng thẳng, và gom hết lỗi về một chỗ `.catch()` duy nhất.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" — từng bẫy đều có code ví dụ kèm theo, đọc trước để khỏi sập sau khi code chạy được vài ngày.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Quên `return` trong `.then()` — chain break** | Không return → bước sau nhận `undefined` — mất dữ liệu giữa chain | Luôn `return` giá trị hoặc promise ở cuối mỗi `.then` |
| 2 | **Promise chỉ settle một lần** | `resolve(2)` thứ hai bị bỏ qua — chỉ lần settle đầu có hiệu lực | Xem resolve/reject là sự kiện một lần; không gọi lặp lại |
| 3 | **`await` ngoài async function → SyntaxError** | Đặt `await` ngoài hàm async → `SyntaxError` | Bọc trong `async function`, hoặc top-level await trong module |
| 4 | **Await tuần tự nhiều task độc lập — chậm không cần** | Chờ từng fetch lần lượt — tổng thời gian cộng dồn thay vì chạy song song | Gom các task độc lập vào `Promise.all` rồi mới await |
| 5 | **Fetch không throw với HTTP error** | 404 không throw — `.then` vẫn chạy như bình thường | Kiểm tra `res.ok` rồi tự `throw new Error` khi status lỗi |
| 6 | **Unhandled rejection — quên `.catch()`** | Promise reject không ai bắt → cảnh báo unhandled rejection | Thêm `.catch()` cuối chain hoặc try/catch quanh await |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/02-bay-1-quen-return-trong-then-chain-break.js) · [Bẫy 2](examples/03-bay-2-promise-chi-settle-mot-lan.js) · [Bẫy 3](examples/04-bay-3-await-ngoai-async-function-syntaxerror.js) · [Bẫy 4](examples/05-bay-4-await-tuan-tu-nhieu-task-oc.js) · [Bẫy 5](examples/06-bay-5-fetch-khong-throw-voi-http-error.js) · [Bẫy 6](examples/07-bay-6-unhandled-rejection-quen-catch.js)

> **Tóm gọn 1 câu:** Promise không tự độn thổ khi lỗi xảy ra — quên `return`, quên `.catch()`, quên `res.ok` là bạn tự đào bẫy cho mình.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này chỉ ra chỗ nào nên bấm "nút bật" bất đồng bộ — đọc để không lạm dụng cũng không bỏ sót.

1. **Bất kỳ tác vụ bất đồng bộ nào**: fetch, đọc file, database, timer.
2. **Xử lý theo chuỗi**: lấy comment → lấy user từ comment → render.
3. **Chạy song song nhiều request**: `Promise.all`.
4. **Giữ code dễ đọc** trong quy trình nhiều bước phụ thuộc nhau — dùng async/await.
5. **Timeout pattern**: `Promise.race([fetch, timeout])`.
6. **Retry logic**: wrap fetch trong loop với delay.

> **Tóm gọn 1 câu:** Bất cứ việc nào cần "chờ" — mạng, file, timer — đều là sân nhà của promise/async-await.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập thực hành": 7 ví dụ xếp từ promise đơn giản đến retry pattern, mỗi ví dụ một file chạy được.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Promise cơ bản | Tạo promise với `setTimeout` — `.then`/`.catch`/`.finally` | [📄 `08-...ban.js`](examples/08-vi-du-1-promise-co-ban.js) |
| 2 | Promise chain — sequential dependency | posts → fetch từng user — chain có `.catch` | [📄 `09-...dependency.js`](examples/09-vi-du-2-promise-chain-sequential-dependency.js) |
| 3 | Promise.all — parallel operations | 3 endpoint chạy song song rồi render dashboard | [📄 `10-...operations.js`](examples/10-vi-du-3-promise-all-parallel-operations.js) |
| 4 | Promise.race — timeout pattern | Đua fetch với timeout promise — reject khi hết giờ | [📄 `11-...pattern.js`](examples/11-vi-du-4-promise-race-timeout-pattern.js) |
| 5 | Async/await cơ bản | `await` fetch + check `res.ok` + try/catch | [📄 `12-...ban.js`](examples/12-vi-du-5-async-await-co-ban.js) |
| 6 | Multiple await — đúng vs sai | Await tuần tự chậm vs `Promise.all` song song nhanh | [📄 `13-...sai.js`](examples/13-vi-du-6-multiple-await-ung-vs-sai.js) |
| 7 | Retry pattern với async/await | Retry 3 lần với exponential backoff khi fetch lỗi | [📄 `14-...await.js`](examples/14-vi-du-7-retry-pattern-voi-async-await.js) |

## 🔬 So sánh với alternatives

Mục này mở rộng bảng so sánh ở trên thêm cả Observable — đọc khi bạn cân nhắc giữa promise "gốc JS" và thư viện reactive bên ngoài.

| Approach | Readability | Error Handling | Parallel Support |
|----------|-------------|----------------|------------------|
| Callback | ❌ Poor | Manual, error-first | None |
| Promise | ⚠️ Medium | `.catch()` | `Promise.all` |
| Async/Await | ✅ Good | `try/catch` | `Promise.all` + `await` |
| Observable | ⚠️ Steep | `.error()` | `forkJoin` |

> **Cách đọc bảng này:** cột Error Handling và Parallel Support là hai tiêu chí quyết định nhất — nếu chỉ cần gọi vài API thì async/await đủ dùng, còn stream dữ liệu liên tục (realtime) mới là lúc Observable phát huy.

## 📊 Performance & Best Practices

Mục này là danh sách "tắc kíp" — đọc nhanh trước khi merge code bất đồng bộ vào production.

- **Dùng `Promise.all`** cho requests độc lập — parallel thay vì sequential.
- **Always add `.catch()`** hoặc `try/catch` — tránh unhandled rejection.
- **Kiểm tra `response.ok`** sau fetch — fetch không throw với HTTP error.
- **Avoid nested promises** — dùng async/await thay chain dài.
- **Use async IIFE** nếu cần top-level await: `(async () => { await ... })();`.
- **Reuse promises** — không create mới nếu data không đổi.

> **Tóm gọn 1 câu:** Chạy được là chuyện một, không chặn luồng và không bỏ lọt lỗi mới là chuyện hai — hai dòng `Promise.all` và `.catch()` giúp bạn qua 80% tình huống.

## 🔗 Liên kết chéo

- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/01_promise-theory` — promise theory
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/02_async-await` — async/await syntax
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/03_promise-concept` — 3 states
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/04_promise-chain` — chaining
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/05_promise-static-methods` — all/race/any
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/07_callback-hell` — callback hell vs promise
- **Xem thêm:** `12_asynchronous-javascript/01_event-loop/02_event-loop` — microtask priority
