# XMLHttpRequest (XHR) — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu "tiền bối" của fetch — đọc để hiểu nó vẫn sống ở đâu trong codebase hiện đại (progress bar, legacy browser) và khi nào nên để nó nghỉ hưu.

Hãy hình dung XHR là **thế hệ máy nghe băng cối**: vẫn chạy tốt, thậm chí có vài nút mà máy đời mới không có (theo dõi tiến trình), nhưng thao tác thì dài dòng hơn hẳn. Bạn không cần dùng nó mỗi ngày, nhưng phải nhận ra nó khi gặp trong code cũ.

**XMLHttpRequest** là API **tiền thân của fetch**, cho phép gửi HTTP request từ JS — dù tên có "XML" nhưng nó xử lý được mọi định dạng (JSON, text, binary...). XHR dựa trên **callback**: bạn gán các handler `onload`, `onerror`, `onprogress`... rồi gọi `send()`.

Khác biệt cốt lõi so với fetch:
- **fetch**: Promise-based, cú pháp gọn, quản lý bằng `.then()`.
- **XHR**: callback-based, dài dòng, nhưng theo dõi được **tiến trình upload/download** (`upload.onprogress`) — fetch không có tính năng này.

Ngày nay nên dùng **fetch**; chỉ giữ XHR khi cần tương thích rất cũ hoặc theo dõi tiến trình tải file.

> **Tóm gọn 1 câu:** XHR là "tiền bối" callback-based của fetch — chỉ giữ lại khi cần thanh tiến trình tải lên/tải xuống hoặc chạy trên browser cổ.

## 📐 Cấu trúc / Cú pháp

Mục này cho xem pattern cơ bản của XHR, bảng so sánh với fetch và ý nghĩa từng readyState — đọc để đọc hiểu code legacy mà không rối.

### XHR basic pattern

> 📄 **Code ví dụ:** [`examples/01-xhr-basic-pattern.js`](examples/01-xhr-basic-pattern.js)

### XHR vs Fetch comparison table

| Đặc tính | XMLHttpRequest | Fetch API |
|----------|---------------|-----------|
| Callback vs Promise | Callback-based | Promise-based |
| Syntax | Dài, verbose | Ngắn, gọn |
| Progress tracking | ✅ `onprogress` | ❌ Không có |
| Timeout | ✅ `.timeout` property | AbortController |
| Abort | `.abort()` | AbortController |
| Response types | `.responseText`, `.responseXML`, `.response` (blob/arraybuffer) | `.text()`, `.json()`, `.blob()`, `.formData()` |
| CORS | ✅ | ✅ |
| Modern browsers | All | All modern |

> **Cách đọc bảng này:** đi theo hàng Progress tracking và Syntax trước — đây là hai lý do quyết định "dùng XHR hay fetch"; các hàng còn lại để tra khi đọc code cũ.

### XHR readyState values

| Value | Name | Meaning |
|-------|------|---------|
| 0 | `UNSENT` | Created, chưa open() |
| 1 | `OPENED` | open() được gọi |
| 2 | `HEADERS_RECEIVED` | Headers nhận được |
| 3 | `LOADING` | Data đang nhận |
| 4 | `DONE` | Hoàn tất |

> **Cách đọc bảng này:** trong thực tế bạn chỉ cần nhớ giá trị `4` (DONE) — các trạng thái 0-3 chỉ hữu ích khi debug code theo dõi từng bước tải.

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này công bằng với "tiền bối": XHR vẫn có vài món độc quyền mà fetch chưa có — đọc để biết khi nào phải quay lại với nó.

1. **Hỗ trợ mọi trình duyệt từ lâu đời** — IE6+, safe cho legacy projects.
2. **Theo dõi tiến trình tải lên/tải xuống** (`progress` event) — fetch không có sẵn.
3. **Hỗ trợ `overrideMimeType`** — ép decode content type khác.
4. **Timeout trực tiếp** qua `.timeout` property — đơn giản hơn AbortController.
5. **Nền tảng để hiểu lịch sử evolution** của web HTTP APIs.
6. **Binary response** dễ dàng — `.responseType = "blob|arraybuffer"`.
7. **CORS preflight** tự động — XHR xử lý automatic.

> **Tóm gọn 1 câu:** Độc quyền của XHR: progress tracking và timeout property đơn giản — thứ fetch phải nhờ AbortController thay thế.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" của XHR — đặc biệt chú ý hai bẫy đầu về `onload`/`onerror`, vì chúng đánh lừa đúng kiểu mà fetch cũng hay đánh lừa.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **`onload` chạy cả với HTTP error (404, 500)** | `onload` kích hoạt kể cả khi server trả 404/500 — không phải lỗi thành công | Luôn check `xhr.status` (200-299) bên trong `onload` |
| 2 | **`onerror` chỉ bắt network error, KHÔNG bắt HTTP error** | `onerror` chỉ chạy khi mất mạng/CORS/abort — 404, 500 không bao giờ trigger | Kiểm tra `xhr.status` trong `onload` để bắt lỗi HTTP riêng |
| 3 | **`setRequestHeader` phải gọi sau `open()`, trước `send()`** | Gọi `setRequestHeader` trước `open()` gây lỗi `InvalidStateError` | tuân thủ đúng thứ tự: `open()` → `setRequestHeader()` → `send()` |
| 4 | **`send()` không tự stringify body — phải tự làm** | Đưa object vào `send()` thành `"[object Object]"` — server không nhận được gì | Dùng `send(JSON.stringify(data))` + header `Content-Type: application/json` |
| 5 | **`async=false` bị deprecate — không nên dùng** | XHR đồng bộ chặn main thread — browser hiện đại cảnh báo/deprecate | Luôn để `open(method, url)` mặc định async; dùng callback hoặc Promise |
| 6 | **Response type mặc định là text — cần set cho binary** | Download ảnh/file binary với `responseType` text sẽ bị hỏng dữ liệu | Set `xhr.responseType = "blob" \| "arraybuffer" \| "json"` khi cần |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/02-bay-1-onload-chay-ca-voi-http-error.js) · [Bẫy 2](examples/03-bay-2-onerror-chi-bat-network-error-khong.js) · [Bẫy 3](examples/04-bay-3-setrequestheader-phai-goi-sau-open-truoc.js) · [Bẫy 4](examples/05-bay-4-send-khong-tu-stringify-body-phai.js) · [Bẫy 5](examples/06-bay-5-async-false-bi-deprecate-khong-nen.js) · [Bẫy 6](examples/07-bay-6-response-type-mac-inh-la-text.js)

