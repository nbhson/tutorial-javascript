# Browser Caching JavaScript: Nơi lưu trữ & cách hoạt động — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này giải thích browser caching là gì và JS hưởng lợi từ nó thế nào — đọc để hiểu vì sao trang reload lần 2 luôn nhanh hơn lần 1.

**Browser caching** là cơ chế mà trình duyệt **lưu lại các tài nguyên** (file JS, CSS, ảnh, font…) ngay trên máy người dùng sau lần tải đầu tiên, để những lần truy cập sau **không cần tải lại từ server**. Đây là một trong những kỹ thuật **hiệu suất quan trọng nhất** cho web development — file tĩnh tải một lần, dùng mãi cho đến khi nội dung thay đổi. Ví von: giống như bạn mua một lần muối để nấu cả tháng, thay vì mỗi bữa lại chạy chợ mua gói mới.

### Tại sao caching quan trọng với JavaScript?

Mục con này nêu "cái giá" của việc không có cache — đọc để hiểu vì sao đây không phải chuyện tối ưu nhỏ nhặt.

JavaScript thường là **file lớn nhất** trong trang web (bundle React, Vue, hoặc đa module). Nếu không có caching, mỗi lần người dùng reload trang sẽ phải tải lại toàn bộ — gây:
- **Chậm perceived performance**: trắng màn hình chờ tải script.
- **Tốn bandwidth**: cả người dùng lẫn server đều mất data không cần thiết.
- **Tăng server load**: mỗi request JS lại phải xử lý từ đầu.

Khi cache hoạt động đúng, trải nghiệm người dùng cải thiện đáng kể: trang reload gần như tức thì.

### Nơi JavaScript được cache — 3 loại cache

Mục con này giới thiệu 3 "kho" mà trình duyệt dùng để cất file JS — mỗi kho có tốc độ và tuổi thọ khác nhau.

| Loại cache | Vị trí lưu | Tốc độ | Đặc điểm |
|-----------|-----------|--------|---------|
| **Memory cache** | RAM của trình duyệt | **Nhanh nhất** (~0ms) | Xóa khi đóng tab/trình duyệt; dùng cho trang đang active |
| **Disk cache** | Ổ cứng (localStorage-like) | Nhanh (~1–10ms) | Bền qua các phiên trình duyệt; dùng cho trang đã visit gần đây |
| **Service Worker cache** | Kho lưu trữ SW riêng | Nhanh (~0–5ms) | Cache có lập trình được; hỗ trợ **offline-first** PWA |

> **Cách đọc bảng này:** mỗi dòng là một "kho hàng", xếp từ nhanh nhất đến linh hoạt nhất; cột "Tốc độ" cho biết lấy file mất bao lâu, cột "Đặc điểm" cho biết kho đó "sống" bao lâu — Memory nhanh nhưng hay quên, Disk chậm hơn nhưng nhớ lâu.

> **Lưu ý:** Service Worker cache là cơ chế lập trình được (code cache logic), khác với HTTP cache (browser tự quyết theo headers).

### Quy trình hoạt động của HTTP caching

Mục con này đi qua kịch bản 2 lần truy cập — đọc để hiểu chính xác lời nói dối lịch sự "304 Not Modified" diễn ra lúc nào.

```
Lần 1 (First visit):
  Browser → Server: GET /app.js
  Server → Browser: 200 OK + app.js content + Cache-Control: max-age=31536000
  Browser lưu app.js vào disk cache + memory cache

Lần 2 (Subsequent visit):
  Browser → Server: GET /app.js + If-Modified-Since / Cache-Control check
  Server → Browser: 304 Not Modified (hoặc 200 nếu cache invalid)
  Browser load app.js từ cache — không tải lại từ mạng ✓
```

### Cache headers quan trọng

> 📄 **Code ví dụ:** [`examples/01-cache-headers-quan-trong.http`](examples/01-cache-headers-quan-trong.http)

### Cache invalidation — 4 chiến lược

Mục con này trả lời câu hỏi khó nhất của caching: "làm sao bảo browser dùng bản mới khi file đã đổi?" — mỗi chiến lược là một cách trả lời.

