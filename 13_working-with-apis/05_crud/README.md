# CRUD hoàn chỉnh với Fetch + JSON Server — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này dựng cả một app CRUD nhỏ chạy được — đọc để thấy bốn thao tác Create/Read/Update/Delete quy về đúng bốn HTTP method như thế nào trong code thực tế.

CRUD là bốn việc mà **bất kỳ app quản lý dữ liệu nào** cũng phải làm — giống bốn thao tác cơ bản của một thủ thư: nhập sách mới (Create), cho xem danh mục (Read), sửa thông tin sách (Update), và thanh lý sách cũ (Delete). Mỗi việc ánh xạ sang đúng một HTTP method:

| Thao tác | HTTP Method | Trong ví dụ |
|----------|-------------|-------------|
| **Create** | `POST` | `addCourses()` — thêm khóa học |
| **Read** | `GET` | `getCourses()` — lấy danh sách |
| **Update** | `PUT` / `PATCH` | (bài tập — chưa code trong file) |
| **Delete** | `DELETE` | `deleteCourse(id)` — xóa khóa học |

> **Cách đọc bảng này:** đọc theo cột giữa trước — mỗi thao tác dữ liệu ứng với một HTTP method; cột phải trỏ về đúng hàm trong `app.js` để bạn đối chiếu code.

Đây là một ứng dụng nhỏ hoàn chỉnh (form nhập `name`, `description`; danh sách khóa học có nút **Xóa**) kết nối với **JSON Server** ở `http://localhost:3000/courses`. Cách tổ chức trong `app.js`:

- `start()` — khởi chạy: load danh sách + gắn sự kiện form.
- `getCourses(callback)` — GET + `callback` render.
- `addCourses(data, callback)` — POST với `Content-Type: application/json` và `body: JSON.stringify(data)`.
- `deleteCourse(id)` — DELETE `coursesAPI + "/" + id`, xóa luôn element khỏi DOM.

> **Tóm gọn 1 câu:** CRUD = bốn thao tác sống còn của mọi app dữ liệu, quy về đúng bốn HTTP method — ví dụ này là "bản mẫu" bạn copy đi copy lại mãi.

## 📐 Cấu trúc / Cú pháp

Mục này cho xem chữ ký các hàm CRUD và cấu trúc HTML tương ứng — đọc để nắm "bản thiết kế" trước khi mổ xẻ logic.

### CRUD function signatures

> 📄 **Code ví dụ:** [`examples/01-crud-function-signatures.js`](examples/01-crud-function-signatures.js)

### HTML structure

> 📄 **Code ví dụ:** [`examples/02-html-structure.html`](examples/02-html-structure.html)

## ✅ Điểm mạnh — Tại sao nên dùng

1. **Mẫu chuẩn** cho mọi app quản lý danh sách (to-do, blog, khóa học...).
2. **Ví dụ điển hình** về `headers` và `JSON.stringify` cho POST/DELETE.
3. **Cập nhật DOM ngay** sau khi server phản hồi — luồng dữ liệu thực tế.
4. **Dễ mở rộng**: thêm Update (PUT/PATCH) chỉ vài dòng.
5. **Separation of concerns** — API layer riêng, DOM rendering riêng.
6. **Callback pattern** dễ hiểu cho người mới — sau đó convert sang async/await.

> **Tóm gọn 1 câu:** Đây là "khung nhà" CRUD chuẩn: API layer riêng, render riêng, cập nhật DOM ngay sau khi server xác nhận.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này nhắc năm chỗ dễ trượt chân khi tự dựng CRUD — bẫy số 1 (bỏ qua Update) là bẫy của chính bài học này, vì Update để dành làm bài tập.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Update (PUT/PATCH) hay bị bỏ qua — đừng dừng ở Create/Read/Delete** | Bản demo tối giản thường chỉ có Create/Read/Delete — không sửa được dữ liệu | Làm Update theo Ví dụ 4: bấm Sửa, đánh dấu `editingId`, submit chạy PUT |
| 2 | **`server.json` cần resource đúng tên — `courses` ≠ `coures`** | Key trong server.json lệch URL trong app.js → fetch trả 404 | Khớp key resource trong `server.json` với URL trong `coursesAPI` |
| 3 | **Input `name` attribute phải khớp `document.querySelector`** | Sai `name` → selector trả `undefined` → submit không hoạt động | Khớp `name` trong HTML với selector, ví dụ `input[name="name"]` |
| 4 | **Chưa có error handling chi tiết** | Server chưa chạy thì mọi fetch reject — người dùng không thấy báo lỗi | Thêm try/catch và phản hồi người dùng (alert, toast) cho từng fetch |
| 5 | **Thứ tự chạy — phải khởi động JSON Server trước** | Mở index.html trước khi server chạy → fetch fail | Chạy `npx json-server --watch server.json --port 3000` trước, rồi mở trang |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/03-bay-1-update-put-patch-hay-bi-bo.js) · [Bẫy 2](examples/04-bay-2-server-json-can-resource-ung-ten.json) · [Bẫy 2](examples/05-bay-2-server-json-can-resource-ung-ten.js) · [Bẫy 3](examples/06-bay-3-input-name-attribute-phai-khop-document.js) · [Bẫy 4](examples/07-bay-4-chua-co-error-handling-chi-tiet.js) · [Bẫy 5](examples/08-bay-5-thu-tu-chay-phai-khoi-ong.sh)

