# Service Worker & Web Worker — chạy ngầm, không chặn UI — [Level: Advanced]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu hai "nhân viên làm việc sau hậu trường" của trình duyệt — đọc để phân biệt Service Worker (chặn/đệm request) và Web Worker (chạy tính toán nặng) và biết khi nào cần đến ai.

Hãy hình dung trang web là một **nhà hàng chỉ có một đầu bếp** (main thread): mọi đơn — xào nấu lẫn giao hàng — đều chặn tay anh ta. Worker chính là thuê thêm **nhân viên phụ bếp ở khu riêng**: Service Worker đứng ở "cửa nhận hàng" (proxy giữa browser và mạng, chặn request để trả cache), còn Web Worker đứng ở "khu sơ chế" (xay nhầm nguyên liệu nặng mà không động vào bàn phục vụ khách).

**Service Worker** và **Web Worker** đều là các script chạy **ở background**, tách khỏi trang web — giúp thực hiện việc không cần đến tương tác trực tiếp với User UI, giảm tải cho luồng chính (main thread).

### Service Worker (Proxy layer)

Là **proxy** giữa trình duyệt và mạng — có thể chặn request và trả dữ liệu từ **cache**. Dùng để xây dựng **PWA (Progressive Web App)** với offline support.

Đặc điểm:
- Không truy cập DOM — giao tiếp qua `postMessage`.
- Lifecycle: `install` → `activate` → `fetch` (active).
- Chỉ hoạt động trên **HTTPS** (hoặc `localhost` cho development).
- Register tại root scope hoặc subdirectory — quyết định URL range nó quản lý.
- Có thể cached assets, push notifications, background sync.

### Web Worker (Computation thread)

Chạy tính toán nặng trên **thread riêng**, không chặn UI main thread. Giao tiếp qua `postMessage()` / `onmessage`.

Đặc điểm:
- Không truy cập DOM.
- Parallel execution — nhiều worker cùng lúc.
- Perfect cho: crypto, image processing, large data computation.

> **Tóm gọn 1 câu:** Cả hai worker đều là "đội hậu cần" tách khỏi main thread — Service Worker canh cửa mạng (cache/offline), Web Worker xay dữ liệu nặng.

## 📐 Cấu trúc / Cú pháp

Mục này gồm ba code mẫu: đăng ký Service Worker, bản thân script của SW, và Web Worker — đọc theo thứ tự để thấy "hai đầu" của kênh giao tiếp postMessage.

### Service Worker registration

> 📄 **Code ví dụ:** [`examples/01-service-worker-registration.js`](examples/01-service-worker-registration.js)

### Service Worker script (service_worker.js)

> 📄 **Code ví dụ:** [`examples/02-service-worker-script-service-worker-js.js`](examples/02-service-worker-script-service-worker-js.js)

### Web Worker

> 📄 **Code ví dụ:** [`examples/03-web-worker.js`](examples/03-web-worker.js)

## ✅ Điểm mạnh — Tại sao nên dùng

### Service Worker

1. **Web app chạy offline** — cached resources load từ local.
2. **Fast repeat visits** — cached assets load instant (Pinterest: 60% nhanh hơn).
3. **Push notifications** — thông báo ngay cả khi app đóng.
4. **Background sync** — đồng bộ data khi network available.
5. **Intercept network requests** — mock API, modify response, analytics.

### Web Worker

6. **Tính toán nặng không đơ UI** — tách khỏi main thread, UI luôn responsive.
7. **Parallel execution** — nhiều worker cùng lúc xử lý song song.
8. **SharedWorker** — sync state giữa nhiều tabs.

