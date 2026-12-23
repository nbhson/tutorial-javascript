# Promise Static Methods — `resolve` / `reject` / `all` / `race` — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

## 🔑 Khái niệm cốt lõi

Mục này nói về các phương thức tĩnh của Promise — "bộ công cụ ghép nối" nhiều promise với nhau. Đọc để chọn đúng phương thức: chờ tất cả, chạy đua, hay lấy cái đầu tiên thành công.

Ngoài `new Promise(executor)`, Promise cung cấp các **phương thức tĩnh** (gọi trên chính `Promise`, không cần instance) để tạo và kết hợp promise:

| Phương thức | Công dụng |
|-------------|-----------|
| `Promise.resolve(value)` | Tạo promise đã **fulfilled** ngay với giá trị cho trước |
| `Promise.reject(reason)` | Tạo promise đã **rejected** ngay với lý do |
| `Promise.all([p1, p2, ...])` | Chờ **tất cả** settle; fail nếu có bất kỳ cái nào reject |
| `Promise.race([p1, p2, ...])` | Trả về kết quả của cái **settle đầu tiên** |
| `Promise.allSettled([p1, p2, ...])` | Chờ tất cả, báo từng trạng thái dù fail hay success |
| `Promise.any([p1, p2, ...])` | Trả về cái **fulfilled đầu tiên** (bỏ qua reject) |

> **Cách đọc bảng này:** hai dòng đầu là "khuôn tạo nhanh" (promise có sẵn kết quả), bốn dòng sau là "khuôn ghép nhóm" — khác nhau ở cách xử lý thất bại: `all` fail nhanh, `allSettled` kiên nhẫn chờ hết, `race` chấp cả thành lẫn thất bại đầu tiên, `any` chỉ nhận thành công.

Điểm quan trọng với `Promise.all`: các promise trong mảng chạy **song song** (không tuần tự), và chỉ khi tất cả xong thì `.then` mới chạy. Nếu một promise `reject` ngay từ đầu → `all` fail luôn.

Ví von: `Promise.all` như đi du lịch theo đoàn — một người trễ visa là cả đoàn hủy chuyến; `allSettled` là đi tự túc — mỗi người tự báo tình hình, ai xong ai nấy về; `race` là đua thuyền — ai về đích trước (kể cả "chìm" trước) thì kết quả là người đó.

> **Tóm gọn 1 câu:** Static methods là "bộ ghép nhóm" của promise: all (chờ đủ, fail nhanh), race (ai nhanh thắng), allSettled (kiên nhẫn báo cáo hết), any (đón thành công đầu tiên).

## 📐 Cấu trúc / Cú pháp

Mục này nói về signature đầy đủ của các phương thức tĩnh. Đọc để biết tham số và giá trị trả về chuẩn của từng cái.

### Signature đầy đủ

> 📄 **Code ví dụ:** [`examples/01-signature-ay-u.js`](examples/01-signature-ay-u.js)

> **Tóm gọn 1 câu:** Mọi static method nhận một mảng promise và trả về một promise mới — khác nhau chỉ ở "điều kiện kết thúc" của từng cái.

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này nói về lợi thế của static methods. Đọc để thấy chúng giúp "điều phối" nhiều tác vụ song song thế nào.

1. **`Promise.all`** chạy song song nhiều tác vụ, chỉ cần một `.then` khi đủ kết quả.
2. **Tạo nhanh promise** thành công/thất bại để test hoặc wrap giá trị đồng bộ.
3. **`Promise.race`** lấy kết quả nhanh nhất — hữu ích cho timeout.
4. **Rõ ràng**: ai reject thì `all` reject, ai xong sớm thì `race` thắng.
5. **`allSettled`** cho biết kết quả từng promise riêng biệt — không fail-fast.
6. **`any`** useful khi có multiple sources và chỉ cần một success.

> **Tóm gọn 1 câu:** Static methods cho phép điều phối "đội nhóm" promise: chạy song song, lấy nhanh nhất, hay kham chịu thất bại một phần — tùy bài toán.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này nói về 5 bẫy của static methods. Đọc để tránh fail-fast ngoài ý muốn và unhandled rejection.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **`Promise.all` từ chối toàn bộ nếu một promise reject** | Một reject → cả `all` reject — kết quả các promise kia bị discard | Dùng `allSettled` khi chấp nhận lỗi một phần, hoặc catch riêng từng promise |
| 2 | **`race` có thể thắng bằng reject** | Promise reject nhanh nhất → `race` reject, bất kể promise khác đang chạy | Xử lý cả hai nhánh; khi làm timeout, thiết kế sẵn nhánh reject |
| 3 | **`Promise.reject` không có `.catch` → unhandled rejection** | `Promise.reject("Oops")` không ai bắt → cảnh báo unhandled rejection | Gắn `.catch()` ngay, hoặc đảm bảo phía gọi xử lý promise trả về |
| 4 | **Thứ tự kết quả `all` theo thứ tự mảng, không theo thứ tự hoàn thành** | Kết quả về `["slow", "fast"]` — theo mảng đầu vào, không theo thời gian xong | Đừng giả định thứ tự theo completion; tự sort theo timestamp nếu cần |
| 5 | **`Promise.any` throws AggregateError khi all reject** | Tất cả reject → `AggregateError: All promises were rejected` | Bắt `AggregateError` và xử lý danh sách lỗi từng nguồn |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/02-bay-1-promise-all-tu-choi-toan-bo.js) · [Bẫy 2](examples/03-bay-2-race-co-the-thang-bang-reject.js) · [Bẫy 3](examples/04-bay-3-promise-reject-khong-co-catch-unhandled.js) · [Bẫy 4](examples/05-bay-4-thu-tu-ket-qua-all-theo.js) · [Bẫy 5](examples/06-bay-5-promise-any-throws-aggregateerror-khi-all.js)

