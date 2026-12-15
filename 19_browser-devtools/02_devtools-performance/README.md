# DevTools — Performance (Đo FPS, Long Task, Jank) — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu tab Performance — công cụ "đo mạch" main thread — cùng các thông số nền tảng: FPS, long task, layout thrashing. Đọc nó để biết vì sao trang giật và chỗ nào giật.

Tab **Performance** ghi lại hoạt động của **main thread** trong một khoảng thời gian để bạn thấy *"thời gian đi đâu"*. Ví von: như **máy ECG ghi nhịp tim** trong 5 giây — từng nhịp, từng khoảng nghỉ đều hiện trên giấy, chỗ nào tim "trê trễ" (long task) là chỗ cần chữa. Các thông số nền tảng:

### FPS (Frames Per Second)
- Tiêu chuẩn mượt là **60fps** (≈16.7ms mỗi khung hình).
- FPS tụt / đường đồ thị FPS không nằm trên vạch xanh → UI đang **jank (giật)**.
- Mỗi frame budget: 16.7ms cho JS + CSS + Layout + Paint + Composite.

### Long Task
- Tác vụ chạy **> 50ms** trên main thread.
- Theo mô hình INP (Interaction to Next Paint), long task là thủ phạm chính khiến thao tác cảm giác chậm.
- Trong Performance panel, long tasks hiện màu **đỏ**.

### Main Thread Phases
Mỗi frame, main thread hoàn thành các pha:
1. **JS Execution** — chạy JavaScript
2. **Style** — recalculate CSS styles
3. **Layout** — compute geometry (reflow)
4. **Paint** — draw pixels
5. **Composite** — combine layers

Bạn nhìn được chỗ nào đỏ to (đắt) trên flame chart.

### Layout Thrashing
Vòng lặp xen kẽ *đọc → ghi → đọc → ghi* `offsetWidth/style` buộc trình duyệt **tính layout lại liên tục** — hiện rõ dưới dạng nhiều lần Recalculate Style/Layout cạnh nhau trên timeline. Ví von: như **phong vẽ phòng mà cứ vẽ một nét lại ra xem cả căn phòng** — nên gom hết số đo cần đọc trước, rồi vẽ hết một lượt sau.

### Quy trình thực hành

1. Mở `02_devtools-performance/index.html` → **Performance tab → record (●)**.
2. Đợi script chạy (`setTimeout(heavy, 100)`), giữ record ~5 giây, bấm **Stop**.
3. Đọc kết quả: tại thời điểm `heavy()` chạy xuất hiện **long task > 50ms**, FPS tụt; bạn có thể **drill vào task** để xem stack gọi tới `heavy`.

> **Tóm gọn 1 câu:** Performance tab là máy ECG của main thread: record một kịch bản ngắn, tìm vệt đỏ (long task >50ms) và chỗ FPS tụt — đó là nơi thời gian "chảy máu".

## 📐 Cấu trúc / Cú pháp

Mục này trình bày các metric chính của Performance tab, cách đọc flame chart, và CPU throttling để giả lập máy yếu.

### Performance Tab — các metric chính

| Metric | Mô tả | Target |
|---|---|---|
| **FPS** | Frames per second | ≥ 60fps |
| **Long tasks** | Tasks > 50ms trên main thread | 0 tasks |
| **Layout** | Thời gian recalculate layout | < 5ms/frame |
| **Paint** | Thời gian vẽ pixel | < 10ms/frame |
| **Script** | Thời gian chạy JS | < 50ms/task |
| **GC** | Garbage collection pauses | Cố gắng giảm thiểu |

> **Cách đọc bảng này:** mỗi dòng là một "phòng khám chuyên khoa" của main thread; cột **Target** cho biết ngưỡng an toàn — vượt ngưỡng chỗ nào, tối ưu chỗ đó, đừng tối ưu tràn lan.

### Flame Chart — cách đọc
```
┌─────────────────────────────────┐
│ Timeline (ms)                   │
│ 0    50   100  150  200  250   │
│ ████░░░░████████░░░░░░░░░░░░░  │
│ Script  Idle  Script(Long!)Idle│
└─────────────────────────────────┘
█ = JS execution (scripting)
░ = Idle (main thread trống)
Đỏ = Long task (>50ms)
```

