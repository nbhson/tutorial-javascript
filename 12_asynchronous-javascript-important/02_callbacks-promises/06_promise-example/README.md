# Promise — Ví dụ thực tế (bình luận & người dùng) — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này nói về một ví dụ tổng hợp "lấy dữ liệu → biến đổi → hiển thị" bằng promise. Đọc để thấy các khái niệm đã học ghép lại thành một luồng thật.

Ví dụ tổng hợp ứng dụng promise trong một luồng xử lý dữ liệu thực tế có **3 bước phụ thuộc nhau**:

1. Lấy danh sách **comments**.
2. Từ comments lấy ra các `userId`.
3. Từ userIds lấy các **user** tương ứng → ghép lại → render UI.

Hãy hình dung như nấu một món ăn nhiều công đoạn: phải có nguyên liệu comments (bước 1), mới chọn được "gia vị" userId (bước 2), rồi mới nạp "thịt" users (bước 3) — thứ tự không thể xáo trộn vì bước sau cần sản phẩm của bước trước.

Trong đó dữ liệu là mảng object `users` và `comments`; hai hàm `getComment()` và `getUsersByIds(userId)` đều trả về promise (qua `Promise.resolve`) để mô phỏng dữ liệu từ server. Các bước được nối bằng `Promise chain`, kết quả cuối cùng là object `{ users, comments }` được render vào `<ul id="comments-block">`.

Pattern này là **khuôn mẫu chuẩn** cho mọi ứng dụng "lấy dữ liệu → biến đổi → hiển thị" — từ todo app đến social media feed.

> **Tóm gọn 1 câu:** Luồng chuẩn 3 bước phụ thuộc: comments → userIds → users — mỗi bước là một `.then()` chờ kết quả bước trước, rồi mới render.

## 📐 Cấu trúc / Cú pháp

Mục này nói về sơ đồ dòng dữ liệu và hình dạng dữ liệu đầu vào. Đọc để hình dung dữ liệu "chảy" qua chain như thế nào.

### Data flow diagram

```
getComments() ──┐
                │  .then(comments => {
                │    userIds = comments.map(c => c.userId)
                │    return getUsersByIds(userIds)
                │  })
                │    .then(users => ({ users, comments }))
                │      .then(data => render(data))
                ▼
getUsersByIds() ──→ Promise.resolve(users)
```

### Expected data shape

> 📄 **Code ví dụ:** [`examples/01-expected-data-shape.js`](examples/01-expected-data-shape.js)

> **Tóm gọn 1 câu:** Sơ đồ: comments chảy vào chain, biến thành userIds, rồi users — cuối cùng gộp `{ users, comments }` đưa cho hàm render.

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này nói về giá trị của pattern ví dụ này. Đọc để thấy đây là "khuôn" dùng lại được cho mọi màn hình.

1. **Khuôn mẫu chuẩn** cho mọi ứng dụng "lấy dữ liệu → biến đổi → hiển thị".
2. **Tách logic lấy dữ liệu** (promise) khỏi logic render (function).
3. **Ghép nhiều nguồn dữ liệu** (users + comments) trong một chain.
4. **Dễ chuyển sang `fetch` + `async/await`** thật khi có server.
5. **Handle missing data gracefully** — `comments.find()` trả về undefined nếu không match.
6. **Scalable** — thêm bước mới chỉ cần thêm `.then()`.

> **Tóm gọn 1 câu:** Pattern này là "khuôn bánh đa năng": thay đổi nguồn dữ liệu hay thêm bước mới, khuôn vẫn giữ nguyên — code chỉ nới thêm mắt xích.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này nói về 4 bẫy khi áp dụng pattern. Đọc để tránh then lồng then và quên xử lý dữ liệu trống.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **`.then` lồng trong `.then` — chain phức tạp** | Then lồng nhau — luồng dữ liệu rối, khó đọc và bảo trì | Flatten bằng `Promise.all`, hoặc chuyển sang async/await |
| 2 | **userId không tồn tại trong users → `find()` returns undefined** | `find()` trả undefined → truy cập `c.content` gây TypeError | Thêm null check trước khi truy cập (`if (!u) return ...`) |
| 3 | **Dữ liệu mẫu cứng (hard-code) trong file** | Mock data hard-code trong file — phải sửa tay khi có backend | Tách mock thành layer thay thế được bằng fetch thật |
| 4 | **Chưa xử lý khi dữ liệu trống** | comments rỗng → HTML rỗng → render danh sách trống không báo gì | Thêm message "No comments" cho trường hợp dữ liệu rỗng |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/02-bay-1-then-long-trong-then-chain-phuc.js) · [Bẫy 2](examples/03-bay-2-userid-khong-ton-tai-trong-users.js) · [Bẫy 3](examples/04-bay-3-du-lieu-mau-cung-hard-code.js) · [Bẫy 4](examples/05-bay-4-chua-xu-ly-khi-du-lieu.js)