| Chiến lược | Cách hoạt động | Ví dụ |
|-----------|---------------|-------|
| **Time-based** | `max-age`/`Expires` header quyết định thời gian hợp lệ | `max-age=3600` → cache hết hạn sau 1 giờ |
| **Version/Hash** | Đổi tên file khi nội dung đổi | `app.md4h3kf.js` → `app.def456.js` — file cũ tự "biến mất" |
| **Must-revalidate** | Yêu cầu browser check server trước khi dùng cache | `Cache-Control: must-revalidate` |
| **Manual purge** | Xóa cache thủ công trên server/CDN | Cloudflare Purge, AWS CloudFront Invalidate |

> **Cách đọc bảng này:** mỗi dòng là một "chiêu" force browser dùng bản mới; chiến lược Version/Hash (dòng 2) là chuẩn hiện đại — build tool tự đổi tên file, nên bạn không phải can thiệp gì thêm.

### Cách nhận biết file đã được cache — DevTools Network

Mục con này dạy bạn "bắt tại trận" cache hoạt động: mở Network panel và đọc cột Size — đây là kỹ năng kiểm chứng mọi thứ ở trên bằng mắt thường.

Mở **DevTools (F12) → Tab Network** → Reload trang → Xem cột **Size**:

| Giá trị Size | Nghĩa | Thời gian |
|-------------|-------|-----------|
| `(memory cache)` | Load từ RAM — nhanh nhất | ~0 ms |
| `(disk cache)` | Load từ ổ cứng | ~1–10 ms |
| `(from ServiceWorker)` | Load từ SW cache | ~0–5 ms |
| `1.2 kB (gzip)` | Tải mới từ server | ~50–500 ms |

> **Cách đọc bảng này:** 3 dòng đầu là "đã cache" (kèm nguồn kho), dòng cuối là "tải mới" — nếu bạn thấy dòng có đơn vị kB sau khi reload, tức là file đó chưa được cache.

> **Mẹo:** reload lần 2 sẽ thấy `(disk cache)` hoặc `(memory cache)` — đây là dấu hiệu cache hoạt động đúng.

> **Tóm gọn 1 câu:** Browser caching là "kho đồ" của trình duyệt — file tĩnh mua một lần dùng mãi, miễn là bạn biết đánh dấu "hết hạn" đúng lúc bằng version/hash.

## 📐 Cấu trúc nhóm

Mục này cho biết bài gồm những file nào — lướt qua để có bản đồ trước khi thực hành.

```
04_how-to-run-javascript/
└── 01_browser-caching/
    ├── README.md                 ← bài này
    ├── index.html                # trang HTML demo
    └── app.js                    # file JS để quan sát cache behavior
```

## ✅ Điểm mạnh — Tại sao nên hiểu browser caching

Mục này nêu lợi ích của caching — đọc để thấy nó ảnh hưởng từ tốc độ trang đến hóa đơn server.

| # | Điểm mạnh | Lý do |
|---|-----------|-------|
| 1 | **Tăng tốc tải trang rõ rệt** | Bỏ qua độ trễ mạng ở các lần truy cập sau — LCP cải thiện đáng kể |
| 2 | **Giảm băng thông** | Người dùng tiết kiệm data, server/CDN giảm load |
| 3 | **Cải thiện UX tinh thần** | "Tốc độ" và độ ổn định — user quay lại nhiều hơn |
| 4 | **Tích hợp build tool** | Vite, Webpack, Angular CLI tự động invalidation bằng hash |
| 5 | **Nền tảng PWA** | Service Worker cache + manifest = offline-first experience |
| 6 | **Hiệu quả SEO** | Google dùng Core Web Vitals (LCP, FID, CLS) làm ranking factor |
| 7 | **Tiết kiệm chi phí hosting** | Giảm bandwidth bill, giảm request count lên origin server |
| 8 | **Hiểu được DevTools** | Đọc được Network panel, chẩn đoán performance issue |

> **Cách đọc bảng này:** mỗi dòng là một lợi ích; dòng 1–3 là lợi ích người dùng thấy ngay, dòng 6–7 là lợi ích business — khi cần thuyết phục sếp đầu tư tối ưu, dùng nhóm thứ hai.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là bản đồ mìn của caching — bẫy số 1 (user mắc kẹt bản cũ) là cơn ác mộng kinh điển của mọi lần deploy.

