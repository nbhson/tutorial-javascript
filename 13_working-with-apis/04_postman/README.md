# Postman — Kiểm thử API không cần viết code — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này trả lời: Postman là gì và vì sao nó giúp bạn test API mà không cần viết code.

**Postman** là công cụ (GUI) để **gửi HTTP request và xem response** — bạn test API mà không cần viết code, rất hữu ích để kiểm tra server trước khi tích hợp vào frontend. Hãy tưởng tượng Postman như bưu cục thử nghiệm: bạn tự soạn lá thư (request), đưa vào hòm, rồi xem ngay thư trả lời (response) — không cần dựng cả trang web chỉ để thử. Ngoài Postman, **Thunder Client** (extension VS Code) cũng làm việc tương tự — nhẹ hơn, không cần install app riêng.

Giao diện Postman bạn cần biết:

- **Method** (GET / POST / PUT / PATCH / DELETE) — chọn HTTP method.
- **URL** — ví dụ `http://localhost:3000/courses`.
- **Headers** — ví dụ `Content-Type: application/json`, `Authorization: Bearer token`.
- **Body** — dữ liệu JSON cho POST/PUT/PATCH (raw JSON).
- **Params** — query parameters (`?key=value`).
- **Send** → xem **Status code**, **JSON response**, thời gian phản hồi.
- **Environment** — lưu biến môi trường (`{{baseUrl}}`) để switch giữa dev/prod.

Vì Postman chỉ "gõ tay", nó đi kèm với **JSON Server**: mở `server.json` làm REST fake ở local, rồi dùng Postman bắn request về đó để test CRUD.

> **Tóm gọn 1 câu:** Postman là "bưu cục thử nghiệm" để gửi request — xem response không cần code, ghép với JSON Server là có sẵn một server giả để tập làm việc.

## 📐 Cấu trúc / Cú pháp

Mục này cho bạn xem Postman tổ chức mọi thứ ra sao, và hai bảng tra cứu dùng thường xuyên nhất: method và header.

### Postman workspace structure

```
Postman
├── Collections     # nhóm các request liên quan
│   └── Courses API
│       ├── GET all courses
│       ├── GET course by id
│       ├── POST new course
│       ├── PUT update course
│       ├── PATCH partial update
│       └── DELETE course
├── Environments    # biến môi trường
│   └── Local (baseUrl = http://localhost:3000)
├── History         # lịch sử request đã gửi
└── Newman          # command-line runner cho collections
```

### HTTP Method reference trong Postman

| Method | Body? | Typical use | Status code mong đợi |
|--------|-------|-------------|---------------------|
| `GET` | ❌ | Read data | 200 |
| `POST` | ✅ JSON | Create resource | 201 |
| `PUT` | ✅ JSON | Replace resource | 200 |
| `PATCH` | ✅ JSON | Partial update | 200 |
| `DELETE` | ❌ | Delete resource | 204 |

> **Cách đọc bảng này:** mỗi dòng là một HTTP method; cột "Body?" cho biết method có cần dữ liệu kèm theo không, cột cuối là status code "tốt" nên mong đợi khi làm đúng.

### Headers thường dùng

| Header | Value | Khi nào dùng |
|--------|-------|--------------|
| `Content-Type` | `application/json` | POST/PUT/PATCH với JSON body |
| `Authorization` | `Bearer <token>` | Authenticated requests |
| `Accept` | `application/json` | Yêu cầu response JSON |
| `X-Request-ID` | UUID | Tracking request |

> **Cách đọc bảng này:** header là các dòng "thông tin đính kèm" trên thư gửi đi; cột "Khi nào dùng" chỉ rõ request dạng nào thì cần header đó.

> **Tóm gọn 1 câu:** Postman gói mọi thứ trong workspace: collection nhóm request, environment lưu biến, history lưu vết — tra method và header đúng bảng là request chuẩn.

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này nêu 8 lý do Postman xứng đáng có mặt trong bộ đồ nghề của bạn.

