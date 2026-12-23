# Promise Chain — nối chuỗi `.then()` — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này nói về promise chain — nghệ thuật nối nhiều `.then()` thành dây chuyền xử lý. Đọc để hiểu cái gì được truyền xuống bước sau và lỗi rơi xuống đâu.

`.then()` luôn trả về **một promise mới**, nên bạn có thể **nối tiếp** nhiều bước xử lý thành một chuỗi (chain). Giá trị đẩy xuống bước kế tiếp quyết định bởi những gì bước trước **return**:

- `return` một giá trị thường → bước sau nhận giá trị đó.
- `return` một **promise** → bước sau **chờ promise đó settle xong** rồi mới chạy (đây là cách nối 2 tác vụ bất đồng bộ phụ thuộc nhau).
- Không `return` gì → bước sau nhận `undefined`.

Hãy hình dung promise chain như dây chuyền lắp ráp: sản phẩm dở dang (giá trị return) được chuyển sang công đoạn kế; nếu công đoạn nào trả về "phiếu chờ" (promise), dây chuyền tự đứng đợi phiếu xong mới chạy tiếp; còn nếu có công đoạn hỏng (throw), cả dây chuyền nhảy thẳng đến trạm sửa lỗi `.catch()`.

Khi bất kỳ mắt xích nào **throw/reject** → chuỗi dừng tại đó và rơi thẳng xuống `.catch()` gần nhất; các `.then()` phía sau bị bỏ qua. `.finally()` luôn chạy cuối cùng dù thành công hay thất bại.

**Key insight:** Promise chain là **linear pipeline** — mỗi `.then()` nhận output của `.then()` trước, tạo thành dây chuyền xử lý dữ liệu bất đồng bộ.

> **Tóm gọn 1 câu:** Promise chain = dây chuyền lắp ráp: return gì thì bước sau nhận đó, return promise thì tự chờ, throw thì nhảy thẳng xuống `.catch()` gần nhất.

## 📐 Cấu trúc / Cú pháp

Mục này nói về pattern chain và bảng hành vi return. Đọc để nắm "luật chuyển giao" giữa các mắt xích.

### Promise chain pattern

> 📄 **Code ví dụ:** [`examples/01-promise-chain-pattern.js`](examples/01-promise-chain-pattern.js)

### Return behavior table

| Return value từ `.then()` | Bước tiếp nhận | Bước tiếp theo chờ? |
|---------------------------|----------------|---------------------|
| Plain value `42` | `42` | ❌ Không |
| `undefined` (no return) | `undefined` | ❌ Không |
| Promise `P` | Resolved value của P | ✅ Có — chờ P settle |
| Thrown error | — | ❌ Chuyển sang `.catch()` |

> **Cách đọc bảng này:** cột giữa là "quà" bước sau nhận được, cột phải cho biết dây chuyền có dừng đợi hay không. Dòng quan trọng nhất: return promise → bước sau tự chờ — đây là "chất keo" nối các tác vụ async.

> **Tóm gọn 1 câu:** Bảng return: giá trị thường đi tiếp ngay, promise làm dây chuyền đứng đợi, quên return thì `undefined`, throw thì đi thẳng một đường đến catch.

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này nói về lợi thế của chain. Đọc để thấy một `.catch()` cuối chuỗi thay cho cả rừng try/catch rải rác.

1. **Biểu diễn quy trình nhiều bước** phụ thuộc nhau một cách tuyến tính, dễ đọc.
2. **Chờ promise trong promise** (`return` promise) giúp nối các tác vụ async.
3. **Lỗi dừng chuỗi ngay** và chỉ cần một `.catch()` cho cả chuỗi.
4. **Linh hoạt**: pha trộn giá trị thường và promise trong cùng chain.
5. **Short-circuit on error** — reject bỏ qua các `.then()` phía sau.
6. **Clean separation** — mỗi `.then()` xử lý một bước logic.

