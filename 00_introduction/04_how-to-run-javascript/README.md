# Cách chạy JavaScript trong trình duyệt — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này trả lời câu hỏi thực tế nhất của buổi đầu học JS: "viết code xong, bỏ nó vào đâu để nó chạy?" — và vì sao chỗ bỏ lại ảnh hưởng tới tốc độ trang.

Để trình duyệt thực thi JavaScript, bạn phải **đưa mã JS vào trang HTML**. Có **3 cách chính** để làm điều này, và mỗi cách có ảnh hưởng khác nhau đến **hiệu suất tải trang** và **trật tự thực thi**. Hãy hình dung HTML như một cuốn sách đang in: script chèn vào đâu là máy in phải "dừng máy" nghe script nói hết mới in tiếp — chỗ dừng càng sớm, người đọc càng phải chờ lâu.

### 3 cách chèn JavaScript vào HTML

#### Cách 1: Inline trong `<head>`

> 📄 **Code ví dụ:** [`examples/01-cach-1-inline-trong-head.html`](examples/01-cach-1-inline-trong-head.html)

- Chạy **trước khi** nội dung `<body>` được render → **render-blocking**.
- Phù hợp để đặt sẵn hàm/biến dùng sau, hoặc các script analytics cần tải sớm.
- **Lưu ý quan trọng**: tại thời điểm này DOM của `<body>` chưa tồn tại, nên `document.getElementById(...)` sẽ trả về `null`.

#### Cách 2: Inline trong `<body>` (cuối cùng)

> 📄 **Code ví dụ:** [`examples/02-cach-2-inline-trong-body-cuoi-cung.html`](examples/02-cach-2-inline-trong-body-cuoi-cung.html)

- Trình duyệt **tạm dừng render** tại điểm gặp `<script>` để thực thi rồi tiếp tục.
- Đặt cuối body giúp người dùng thấy nội dung trước, nhưng script lớn vẫn gây gián đoạn render.

#### Cách 3: File `.js` bên ngoài (best practice)

> 📄 **Code ví dụ:** [`examples/03-cach-3-file-js-ben-ngoai-best-practice.html`](examples/03-cach-3-file-js-ben-ngoai-best-practice.html)

- **Tách biệt**: cấu trúc (HTML), trình bày (CSS), hành vi (JS) — mỗi file một việc.
- **Browser caching**: file `.js` được cache sau lần tải đầu → lần sau tải nhanh hơn.
- **Dễ bảo trì**: sửa một file thay vì tìm trong hàng chục inline script.
- **Thuộc tính `defer`** (quan trọng nhất): tải song song background, **chỉ chạy sau khi** HTML được phân tích xong, và **giữ đúng thứ tự** xuất hiện.

### Thuộc tính `defer` vs `async` — khác nhau thế nào?

Mục con này giải quyết cặp thuộc tính hay bị nhầm nhất — đọc để biết khi nào script được phép "xen ngang" và khi nào phải xếp hàng.

Cả hai chỉ áp dụng cho **external script** (có `src`):

| Thuộc tính | Tải song song? | Thực thi khi nào? | Giữ thứ tự? | Phù hợp cho |
|------------|---------------|-------------------|-------------|-------------|
| **`defer`** | Có | Sau khi HTML parse xong | **Có** — đúng thứ tự xuất hiện | Script phụ thuộc DOM, phụ thuộc thứ tự nhau |
| **`async`** | Có | Ngay khi tải xong (không chờ HTML) | **Không** — không đảm bảo | Script độc lập: analytics, quảng cáo, A/B test |

> **Cách đọc bảng này:** đọc từng cột cho hai dòng `defer` và `async` để thấy khác biệt dồn về 2 điểm: "thực thi khi nào" và "giữ thứ tự không" — quy tắc nhớ nhanh: `defer` = lịch sự (chờ xong), `async` = tự do (ai xong trước chạy trước).

> 📄 **Code ví dụ:** [`examples/04-thuoc-tinh-defer-vs-async-khac-nhau-the.html`](examples/04-thuoc-tinh-defer-vs-async-khac-nhau-the.html)

### Render-blocking và impact đến performance

Mục con này tổng kết 3 cách chèn + 2 thuộc tính thành một bảng khuyến nghị duy nhất — đây là bảng bạn sẽ quay lại tra nhiều nhất.

