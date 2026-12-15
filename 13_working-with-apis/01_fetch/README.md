# Fetch API — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu fetch — công cụ gọi HTTP mặc định của JS hiện đại, và một cú "xoáy ngược" quan trọng về cách fetch xử lý lỗi.

Vậy làm sao trình duyệt "đòi hàng" từ server? Dùng fetch — giống như bạn gửi yêu cầu qua app giao đồ ăn: gửi đơn (request), nhận biên nhận (Promise), và khi đơn về thì mở gói xem bên trong có gì (parse response).

**Fetch API** là cách hiện đại để gọi HTTP từ JavaScript. `fetch(url, options)` nhận URL (+ tùy chọn `method`, `headers`, `body`...) và trả về một **Promise** — kết quả là object `Response`.

Luồng xử lý chuẩn:

> 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

`res.json()` đọc toàn bộ thân response và chuyển thành object từ JSON. Các bước nối tiếp nhau qua promise chain — cùng pattern như khi gọi `Promise.all`.

> ⚠️ **Quan trọng:** `fetch` chỉ trả lỗi khi **mạng hỏng** (network error). HTTP lỗi (404, 500, 503) vẫn **resolve bình thường** — `res.ok` sẽ là `false` nhưng promise không reject. Bạn phải tự kiểm tra `res.ok` / `res.status` rồi `throw` nếu muốn bắt lỗi. Ví von: shipper vẫn giao "đơn hỏng" tới tận tay — việc mở gói kiểm tra (check `res.ok`) là trách nhiệm của bạn, không phải của shipper.

> **Tóm gọn 1 câu:** `fetch(url)` trả về một Promise — nhưng đừng nhầm: promise resolve không có nghĩa request thành công, bạn phải tự check `res.ok`.

## 📐 Cấu trúc / Cú pháp

Mục này liệt kê các options của fetch và "hồ sơ" đầy đủ của object Response — đọc khi cần tra nhanh thuộc tính hoặc cách parse dữ liệu.

### Fetch options

> 📄 **Code ví dụ:** [`examples/02-fetch-options.js`](examples/02-fetch-options.js)

### Response object properties

| Property | Type | Mô tả |
|----------|------|-------|
| `res.ok` | `boolean` | `true` nếu status 200-299 |
| `res.status` | `number` | HTTP status code (200, 404, 500...) |
| `res.statusText` | `string` | Status message ("OK", "Not Found") |
| `res.headers` | `Headers` | Response headers |
| `res.url` | `string` | Final URL (sau redirect) |
| `res.type` | `string` | "basic", "cors", "opaque", "error" |
| `res.body` | `ReadableStream` | Raw body stream |

> **Cách đọc bảng này:** hai thuộc tính dùng nhiều nhất là `res.ok` (check thành công) và `res.status` (mã lỗi cụ thể) — các cột còn lại tra cứu khi cần xử lý nâng cao như stream hay redirect.

### Response parsing methods

| Method | Returns | Use case |
|--------|---------|----------|
| `res.json()` | Promise\<any\> | JSON response (most common) |
| `res.text()` | Promise\<string\> | Plain text / HTML |
| `res.blob()` | Promise\<Blob\> | Binary data, images |
| `res.formData()` | Promise\<FormData\> | Multipart form |
| `res.arrayBuffer()` | Promise\<ArrayBuffer\> | Binary buffer |

> **Cách đọc bảng này:** chọn method theo "kiểu hàng" server trả về — JSON dùng `res.json()`, ảnh/binary dùng `res.blob()`, còn lại là các trường hợp đặc biệt.

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này tổng hợp lý do fetch trở thành tiêu chuẩn — đọc để yên tâm chọn nó thay XHR cho code mới.

