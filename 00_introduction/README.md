# 00. Giới thiệu về JavaScript — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này là "bản đồ hành trình" của cả nhóm 00_introduction — đọc để biết mình sắp đi qua những trạm nào và mỗi trạm cho bạn gì.

Nhóm **00_introduction** là cánh cửa đầu tiên bạn bước vào hành trình học JavaScript. Mục tiêu của nó không phải dạy cú pháp — mà là trả lời **4 câu hỏi nền tảng** giúp bạn có tư duy đúng về ngôn ngữ này trước khi viết dòng code đầu tiên. Ví von: giống như học lái xe, nhóm này là buổi học "xe chạy bằng gì, vô lăng điều khiển thế nào" trước khi bạn cầm tay vô lăng:

1. **JavaScript là gì?** — một ngôn ngữ lập trình thông dịch cấp cao, prototype-based, hỗ trợ first-class functions, chạy được cả trên trình duyệt lẫn máy chủ (Node.js), và là một trong ba công nghệ cốt lõi của World Wide Web (cùng HTML và CSS).
2. **Lịch sử ra đời** — được tạo ra vội vàng trong khoảng 10 ngày tại Netscape năm 1995 bởi Brendan Eich, sau đó chuẩn hóa thành ECMAScript. Hiểu lịch sử giúp bạn chấp nhận được nhiều đặc điểm "kỳ lạ" của JS (ví dụ `typeof null === "object"`).
3. **Các phiên bản (ES1 → ESNext)** — quy trình TC39 gồm 4 giai đoạn (stage 0–4) quyết định tính năng nào đã "chín muồi" để dùng trong production. Từ ES6/ES2015 trở đi, mỗi năm có một bản phát hành mới.
4. **Cách chạy JavaScript** — ba cách chèn script vào HTML (inline head, inline cuối body, file ngoài với `defer`/`async`), cùng khái niệm render-blocking và browser caching.

Khi nắm chắc nhóm này, bạn sẽ hiểu **tại sao** JavaScript lại có những hành vi đôi khi phản trực giác, và vì sao hệ sinh thái khổng lồ xung quanh nó lại phát triển mạnh mẽ như vậy.

> **Tóm gọn 1 câu:** Nhóm 00 là "buổi định hướng" — hiểu JavaScript là gì, từ đâu đến, version nào là gì, và chạy nó bằng cách nào trước khi bắt tay viết code thật.

## 📐 Cấu trúc nhóm

Mục này vẽ sơ đồ thư mục của nhóm — lướt qua để biết bài nào nằm ở đâu khi cần quay lại tra cứu.

```
00_introduction/
├── README.md                     ← tổng quan nhóm
├── 01_what-is-javascript/
│   ├── README.md                 ← JavaScript là gì?
│   ├── 01_first-class-function/  ← hàm là giá trị hạng nhất
│   └── 02_prototype-based-programming/ ← kế thừa qua prototype
├── 02_history-of-javascript/     ← lịch sử từ 1995 đến nay
├── 03_versions/                  ← ES1 → ESNext, quy trình TC39
└── 04_how-to-run-javascript/
    ├── README.md                 ← cách chèn script vào HTML
    └── 01_browser-caching/       ← cache và hiệu suất
```

## ✅ Điểm mạnh — Tại sao nên học nhóm này

Mục này nêu lợi ích của việc học nền tảng trước — đọc để có động lực đi hết các bài con.

| # | Lợi ích | Khi nào quan trọng |
|---|---------|-------------------|
| 1 | Nắm bối cảnh lịch sử → hiểu vì sao JS có nhiều "bẫy" tồn tại | Đọc code cũ, debug lỗi kỳ lạ |
| 2 | Biết quy trình TC39 → cập nhật tính năng mới có hệ thống | Ra quyết định dùng tính năng ES mới |
| 3 | Hiểu render-blocking & browser caching → trang tải nhanh hơn | Tối ưu UX, SEO cho website |
| 4 | Có tư duy đúng: JS không phải "Java phiên bản nhỏ" | Tránh hiểu lầm từ tên gọi |
| 5 | Biết cách chạy thử JS ngay lập tức | Chuyển nhanh từ lý thuyết sang thực hành |
| 6 | Nhận diện được các thuật ngữ chuyên ngành (ES5, ES2015, TC39) | Đọc tài liệu kỹ thuật, phỏng vấn |
| 7 | Hiểu mối quan hệ ECMAScript ↔ JavaScript | Tránh nhầm lẫn giữa chuẩn và thực thi |

