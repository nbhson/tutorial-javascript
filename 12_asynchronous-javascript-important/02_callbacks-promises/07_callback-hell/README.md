# Callback Hell (Pyramid of Doom) — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này nói về "quái vật" nổi tiếng của JS: callback hell — và cách dùng promise/async-await để dẹp nó. Đọc để nhận diện mùi code và biết lối thoát.

**Callback hell** xảy ra khi bạn lồng callback này vào callback khác nhiều tầng để xử lý các tác vụ bất đồng bộ tuần tự. Càng lồng sâu, thụt vào càng nhiều — hình dạng giống một **kim tự tháp** (pyramid of doom), khiến code **khó đọc và khó gỡ lỗi**.

Hãy hình dung callback hell như bọc quà nhiều lớp giấy — muốn lấy món đồ ở giữa, bạn phải mở từng lớp một, và nếu quên lớp nào thì món đồ ở trong vẫn không ra được. Mỗi lớp là một callback, mỗi dấu `}` là một nếp giấy.

> 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

Thông thường các hàm `async1/async2/async3` là các tác vụ bất đồng bộ (timer, fetch, I/O) nhận callback, và mỗi bước cần dữ liệu của bước trước.

**Giải pháp:** dùng **Promises** (chuỗi `.then()`) hoặc **async/await** để "giải nén" kim tự tháp thành các dòng tuần tự, dễ đọc.

Callback hell không chỉ là vấn đề readability — nó còn gây khó khăn trong:
- **Error handling**: phải truyền error qua từng callback, dễ bỏ sót.
- **Debugging**: stack trace sâu, khó theo dõi flow.
- **Testing**: khó mock và test từng step độc lập.
- **Maintenance**: thêm/bớt bước phải sửa nhiều level indentation.

> **Tóm gọn 1 câu:** Callback hell = kim tự tháp lồng nhau: đọc mệt, truyền lỗi bằng tay, debug mất dấu — promise/await là "máy đào" san phẳng kim tự tháp đó.

## 📐 Cấu trúc / Cú pháp

Mục này nói về 3 phiên bản của cùng một logic: callback hell, promise chain, async/await. Đọc so sánh để cảm nhận sự khác biệt bằng chính đôi mắt mình.

### Callback hell pattern

> 📄 **Code ví dụ:** [`examples/02-callback-hell-pattern.js`](examples/02-callback-hell-pattern.js)

### Promise chain solution

> 📄 **Code ví dụ:** [`examples/03-promise-chain-solution.js`](examples/03-promise-chain-solution.js)

### Async/await solution

> 📄 **Code ví dụ:** [`examples/04-async-await-solution.js`](examples/04-async-await-solution.js)

> **Tóm gọn 1 câu:** Ba phiên bản, một logic: callback lồng thành tháp, chain san thành đường dốc, await san thành đường bằng — cùng làm việc, khác nhau ở "độ cao code".

## ✅ Điểm mạnh — Tại sao hiểu rõ callback hell quan trọng

Mục này nói về vì sao cần học về một "thứ xấu" như callback hell. Đọc để biết nhận diện mùi code và xử lý legacy code.

1. **Nhận diện ngay "mùi code"** khi viết callback lồng nhau.
2. **Biết lý do vì sao Promise/async/await tồn tại** — đánh giá đúng công cụ.
3. **Duy trì code cũ** viết bằng callback (nhiều thư viện Node.js vẫn dùng callback).
4. **Chuyển đổi callback → promise** bằng `new Promise`.
5. **Debug legacy code** hiệu quả hơn.

> **Tóm gọn 1 câu:** Hiểu callback hell để "đọc vị" code cũ — nhận ra tháp, biết khi nào cần đào xuống và dùng gì để san phẳng.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này nói về 4 hệ lụy cụ thể của callback hell. Đọc để hiểu vì sao nó "tội nghiệp" đến mức cả một thế hệ công cụ ra đời để diệt nó.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Mỗi cấp lồng làm tăng biến cục bộ khó quản lý** | Biến a, b, c chỉ sống trong scope lồng nhau — muốn dùng ra ngoài phải lift thủ công | Flatten code bằng promise/await — biến tuyến tính, truy cập tự nhiên |
| 2 | **Lỗi phải truyền bằng tay qua từng callback — dễ bỏ sót** | Quên xử lý `err` ở một cấp — lỗi lọt lưới, không ai bắt | Dùng một `.catch()`/try-catch duy nhất cho cả chain |
| 3 | **Luồng rẽ nhánh, lỗi, hay thoát sớm rất khó viết** | `if (err) return` lặp ở mọi cấp — early exit quanh co khó đọc | Với await, dùng `return`/`if` tự nhiên như code đồng bộ |
| 4 | **Debug stack trace bị mất thông tin** | Lỗi trong callback sâu khó trace — nhiều tầng che mất nguồn gốc | Migrate sang promise/await — stack trace trực tiếp hơn |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/05-bay-1-moi-cap-long-lam-tang-bien.js) · [Bẫy 2](examples/06-bay-2-loi-phai-truyen-bang-tay-qua.js) · [Bẫy 3](examples/07-bay-3-luong-re-nhanh-loi-hay-thoat.js) · [Bẫy 4](examples/08-bay-4-debug-stack-trace-bi-mat-thong.js)