> **Tóm gọn 1 câu:** Bẫy pattern thực tế: then lồng nhau, `find()` trả undefined khi không match, và dữ liệu trống chưa được chào đón tử tế.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này nói về các tình huống thật dùng pattern này. Đọc để nhận ra màn hình nào của bạn đang cần nó.

1. **Mọi màn hình cần lấy nhiều nguồn dữ liệu** rồi gộp để render.
2. **Quy trình comments → userIds → users** (dữ liệu quan hệ kiểu "khóa ngoại").
3. **Học cách tổ chức code bất đồng bộ** gọn gàng trước khi dùng framework.
4. **E-commerce**: getProduct → getReviews → getSeller → render page.
5. **Dashboard**: nhiều widgets với data từ các API khác nhau.

> **Tóm gọn 1 câu:** Mọi màn hình "dữ liệu quan hệ" — comment cần user, review cần seller, dashboard cần nhiều API — đều là ca diễn xuất của pattern này.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 5 ví dụ đi từ base implementation đến loading state. Đọc theo thứ tự để thấy pattern "lột xác" dần qua từng phiên bản.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Base implementation | Pattern cơ bản: comments → userIds → users → render HTML | [📄 `06-...implementation.js`](examples/06-vi-du-1-base-implementation.js) |
| 2 | Refactored with Promise.all | Flatten then lồng bằng `Promise.all`, dedupe userIds | [📄 `07-...all.js`](examples/07-vi-du-2-refactored-with-promise-all.js) |
| 3 | Async/await version | Viết lại bằng async/await + try/catch, xử lý case trống | [📄 `08-...version.js`](examples/08-vi-du-3-async-await-version.js) |
| 4 | With real fetch API | Fetch thật từ jsonplaceholder — render 10 comments đầu | [📄 `09-...api.js`](examples/09-vi-du-4-with-real-fetch-api.js) |
| 5 | Loading state management | Trạng thái loading → data → error, hiện "Loading..." khi chờ | [📄 `10-...management.js`](examples/10-vi-du-5-loading-state-management.js) |

## 🔬 So sánh với alternatives

| Pattern | Code shape | Error handling | Best for |
|---------|------------|----------------|----------|
| Promise chain | Nested `.then()` | `.catch()` at end | Simple flows |
| Promise.all + chain | Parallel load | `.catch()` | Multiple sources |
| Async/await | Linear | `try/catch` | Complex flows |

> **Cách đọc bảng này:** ba dòng là ba phiên bản của cùng một luồng dữ liệu — chain cho quy trình đơn giản, Promise.all cho nhiều nguồn song song, async/await cho quy trình phức tạp. Chọn theo độ phức tạp của màn hình.

## 📊 Performance & Best Practices

Mục này nói về thói quen tốt khi áp pattern vào dự án thật. Đọc để render nhanh và UX mượt.

- **Dùng `Promise.all`** khi các requests độc lập — parallel thay vì sequential.
- **Add loading state** — UX tốt hơn khi chờ data.
- **Handle empty results** — show "No data" message instead of blank.
- **Limit results** — `slice(0, N)` để tránh render quá nhiều DOM nodes.
- **Migrate to fetch** — thay mock data bằng real API calls khi ready.

> **Tóm gọn 1 câu:** Best practice: requests độc lập → Promise.all, chờ data → loading state, dữ liệu trống → message thân thiện — ba chi tiết nhỏ làm app "thật" hơn hẳn.

## 🔗 Liên kết chéo

- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/04_promise-chain` — chain pattern
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/05_promise-static-methods` — Promise.all
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/02_async-await` — async/await version
- **Xem thêm:** `13_working-with-apis/01_fetch` — real fetch implementation
- **Xem thêm:** `13_working-with-apis/05_crud` — CRUD pattern extension