> **Tóm gọn 1 câu:** Service Worker = offline/cache/push/sync; Web Worker = tính toán nặng không đơ UI — hai "đặc sản" riêng biệt.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" của worker — hai giới hạn lớn nhất: phải HTTPS và không đụng được DOM, mọi bẫy còn lại đều xoay quanh hai điểm này.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Chỉ hoạt động trên HTTPS (trừ localhost)** | Register SW qua `http://` bị fail — chỉ HTTPS hoặc localhost hoạt động | Production bắt buộc HTTPS; localhost được phép khi dev |
| 2 | **Không truy cập DOM được** | Dùng `document` trong SW ném `ReferenceError` — không có DOM | Giao tiếp với trang qua `postMessage` / `self.clients` |
| 3 | **Register path determines scope** | Register tại `/app/` thì SW chỉ control subdirectory đó | Chọn đường dẫn register sao cho scope phủ đúng vùng cần quản lý |
| 4 | **Lifecycle complexity — install → activate không tự động** | SW cũ vẫn active đến khi mọi client đóng — bản mới chưa chạy | Gọi `self.skipWaiting()` và `self.clients.claim()` |
| 5 | **Cache không tự invalidate — phải quản lý version** | Cache cũ tồn tại mãi mãi nếu không tự xóa khi deploy bản mới | Tăng version `CACHE_NAME` và xóa cache cũ trong sự kiện `activate` |
| 6 | **Worker không share memory với main thread** | `postMessage` copy dữ liệu — không chia sẻ reference giữa hai thread | Dùng `SharedArrayBuffer` + Atomics (cần cross-origin isolation headers) |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/04-bay-1-chi-hoat-ong-tren-https-tru.js) · [Bẫy 2](examples/05-bay-2-khong-truy-cap-dom-uoc.js) · [Bẫy 3](examples/06-bay-3-register-path-determines-scope.js) · [Bẫy 4](examples/07-bay-4-lifecycle-complexity-install-activate-khong-tu.js) · [Bẫy 5](examples/08-bay-5-cache-khong-tu-invalidate-phai-quan.js) · [Bẫy 6](examples/09-bay-6-worker-khong-share-memory-voi-main.js)

> **Tóm gọn 1 câu:** Worker sống trong "căn hộ riêng" — không DOM, không share memory, cần HTTPS — giao tiếp duy nhất là thư `postMessage`.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này ghép từng tình huống với đúng loại worker — đọc để tránh dùng nhầm "phụ bếp" vào việc "canh cửa".

### Service Worker — "Canh cửa mạng"

| Tình huống | Ví dụ thực tế |
|------------|---------------|
| **PWA chạy offline** | Twitter Lite (compose tweet offline), Google Photos (xem ảnh đã load), Starbucks (order khi mất mạng) |
| **Tăng tốc độ load** | Pinterest (60% nhanh hơn nhờ cache), Forbes (precache breaking news) |
| **Push notifications** | VnExpress (tin nóng), Zalo/Facebook Messenger (chat alerts), E-commerce (flash sale) |
| **Background sync** | Trello (update card offline), Email clients (queue email khi offline) |
| **API mocking** | Intercept request trong development, test offline behavior |
| **App shell architecture** | Precache HTML/CSS/JS → app load instant lần sau |

### Web Worker — "Sơ chế nguyên liệu nặng"

| Tình huống | Ví dụ thực tế |
|------------|---------------|
| **Xử lý dữ liệu lớn** | Excel/Google Sheets (10k+ cells), Dashboard analytics (millions of rows) |
| **Image/Video processing** | Photoshop Web, Canva, Figma (image manipulation), Video thumbnails |
| **Machine Learning** | TensorFlow.js apps, Browser-based ML inference, Real-time image classification |
| **Real-time data processing** | Trading apps (price processing), Chat apps (encryption), IoT dashboards |
| **Search & Filtering** | Algolia (client-side search), E-commerce (filter products), Database queries |
| **Encryption/Decryption** | Password hashing (bcrypt, argon2), File encryption, VPN clients |

### SharedWorker — "Nhiều tab dùng chung"

| Tình huống | Ví dụ thực tế |
|------------|---------------|
| **Multi-tab state** | Chat apps đồng bộ giữa các tabs |
| **Real-time collaboration** | Figma-style collaborative editing |
| **Shared computation** | Nhiều tabs cùng cần results từ một computation |

