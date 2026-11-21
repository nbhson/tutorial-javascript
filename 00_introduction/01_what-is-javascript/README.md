# JavaScript là gì? — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này trả lời đúng câu hỏi trong tiêu đề: JavaScript là gì, nó đứng ở đâu trong bộ ba công nghệ web, và có những tính chất gì làm nên "tính cách" của nó.

**JavaScript** (viết tắt **JS**) là một ngôn ngữ lập trình **thông dịch cấp cao** (high-level, compiled JIT), và là một trong ba công nghệ cốt lõi của **World Wide Web**, bên cạnh **HTML** (cấu trúc) và **CSS** (trình bày). Nếu ví trang web như một con người, thì HTML là bộ xương, CSS là quần áo, và JavaScript là **bộ não** — thứ giúp trang web "suy nghĩ", phản ứng, và tương tác với người dùng.

Bạn gặp JavaScript mọi nơi: thanh trượt tìm kiếm tự động hoàn thành, menu đổ xuống khi hover, xác thực form ngay khi gõ, bản đồ tương tác, game trên trình duyệt, ứng dụng máy chủ, app desktop, app di động… Tất cả đều có thể được xây dựng bằng JavaScript.

### Các tính chất quyết định của JavaScript

1. **First-class functions**: hàm được xử lý như bất kỳ giá trị nào — gán cho biến, truyền vào hàm khác, trả về từ hàm. Đây là nền tảng của callback, higher-order function, và closure. Xem thêm: `00_introduction/01_what-is-javascript/01_first-class-function`.

2. **Prototype-based OOP**: không có `class` nguyên thủy (trước ES6), đối tượng kế thừa từ đối tượng khác qua **chuỗi prototype**. ES6 `class` thực chất là syntactic sugar trên prototype. Xem thêm: `00_introduction/01_what-is-javascript/02_prototype-based-programming`.

3. **Garbage-collected**: JavaScript engine tự động quản lý bộ nhớ — bạn không cần `free()` hay `delete` thủ công như C/C++. Cơ chế thu gom rác (GC) được mô tả chi tiết ở `17_memory-management/`.

4. **Dynamic typing**: biến không khai báo kiểu; kiểu dữ liệu được xác định tại runtime dựa trên giá trị gán. Một biến có thể chứa số lúc đầu, sau đó là chuỗi. Học kỹ ở `01_variables/` và `02_data-types/`.

5. **Đa mô hình lập trình**: JS hỗ trợ imperative (mệnh lệnh), object-oriented (hướng đối tượng), và functional (hàm) — thậm chí kết hợp nhiều phong cách trong cùng một file.

### Tại sao JavaScript chạy được ở đâu cũng được?

Mục con này giải thích câu "write once, run anywhere" của JS đến từ đâu — đam về các engine, "cỗ máy" thực thi code của bạn.

JavaScript engine là trái tim của mọi môi trường chạy JS:

| Engine | Trình duyệt / Môi trường |
|--------|-------------------------|
| **V8** | Chrome, Edge, Node.js, Deno |
| **SpiderMonkey** | Firefox |
| **JavaScriptCore (Nitro)** | Safari, WebKit |
| **JSCore** | React Native (iOS) |

> **Cách đọc bảng này:** cột "Engine" là tên "cỗ máy" dịch code JS thành hành động, cột bên phải cho biết cỗ máy đó nằm ở đâu — V8 là cái bạn sẽ nghe nhắc nhiều nhất vì Node.js và Chrome cùng dùng nó.

Tất cả các engine này đều thực thi cùng một **đặc tả ECMAScript** — chuẩn do TC39 soạn thảo — nên code JS chạy tương đối đồng nhất giữa các môi trường (dù có chênh lệch nhỏ về API thuộc môi trường). Hãy hình dung ECMAScript như bản quy định chung của môn bóng đá: mỗi engine là một đội trọng tài, ai cũng theo cùng luật nên trận đấu diễn ra như nhau ở mọi sân.

> **Tóm gọn 1 câu:** JavaScript là bộ não của trang web — một ngôn ngữ động, hàm là giá trị, kế thừa qua prototype, và nhờ chuẩn ECMAScript nên chạy được gần như mọi nơi.

## 📐 Cấu trúc / Cú pháp

Mục này cho bạn "mùi vị đầu tiên" của code JS: không khai báo kiểu, không cần main(), không cần biên dịch — lưu file `.js` là chạy được.

JavaScript không yêu cầu khai báo kiểu, không cần main(), không cần biên dịch. File `.js` được nhúng vào HTML hoặc chạy trực tiếp bởi Node.js:

> 📄 **Code ví dụ:** [`examples/01-cau-truc-cu-phap.html`](examples/01-cau-truc-cu-phap.html)

> 📄 **Code ví dụ:** [`examples/02-cau-truc-cu-phap.js`](examples/02-cau-truc-cu-phap.js)

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này là lý do JS chiếm lĩnh bảng xếp hạng ngôn ngữ — đọc để hiểu vì sao học nó là khoản đầu tư tốt.