> **Cách đọc bảng này:** mỗi dòng là một lợi ích, cột phải cho biết nó "gọi tên bạn" lúc nào — dòng 1 và 3 là hai lợi ích bạn cảm nhận sớm nhất khi đi làm thực tế.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này tổng hợp sẵn những hiểu lầm phổ biến nhất của người mới — đọc trước để "tiêm phòng" từ đầu.

| # | Bẫy | Ví dụ | Cách tránh |
|---|-----|-------|-----------|
| 1 | **JavaScript ≠ Java** — chỉ trùng tên vì marketing | `typeof null === "object"` là bug lịch sử | Hiểu rõ lịch sử, tránh so sánh sai |
| 2 | **Tính năng stage 0–2 chưa ổn định** | Dùng `Array.groupBy` (Stage 3) có thể đổi cú pháp | Kiểm tra caniuse trước khi dùng |
| 3 | **"ESNext" không phải bản release cụ thể** | Chỉ là tên gọi động | Tránh nói "tôi dùng ESNext" — gọi chính xác version |
| 4 | **Script inline trong head chặn render** | Đặt `<script src="app.js">` ở head làm trang trắng | Dùng `defer` hoặc đặt script cuối body |
| 5 | **Inline script không được cache** | Mỗi lần reload phải tải lại nội dung | Tách ra file `.js` riêng |
| 6 | **`typeof null === "object"`** — bug lịch sử | Đã tồn tại từ ES1 | Dùng `=== null` kiểm tra null |
| 7 | **`async` khác `defer` — async không giữ thứ tự** | Hai script async chạy xen kẽ | Dùng `defer` khi cần giữ thứ tự |

> **Cách đọc bảng này:** mỗi dòng là một hiểu lầm, cột "Ví dụ" nêu hiện tượng, cột "Cách tránh" là "liều thuốc" — bẫy 1 (JavaScript ≠ Java) là kinh điển nhất của người mới.

> **Tóm gọn 1 câu:** Đa số bẫy của người mới đến từ hiểu lầm tên gọi (JS vs Java), thứ tự thực thi (defer vs async), và tính năng "chưa chín" (Stage 0–2) — nhóm 00 giúp bạn tiêm phòng cả ba.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này gom các tình huống mà nền tảng nhóm 00 phát huy tác dụng — đọc để thấy "kiến thức nhập môn" dùng được thật chứ không chỉ để học cho xong.

1. **Bắt đầu học JS** và muốn hiểu bản chất trước khi học cú pháp — giúp tránh hoang mang khi gặp hành vi kỳ lạ.
2. **Đọc tài liệu / đặc tả ECMAScript** và cần phân biệt thuật ngữ (ES5, ES2015, ESNext, TC39).
3. **Tối ưu tốc độ tải trang** — biết cách đặt thẻ `<script>` đúng chỗ, dùng `defer` thay vì `async` khi cần giữ thứ tự.
4. **Quyết định dùng tính năng mới** — kiểm tra stage của TC39 và mức hỗ trợ trên caniuse.com/kangax trước khi đưa vào production.
5. **Giải thích cho đồng nghiệp** vì sao một bug kỳ lạ lại xảy ra (ví dụ: `typeof null`).
6. **Chuẩn bị phỏng vấn** — câu hỏi "Nêu lịch sử và các phiên bản JavaScript" xuất hiện khá thường xuyên.
7. **Hiệu chỉnh tư duy** — khi bạn từng học Java rồi chuyển sang JS, nhóm này giúp bạn xoá bỏ định kiến sai lệch.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là phòng tập 6 ví dụ "chạm tay vào" từng chủ đề của nhóm — mỗi ví dụ là mồi cho một bài con chi tiết hơn.

### Ví dụ 1: Chạy JavaScript đầu tiên (Hello World)

> 📄 **Code ví dụ:** [`examples/01-vi-du-1-chay-javascript-au-tien-hello.js`](examples/01-vi-du-1-chay-javascript-au-tien-hello.js)

### Ví dụ 2: Ba cách chèn JS vào HTML

> 📄 **Code ví dụ:** [`examples/02-vi-du-2-ba-cach-chen-js-vao.html`](examples/02-vi-du-2-ba-cach-chen-js-vao.html)

### Ví dụ 3: Phân biệt var / let / const (preview từ nhóm 01)

> 📄 **Code ví dụ:** [`examples/03-vi-du-3-phan-biet-var-let-const.js`](examples/03-vi-du-3-phan-biet-var-let-const.js)

### Ví dụ 4: Prototype chain đơn giản

