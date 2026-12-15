# Làm việc với APIs (Working with APIs) — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này là "bản đồ" của toàn chương: API là gì, REST dùng những method nào, và có những công cụ nào để gọi API — đọc xong bạn biết đường vào từng bài con.

Vậy API là gì? Hãy hình dung một **quầy giao dịch ngân hàng**: bạn không được lục kho tiền, nhưng quầy (API) nhận yêu cầu của bạn (request) và trả kết quả theo quy trình chuẩn (REST). Muốn rút tiền thì điền đúng mẫu (method), đưa đúng giấy tờ (headers/body) — server sẽ trả đúng thứ bạn xin.

**API (Application Programming Interface)** là "cổng giao tiếp" giữa các phần mềm. Trong phát triển web, chúng ta thường dùng **REST API**: gửi HTTP request tới server để **tạo / đọc / sửa / xóa** dữ liệu theo các phương thức:

| Phương thức | Mục đích | Ví dụ |
|-------------|----------|-------|
| `GET` | Đọc dữ liệu (Read) | lấy danh sách khóa học |
| `POST` | Tạo mới (Create) | thêm khóa học |
| `PUT` / `PATCH` | Cập nhật (Update) | sửa toàn bộ / sửa một phần |
| `DELETE` | Xóa (Delete) | xóa khóa học |

> **Cách đọc bảng này:** cột giữa là "mục đích đời thường", cột trái là cách browser nói chuyện với server — học thuộc 5 dòng này là bạn nói được tiếng REST cơ bản.

Để gọi API từ JS có các công cụ chính:

- **`fetch()`** — hiện đại, dựa trên Promise, cú pháp gọn. Default không send cookie cross-origin.
- **`XMLHttpRequest` (XHR)** — tiền thân của fetch, dựa trên callback. Hỗ trợ progress tracking.
- **JSON Server** — giả lập REST server bằng file JSON để phát triển/prototype nhanh.
- **Postman / Thunder Client** — kiểm thử API bằng giao diện mà không cần viết code.
- **Service Worker** — cache requests, support offline, background sync.

**Quan trọng:** `fetch` chỉ trả lỗi khi **mạng hỏng** (network error). HTTP error (404, 500) vẫn resolve bình thường — bạn phải tự kiểm tra `res.ok` / `res.status`. Ví von: shipper vẫn giao tận tay dù đơn bị hủy — việc mở gói kiểm tra là trách nhiệm của bạn.

> **Tóm gọn 1 câu:** API là quầy giao dịch chuẩn hóa giữa các phần mềm — REST quy ước 5 method, và fetch là công cụ gọi mặc định từ JS.

## 📐 Cấu trúc / Cú pháp

Mục này gồm chữ ký của fetch và bảng "đặc tính" đầy đủ của 5 HTTP method — đọc để chọn đúng method cho đúng việc.

### Fetch API signature

> 📄 **Code ví dụ:** [`examples/01-fetch-api-signature.js`](examples/01-fetch-api-signature.js)

### HTTP Method reference table

| Method | Safe? | Idempotent? | Body? | Typical use |
|--------|-------|-------------|-------|-------------|
| `GET` | ✅ | ✅ | ❌ | Read data |
| `POST` | ❌ | ❌ | ✅ | Create resource |
| `PUT` | ❌ | ✅ | ✅ | Update full resource |
| `PATCH` | ❌ | ❌ | ✅ | Update partial resource |
| `DELETE` | ❌ | ✅ | ❌ | Delete resource |

> **Cách đọc bảng này:** hai cột giữa (Safe?/Idempotent?) là "cam kết" của method — gọi lại nhiều lần có gây tác dụng phụ hay không; dùng nó để quyết định nút nào được bấm nhiều lần (GET) và nút nào phải chặn double-click (POST).

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này tổng hợp lợi ích của cả hệ sinh thái API trong chương — từ tách frontend/backend đến các công cụ hỗ trợ.