| # | Điểm mạnh | Lý do |
|---|-----------|-------|
| 1 | **Phổ biến mọi nơi** | Browser, server, desktop, mobile, IoT — học một lần, dùng đa nền tảng |
| 2 | **Hệ sinh thái khổng lồ** | npm với hơn 2 triệu gói thư viện; React, Vue, Angular, Node.js, Electron |
| 3 | **Bắt đầu nhanh** | Không cần cài đặt phức tạp; mở DevTools (F12) là viết được JS ngay |
| 4 | **Đa mô hình** | Imperative, OOP (prototype/class), functional — chọn cách phù hợp bài toán |
| 5 | **Không cần type khi khởi tạo** | Rapid prototyping nhanh; TypeScript bổ sung khi dự án lớn |
| 6 | **Non-blocking I/O** | Event loop giúp xử lý nhiều request đồng thời (Node.js) — lý tưởng cho API |
| 7 | **Cross-platform UI** | Electron cho desktop, React Native cho di động — cùng một ngôn ngữ |
| 8 | **Cộng đồng đông đảo** | Hàng triệu developer, tài liệu dồi dào,Stack Overflow hoạt động mạnh |

> **Cách đọc bảng này:** cột "Điểm mạnh" nêu tên lợi thế, cột "Lý do" cho biết nó thực chất nghĩa là gì — dòng 1–3 là lý do người mới nên chọn JS, dòng 6–7 là lý do các team lớn chọn.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là bản đồ mìn của JS: phần lớn bẫy dưới đây bắt nguồn từ dynamic typing và lịch sử của ngôn ngữ — đọc trước để không ngạc nhiên khi gặp.

| # | Bẫy | Ví dụ code |
|---|-----|-----------|
| 1 | **Dynamic typing** gây lỗi runtime | `let x = 5; x = "hello";` — không báo lỗi, nhưng `x + 1` sẽ thành `"hello1"` |
| 2 | **Ép kiểu ngầm định** (`coercion`) | `1 + "1"` = `"11"`; `null + 1` = `1`; `"5" - 3` = `2` |
| 3 | **`typeof null === "object"`** | Bug lịch sử từ ES1; luôn dùng `=== null` thay vì `typeof` để kiểm tra null |
| 4 | **`this` binding thay đổi** | `(button.onclick = handler)()` → `this` trỏ `window` thay vì button |
| 5 | **Prototype chain hiểu sai** | Sửa `Array.prototype.push` ảnh hưởng đến TẤT CẢ mảng — gọi là monkey-patching |
| 6 | **`var` function-scoped, không block-scoped** | `for(var i=0;i<3;i++){}; console.log(i)` → `i` còn tồn tại sau vòng lặp |
| 7 | **ReferenceError trong TDZ** | `console.log(x); let x = 1;` → lỗi, không phải `undefined` như `var` |
| 8 | **`NaN !== NaN`** | NaN không bằng chính nó; dùng `Number.isNaN()` để kiểm tra đúng |
| 9 | **`[] + []` cho kết quả kỳ lạ** | `[] + []` → `""`, `{}` + `[]` → `0` — do automatic type coercion |
| 10 | **Arrow function không có `this` riêng** | `const obj = { fn: () => this }` → `this` trỏ scope ngoài, không phải `obj` |

> **Cách đọc bảng này:** mỗi dòng là một bẫy kèm "mẫu hiện trường" trong cột Ví dụ code; bẫy 1–2 (dynamic typing, coercion) gặp nhiều nhất khi mới học, còn bẫy 4–10 xuất hiện khi code lớn dần.

> **Tóm gọn 1 câu:** JS linh hoạt như dao đa năng — gọn nhẹ và làm được mọi thứ, nhưng chính sự "dễ dãi" về kiểu dữ liệu là nguồn gốc của hầu hết bẫy liệt kê ở trên.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này gom các việc đời thực JS đảm nhiệm tốt — đọc để thấy phạm vi của ngôn ngữ rộng hơn nhiều so với "làm hiệu ứng trang web".

1. **Xây dựng tương tác website** — xác thực form, cập nhật nội dung không reload, animation, drag-and-drop.
2. **Viết API / máy chủ** — Node.js + Express/NestJS cho REST API, real-time (Socket.io).
3. **Tạo app desktop** — Electron (VS Code, Slack, Discord đều dùng Electron).
4. **Tạo app di động** — React Native, Ionic, Capacitor — cùng codebase JavaScript.
5. **Xử lý dữ liệu client-side** — filter/sort/paginate bảng dữ liệu lớn mà không gọi server.
6. **Web scraping / automation** — Puppeteer, Playwright dùng JS điều khiển browser.
7. **IoT / robotics** — Johnny-Five, JavaScriptCore nhúng vào thiết bị phần cứng.
8. **Phân tích dữ liệu / ML** — TensorFlow.js chạy model AI trực tiếp trên trình duyệt.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là phòng tập 5 ví dụ, mỗi ví dụ "diễn lại" một tính chất đã nêu ở phần khái niệm — làm tuần tự để thấy lý thuyết sống dần.