> 📄 **Code ví dụ:** [`examples/04-vi-du-4-prototype-chain-on-gian.js`](examples/04-vi-du-4-prototype-chain-on-gian.js)

### Ví dụ 5: Browser caching — quan sát trong DevTools

> 📄 **Code ví dụ:** [`examples/05-vi-du-5-browser-caching-quan-sat-trong.html`](examples/05-vi-du-5-browser-caching-quan-sat-trong.html)

> 📄 **Code ví dụ:** [`examples/06-vi-du-5-browser-caching-quan-sat-trong.js`](examples/06-vi-du-5-browser-caching-quan-sat-trong.js)

### Ví dụ 6: TC39 stages — ví dụ về optional chaining

> 📄 **Code ví dụ:** [`examples/07-vi-du-6-tc39-stages-vi-du-ve.js`](examples/07-vi-du-6-tc39-stages-vi-du-ve.js)

## 🔬 So sánh với alternatives

Mục này đặt cách học qua tutorial này cạnh các nguồn học khác — đọc để biết khi nào nên "ra ngoài" tìm nguồn bổ sung.

| Phương án | Ưu điểm | Nhược điểm |
|-----------|---------|------------|
| **Học qua nhóm 00 (tutorial này)** | Có lộ trình rõ ràng, đi từ khái niệm → thực hành | Cần đọc nhiều bài con |
| **Đọc trực tiếp MDN docs** | Thông tin chính xác, luôn cập nhật | Thiếu ngữ cảnh, dễ choáng ngợp |
| **Học qua lộ trình roadmap.sh** | Có mục tiêu dài hạn, kết nối các topic | Chưa có giải thích chi tiết bằng tiếng Việt |
| **Xem video YouTube** | Trực quan, dễ theo dõi | Thiếu tham chiếu, dễ bỏ lỡ chi tiết quan trọng |
| **Dự án thực tế ngay** | Học nhanh qua làm | Dễ bỏ sót kiến thức nền tảng, code thiếu cấu trúc |

> **Cách đọc bảng này:** mỗi dòng là một cách học; không có cách nào "thắng tuyệt đối" — kết hợp tutorial này làm lộ trình chính và MDN làm từ điển tra cứu là công thức phổ biến nhất.

## 📊 Performance & Best Practices

Mục này gom các quy tắc "từ ngày đầu đã làm đúng" — vài thói quen ở đây giúp bạn khỏi phải "cai" sau này.

- **Đặt `<script>` ở cuối `<body>`** hoặc dùng `defer` — tránh render-blocking, cải thiện Time to Interactive (TTI).
- **Tách JS ra file riêng** — tận dụng được browser caching, giảm HTML bundle size.
- **Dùng `async` cho script độc lập** (analytics, quảng cáo) — không phụ thuộc thứ tự thực thi.
- **Dùng `defer` cho script phụ thuộc DOM** — chạy sau khi HTML parse xong, giữ nguyên thứ tự.
- **Kiểm tra compatibility** — dùng [caniuse.com](https://caniuse.com) hoặc [kangax.github.io/compat-table](https://kangax.github.io/compat-table/) trước khi dùng tính năng ES mới.
- **Không dùng `var` trong code mới** — block scope của `let`/`const` an toàn hơn hẳn.

> **Tóm gọn 1 câu:** `defer` cho script chính, tách file để hưởng cache, kiểm tra caniuse trước khi xài tính năng mới — ba thói quen này nên hình thành ngay từ bài đầu tiên.

## 🔗 Liên kết chéo

Mục này chỉ đường sang các bài con và nhóm kế tiếp — đọc để biết lộ trình sau khi hoàn thành nhóm 00.

- Xem thêm: `01_what-is-javascript/` — JavaScript là gì?
- Xem thêm: `01_what-is-javascript/01_first-class-function/` — vì sao hàm là giá trị hạng nhất
- Xem thêm: `01_what-is-javascript/02_prototype-based-programming/` — cơ chế prototype chain
- Xem thêm: `02_history-of-javascript/` — lịch sử từ 1995 đến nay
- Xem thêm: `03_versions/` — ES1 đến ESNext, quy trình TC39
- Xem thêm: `04_how-to-run-javascript/` — cách chèn script vào HTML
- Xem thêm: `04_how-to-run-javascript/01_browser-caching/` — browser cache hoạt động ra sao
- Xem thêm: `01_variables/01_declarations/` — var vs let vs const (preview)
- Xem thêm: `02_data-types/01_primitive-types/` — typeof null === "object" (giải thích)