> **Tóm gọn 1 câu:** Mọi lỗi "không hiểu vì sao" của CRUD đều quy về ba chữ: tên sai, server chưa bật, hoặc thiếu header/JSON.stringify.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này chỉ chỗ nào mẫu CRUD này dùng được ngay — gần như mọi app "danh sách + form" bạn sẽ viết đều rơi vào đây.

1. **App quản lý danh sách** dữ liệu kết nối REST backend.
2. **Học cách dùng POST/DELETE** với fetch + JSON thực tế.
3. **Làm nền tảng** trước khi học framework (React/Vue có state management).
4. **Dashboard admin** — CRUD cho products, users, orders.
5. **Blog/CMS** — create post, list posts, delete post.

> **Tóm gọn 1 câu:** App nào có "danh sách + nút thêm + nút xóa" — từ to-do list đến admin dashboard — đều là biến thể của mẫu CRUD này.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này đi từ bản CRUD gốc (callback) đến các bản nâng cấp: async/await, loading state, và ví dụ Update hoàn chỉnh — bổ khuyết đúng phần bài tập để lại.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Full CRUD flow (có sẵn trong file) | App CRUD đầy đủ bằng callback: GET, POST, DELETE + render DOM | [📄 `09-...co-san.js`](examples/09-vi-du-1-full-crud-flow-co-san.js) |
| 2 | Async/await version (modern) | Cùng CRUD viết lại bằng async/await, check `res.ok` | [📄 `10-...modern.js`](examples/10-vi-du-2-async-await-version-modern.js) |
| 3 | With loading state và error handling | Trạng thái "Loading...", try/catch, empty state và báo lỗi | [📄 `11-...error.js`](examples/11-vi-du-3-with-loading-state-va-error.js) |
| 4 | Update (PUT) — triển khai hoàn chỉnh | Bấm Sửa → điền form → chạy PUT; re-render sau mutation | [📄 `12-...hoan.js`](examples/12-vi-du-4-update-put-trien-khai-hoan.js) |

Điểm cần nhớ: `PUT` thay **toàn bộ** object (bỏ trống field = mất data cũ trên server); muốn chỉ đổi vài field dùng `PATCH` với `JSON.stringify` object chứa đúng field đó. Sau PUT luôn re-render hoặc load lại list — đừng mò sửa DOM khi server chưa xác nhận.

## 🔬 So sánh với alternatives

Mục này cho biết mẫu callback trong bài nên "lên cấp" thành gì khi chuyển sang code production — đọc để thấy con đường tiến hóa của cùng một app CRUD.

| Approach | Code complexity | Error handling | Best for |
|----------|-----------------|----------------|----------|
| Callback + fetch | Medium | Manual chain | Learning |
| Async/await + fetch | Low | try/catch | Production |
| Axios | Low | interceptors | Enterprise |
| Framework (React hooks) | Medium | React-query/SWR | Large apps |

> **Cách đọc bảng này:** bảng xếp theo "cấp độ trưởng thành" của project — đang học thì dừng ở hàng 1, ra thật thì chuyển hàng 2, app lớn thì xét hàng 4.

## 📊 Performance & Best Practices

Mục này là "tắc kíp" cho CRUD chạy mượt: check lỗi, đúng header, và luôn cập nhật lại giao diện sau khi dữ liệu đổi.

- **Luôn check `res.ok`** sau fetch — fetch không throw với HTTP error.
- **Set `Content-Type: application/json`** cho mọi POST/PUT/PATCH.
- **`JSON.stringify(data)`** cho body — object không tự convert thành string.
- **Re-render after mutation** — sau POST/DELETE/PUT, load lại list hoặc update DOM inline.
- **Add loading states** — "Loading..." trong lúc fetch.
- **Handle empty state** — "No courses" message khi list rỗng.
- **Run JSON server first** — `npx json-server --watch server.json --port 3000`.

> **Tóm gọn 1 câu:** CRUD chỉ "khỏe" khi đủ ba thứ: check `res.ok`, đặt `Content-Type` đúng, và re-render sau mỗi lần dữ liệu đổi.

## 🔗 Liên kết chéo

- **Xem thêm:** `13_working-with-apis/01_fetch` — fetch API details
- **Xem thêm:** `13_working-with-apis/03_json-server` — JSON Server setup
- **Xem thêm:** `13_working-with-apis/04_postman` — test endpoints với Postman
- **Xem thêm:** `13_working-with-apis/README` — APIs overview
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/02_async-await` — async/await pattern
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/01_promise-theory` — promise foundation