> **Tóm gọn 1 câu:** Cần offline/cache/push/background sync → **Service Worker**; cần tính toán nặng không đơ UI → **Web Worker**; cần sync giữa nhiều tabs → **SharedWorker**.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 7 ví dụ — từ đăng ký SW cơ bản đến cache strategy, background sync, push và nhiều worker chạy song song.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Basic Service Worker registration | Register SW kèm kiểm tra hỗ trợ, log scope sau khi đăng ký | [📄 `10-...registration.js`](examples/10-vi-du-1-basic-service-worker-registration.js) |
| 2 | Complete SW with cache strategy | Precache khi install, cache-first khi fetch, fallback offline | [📄 `11-...strategy.js`](examples/11-vi-du-2-complete-sw-with-cache-strategy.js) |
| 3 | Web Worker — heavy computation | Đẩy tính toán nặng (sum, fibonacci) sang worker qua postMessage | [📄 `12-...computation.js`](examples/12-vi-du-3-web-worker-heavy-computation.js) |
| 4 | Service Worker + Fetch integration | Fetch một lần, lần sau SW serve từ cache khi offline | [📄 `13-...integration.js`](examples/13-vi-du-4-service-worker-fetch-integration.js) |
| 5 | Background Sync | Đăng ký sync và gửi lại các post đang chờ khi có mạng | [📄 `14-...sync.js`](examples/14-vi-du-5-background-sync.js) |
| 6 | Push Notification | Hiện notification khi nhận push, mở cửa sổ khi được click | [📄 `15-...notification.js`](examples/15-vi-du-6-push-notification.js) |
| 7 | Multiple Workers parallel computation | Chia dữ liệu cho 4 worker xử lý song song rồi gộp kết quả | [📄 `16-...computation.js`](examples/16-vi-du-7-multiple-workers-parallel-computation.js) |

## 🔬 So sánh với alternatives

Mục này đặt hai loại worker cạnh các phương án xử lý nặng khác (thread native, WebAssembly) — đọc khi bạn cần chọn công cụ cho bài toán hiệu năng.

| Feature | Service Worker | Web Worker | Thread (C++) | WebAssembly |
|---------|---------------|------------|--------------|-------------|
| Offline cache | ✅ | ❌ | ❌ | ❌ |
| Push notifications | ✅ | ❌ | ❌ | ❌ |
| Heavy computation | ⚠️ Limited | ✅ | ✅ | ✅ |
| DOM access | ❌ | ❌ | ❌ | ❌ |
| Browser support | Modern | Modern | N/A | Modern |

> **Cách đọc bảng này:** hai cột đầu là "đặc sản" riêng của Service Worker — không công nghệ nào khác trong bảng có; cần tính toán nặng thì đi ngang sang Web Worker/WebAssembly.

## 📊 Performance & Best Practices

Mục này là "tắc kíp" vận hành worker: quản lý version cache, giải phóng worker, và cách test offline ngay trong DevTools.

- **Cache strategically** — precache critical assets, runtime cache for API responses.
- **Version caches** — `CACHE_NAME = "app-v2"` để invalidate old cache.
- **Use `skipWaiting()` và `clients.claim()`** — SW active ngay sau update.
- **Keep SW script small** — giảm download time, parsing time.
- **Web Worker cho computation > 50ms** — tránh block main thread.
- **Terminate worker khi finish** — `worker.terminate()` giải phóng memory.
- **Test offline** — DevTools → Network → Offline checkbox.
- **HTTPS required** — production must be HTTPS, localhost OK for dev.

> **Tóm gọn 1 câu:** Worker hiệu quả nhất khi bạn có kỷ luật: đặt version cho cache, terminate worker khi xong việc, và luôn test offline trước khi release.

## 🔗 Liên kết chéo

- **Xem thêm:** `13_working-with-apis/01_fetch` — fetch + SW cache integration
- **Xem thêm:** `12_asynchronous-javascript/01_event-loop/00_js-runtime-deep-dive` — runtime architecture
- **Xem thêm:** `17_memory-management/01_memory-lifecycle-gc/02_memory-leaks` — worker memory management
- **Xem thêm:** `18_dom-apis/README` — DOM không truy cập được từ worker
- **MDN**: "Using Service Workers", "Web Workers"