| Phương pháp | Render-blocking? | Browser caching? | Khuyến nghị |
|-------------|------------------|-------------------|--------------|
| Inline `<head>` | **Có** — chặn toàn trang | Không | ❌ Tránh trừ khi script cực nhỏ (< 1KB) |
| Inline cuối `<body>` | Có — chặn tại điểm chèn | Không | ⚠️ Chấp nhận được cho script nhỏ, nội bộ |
| File `.js` + `defer` | **Không** (nếu dùng defer) | **Có** | ✅ **Khuyến nghị** — best practice |
| File `.js` + `async` | **Không** (tải background) | **Có** | ✅ Cho script độc lập (analytics) |

> **Cách đọc bảng này:** cột "Khuyến nghị" là lời chốt — ✅ dùng được, ❌ tránh; hai cột giữa giải thích tại sao. Khi lúng túng, chọn dòng "File `.js` + `defer`".

### Quy trình load & execute một script với `defer`

```
1. Browser parse HTML → gặp <script src="app.js" defer>
2. Bắt đầu tải app.js song song với việc parse tiếp phần còn lại của HTML
3. Hoàn tất parse HTML (DOMContentLoaded event)
4. Chạy app.js — DOM đã sẵn sàng, script có thể truy cập elements
```

### DevTools — công cụ debug chính

Mục con này giới thiệu 4 "ngăn tủ công cụ" trong DevTools mà bạn sẽ dùng suốt sự nghiệp — đọc để biết việc gì dùng tab nào.

- **Console (F12 → Console)**: xem `console.log`, lỗi runtime, test code trực tiếp.
- **Network (F12 → Network)**: xem file JS được tải từ đâu — `(memory cache)`, `(disk cache)`, hoặc từ server.
- **Sources (F12 → Sources)**: debug với breakpoint, step-through code.
- **Performance (F12 → Performance)**: profile, xem layout thrashing, long tasks.

#### Các lỗi phổ biến và cách sửa

| Lỗi | Nguyên nhân | Cách sửa |
|-----|------------|----------|
| `Cannot read properties of null` | Script chạy trước DOM | Đưa script xuống cuối body + dùng `defer` |
| `Uncaught SyntaxError` | Thiếu ngoặc `()`, `{}`, `""` | Kiểm tra dấu câu, dùng linter |
| `404 Not Found` | Đường dẫn `src` sai | Kiểm tra tab Network, path tương đối/absolute |
| Script chạy không theo thứ tự | Dùng `async` thay vì `defer` | Đổi `async` thành `defer` nếu cần giữ thứ tự |

> **Cách đọc bảng này:** mỗi dòng là một lỗi hay gặp kèm "chẩn đoán" và "đơn thuốc" — khi gặp lỗi trong Console, tìm đúng dòng lỗi trong cột 1 rồi đọc ngang sang phải là có cách sửa.

> **Tóm gọn 1 câu:** Chạy JS đúng cách = tách file riêng + `defer` — script chờ DOM sẵn sàng, trang không bị chặn, và browser còn cache được.

## 📐 Cấu trúc nhóm

Mục này cho biết nhóm bài gồm những file nào — lướt qua để có bản đồ trước khi đọc tiếp.

```
04_how-to-run-javascript/
├── README.md                 ← bài tổng quan này
└── 01_browser-caching/       ← cache hoạt động thế nào
    ├── index.html
    └── app.js
```

## ✅ Điểm mạnh — Tại sao nên học cách chạy JS đúng

Mục này nêu lợi ích của việc nắm vững "chuyện đặt script" — đọc để thấy kiến thức nhỏ này tác động lớn thế nào.

| # | Điểm mạnh | Lý do |
|---|-----------|-------|
| 1 | **Chạy thử tức thì bằng Console** | Không cần dựng project — F12 là code được ngay |
| 2 | **File `.js` tách biệt** | Code sạch, dễ bảo trì, dễ tái sử dụng nhiều trang |
| 3 | **`defer` cho phép tải không blocking** | Trang hiển thị nhanh, "perceived performance" tốt |
| 4 | **Browser caching giảm băng thông** | File tĩnh tải một lần, dùng mãi cho đến khi thay đổi |
| 5 | **DevTools debug đủ mạnh** | Console, Network, Sources, Performance — đủ để truy tìm hầu hết lỗi |
| 6 | **Hiểu được call stack & execution context** | Nền tảng cho hoisting, closure, async programming |
| 7 | **Kiểm soát được thứ tự thực thi** | `defer` giữ thứ tự, `async` không — chọn đúng cho từng script |
| 8 | **Tối ưu được Core Web Vitals** | LCP, FID, CLS đều bị ảnh hưởng bởi script placement |

