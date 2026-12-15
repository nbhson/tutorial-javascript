# JSON Server — Giả lập REST API — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu "cây gậy phép thuật" của dân frontend: một file JSON biến thành REST API — đọc để biết vì sao bạn không cần chờ backend mới học được fetch/CRUD.

Hãy hình dung JSON Server như một **nhà hàng bản sao**: chưa cần đầu bếp thật (backend), nhưng quầy order, thực đơn và cách phục vụ (REST endpoint) y hệt nhà hàng thật — đủ để bạn tập làm khách (fetch) từ bây giờ.

**JSON Server** là một công cụ chạy bằng Node.js, biến một **file JSON** thành một **REST API giả lập** (fake REST server) — phục vụ mục đích **prototyping / phát triển frontend** mà không cần backend thật.

JSON Server tự động tạo ra các endpoint CRUD dựa trên cấu trúc JSON của bạn. Chỉ cần một file `server.json` và một lệnh — bạn có server RESTfull chạy ngay lập tức.

### Tự động generated routes

Với file JSON:
> 📄 **Code ví dụ:** [`examples/01-tu-ong-generated-routes.json`](examples/01-tu-ong-generated-routes.json)

JSON Server tự động tạo:
- `GET /courses` → toàn bộ mảng
- `GET /courses/1` → phần tử theo id
- `POST /courses` → thêm mới (tự generate id)
- `PUT /courses/1` → thay thế toàn bộ
- `PATCH /courses/1` → cập nhật một phần
- `DELETE /courses/1` → xóa

> **Tóm gọn 1 câu:** JSON Server "đọc" cấu trúc file JSON của bạn rồi tự bày sẵn cả 5 thao tác CRUD — bạn chỉ cần viết đúng tên resource.

### Advanced query parameters

Mục dưới đây là các "chiêu" query mạnh như server thật: lọc giá, sort, phân trang, tìm mờ.

```
GET /courses?price_gte=100     // price >= 100
GET /courses?_sort=name&_order=asc   // sort
GET /courses?_limit=5         // paginate limit
GET /courses?_page=2&_limit=10 // paginate page
GET /courses/name_like=HTML   // fuzzy search
```

## 📐 Cấu trúc / Cú pháp

Mục này gồm ba phần: cách cài đặt chạy, cấu trúc thư mục tối thiểu, và bảng CLI options — đọc một lượt là dựng được server giả lập đầu tiên.

### Cài đặt và chạy

> 📄 **Code ví dụ:** [`examples/02-cai-at-va-chay.sh`](examples/02-cai-at-va-chay.sh)

### File structure

```
project/
├── server.json        # dữ liệu mock
├── index.html         # frontend
└── app.js             # fetch calls
```

### server.json example

> 📄 **Code ví dụ:** [`examples/03-server-json-example.json`](examples/03-server-json-example.json)

### CLI options

| Option | Default | Mô tả |
|--------|---------|-------|
| `--watch` | — | Reload data khi server.json đổi |
| `--port` | `3000` | Port chạy server |
| `--host` | `0.0.0.0` | Host bind |
| `--routes` | — | Custom routes file |
| `--static` | — | Static files directory |
| `--middlewares` | — | Express middlewares |
| `--id` | `"id"` | Field name cho auto-ID |

> **Cách đọc bảng này:** 90% trường hợp bạn chỉ cần hai option: `--watch` (tự reload khi sửa file) và `--port` (đổi cổng khi 3000 bị chiếm) — các option còn lại dùng khi cần cấu hình nâng cao.

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này tổng hợp lý do JSON Server là "bàn tập viết" chuẩn của mọi người học frontend.