1. **Kiểm thử server không cần code** — nhanh, trực quan, phù hợp non-developer.
2. **Lưu lịch sử request**, collections, môi trường biến để tái dùng.
3. **Xem rõ status code, header, body** — hỗ trợ debug CORS/lỗi server.
4. **Làm tài liệu API** — Export collection, đọc được OpenAPI/Swagger.
5. **Hoàn hảo phối hợp JSON Server** để phát triển frontend độc lập.
6. **Test edge cases** — sai body, thiếu field, invalid ID — xem server phản ứng thế nào.
7. **Team collaboration** — share collection qua Postman cloud.
8. **Automated tests** — viết test script trong Postman (JavaScript).

> **Tóm gọn 1 câu:** Postman mạnh vì test API không cần code, lưu và tái dùng request được, debug lỗi dễ, và share cho cả team xem được.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là 5 cái bẫy người mới hay dính. Đọc trước để khỏi mất giờ ngồi thắc mắc "sao request không chạy?".

### Bẫy 1: Chỉ kiểm thử thủ công — chưa tự động hóa

```
// Postman GUI = manual testing
// Muốn automated? Cần Newman (CLI) hoặc script riêng
newman run collection.json -e environment.json
```

### Bẫy 2: Không thay thế được frontend fetch code

```
// Postman test server OK
// Nhưng frontend vẫn có thể fail vì:
// - CORS policy
// - Auth token missing
// - Network issues
// - Frontend parsing error
```

### Bẫy 3: Phải nhớ đúng method/body — gõ sai gây hiểu lầm

```
// POST nhưng body để empty → server trả 400 Bad Request
// PUT nhưng send PATCH body → partial update thay vì full replace
```

### Bẫy 4: Server chưa chạy → connection refused

```
// Phải chạy json-server trước:
npx json-server --watch server.json --port 3000
// Sau đó mới mở Postman gửi request
```

### Bẫy 5: Environment variables chưa set đúng

```
// Dùng {{baseUrl}} nhưng environment chưa chọn → request fail
// Check: góc trên bên phải environment selector → chọn "Local"
```

> **Tóm gọn 1 câu:** Năm bẫy lớn: chỉ test tay, Postman không thay được frontend, gõ sai method/body, quên chạy server, và quên chọn environment — biết trước là tránh hết.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này liệt kê 6 tình huống đời thực mà bạn sẽ móc Postman ra dùng.

1. **Kiểm tra một endpoint mới** trước khi viết code gọi.
2. **Xem response shape** để biết trường nào render trong UI.
3. **Trao đổi với backend**: gửi request mẫu, minh chứng lỗi.
4. **Demo/tài liệu API** cho team — share Postman collection.
5. **Debug CORS issues** — test cùng origin, different origin.
6. **Load testing basics** — gửi nhiều request liên tiếp.

> **Tóm gọn 1 câu:** Dùng Postman khi muốn kiểm endpoint mới, xem shape dữ liệu, bắt lỗi với backend, demo API cho team, hoặc đoán lỗi CORS.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là chuỗi 9 ví dụ từ GET đơn giản đến test script. Làm lần lượt từng ví dụ với JSON Server đang chạy là nắm hết CRUD.

### Ví dụ 1: GET all courses

```
Method: GET
URL: http://localhost:3000/courses
Headers: (none needed)
Body: (none)

Expected: 200 OK
Response: [{"id":1,"name":"HTML",...}, ...]
```

### Ví dụ 2: GET course by id

```
Method: GET
URL: http://localhost:3000/courses/1
Headers: (none)
Body: (none)

Expected: 200 OK
Response: {"id":1,"name":"HTML","description":"Free","level":"beginner"}

// Test invalid id
URL: http://localhost:3000/courses/999
Expected: 404 Not Found
Response: {} (empty object)
```

### Ví dụ 3: POST create course

```
Method: POST
URL: http://localhost:3000/courses
Headers: Content-Type: application/json
Body (raw JSON):
{
  "name": "React",
  "description": "Frontend library",
  "level": "intermediate"
}

Expected: 201 Created
Response: {"id":4,"name":"React","description":"Frontend library","level":"intermediate"}
// id tự sinh
```

### Ví dụ 4: PUT full update

```
Method: PUT
URL: http://localhost:3000/courses/1
Headers: Content-Type: application/json
Body (raw JSON):
{
  "id": 1,
  "name": "HTML nâng cao",
  "description": "Advanced HTML course",
  "level": "advanced"
}

Expected: 200 OK
Response: updated course object
```

### Ví dụ 5: PATCH partial update