> **Cách đọc bảng này:** mỗi dòng là một lợi ích; dòng 1–2 giúp người mới bắt đầu nhẹ nhàng, dòng 3–4 và 8 là những gì làm trang web "nhanh có thể đo được".

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là bản đồ mìn khi chèn script — bẫy 1 (`null` vì DOM chưa có) là lỗi kinh điển của 100% người mới.

| # | Bẫy | Ví dụ |
|---|-----|-------|
| 1 | **Script trong `<head>` chạy khi DOM chưa có** | `document.getElementById('main')` → `null` → `Cannot read properties of null` |
| 2 | **Không dùng `defer` cho script DOM-dependent** | Inline script trong head truy cập DOM → lỗi ngay lập tức |
| 3 | **Dùng `async` cho script có thứ tự phụ thuộc** | `analytics.js` tải xong trước `tracker.js` → tracker chạy khi analytics chưa sẵn sàng |
| 4 | **Nhiều `<script>` không defer/async tải tuần tự** | Kéo dài thời gian render-blocking, đặc biệt với script lớn |
| 5 | **Inline script không được cache** | Mỗi lần reload trang, browser phải parse lại nội dung inline — lãng phí bandwidth |
| 6 | **`defer` không hoạt động với `type="module"`** | Module script tự động defer — viết `defer` thêm là thừa (nhưng không lỗi) |
| 7 | **Hard Reload (⇧⌘R) không đảm bảo cache mới** | Nếu server không set cache header đúng, hard reload vẫn có thể lấy cached version |

> **Cách đọc bảng này:** mỗi dòng là một bẫy kèm tình huống tái hiện trong cột "Ví dụ"; bẫy 1–3 xoay quanh thứ tự thực thi, bẫy 5–7 xoay quanh caching — hai nhóm vấn đề khác nhau.

> **Tóm gọn 1 câu:** Đa số lỗi "Cannot read properties of null" của người mới đều do script chạy trước DOM — nhớ bẫy này là tiết kiệm được cả buổi debug.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này gom các tình huống đời thực nên chọn cách chèn nào — đọc để biết "công thức" cho từng loại script.

1. **Xác thực form ngay khi gõ/submit** — inline cuối body hoặc external defer, vì cần truy cập DOM.
2. **Dark mode toggle** — thêm/bớt class bằng JavaScript + CSS listener, cần DOM sẵn sàng → `defer`.
3. **Cập nhật nội dung động** — hiển thị ngày giờ, đồng hồ, giỏ hàng mà không reload trang.
4. **Đặt script analytics/quảng cáo** — dùng `async` vì độc lập, không cần DOM, không cần thứ tự.
5. **Library lớn (React, Vue)** — dùng `defer` hoặc `type="module"` để không chặn render.
6. **Multi-page app với shared common JS** — tách thành file riêng, hưởng lợi browser caching across pages.
7. **A/B testing scripts** — `async` vì không phụ thuộc DOM và không cần thứ tự xác định.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là phòng tập 5 ví dụ: từ cách chuẩn hiện đại đến debug script lỗi — làm tuần tự để luyện phản xạ chọn cách chèn.

### Ví dụ 1: Cách chuẩn hiện đại (defer + external file)

> 📄 **Code ví dụ:** [`examples/05-vi-du-1-cach-chuan-hien-ai-defer.html`](examples/05-vi-du-1-cach-chuan-hien-ai-defer.html)

> 📄 **Code ví dụ:** [`examples/06-vi-du-1-cach-chuan-hien-ai-defer.js`](examples/06-vi-du-1-cach-chuan-hien-ai-defer.js)

### Ví dụ 2: So sánh defer vs async

> 📄 **Code ví dụ:** [`examples/07-vi-du-2-so-sanh-defer-vs-async.html`](examples/07-vi-du-2-so-sanh-defer-vs-async.html)

> 📄 **Code ví dụ:** [`examples/08-vi-du-2-so-sanh-defer-vs-async.js`](examples/08-vi-du-2-so-sanh-defer-vs-async.js)