1. **Tạo full-CRUD API** chỉ trong vài giây, không viết backend.
2. **Dữ liệu trong `server.json`** thay đổi trực quan — thêm/sửa/xóa là update file.
3. **Hỗ trợ filter, sort, paginate** (`?_limit=2`, `?_sort=name`...) — query powerful.
4. **Lý tưởng để học fetch/CRUD** trước khi gặp backend thật.
5. **Chạy localhost**, không tốn chi phí cloud.
6. **Hot reload** — `--watch` tự động reload khi file đổi.
7. **RESTful conventions** — đúng chuẩn HTTP methods và status codes.
8. **Micro-serialization** — tự động format JSON response.

> **Tóm gọn 1 câu:** Một file JSON + một lệnh = server REST đầy đủ CRUD — "bàn tập" không tốn phí cho giai đoạn học và prototype.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này nhắc bạn nhớ bản chất: đây là **giả lập** — đọc để tránh tưởng nhầm nó thay được backend thật, và để né các bẫy đặt tên/dữ liệu kinh điển.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Chỉ là giả lập — không dùng được cho production** | Data nằm trong file, không có auth, rate limiting, validation | Chỉ dùng cho prototype/demo/học — production cần backend thật |
| 2 | **Resource name phải khớp — `coures` ≠ `courses`** | Sai key trong JSON (`coures`) thì route là `/coures` — gọi `/courses` trả 404 | Đối chiếu key trong `server.json` với URL fetch từng lần |
| 3 | **Tự generate id nếu không cung cấp** | POST không truyền id — server tự sinh id kế tiếp (4, 5, 6...) | Đừng tự truyền id khi POST; dùng id server trả về trong response |
| 4 | **Không có relationship/foreign key support** | `teacherId` không được tự join — không có nested object | Tự lọc/gộp dữ liệu bằng JS ở client, hoặc dùng DB thật |
| 5 | **CORS — mặc định enabled nhưng cần để ý** | Custom middleware có thể chặn request — frontend gặp lỗi CORS | Mặc định thì ổn; khi thêm middleware, cấu hình CORS header rõ ràng |
| 6 | **Database persistence — data mất khi kill server nếu không --watch** | Data chỉ nằm trong file `server.json` — sửa file thủ công phải restart | Luôn chạy `--watch` khi dev; backup `server.json` để không mất dữ liệu |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/04-bay-1-chi-la-gia-lap-khong-dung.sh) · [Bẫy 2](examples/05-bay-2-resource-name-phai-khop-coures-courses.json) · [Bẫy 2](examples/06-bay-2-resource-name-phai-khop-coures-courses.js) · [Bẫy 3](examples/07-bay-3-tu-generate-id-neu-khong-cung.js) · [Bẫy 4](examples/08-bay-4-khong-co-relationship-foreign-key-support.json) · [Bẫy 5](examples/09-bay-5-cors-mac-inh-enabled-nhung-can.sh) · [Bẫy 6](examples/10-bay-6-database-persistence-data-mat-khi-kill.sh)

> **Tóm gọn 1 câu:** JSON Server là sân tập, không phải sân đấu — đúng tên resource, dùng `--watch`, và đừng bao giờ mang lên production.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này chỉ rõ "sân" nào thì JSON Server là anh hùng — đều là các giai đoạn backend thật chưa có mặt.

1. **Học CRUD**: GET/POST/PUT/PATCH/DELETE bằng fetch.
2. **Dựng prototype UI** trước khi backend chính thức có.
3. **Demo tính năng frontend** khi chưa có server.
4. **Testing frontend code** — cần mock API endpoint.
5. **Team collaboration** — backend và frontend cùng working với same mock data.