> **Tóm gọn 1 câu:** Bẫy static methods: all là "all-or-nothing", race có thể thắng bằng reject, và thứ tự kết quả all theo mảng chứ không theo thời gian xong.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này nói về các tình huống thật của static methods. Đọc để chọn đúng "khuôn ghép" cho từng bài toán.

1. **Gọi đồng thời nhiều endpoint** rồi gộp kết quả (`Promise.all`).
2. **Wrap object** thành promise cho đồng bộ API (`Promise.resolve`).
3. **Timeout cho tác vụ chậm** (`Promise.race([task, timeout])`).
4. **Graceful degradation** — `Promise.allSettled` để xử lý partial failure.
5. **Multiple source fallback** — `Promise.any` lấy response đầu tiên hợp lệ.
6. **Parallel independent operations** — upload nhiều files cùng lúc.

> **Tóm gọn 1 câu:** Dùng all khi cần đủ kết quả, race khi cần giới hạn thời gian, allSettled khi chịu được thất bại một phần, any khi chỉ cần một nguồn sống sót.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 7 ví dụ từ resolve/reject đến combining methods. Đọc kèm file code để thấy các phương thức ghép nhóm hoạt động thật.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Promise.resolve và reject | Fulfilled/rejected ngay — wrap value đồng bộ thành promise | [📄 `07-...reject.js`](examples/07-vi-du-1-promise-resolve-va-reject.js) |
| 2 | Promise.all — parallel fetch | Chờ cả hai promise xong rồi gộp kết quả | [📄 `08-...fetch.js`](examples/08-vi-du-2-promise-all-parallel-fetch.js) |
| 3 | Promise.race — timeout pattern | Đua fetch với timeout promise — reject khi hết giờ | [📄 `09-...pattern.js`](examples/09-vi-du-3-promise-race-timeout-pattern.js) |
| 4 | Promise.allSettled — partial failure handling | Không fail-fast — log status fulfilled/rejected từng endpoint | [📄 `10-...handling.js`](examples/10-vi-du-4-promise-allsettled-partial-failure-handling.js) |
| 5 | Promise.any — first successful response | Lấy response hợp lệ đầu tiên từ nguồn primary/backup | [📄 `11-...response.js`](examples/11-vi-du-5-promise-any-first-successful-response.js) |
| 6 | Parallel upload with progress | Upload nhiều file song song bằng `Promise.all` — giữ thứ tự | [📄 `12-...progress.js`](examples/12-vi-du-6-parallel-upload-with-progress.js) |
| 7 | Combining all methods | Kết hợp `Promise.all` + map/reduce dựng object dashboard | [📄 `13-...methods.js`](examples/13-vi-du-7-combining-all-methods.js) |

## 🔬 So sánh với alternatives

| Method | Behavior | Fail strategy | Result shape |
|--------|----------|---------------|--------------|
| `all` | Wait all | Fail fast (any reject) | `[v1, v2, ...]` |
| `race` | First settle | First settle wins | single value |
| `allSettled` | Wait all | Wait all | `[{status, value/reason}, ...]` |
| `any` | First fulfilled | First fulfilled wins | single value |

> **Cách đọc bảng này:** cột "Fail strategy" là khác biệt quyết định — all fail nhanh nếu một cái hỏng, allSettled chờ hết mới báo, race và any chỉ quan tâm cái đến trước. Chọn theo mức độ "chịu đựng thất bại" của bài toán.

## 📊 Performance & Best Practices

Mục này nói về hiệu năng và thói quen tốt với static methods. Đọc để chọn phương thức vừa nhanh vừa an toàn.

- **`Promise.all`** là fastest cho parallel independent tasks — tất cả chạy cùng lúc.
- **`Promise.allSettled`** chậm hơn một chút (chờ tất cả) nhưng an toàn cho partial failure.
- **`Promise.race`** with timeout — đảm bảo không treo mãi.
- **Tránh `Promise.reject` không `.catch()`** — unhandled rejection là lỗi nghiêm trọng.
- **Thứ tự kết quả `all`** luôn theo thứ tự mảng input — không phụ thuộc thời gian hoàn thành.

> **Tóm gọn 1 câu:** Static methods nhanh nhất là `all`, an toàn nhất là `allSettled` — và luôn nhớ gắn `.catch` cho `Promise.reject` đứng một mình.

## 🔗 Liên kết chéo

- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/01_promise-theory` — promise basics
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/04_promise-chain` — chain pattern
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/02_async-await` — async/await + Promise.all
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/06_promise-example` — real-world example
- **Xem thêm:** `13_working-with-apis/01_fetch` — fetch returns promise