### Ví dụ 3: Inline script cuối body (acceptable cho script nhỏ)

> 📄 **Code ví dụ:** [`examples/09-vi-du-3-inline-script-cuoi-body-acceptable.html`](examples/09-vi-du-3-inline-script-cuoi-body-acceptable.html)

### Ví dụ 4: Quan sát browser caching trong DevTools

> 📄 **Code ví dụ:** [`examples/10-vi-du-4-quan-sat-browser-caching-trong.js`](examples/10-vi-du-4-quan-sat-browser-caching-trong.js)

### Ví dụ 5: Error handling — debug script lỗi

> 📄 **Code ví dụ:** [`examples/11-vi-du-5-error-handling-debug-script-loi.js`](examples/11-vi-du-5-error-handling-debug-script-loi.js)

## 🔬 So sánh với alternatives

Mục này xếp các phương pháp chèn script cạnh nhau — đọc để có "bảng chọn món" khi quyết định đặt script vào đâu.

| Phương pháp | Ưu điểm | Nhược điểm | Phù hợp khi |
|------------|---------|------------|-------------|
| **External + defer** | Cache được, không blocking, giữ thứ tự | Cần server/phần mềm serve file | Đa số trường hợp — best practice |
| **External + async** | Tải không blocking, độc lập | Không giữ thứ tự, không đảm bảo DOM ready | Analytics, quảng cáo, A/B test |
| **Inline trong body** | Đơn giản, không cần file | Không cache được, tăng HTML size | Script nhỏ (< 1KB), prototype |
| **Inline trong head** | Nhanh chóng, accessible sớm | Render-blocking, không cache được | Analytics tracking code (cần sớm) |
| **Module script** | Tự động defer, isolated scope | Hỗ trợ browser cũ kém hơn | Project hiện đại, dùng import/export |

> **Cách đọc bảng này:** cột "Phù hợp khi" bên phải là "lời khuyên tóm tắt" — đọc nó trước; dòng 1 là lựa chọn an toàn mặc định cho hầu hết trường hợp.

## 📊 Performance & Best Practices

Mục này gom các quy tắc "chạy mượt" — đọc trước khi đưa trang lên production.

- **Luôn đặt `<script>` ở cuối `<body>`** hoặc dùng `defer` — tránh render-blocking, cải thiện LCP.
- **Tách JS ra file riêng** — tận dụng browser caching, giảm HTML bundle size.
- **Dùng `defer` cho script DOM-dependent** — đảm bảo DOM sẵn sàng khi script chạy.
- **Dùng `async` cho script độc lập** — analytics, ads, tracking — không cần thứ tự.
- **Kiểm tra Network tab** — xác nhận file JS được load từ cache `(disk cache)`/`(memory cache)` thay vì từ server.
- **Hard Reload (⇧⌘R) để test cache** — bỏ qua cache tạm thời, tải lại từ server.
- **Dùng `<script type="module">`** — tự động defer, scope isolated, phù hợp project hiện đại.
- **Giảm số lượng script** — mỗi `<script>` là một network request (trừ khi cache); combine và minify để tối ưu.

> **Tóm gọn 1 câu:** Cuối body hoặc `defer` cho script chính, `async` cho script độc lập, tách file để hưởng cache — đó là cả bài học "đặt script đúng chỗ".

## 🔗 Liên kết chéo

Mục này chỉ đường sang các bài liên quan — đọc khi muốn đào sâu caching, event loop, hay DevTools.

- Xem thêm: `00_introduction/04_how-to-run-javascript/01_browser-caching/` — browser cache hoạt động thế nào
- Xem thêm: `01_variables/02_hoisting/` — function declaration hoisted, script placement ảnh hưởng hoisting context
- Xem thêm: `09_functions/02_scope-closure-strict-mode/04_non-blocking-io/` — event loop và non-blocking I/O
- Xem thêm: `12_asynchronous-javascript/01_event-loop/` — event loop, call stack, task queue
- Xem thêm: `19_browser-devtools/02_devtools-performance/` — profile và optimize performance
- Xem thêm: `18_dom-apis/01_dom-basics/` — DOM API và truy cập element từ JS
- Tài liệu: [MDN — Insert JavaScript into HTML](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/script), [Web.dev — Remove render-blocking JS](https://web.dev/use-defer-script/)