1. **Tách frontend và backend** — chỉ trao đổi dữ liệu qua HTTP, không phụ thuộc implementation. Giống hai xưởng sản xuất chỉ trao hàng qua cửa khẩu chung, không cần biết trong xưởng nhau làm gì.
2. **`fetch` + Promise/async-await** giúp code gọi API ngắn gọn, dễ lỗi rất rõ ràng.
3. **JSON Server** cho phép làm CRUD đầy đủ mà không cần backend thật — prototype nhanh.
4. **Postman** kiểm thử nhanh trước khi viết code — tiết kiệm thời gian debug.
5. **Service Worker** giúp nâng cao trải nghiệm offline, background sync, push notification.
6. **CORS** chuẩn hóa cross-origin requests giữa các domain.
7. **JSON format** lightweight, human-readable, native JS support (`JSON.parse`/`stringify`).
8. **RESTful design** predictable URLs và methods — developer experience tốt.

> **Tóm gọn 1 câu:** API tách frontend khỏi backend, và bộ công cụ trong chương (fetch, JSON Server, Postman, Service Worker) phủ đủ vòng đời: gọi, giả lập, test, tối ưu.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" chung của cả chương — bẫy fetch không throw với HTTP error xuất hiện ở đây lần đầu, và sẽ đeo bạn suốt mọi bài con.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Fetch không throw với HTTP error** | 404/500 vẫn resolve — chỉ network error mới reject promise | Tự check `res.ok` rồi `throw` ngay bên trong `.then()` |
| 2 | **CORS blocking cross-origin requests** | Server thiếu `Access-Control-Allow-Origin` → request bị trình duyệt chặn | Cấu hình CORS header phía server, hoặc dùng proxy khi dev |
| 3 | **XHR verbose và callback-based** | Code XHR dài dòng, lồng callback — khó đọc và bảo trì | Dùng fetch promise-based; giữ XHR chỉ khi cần progress/legacy |
| 4 | **JSON Server chỉ là giả lập** | Chỉ chạy localhost, data lưu trong file — không production-ready | Chỉ dùng khi prototype/học — chuyển sang API thật khi sẵn sàng |
| 5 | **Fetch mặc định không send cookie cross-origin** | Request cross-origin không kèm cookie — mất phiên đăng nhập | Chỉ định `credentials: "include"` khi cần gửi cookie |
| 6 | **Không abort fetch request — memory leak** | Request chậm vẫn chạy sau khi rời trang — phí tài nguyên, memory | Dùng `AbortController` + `signal`; hủy khi timeout hoặc không cần |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/02-bay-1-fetch-khong-throw-voi-http-error.js) · [Bẫy 2](examples/03-bay-2-cors-blocking-cross-origin-requests.js) · [Bẫy 3](examples/04-bay-3-xhr-verbose-va-callback-based.js) · [Bẫy 4](examples/05-bay-4-json-server-chi-la-gia-lap.sh) · [Bẫy 5](examples/06-bay-5-fetch-mac-inh-khong-send-cookie.js) · [Bẫy 6](examples/07-bay-6-khong-abort-fetch-request-memory-leak.js)

> **Tóm gọn 1 câu:** Ba nguồn lỗi lớn nhất: HTTP error không tự throw, CORS chặn cross-origin, và request không được hủy — kiểm soát được cả ba là bạn an toàn.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này chỉ "lối ra" từ chương này vào các bài con và tình huống thật — mỗi dòng là một cửa.

1. **Mọi ứng dụng cần dữ liệu động** từ server: blog, shop, admin panel, dashboard.
2. **Prototype nhanh giao diện** với JSON Server trước khi có backend.
3. **Kiểm tra server/API** của đồng nghiệp bằng Postman trước khi tích hợp.
4. **Build PWA** có offline experience bằng Service Worker.
5. **Real-time features** — WebSocket, Server-Sent Events.
6. **File upload/download** — FormData với fetch.
7. **Authentication flows** — login, token refresh, JWT storage.