| # | Bẫy | Ví dụ | Cách tránh |
|---|-----|-------|-----------|
| 1 | **Cache quá "chắc" — user mắc kẹt phiên bản cũ** | Sửa `app.js` nhưng user vẫn tải bản cũ từ cache | Versioning/hash: `app.md4h3kf.js` |
| 2 | **Cache không áp dụng cho inline script** | `<script>console.log('hello')</script>` không cache được | Tách ra file `.js` riêng |
| 3 | **`no-store` gây tải lại nhiều lần** | Mỗi lần reload đều tải lại từ server | Dùng `no-store` chỉ cho dữ liệu nhạy cảm |
| 4 | **First load vẫn chậm** | Cache chỉ phát huy ở lần truy cập thứ 2 trở đi | Dùng preload/prefetch cho lần đầu |
| 5 | **Cache header sai → stale content** | `max-age=0` với file static lớn — load lại every time | Set `max-age` hợp lý cho từng tài nguyên |
| 6 | **Service Worker cache override HTTP cache** | SW logic can thiệp vào cache strategy | Hiểu rõ SW cache API, test kỹ |
| 7 | **CDN cache không invalidate đúng cách** | Cloudflare cache giữ file cũ sau deploy | Configure cache purge API, hoặc hash-based filename |
| 8 | **Hard Reload không phải lúc nào cũng clear cache** | ⇧⌘R bỏ qua một số cache entries | Clear storage trong Application tab |

> **Cách đọc bảng này:** bảng có 4 cột — cột "Bẫy" nêu vấn đề, "Ví dụ" mô tả hiện tượng, và "Cách tránh" là liều thuốc; đọc theo hướng "bẫy → cách tránh" là đủ xử lý.

> **Tóm gọn 1 câu:** Cache sai cách thì user ôm mãi bản cũ — nên với file tĩnh hãy dùng hash, còn `index.html` thì luôn bắt check server.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này là "cẩm nang phối header" theo từng loại tài nguyên — đọc để biết cache gì, cache bao lâu.

1. **File JS/CSS/ảnh tĩnh, không đổi** → cache dài hạn (1 năm) kèm hashing khi build.
2. **`index.html` luôn tải mới** → `Cache-Control: no-cache` để browser luôn check bản mới của HTML (vì HTML dẫn đến các file versioned).
3. **Ứng dụng PWA cần offline** → Service Worker cache chiến lược (stale-while-revalidate, cache-first, network-first).
4. **Website nhiều trang dùng chung bundle `app.js`** → hưởng lợi lớn nhất từ caching — tải một lần, dùng cho mọi trang.
5. **API response cache** — `Cache-Control` header cho API endpoint, CDN cache response.
6. **Static asset trên CDN** — CloudFront, Cloudflare cache assets, purge khi deploy mới.
7. **Developer experience** — disable cache trong DevTools (checkbox "Disable cache" khi DevTools mở) để test fresh load.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là phòng tập 5 ví dụ: từ quan sát cache bằng mắt đến Service Worker lập trình được — làm tuần tự theo thứ tự số.

### Ví dụ 1: Demo cơ bản — quan sát cache trong DevTools

> 📄 **Code ví dụ:** [`examples/02-vi-du-1-demo-co-ban-quan-sat.html`](examples/02-vi-du-1-demo-co-ban-quan-sat.html)

> 📄 **Code ví dụ:** [`examples/03-vi-du-1-demo-co-ban-quan-sat.js`](examples/03-vi-du-1-demo-co-ban-quan-sat.js)

**Hướng dẫn quan sát:**
1. Mở `index.html` trong trình duyệt.
2. Bật **DevTools (F12)** → tab **Network**.
3. Tick checkbox **"Disable cache"** → OFF (để cache hoạt động).
4. **Reload trang** (F5 hoặc ⇧⌘R) — lần đầu: app.js tải từ localhost.
5. **Reload lần 2** — app.js hiện `(disk cache)` hoặc `(memory cache)` trong cột Size.
6. So sánh thời gian: lần 1 ~50ms, lần 2 ~0ms.

### Ví dụ 2: Versioning/Hashing — cache invalidation chiến lược

> 📄 **Code ví dụ:** [`examples/04-vi-du-2-versioning-hashing-cache-invalidation-chien.html`](examples/04-vi-du-2-versioning-hashing-cache-invalidation-chien.html)

> 📄 **Code ví dụ:** [`examples/05-vi-du-2-versioning-hashing-cache-invalidation-chien.js`](examples/05-vi-du-2-versioning-hashing-cache-invalidation-chien.js)

### Ví dụ 3: Cache-Control headers — cấu hình server