1. **Promise-based** → kết hợp tốt với async/await, `Promise.all`.
2. **Cú pháp ngắn gọn**, dễ đọc so với XMLHttpRequest.
3. **Hỗ trợ mọi phương thức HTTP** (GET, POST, PUT, PATCH, DELETE) qua `options`.
4. **Được hỗ trợ rộng rãi** trên browser và Node.js hiện đại (Node 18+).
5. **Dễ lấy nhiều nguồn cùng lúc** bằng `Promise.all([...])`.
6. **AbortController** — hủy request đang chạy.
7. **Streaming body** — `res.body` là ReadableStream, xử lý data lớn không load hết vào memory.
8. **CORS support** — chuẩn cross-origin, configurable qua headers.

> **Tóm gọn 1 câu:** Fetch là "chuẩn cửa hàng duy nhất" cho HTTP trong JS hiện đại: promise-based, mọi method đều làm được, và có AbortController để hủy đơn khi cần.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này tập hợp 6 bẫy kinh điển của fetch — bẫy số 1 (HTTP error không throw) là bẫy nổi tiếng nhất, gặp ở hầu hết developer lần đầu dùng fetch.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Fetch không throw với HTTP error** | 404/500 vẫn resolve — chỉ network error mới vào `.catch()` | Tự check `res.ok` rồi `throw` ngay trong `.then()` |
| 2 | **Phải chờ `res.json()` (chính nó là promise) trước khi dùng dữ liệu** | Quên `await`/`return` thì `data` chỉ là `Promise { <pending> }` | Luôn `return res.json()` hoặc `await` trước khi dùng dữ liệu |
| 3 | **Default không gửi cookie trên cross-origin** | Request cross-origin không kèm cookie — mất phiên đăng nhập | Thêm `credentials: "include"` khi cần gửi cookie |
| 4 | **POST body phải stringify** | Đưa object thẳng vào `body` thành `"[object Object]"` | `JSON.stringify(data)` + header `Content-Type: application/json` |
| 5 | **Redirect automatic — `res.url` là final URL** | `res.url` là URL sau redirect, không phải URL ban đầu | Cần URL gốc thì lưu lại trước, hoặc dùng `redirect: "manual"` |
| 6 | **Network error chỉ bắt được bằng `.catch()`, không phải by status** | Offline/mất mạng mới trigger `.catch()` — 404 không bao giờ | Bắt cả hai lớp: check `res.ok` + `.catch()` cho network |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/03-bay-1-fetch-khong-throw-voi-http-error.js) · [Bẫy 2](examples/04-bay-2-phai-cho-res-json-chinh-no.js) · [Bẫy 3](examples/05-bay-3-default-khong-gui-cookie-tren-cross.js) · [Bẫy 4](examples/06-bay-4-post-body-phai-stringify.js) · [Bẫy 5](examples/07-bay-5-redirect-automatic-res-url-la-final.js) · [Bẫy 6](examples/08-bay-6-network-error-chi-bat-uoc-bang.js)

> **Tóm gọn 1 câu:** Fetch dễ dùng nhưng "lười báo động" — lỗi HTTP thì phải tự check `res.ok`, lỗi mạng phải tự `.catch()`, thiếu một trong hai là lỗi lọt lưới.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này liệt kê các kịch bản phổ biến — đọc để thấy fetch phủ được gần hết nhu cầu gọi API của web app.

1. **Tải danh sách / chi tiết dữ liệu** từ REST API.
2. **Gửi dữ liệu lên server** (POST/PUT/PATCH/DELETE).
3. **Gọi nhiều endpoint song song** và gộp kết quả.
4. **Upload file** — FormData + fetch.
5. **Stream large data** — đọc từng chunk qua `res.body`.
6. **Abort long-running requests** — user navigates away.
7. **Authenticated requests** — Bearer token in headers.