```
Method: PATCH
URL: http://localhost:3000/courses/1
Headers: Content-Type: application/json
Body (raw JSON):
{
  "description": "đã sửa mô tả"
}

Expected: 200 OK
Response: course với description mới, các field khác giữ nguyên
```

### Ví dụ 6: DELETE course

```
Method: DELETE
URL: http://localhost:3000/courses/1
Headers: (none)
Body: (none)

Expected: 200 OK hoặc 204 No Content
Server.json file sẽ bị update (course id=1 bị xóa)
```

### Ví dụ 7: Test query parameters

```
// Filter by level
GET http://localhost:3000/courses?level=beginner
Expected: chỉ courses có level = "beginner"

// Sort by name ascending
GET http://localhost:3000/courses?_sort=name&_order=asc
Expected: array sorted by name A→Z

// Paginate
GET http://localhost:3000/courses?_page=1&_limit=2
Expected: 2 courses đầu tiên
```

### Ví dụ 8: Thunder Client (VS Code extension alternative)

```
// Install: VS Code Extensions → search "Thunder Client"
// Tạo request:
{
  "name": "GET Courses",
  "url": "http://localhost:3000/courses",
  "method": "GET",
  "headers": {}
}
// Sent directly from VS Code — no separate app needed
```

### Ví dụ 9: Collection với tests (Postman script)

> 📄 **Code ví dụ:** [`examples/01-vi-du-9-collection-voi-tests-postman-script.js`](examples/01-vi-du-9-collection-voi-tests-postman-script.js)

> **Tóm gọn 1 câu:** Chín ví dụ đi từ GET/POST/PUT/PATCH/DELETE đến query params, Thunder Client và collection có test script — làm tuần tự là thành thạo.

## 🔬 So sánh với alternatives

Mục này đặt Postman cạnh các công cụ cùng vai trò để bạn chọn đúng đồ cho đúng việc.

| Tool | Type | Cost | Best for |
|------|------|------|----------|
| **Postman** | Desktop app | Free (team features paid) | Full-featured testing |
| **Thunder Client** | VS Code extension | Free | Quick tests in editor |
| **Insomnia** | Desktop app | Free | Clean UI, GraphQL |
| **curl** | CLI | Free | Scripting, CI/CD |
| **HTTPie** | CLI | Free | Human-friendly CLI |

> **Cách đọc bảng này:** mỗi dòng là một công cụ; cột "Type" cho biết chạy dưới dạng nào (app, extension, lệnh terminal), cột "Best for" là tình huống nó nhỉnh hơn hẳn.

> **Tóm gọn 1 câu:** Postman đầy tính năng nhất, Thunder Client gọn trong VS Code, curl/HTTPie hợp script tự động — chọn theo việc chứ không theo mốt.

## 📊 Performance & Best Practices

Mục này là 7 thói quen nên tập ngay từ đầu để làm việc với Postman cho nhanh và gọn.

- **Luôn chạy JSON Server trước** khi test với Postman — `npx json-server --watch server.json`.
- **Dùng Environment variables** — `{{baseUrl}}` thay vì hardcode URL.
- **Group requests vào Collection** — tổ chức theo feature/module.
- **Thêm tests script** — automated validation mỗi request.
- **Export collection** — share với team qua JSON file.
- **Test error cases** — send invalid data, missing fields, wrong ID.
- **Sử dụng Thunder Client** cho quick tests mà không muốn mở app riêng.

> **Tóm gọn 1 câu:** Chạy JSON Server trước, dùng `{{baseUrl}}` thay URL cứng, gom request vào collection, thêm test script và đừng quên test cả lỗi.

## 🔗 Liên kết chéo

Mục này trỏ tới các bài liên quan trong cùng chương — đọc tiếp để ghép Postman vào bức tranh API lớn.

- **Xem thêm:** `13_working-with-apis/03_json-server` — JSON Server setup
- **Xem thêm:** `13_working-with-apis/05_crud` — CRUD implementation to test
- **Xem thêm:** `13_working-with-apis/01_fetch` — fetch code to validate against
- **Xem thêm:** `13_working-with-apis/README` — APIs overview

> **Tóm gọn 1 câu:** Đọc thêm JSON Server (chuẩn bị server giả), CRUD (thực hành) và fetch (phần code frontend sẽ gọi API bạn vừa test).