> **Tóm gọn 1 câu:** XHR "lười báo động" y hệt fetch — `onload` không phân biệt lỗi HTTP, bạn phải tự check `xhr.status` trong handler.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này chỉ chỗ nào XHR vẫn là lựa chọn hợp lệ — ngắn gọn: progress bar, legacy, và mục đích học hỏi.

1. **Tải file có thanh tiến trình upload/download** — progress listening.
2. **Hệ thống codebase cũ** đang dùng XHR — refactor dần.
3. **So sánh để hiểu** vì sao fetch tốt hơn.
4. **Legacy browser support** — IE11 không có fetch.
5. **Streaming binary data** — download large files với progress.

> **Tóm gọn 1 câu:** Dùng XHR chỉ vì hai chữ: "progress" và "legacy" — ngoài ra fetch luôn là câu trả lời.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 9 ví dụ — từ GET cơ bản đến wrap XHR trong Promise để "cầu nối" sang API hiện đại.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Basic GET với XHR | GET cơ bản — check `xhr.status` trong `onload`, tự `JSON.parse` | [📄 `08-...xhr.js`](examples/08-vi-du-1-basic-get-voi-xhr.js) |
| 2 | XHR vs Fetch — cùng endpoint | Cùng một request viết bằng XHR callback và fetch promise | [📄 `09-...endpoint.js`](examples/09-vi-du-2-xhr-vs-fetch-cung-endpoint.js) |
| 3 | POST với XHR | POST JSON — set header, stringify body, check status khi xong | [📄 `10-...xhr.js`](examples/10-vi-du-3-post-voi-xhr.js) |
| 4 | Progress tracking (download) | `onprogress` báo % dữ liệu tải về theo từng chunk | [📄 `11-...download.js`](examples/11-vi-du-4-progress-tracking-download.js) |
| 5 | Upload với progress | `upload.onprogress` theo dõi tiến độ upload file | [📄 `12-...progress.js`](examples/12-vi-du-5-upload-voi-progress.js) |
| 6 | Timeout handling | `xhr.timeout` + `ontimeout` xử lý request trả lời chậm | [📄 `13-...handling.js`](examples/13-vi-du-6-timeout-handling.js) |
| 7 | Abort XHR | Hủy request đang chạy bằng `xhr.abort()` sau một khoảng thời gian | [📄 `14-...xhr.js`](examples/14-vi-du-7-abort-xhr.js) |
| 8 | XHR với JSON responseType | `responseType = "json"` tự parse — không cần `JSON.parse` thủ công | [📄 `15-...responsetype.js`](examples/15-vi-du-8-xhr-voi-json-responsetype.js) |
| 9 | Wrap XHR in Promise (bridge to modern API) | Bọc callback XHR trong Promise để dùng được async/await | [📄 `16-...bridge.js`](examples/16-vi-du-9-wrap-xhr-in-promise-bridge.js) |

## 🔬 So sánh với alternatives

Mục này xếp XHR cạnh fetch và axios — bảng ngắn nhưng đủ để quyết định công cụ cho từng tính năng.

| API | Syntax style | Progress | Timeout | Modern? |
|-----|-------------|----------|---------|---------|
| XHR | Callback | ✅ | ✅ `.timeout` | ❌ Legacy |
| Fetch | Promise | ❌ | AbortController | ✅ Modern |
| Axios | Promise | ✅ | `timeout` option | ✅ Library |

> **Cách đọc bảng này:** nhìn cột Progress sẽ thấy chỉ XHR và axios có — nếu bạn không cần progress, cứ chọn fetch hoặc axios; nếu cần và không muốn thêm thư viện, XHR là phương án còn lại.

## 📊 Performance & Best Practices

Mục này là "tắc kíp" cho những chỗ buộc phải dùng XHR.

- **Prefers fetch** cho code mới — ngắn gọn, promise-based.
- **Dùng XHR** khi cần progress tracking hoặc legacy support.
- **Always check `xhr.status`** trong `onload` — onload không phân biệt success/error HTTP.
- **Set `xhr.responseType`** khi cần binary/JSON auto-parse.
- **Wrap XHR in Promise** nếu muốn dùng với async/await.
- **Clear timeout** khi unmount/component destroy.

> **Tóm gọn 1 câu:** Phải dùng XHR thì cứ dùng — nhưng luôn check `xhr.status` trong `onload` và wrap trong Promise để code mới không phải "sống chung" với callback.

## 🔗 Liên kết chéo

- **Xem thêm:** `13_working-with-apis/01_fetch` — modern replacement for XHR
- **Xem thêm:** `13_working-with-apis/05_crud` — CRUD with fetch (modern approach)
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/01_promise-theory` — promise wrapping
- **Xem thêm:** `13_working-with-apis/README` — APIs overview