> **Tóm gọn 1 câu:** Chain biến quy trình nhiều bước thành một đường thẳng: mỗi then một công đoạn, một catch gác cuối, lỗi không lọt.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này nói về 4 bẫy của chain. Đọc để tránh quên return — bẫy số một — và biết khi nào nên chuyển sang async/await.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Quên `return` — bước sau nhận `undefined`** | Không return → `.then` sau nhận `undefined` → TypeError khi truy cập thuộc tính | Luôn `return` giá trị hoặc promise ở cuối mỗi `.then` |
| 2 | **`.then` không return promise sẽ không chờ bất đồng bộ** | Gọi `res.json()` mà không return — bước sau nhận `undefined` ngay lập tức | Return promise từ `.then` để chain tự động chờ kết quả |
| 3 | **Một mắt xích reject bỏ qua mọi `.then()` sau** | `throw` giữa chain → mọi `.then` sau bị bỏ qua — chỉ `.catch` chạy | Đặt `.catch` cuối chain; chèn `.catch` giữa nếu cần recovery |
| 4 | **Chain quá dài khó đọc — cân nhắc async/await** | Chain hơn 5 mắt xích — khó đọc, khó debug, khó giữ luồng | Chuyển sang async/await với `try/catch` cho code dài |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/02-bay-1-quen-return-buoc-sau-nhan-undefined.js) · [Bẫy 2](examples/03-bay-2-then-khong-return-promise-se-khong.js) · [Bẫy 3](examples/04-bay-3-mot-mat-xich-reject-bo-qua.js) · [Bẫy 4](examples/05-bay-4-chain-qua-dai-kho-oc-can.js)

> **Tóm gọn 1 câu:** Bẫy chain: quên return là mất dữ liệu, reject làm rơi hết then phía sau, và chain hơn 5 mắt xích thì nên đổi sang await.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này nói về các tình huống thật của chain. Đọc để nhận diện quy trình nhiều bước phụ thuộc nhau.

1. **Quy trình dữ liệu**: `getComment()` → lấy `userId` → `getUsersByIds()` → render.
2. **Gọi API tuần tự**: lấy user, lấy bài viết của user, lấy bình luận...
3. **Xử lý dữ liệu qua nhiều bước phép biến đổi**.
4. **Validation pipeline**: fetch → validate schema → transform → save.

> **Tóm gọn 1 câu:** Chain hợp với "pipeline có trật tự": fetch → validate → transform → save — mỗi bước là một mắt xích chờ bước trước.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 6 ví dụ từ basic chain đến error recovery. Đọc kèm file code để thấy dữ liệu chảy qua từng mắt xích.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Basic chain | Chain giá trị + promise — `.finally` luôn chạy | [📄 `06-...chain.js`](examples/06-vi-du-1-basic-chain.js) |
| 2 | Fetch chain thực tế | fetch post → fetch tác giả → log thông tin, có `.catch` | [📄 `07-...te.js`](examples/07-vi-du-2-fetch-chain-thuc-te.js) |
| 3 | Chained with intermediate validation | Validate dữ liệu giữa chain — throw nếu rỗng | [📄 `08-...validation.js`](examples/08-vi-du-3-chained-with-intermediate-validation.js) |
| 4 | Error recovery in chain | `.catch` trả fallback data — chain tiếp tục chạy | [📄 `09-...chain.js`](examples/09-vi-du-4-error-recovery-in-chain.js) |
| 5 | Map + Promise chain | `urls.map(fetch)` + `Promise.all` — chạy song song | [📄 `10-...chain.js`](examples/10-vi-du-5-map-promise-chain.js) |
| 6 | Sequential dependent chains | fetch users → posts từng user → render, phụ thuộc nhau | [📄 `11-...chains.js`](examples/11-vi-du-6-sequential-dependent-chains.js) |

## 🔬 So sánh với alternatives

| Cách | Syntax | Error handling | Readability |
|------|--------|----------------|-------------|
| Promise chain | `.then().catch()` | `.catch()` at end | ⚠️ Medium |
| Async/await | `await` sequential | `try/catch` | ✅ High |
| Callback | nested | error-first param | ❌ Poor |

> **Cách đọc bảng này:** so sánh ba cách nối tác vụ async theo độ dễ đọc. Chain nằm giữa: tốt hơn callback lồng nhau, nhưng async/await vẫn đọc tự nhiên hơn — chọn theo độ dài quy trình.

## 📊 Performance & Best Practices

Mục này nói về thói quen tốt khi viết chain. Đọc để giữ chain gọn và lỗi không lọt.

- **Luôn `return` từ `.then()`** nếu bước sau cần kết quả.
- **`.catch()` ở cuối chain** để bắt lỗi mọi bước.
- **Giới hạn chain depth ~5 steps** — nếu dài hơn, refactor thành async/await.
- **Avoid `.then().then().then()` deep nesting** — dùng async/await thay.
- **`.finally()` cho cleanup** — loading spinner, close modal, release lock.

> **Tóm gọn 1 câu:** Best practice chain: return mỗi then, catch ở cuối, giới hạn ~5 mắt xích — dài hơn thì async/await là "đường cao tốc" thay thế.

## 🔗 Liên kết chéo

- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/01_promise-theory` — promise basics
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/02_async-await` — async/await alternative
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/05_promise-static-methods` — Promise.all trong chain
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/06_promise-example` — real chain example
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/07_callback-hell` — chain vs callback