### Ví dụ 1: First-class function — hàm là giá trị

> 📄 **Code ví dụ:** [`examples/03-vi-du-1-first-class-function-ham-la.js`](examples/03-vi-du-1-first-class-function-ham-la.js)

### Ví dụ 2: Dynamic typing — đổi kiểu linh hoạt

> 📄 **Code ví dụ:** [`examples/04-vi-du-2-dynamic-typing-oi-kieu-linh.js`](examples/04-vi-du-2-dynamic-typing-oi-kieu-linh.js)

### Ví dụ 3: Prototype inheritance — kế thừa qua prototype

> 📄 **Code ví dụ:** [`examples/05-vi-du-3-prototype-inheritance-ke-thua-qua.js`](examples/05-vi-du-3-prototype-inheritance-ke-thua-qua.js)

### Ví dụ 4: Đa mô hình — imperative + functional

> 📄 **Code ví dụ:** [`examples/06-vi-du-4-a-mo-hinh-imperative-functional.js`](examples/06-vi-du-4-a-mo-hinh-imperative-functional.js)

### Ví dụ 5: Kết hợp nhiều tính chất

> 📄 **Code ví dụ:** [`examples/07-vi-du-5-ket-hop-nhieu-tinh-chat.js`](examples/07-vi-du-5-ket-hop-nhieu-tinh-chat.js)

## 🔬 So sánh với alternatives

Mục này đặt JS cạnh các ngôn ngữ khác — đọc để biết JS mạnh ở đâu và nhường chỗ ở đâu, không phải để chọn "ngôn ngữ tốt nhất".

| Ngôn ngữ | Điểm mạnh hơn JS | Điểm yếu so với JS |
|----------|-----------------|-------------------|
| **TypeScript** | Static typing, tooling mạnh | Phải transpile, học curve cao hơn |
| **Python** | Cú pháp sạch, Data Science mạnh | Không chạy native trên browser |
| **Java/C#** | Type-safe, enterprise framework | Chạy trên JVM/.NET, không phải web-native |
| **C++** | Hiệu suất cực cao, control bộ nhớ | Lập trình phức tạp, dễ leak memory |
| **Rust** | Memory-safe, async mạnh | Learning curve rất dốc |

> **Cách đọc bảng này:** mỗi dòng là một ngôn ngữ "đối thủ"; cột trái nói gì đó nó làm tốt hơn JS, cột phải nói gì nó thiếu mà JS có — lưu ý TypeScript không phải "đối thủ" mà là lớp áo trên JS.

## 📊 Performance & Best Practices

Mục này là cẩm nang thói quen tốt ngay từ ngày đầu viết JS — vài dòng gọn giúp bạn tránh phần lớn bug phổ biến.

- **Luôn dùng `const` mặc định**, chuyển sang `let` khi cần gán lại — giảm bug vô tình ghi đè.
- **Tránh `var`** trong code hiện đại — block scope của `let`/`const` an toàn hơn nhiều.
- **Kiểm tra kiểu tường minh** — dùng `typeof`, `Array.isArray()`, `instanceof` khi cần.
- **Tách JS ra file riêng** — tận dụng browser caching, code sạch sẽ hơn inline.
- **Dùng ESLint** — phát hiện lỗi tiềm ẩn (undefined variable, unused variable, strict mode).
- **Cân nhắc TypeScript** khi dự án lớn — static typing giúp phát hiện lỗi trước khi chạy.

> **Tóm gọn 1 câu:** `const` mặc định, tránh `var`, kiểm tra kiểu khi cần, và thêm TypeScript khi dự án lớn — bốn thói quen này là "mặt nạ chống bẫy" của dynamic typing.

## 🔗 Liên kết chéo

Mục này chỉ đường sang các bài chi tiết hơn — đọc khi muốn đào sâu từng tính chất đã nhắc ở trên.

- Xem thêm: `00_introduction/02_history-of-javascript/` — lịch sử ra đời của JavaScript
- Xem thêm: `00_introduction/03_versions/` — ES5, ES6, ESNext là gì
- Xem thêm: `00_introduction/01_what-is-javascript/01_first-class-function/` — first-class function chi tiết
- Xem thêm: `00_introduction/01_what-is-javascript/02_prototype-based-programming/` — prototype chain hoạt động ra sao
- Xem thêm: `01_variables/` — biến let/const/var, hoisting, scope
- Xem thêm: `02_data-types/` — 8 kiểu dữ liệu, primitive vs reference
- Xem thêm: `02_data-types/03_type-casting-and-coercion/` — ép kiểu ngầm định và tường minh
- Xem thêm: `17_memory-management/` — garbage collection và memory leaks
- Tài liệu: [MDN — JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript), [javascript.info](https://javascript.info/intro)