> **Tóm gọn 1 câu:** Bẫy của hell: biến phình theo tầng, lỗi truyền tay dễ sót, stack trace mất dấu — cả bốn đều chữa được bằng promise/await.

## 💡 Khi nào dùng (khi nào gặp phải)

Mục này nói về các tình huống thật mà bạn sẽ "gặp" callback hell. Đọc để biết nó còn tồn tại ở đâu trong thế giới hiện đại.

1. **Đọc/ghi file tuần tự** trong Node.js với callback API.
2. **Gọi API nối tiếp nhau**, bước sau cần dữ liệu bước trước, dùng callback style.
3. **Legacy codebase** sử dụng error-first callback pattern.
4. **Library cũ** chưa migrate sang promise (older jQuery AJAX, some DB drivers).

> **Tóm gọn 1 câu:** Callback hell ngày nay chủ yếu ở legacy code — biết nhận diện nó là biết đường migrate sang promise.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 7 ví dụ so sánh ba phiên bản của cùng một logic. Đọc ví dụ 1→3 liền tay để cảm nhận "san phẳng kim tự tháp" rõ nhất.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Callback hell — đọc 3 file tuần tự | 3 cấp lồng `fs.readFile` — pyramid of doom | [📄 `09-...file.js`](examples/09-vi-du-1-callback-hell-oc-3-file.js) |
| 2 | Same logic với Promise chain | Cùng logic đọc file — chain phẳng, một `.catch` | [📄 `10-...chain.js`](examples/10-vi-du-2-same-logic-voi-promise-chain.js) |
| 3 | Same logic với async/await | Cùng logic viết bằng await — dễ đọc nhất | [📄 `11-...await.js`](examples/11-vi-du-3-same-logic-voi-async-await.js) |
| 4 | API call cascade — callback vs promise | post → comments: bản callback lồng vs bản promise | [📄 `12-...vs.js`](examples/12-vi-du-4-api-call-cascade-callback-vs.js) |
| 5 | Real-world — authentication flow | login → getUser → getPreferences: hell vs promise | [📄 `13-...flow.js`](examples/13-vi-du-5-real-world-authentication-flow.js) |
| 6 | Turning callback into promise (util function) | Utility `promisify` — đổi hàm callback thành promise | [📄 `14-...util.js`](examples/14-vi-du-6-turning-callback-into-promise-util.js) |
| 7 | So sánh readability | So sánh: 7 cấp indent vs 4-5 dòng phẳng | [📄 `15-...readability.js`](examples/15-vi-du-7-so-sanh-readability.js) |

## 🔬 So sánh với alternatives

| Approach | Indentation level | Error handling | Readability |
|----------|-------------------|----------------|-------------|
| Callback nested | Deep (N cấp) | Manual per step | ❌ Poor |
| Promise chain | Flat (1 cấp) | `.catch()` centralized | ⚠️ Medium |
| Async/await | Flat (0 cấp extra) | `try/catch` | ✅ Excellent |

> **Cách đọc bảng này:** cột "Indentation level" là thước đo mức "chìm" của code — callback xuống N cấp, promise một cấp, await gần như không xuống cấp nào. Càng phẳng càng dễ đọc, dễ test, dễ sửa.

## 📊 Performance & Best Practices

Mục này nói về thói quen refactor để không "xây tháp". Đọc để có nguyên tắc hành động ngay khi thấy dấu hiệu.

- **Refactor ngay khi thấy 2-3 cấp callback lồng** — đừng để thành pyramid.
- **Mỗi callback step nên là function riêng** — lift out named functions.
- **Dùng `promisify` utility** để convert legacy callback APIs.
- **Promise/async-await** luôn preferred cho code mới.
- **Callback vẫn hữu ích** cho simple one-off operations.

> **Tóm gọn 1 câu:** Nguyên tắc phòng tháp: thấy 2–3 cấp lồng là refactor ngay — dùng promisify cho code cũ, async/await cho code mới, callback chỉ giữ cho việc đơn giản một lần.

## 🔗 Liên kết chéo

- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/01_promise-theory` — promise basics
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/04_promise-chain` — chain solution
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/02_async-await` — async/await solution
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/README` — overview
- **Xem thêm:** `11_function-borrowing/05_polyfill` — polyfill pattern similar thinking