> **Tóm gọn 1 câu:** Khi nào chưa có backend mà vẫn cần gọi API — học, demo, test, prototype — đó là lúc JSON Server ra trận.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 9 ví dụ theo đúng thứ tự học CRUD: cài đặt → GET → POST → PUT → PATCH → DELETE → query → app hoàn chỉnh.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Cài đặt và chạy | Chạy `npx json-server --watch`, test endpoint bằng curl | [📄 `11-...chay.sh`](examples/11-vi-du-1-cai-at-va-chay.sh) |
| 2 | GET tất cả courses | GET toàn bộ mảng qua fetch — check `res.ok` rồi parse JSON | [📄 `12-...courses.js`](examples/12-vi-du-2-get-tat-ca-courses.js) |
| 3 | GET theo id | GET một resource theo id — `GET /courses/1` | [📄 `13-...id.js`](examples/13-vi-du-3-get-theo-id.js) |
| 4 | POST tạo mới | POST tạo course mới — server tự sinh id trong response | [📄 `14-...moi.js`](examples/14-vi-du-4-post-tao-moi.js) |
| 5 | PUT update toàn bộ | PUT thay thế toàn bộ resource — phải gửi đủ mọi field | [📄 `15-...bo.js`](examples/15-vi-du-5-put-update-toan-bo.js) |
| 6 | PATCH update một phần | PATCH chỉ cập nhật field được gửi, các field khác giữ nguyên | [📄 `16-...phan.js`](examples/16-vi-du-6-patch-update-mot-phan.js) |
| 7 | DELETE | DELETE xóa resource — xác nhận thành công qua status 200 | [📄 `17-...delete.js`](examples/17-vi-du-7-delete.js) |
| 8 | Query parameters — filter, sort, paginate | Lọc theo `level`, sắp xếp `_sort`, phân trang `_page` + `_limit` | [📄 `18-...paginate.js`](examples/18-vi-du-8-query-parameters-filter-sort-paginate.js) |
| 9 | đầy đủ CRUD app | App async hoàn chỉnh với các hàm get/add/delete trên JSON Server | [📄 `19-...app.js`](examples/19-vi-du-9-ay-u-crud-app.js) |

## 🔬 So sánh với alternatives

Mục này xếp JSON Server cạnh các công cụ mock khác — đọc khi bạn cần nhiều hơn "một file JSON" (visual tool, in-browser mock, hay backend thật).

| Tool | Setup | Features | Best for |
|------|-------|----------|----------|
| JSON Server | `npx json-server` | Auto CRUD, queries | Quick prototype |
| Mockoon | GUI app | Visual, export | Team collaboration |
| Mirage JS | npm package | In-browser mock | Frontend-only |
| MSW (Mock Service Worker) | npm package | Service worker based | Realistic network |
| True backend | Requires DB + code | Full featured | Production |

> **Cách đọc bảng này:** bảng xếp từ "nhẹ nhất" (JSON Server) xuống "nặng nhất" (backend thật) — chọn theo giai đoạn dự án: học thì JSON Server, team demo thì Mockoon, production thì backend thật.

## 📊 Performance & Best Practices

Mục này là "tắc kíp" vận hành JSON Server êm ái trong suốt giai đoạn phát triển.

- **Dùng `npx`** thay install global — không cần `npm i -g`, luôn latest version.
- **`:8080` thay `:3000`** nếu port 3000 bị conflict.
- **`--watch`** luôn dùng khi dev — tự reload khi sửa file JSON.
- **Backup `server.json`** — dữ liệu mock quan trọng, tránh mất khi reset.
- **Transition to real API** — đổi URL từ `localhost:3000` sang real backend khi ready.
- **Use environment variables** — `const API = process.env.API_URL || "http://localhost:3000/courses"`.

> **Tóm gọn 1 câu:** Dùng `npx` + `--watch`, để sẵn biến môi trường chứa URL — ngày backend thật về, bạn chỉ đổi một dòng là cả app "chuyển nhà" xong.

## 🔗 Liên kết chéo

- **Xem thêm:** `13_working-with-apis/01_fetch` — fetch calls to JSON Server
- **Xem thêm:** `13_working-with-apis/04_postman` — test JSON Server với Postman
- **Xem thêm:** `13_working-with-apis/05_crud` — CRUD app hoàn chỉnh
- **Xem thêm:** `13_working-with-apis/README` — APIs overview
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/01_promise-theory` — promise + fetch