> **Tóm gọn 1 câu:** Từ GET đơn giản đến upload file, streaming — fetch là lựa chọn mặc định, chỉ cần thêm AbortController khi cần hủy.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 10 ví dụ chạy được, xếp từ GET cơ bản đến fetch wrapper dùng chung cho cả project.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Basic GET | Fetch cơ bản — check `res.ok` rồi parse JSON bằng `.json()` | [📄 `09-...get.js`](examples/09-vi-du-1-basic-get.js) |
| 2 | Multi-fetch bằng Promise.all | Gọi 2 endpoint song song, gộp kết quả với `Promise.all` | [📄 `10-...all.js`](examples/10-vi-du-2-multi-fetch-bang-promise-all.js) |
| 3 | GET with async/await | GET dùng `async/await` thay `.then()` chain cho dễ đọc | [📄 `11-...await.js`](examples/11-vi-du-3-get-with-async-await.js) |
| 4 | POST create | POST tạo resource mới — stringify body + header JSON | [📄 `12-...create.js`](examples/12-vi-du-4-post-create.js) |
| 5 | PUT/PATCH update | PUT thay thế toàn bộ resource, PATCH chỉ cập nhật một phần | [📄 `13-...update.js`](examples/13-vi-du-5-put-patch-update.js) |
| 6 | DELETE | Xóa resource qua `method: "DELETE"` — chỉ cần check `res.ok` | [📄 `14-...delete.js`](examples/14-vi-du-6-delete.js) |
| 7 | AbortController — timeout/cancel | Hủy request quá hạn bằng `AbortController` + `signal` | [📄 `15-...cancel.js`](examples/15-vi-du-7-abortcontroller-timeout-cancel.js) |
| 8 | File upload với FormData | Upload file bằng `FormData` — browser tự thêm boundary | [📄 `16-...formdata.js`](examples/16-vi-du-8-file-upload-voi-formdata.js) |
| 9 | Streaming response body | Đọc response từng chunk qua `res.body.getReader()` | [📄 `17-...body.js`](examples/17-vi-du-9-streaming-response-body.js) |
| 10 | Generic fetch wrapper | Object `api.get/post/delete` tái sử dụng cho cả project | [📄 `18-...wrapper.js`](examples/18-vi-du-10-generic-fetch-wrapper.js) |

## 🔬 So sánh với alternatives

Mục này đặt fetch cạnh XHR, axios, jQuery.ajax — đọc khi bạn cần progress tracking hay tính năng mà fetch không có sẵn.

| API | Promise? | Progress | Timeout | Browser support |
|-----|----------|----------|---------|-----------------|
| `fetch` | ✅ | ❌ | AbortController | Modern |
| `XMLHttpRequest` | ❌ | ✅ | `.timeout` | All |
| `axios` | ✅ | ✅ | `timeout` option | All + Node |
| `jQuery.ajax` | ✅ | ⚠️ | `timeout` | Requires jQuery |

> **Cách đọc bảng này:** cột Progress là điểm yếu duy nhất của fetch — nếu cần thanh tiến trình tải file, bạn phải chọn XHR hoặc axios; các dòng còn lại fetch đều ngang hoặc hơn.

## 📊 Performance & Best Practices

Mục này là danh sách "tắc kíp" — đọc nhanh trước khi đưa fetch vào production.

- **Always check `res.ok`** — fetch không throw với HTTP error.
- **Use `Promise.all`** cho parallel requests — nhanh hơn sequential.
- **Set proper headers** — `Content-Type: application/json` cho POST/PUT.
- **Use `AbortController`** cho timeout và cancel — tránh memory leak.
- **Cache strategically** — `cache: "no-store"` cho fresh data, `"force-cache"` offline.
- **Stream large responses** — dùng `res.body` reader thay vì `.json()` cho data lớn.
- **Create wrapper utility** — generic `api.get/post/delete` để reuse code.
- **Handle all error types** — network error, HTTP error, parse error.

> **Tóm gọn 1 câu:** Nhớ một nguyên tắc: check `res.ok`, đặt header đúng, dùng `Promise.all` khi chạy song song và AbortController khi cần hủy — fetch sẽ không làm bạn thất vọng.

## 🔗 Liên kết chéo

- **Xem thêm:** `13_working-with-apis/02_xmlhttprequest` — XHR legacy alternative
- **Xem thêm:** `13_working-with-apis/03_json-server` — mock server cho fetch
- **Xem thêm:** `13_working-with-apis/05_crud` — CRUD đầy đủ với fetch
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/01_promise-theory` — promise foundation
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/02_async-await` — async/await + fetch
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/05_promise-static-methods` — Promise.all với fetch