> 📄 **Code ví dụ:** [`examples/06-vi-du-3-cache-control-headers-cau-hinh.http`](examples/06-vi-du-3-cache-control-headers-cau-hinh.http)

> 📄 **Code ví dụ:** [`examples/07-vi-du-3-cache-control-headers-cau-hinh.http`](examples/07-vi-du-3-cache-control-headers-cau-hinh.http)

### Ví dụ 4: Service Worker cache — lập trình cache

> 📄 **Code ví dụ:** [`examples/08-vi-du-4-service-worker-cache-lap-trinh.js`](examples/08-vi-du-4-service-worker-cache-lap-trinh.js)

### Ví dụ 5: Đo lường hiệu quả cache

> 📄 **Code ví dụ:** [`examples/09-vi-du-5-o-luong-hieu-qua-cache.js`](examples/09-vi-du-5-o-luong-hieu-qua-cache.js)

## 🔬 So sánh với alternatives

Mục này so các chiến lược cache với nhau — đọc để chọn đúng chiến lược cho loại tài nguyên của mình.

| Chiến lược | Ưu điểm | Nhược điểm | Phù hợp khi |
|-----------|---------|------------|-------------|
| **HTTP Cache-Control** | Đơn giản, browser tự quản | Không linh hoạt, hard invalidate phức tạp | Static assets, CDN cache |
| **Version/Hash filename** | Invalidate tự động, không cần purge | Build tool phải hỗ trợ, URL thay đổi | Modern build tools (Vite, Webpack) |
| **Service Worker cache** | Lập trình được, offline-first | Phức tạp hơn, cần register SW | PWA, app-like experience |
| **Query string versioning** | Đơn giản, không cần build tool | Một số CDN/proxy không cache query string | Quick fix, legacy projects |
| **Manual purge (CDN)** | Kiểm soát tuyệt đối | Thủ công, cần trigger purge API | Enterprise, multi-CDN setups |

> **Cách đọc bảng này:** mỗi dòng là một chiến lược; cột "Phù hợp khi" ở tận cùng bên phải chính là "lời khuyên tóm tắt" — đọc nó trước, rồi đi ngược lại cân ưu/nhược nếu cần.

## 📊 Performance & Best Practices

Mục này gom các quy tắc cấu hình cache "chuẩn sống còn" — đọc trước khi deploy production.

- **Đặt `Cache-Control: max-age=31536000, immutable`** cho static assets (JS, CSS, images) — cache 1 năm, không bao giờ revalidate.
- **Đặt `Cache-Control: no-cache`** cho `index.html` — luôn check server để lấy version mới (vì HTML dẫn đến file versioned).
- **Dùng hash-based filename** (`app.abc123.js`) — tự động invalidate khi nội dung đổi.
- **Configure CDN cache headers** — Cloudflare, AWS CloudFront cần set cache policy đúng.
- **Dùng DevTools Network panel** thường xuyên — kiểm tra `(memory cache)` vs `(disk cache)` vs bytes tải thực tế.
- **Disable cache trong DevTools** khi debug — tick "Disable cache" để test fresh load.
- **Balance giữa cache lifetime và update frequency** — file rarely changes → cache dài; file thường đổi → cache ngắn hoặc hash.
- **Test trên connection chậm** — dùng DevTools Network "Slow 3G" để đo impact của cache real-world.

> **Tóm gọn 1 câu:** File tĩnh cache dài hạn kèm hash, `index.html` luôn `no-cache`, và kiểm chứng bằng Network panel — ba quy tắc này giải quyết 90% bài toán caching.

## 🔗 Liên kết chéo

Mục này chỉ đường sang các bài liên quan — đọc khi muốn đào sâu performance hoặc cách chèn script.

- Xem thêm: `00_introduction/04_how-to-run-javascript/` — cách chèn script vào HTML
- Xem thêm: `00_introduction/04_how-to-run-javascript/01_browser-caching/` — bài thực hành này
- Xem thêm: `17_memory-management/01_memory-lifecycle-gc/` — browser memory vs cache (khác nhau)
- Xem thêm: `19_browser-devtools/02_devtools-performance/` — measure cache impact via Performance tab
- Xem thêm: `13_working-with-apis/01_fetch/` — fetch với cache option (`cache: 'no-store'`)
- Tài liệu: [MDN — HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching), [Web.dev — HTTP caching](https://web.dev/uses-passive-listeners/), [Cache API](https://developer.mozilla.org/en-US/docs/Web/API/Cache_API)