> **Tóm gọn 1 câu:** Bất kỳ app nào cần dữ liệu "sống" từ server đều bắt đầu từ chương này — fetch để gọi, JSON Server để tập, Postman để test.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 7 ví dụ phủ đủ vòng đời request: GET → POST → DELETE → song song → form → timeout.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | GET đơn giản với fetch | GET cơ bản — check `res.ok`, parse JSON, log số lượng | [📄 `08-...fetch.js`](examples/08-vi-du-1-get-on-gian-voi-fetch.js) |
| 2 | GET với async/await | GET trong hàm async — `await` response rồi parse JSON | [📄 `09-...await.js`](examples/09-vi-du-2-get-voi-async-await.js) |
| 3 | POST tạo mới | POST resource mới kèm header JSON và stringify body | [📄 `10-...moi.js`](examples/10-vi-du-3-post-tao-moi.js) |
| 4 | DELETE resource | DELETE theo id — kiểm tra `res.ok` để xác nhận | [📄 `11-...resource.js`](examples/11-vi-du-4-delete-resource.js) |
| 5 | Multiple parallel requests | Chạy 3 endpoint song song với `Promise.all` rồi gộp kết quả | [📄 `12-...requests.js`](examples/12-vi-du-5-multiple-parallel-requests.js) |
| 6 | Form submission với FormData | Upload file qua FormData — browser tự set boundary | [📄 `13-...formdata.js`](examples/13-vi-du-6-form-submission-voi-formdata.js) |
| 7 | Request với timeout (AbortController) | Hủy request quá timeout bằng `AbortController` + `signal` | [📄 `14-...abortcontroller.js`](examples/14-vi-du-7-request-voi-timeout-abortcontroller.js) |

## 🔬 So sánh với alternatives

Mục này xếp 4 công cụ gọi API cạnh nhau — đọc để chọn công cụ theo nhu cầu (progress, Node support, legacy).

| Công cụ |.Syntax | Promise? | Progress | Browser support |
|---------|--------|----------|----------|-----------------|
| `fetch` | Modern | ✅ | ❌ | Modern browsers |
| `XMLHttpRequest` | Legacy | ❌ | ✅ | All browsers |
| `axios` | Library | ✅ | ✅ | All + Node |
| `jQuery.ajax` | Library | ✅ | ⚠️ | All (với jQuery) |

> **Cách đọc bảng này:** bắt đầu từ cột Browser support và Progress — fetch chỉ trừ hai khả năng đó; nếu cần progress hoặc chạy trên Node, axios là phương án thay thế tự nhiên.

## 📊 Performance & Best Practices

Mục này là "tắc kíp" dùng API lành mạnh: check lỗi đủ tầng, header đúng, và hủy request khi cần.

- **Always check `response.ok`** sau fetch — fetch không throw với HTTP error.
- **Use `Promise.all`** cho parallel independent requests.
- **Set proper headers** — `Content-Type: application/json` cho POST/PUT.
- **Handle errors at every level** — network error, HTTP error, parse error.
- **Use `AbortController`** cho timeout và cancel request.
- **Cache strategically** — `cache: "no-store"` cho fresh data, `"force-cache"` cho offline.
- **JSON Server** cho prototype — chuyển sang real API khi ready.
- **Postman/Thunder** cho API testing trước khi code.

> **Tóm gọn 1 câu:** Gọi API an toàn = check `res.ok` mỗi lần fetch + hủy request đúng lúc — hai thói quen này tránh được phần lớn lỗi "chạy được mà sai ngầm".

## 🔗 Liên kết chéo

- **Xem thêm:** `13_working-with-apis/01_fetch` — fetch API chi tiết
- **Xem thêm:** `13_working-with-apis/02_xmlhttprequest` — XHR legacy approach
- **Xem thêm:** `13_working-with-apis/03_json-server` — fake REST server
- **Xem thêm:** `13_working-with-apis/04_postman` — API testing tool
- **Xem thêm:** `13_working-with-apis/05_crud` — full CRUD example
- **Xem thêm:** `13_working-with-apis/06_service-worker` — offline/cache
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/01_promise-theory` — promise foundation
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/02_async-await` — async/await with fetch