### CPU Throttling
```
Performance tab → CPU throttling dropdown:
- No throttling (mặc định)
- 4x CPU slowdown (simulate mid-range phone)
- 6x CPU slowdown (simulate low-end phone)
```

### Keyboards shortcuts
| Key | Action |
|---|---|
| `Ctrl+E` / `Cmd+E` | Toggle Elements |
| `Ctrl+Shift+C` / `Cmd+Opt+C` | Inspect element |
| `Ctrl+\` / `Cmd+\` | Toggle Performance recorder |
| `Esc` | Toggle Console |

## ✅ Điểm mạnh

Mục này tóm ưu điểm của Performance tab: mọi con số đều định lượng, mọi task đều truy được về đúng hàm gây ra.

1. **Định lượng chính xác**: "task >50ms" có số liệu cụ thể — không đoán mò.
2. **Xem được call stack của task**: biết đúng hàm nào tốn thời gian (ở demo là `heavy`).
3. **Phân biệt pha đắt tiền**: phân bổ giữa Scripting/Layout/Paint để chọn cách tối ưu phù hợp.
4. **So sánh nhiều lần record** khi tối ưu — đo lại sau khi sửa.
5. **Lighthouse / UX metrics** bổ trợ: FCP, LCP, INP định dạng theo metric chuẩn web.
6. **Flame chart trực quan** — thấy ngay function nào "ăn" nhiều time nhất.
7. **Simulate slow devices** — CPU throttling giúp test trên condition thực tế.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này cảnh báo kết quả đo phụ thuộc máy, tab, và chính việc record — đọc để tránh tối ưu dựa trên số liệu "ô nhiễm".

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Kết quả nhạy với máy hiện tại** | CPU bận hoặc tab khác chạy cũng làm số liệu đo nhiễu | Tắt tab khác, thử lại vài lần lấy kết quả ổn định |
| 2 | **Record lâu/heo làm dữ liệu rối** | Record quá dài floods dữ liệu, khó tìm đúng chỗ cần đo | Chỉ record kịch bản ngắn (vài giây) đúng thao tác cần đo |
| 3 | **Long task đầu tiên thường do tải trang** | Parse/bundle gây long task ngay đầu — không phải lỗi runtime | Tách biệt long task lúc tải trang khỏi tác vụ runtime |
| 4 | **Hiểu FPS chưa đủ** | FPS tốt nhưng vẫn chậm — có thể chậm do network/tải dữ liệu | Đối chiếu thêm Memory/Network tab khi nghi do dữ liệu |
| 5 | **Performance recording có overhead** | Chính việc record làm trang chậm hơn một chút | Nhớ rằng số liệu có overhead — so sánh tương đối giữa các lần |
| 6 | **Main thread bottleneck không phải lúc nào cũng JS** | Giật có thể đến từ Layout hoặc Paint, không chỉ Scripting | Drill vào flame chart để phân bổ đúng pha đắt tiền |
| 7 | **Mobile simulation qua throttling không chính xác 100%** | Throttling CPU chỉ mô phỏng gần đúng máy thật | Vẫn cần test trên device thật trước khi kết luận |

> **Tóm gọn 1 câu:** Kết quả đo Performance là "sức khỏe ngày hôm đó của máy" — nhạy với môi trường, có overhead riêng, nên phải lặp lại và so tương đối.

## 💡 Khi nào dùng

Mục này ghép triệu chứng với việc record: UI giật, nghi layout thrashing, cần chứng minh bản tối ưu có hiệu lực.

1. **UI giật khi cuộn / click / nhập liệu** — tìm long task và những pha Layout/Paint đắt.
2. **Phê chuẩn tối ưu**: trước/sau khi tách worker, debounce, giảm reflow.
3. **Debug layout thrashing** khi danh sách/phức tạp thêm/xóa phần tử liên tục.
4. **Kiểm tra độ mượt của animation** (60fps, missing frames).
5. **Đo tác động của script nặng** (ở demo: `heavy()` chặn thread 1e7 vòng lặp).
6. **Pre-launch performance audit** — Lighthouse scores trước khi deploy.
7. **A/B test performance** — so sánh 2 versions của cùng một feature.

## 🎯 Ví dụ minh họa

Mục này gồm bảy ví dụ từ demo hàm nặng, layout thrashing, FPS, cho tới Web Worker và so sánh before/after.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Heavy function demo (file `app.js`) | Record rồi tìm Task >50ms — drill vào thấy `heavy()` là nguồn chặn thread | [📄 `01-...app.js`](examples/01-vi-du-1-heavy-function-demo-file-app.js) |
| 2 | Layout thrashing demonstration | Vòng đọc/ghi xen kẽ — Performance hiện nhiều "Recalculate Style" + "Layout" liên tiếp | [📄 `02-...demonstration.js`](examples/02-vi-du-2-layout-thrashing-demonstration.js) |
| 3 | Measuring FPS | Đếm frame mỗi giây bằng `requestAnimationFrame` — mục tiêu ≥60 FPS | [📄 `03-...fps.js`](examples/03-vi-du-3-measuring-fps.js) |
| 4 | Long task detection | `PerformanceObserver` loại `longtask` tự cảnh báo task >50ms | [📄 `04-...detection.js`](examples/04-vi-du-4-long-task-detection.js) |
| 5 | Web Worker để tránh blocking main thread | Đẩy tính nặng sang Worker — main thread vẫn responsive | [📄 `05-...blocking.js`](examples/05-vi-du-5-web-worker-e-tranh-blocking.js) |
| 6 | Before/After optimization comparison | Before: long task 120ms, FPS 60→12; after Worker: FPS ổn định 60 | — |
| 7 | Measure specific operation duration | `performance.mark/measure` để đo thời gian một operation cụ thể | [📄 `06-...duration.js`](examples/06-vi-du-7-measure-specific-operation-duration.js) |

## 🔬 So sánh với alternatives

| Tool | Metric | Accuracy | Browser support | Best for |
|---|---|---|---|---|
| **Chrome Performance** | FPS, tasks, layout | ⭐⭐⭐ High | Chrome, Edge | Detailed profiling |
| **Firefox Performance** | Same metrics | ⭐⭐⭐ High | Firefox | Firefox-specific |
| **Lighthouse** | FCP, LCP, INP | ⭐⭐⭐ High | All browsers | Overall score |
| **Web Vitals JS** | CLS, FID, LCP | ⭐⭐⭐ High | All browsers | Production monitoring |
| **console.time()** | Operation duration | ⭐⭐ Medium | All browsers | Quick measurement |

> **Cách đọc bảng này:** so từng công cụ theo cột **Metric + Best for** — Chrome Performance để "soi từng khung hình", Lighthouse để "chấm điểm tổng", còn `console.time()` để "bấm đồng hồ nhanh". Không có cái thay thế được cái nào hoàn toàn.

## 📊 Performance & Best Practices

Mục này gom quy tắc "record cho sạch": kịch bản ngắn, đóng tab khác, throttle CPU, và luôn có baseline trước/sau.

- **Record short bursts** — 3-5 giây là đủ, record quá dài gây data overload.
- **Close other tabs** — giảm noise từ tab khác khi record.
- **Use CPU throttling** — 4x slowdown simulate mobile, phát hiện issues không hiện trên desktop.
- **Look for red bars** — long tasks >50ms là priority #1 để optimize.
- **Drill into flame chart** — click vào task để xem call stack chi tiết.
- **Compare before/after** — luôn có baseline trước khi optimize.
- **Use Performance.memory** — `performance.memory.usedJSHeapSize` để track heap over time.
- **Set performance budget** — ví dụ: "không có task nào >50ms", "FPS phải ≥55".

> **Tóm gọn 1 câu:** Tối ưu hiệu năng có kỷ luật như làm thí nghiệm: record ngắn, máy sạch, throttle để giả lập người dùng thật — và đặt "ngân sách hiệu năng" thay vì tối ưu theo cảm tính.

## 🔗 Liên kết chéo

- Xem thêm: `19_browser-devtools/01_devtools-memory/` — Memory profiling.
- Xem thêm: `19_browser-devtools/` — DevTools tổng quan.
- Xem thêm: `17_memory-management/03_v8-engine/` — V8 JIT impact on performance.
- Xem thêm: `18_dom-apis/01_dom-basics/02_how-browser-reads-html/` — rendering pipeline.
- Tài liệu thêm: [web.dev/measure](https://web.dev/measure), [Chrome DevTools Performance guide](https://developer.chrome.com/docs/devtools/performance).
