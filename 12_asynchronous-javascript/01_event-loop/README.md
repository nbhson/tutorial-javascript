# Event Loop — Chi tiết — [Level: Advanced]

## 🔑 Khái niệm cốt lõi

Mục này nói về event loop chi tiết — vòng lặp "gác cổng" giữa Call Stack và các hàng đợi. Đọc để nắm chu trình chuẩn và hai hàng đợi với độ ưu tiên khác nhau.

**Event Loop** là cơ chế cho phép JS (đơn luồng) xử lý các tác vụ bất đồng bộ mà không bị chặn. Nó liên tục **quan sát Call Stack và các hàng đợi**, và chỉ khi **Call Stack trống** mới đưa callback từ hàng đợi vào stack để thực thi.

Hãy hình dung event loop như trạm giao hàng có một lượt xe duy nhất: xe (call stack) còn chạy chuyến nào thì trạm chờ — xe trống thì bốc hàng từ bãi ưu tiên (microtask) trước, sau đó mới đến bãi thường (macrotask).

Tóm tắt chu trình:
```
1. Call Stack chạy code đồng bộ.
2. Gặp tác vụ bất đồng bộ (setTimeout, fetch...) → đẩy sang Web APIs.
3. Web APIs xử lý xong → bỏ callback vào hàng đợi (queue).
4. Event Loop: nếu Call Stack trống → lấy callback theo FIFO vào stack.
5. Lặp lại vô tận.
```

Có **hai hàng đợi** với thứ tự ưu tiên khác nhau:

- **Microtask Queue** (ưu tiên cao): `Promise.then()`, `queueMicrotask()`, `MutationObserver`.
- **Macrotask Queue** (ưu tiên thấp): `setTimeout`, `setInterval`, I/O, click events...

Thứ tự thực thi chuẩn trong **mỗi tick** của event loop:
```
sync code → (microtask queue hết) → 1 macrotask → (microtask queue hết) → 1 macrotask → ...
```

Sau mỗi macrotask, event loop **dọn hết microtask** trước khi lấy macrotask tiếp theo.

> **Tóm gọn 1 câu:** Event loop = "xe chạy một chuyến một hàng": stack trống → dọn microtask → chạy 1 macrotask → dọn microtask → lặp mãi.

## 📐 Cấu trúc / Cú pháp

Mục này nói về kiến trúc runtime và bảng độ ưu tiên các hàng đợi. Đọc để biết callback nào được "ưu tiên phục vụ trước".

### Kiến trúc JavaScript Runtime

```
┌─────────────────────────────────────────────┐
│           JavaScript Runtime                │
│  ┌──────────────┐    ┌──────────────────┐   │
│  │  Call Stack  │    │      Heap        │   │
│  │  (LIFO)      │    │  (dynamic memory)│   │
│  └──────────────┘    └──────────────────┘   │
│  ┌──────────────────────────────────────┐   │
│  │           Event Loop                 │   │
│  └──────────────────────────────────────┘   │
│  ┌──────────────┐    ┌──────────────────┐   │
│  │  Macrotask   │    │    Web APIs      │   │
│  │    Queue     │    │ setTimeout/fetch │   │
│  │  (task)      │    └──────────────────┘   │
│  └──────────────┘    ┌──────────────────┐   │
│  ┌──────────────┐    │ Microtask Queue  │   │
│  │   Web APIs   │    │ Promise.then()   │   │
│  │  (timer,     │    │ queueMicrotask() │   │
│  │   DOM, etc)  │    │ MutationObserver │   │
│  └──────────────┘    └──────────────────┘   │
└─────────────────────────────────────────────┘
```

### Bảng queue priority

| Hàng đợi | Phương thức | Ưu tiên | Chạy khi |
|----------|-------------|---------|----------|
| **Microtask** | `Promise.then/catch/finally` | Cao nhất | Sau mỗi macrotask, trước macrotask tiếp |
| **Microtask** | `queueMicrotask(fn)` | Cao nhất | Ngay sau sync code |
| **Microtask** | `MutationObserver callbacks` | Cao nhất | Sau mỗi DOM mutation |
| **Macrotask** | `setTimeout(fn, 0)` | Thấp | Khi stack trống, sau microtasks |
| **Macrotask** | `setInterval(fn, ms)` | Thấp | Mỗi interval, sau microtasks |
| **Macrotask** | `click`, `scroll`, `load` | Thấp | Khi event xảy ra |

> **Cách đọc bảng này:** 3 dòng trên (microtask) luôn được phục vụ trước 3 dòng dưới (macrotask). Khi đoán thứ tự log, hỏi đầu tiên: "callback này thuộc hàng đợi ưu tiên cao hay thấp?"

> **Tóm gọn 1 câu:** Hai hàng đợi, một luật: microtask (promise) dọn sạch trước, macrotask (timer/event) mới được lên lượt.

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này nói về giá trị của việc am hiểu event loop. Đọc để thấy nó là "từ điển giải nghĩa" cho mọi output lạ của code async.

1. **Giải thích được mọi output "bất ngờ"** của code bất đồng bộ.
2. **Khiến JS nhanh và responsive** bất chấp đơn luồng.
3. **Microtask ưu tiên cao** giúp Promise settle ngay khi stack trống.
4. **Dự đoán chính xác thứ tự log** giữa promise và setTimeout.
5. **Hiểu được race conditions** trong event-driven programming.
6. **Debug hiệu quả** — biết được tại sao code chạy không theo thứ tự mong đợi.
7. **Tối ưu performance** — tránh chặn main thread bằng cách đẩy work ra queue.
8. **Foundation cho mọi async pattern** — callback, promise, async/await đều dựa trên event loop.

> **Tóm gọn 1 câu:** Event loop là "hạ tầng" của mọi pattern async — hiểu nó một lần, callback/promise/await đều sáng tỏ.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này nói về 5 bẫy của event loop ở mức chi tiết. Đọc để không bị "gạt" bởi thứ tự chạy và timing của timer.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **`setTimeout(fn, 0)` không chạy ngay** | Hẹn 0ms nhưng "B" vẫn chạy sau cùng — phải chờ Call Stack trống | Nhớ rằng 0ms = "sớm nhất có thể sau lượt hiện tại", không phải "chạy ngay" |
| 2 | **Microtask "bỏ đói" macrotask** | Vòng `queueMicrotask` tự reinvoke — macrotask bị delay vô hạn, UI đứng | Giới hạn microtask mỗi lượt; xen `setTimeout` để nhường lượt cho macrotask |
| 3 | **Task nặng trong stack chặn mọi callback** | Vòng lặp 10 giây chiếm stack — callback timer chỉ chạy sau khi loop xong | Đẩy việc nặng sang Web Worker, hoặc chia nhỏ xen kẽ lượt sự kiện |
| 4 | **Thứ tự microtask không theo thứ tự khai báo** | P1, P2 chạy ngay sau sync code — thứ tự theo enqueue order (FIFO), không theo suy đoán | Muốn thứ tự chắc chắn thì nối tiếp bằng `await` thay vì xếp song song |
| 5 | **Hiểu sai `setTimeout` timing** | Callback 500ms không chắc chạy đúng 500ms — chỉ là minimum delay | Đừng dùng timer đo thời gian chính xác; stack bận thì callback chờ |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/01-bay-1-settimeout-fn-0-khong-chay-ngay.js) · [Bẫy 2](examples/02-bay-2-microtask-bo-oi-macrotask.js) · [Bẫy 3](examples/03-bay-3-task-nang-trong-stack-chan-moi.js) · [Bẫy 4](examples/04-bay-4-thu-tu-microtask-khong-theo-thu.js) · [Bẫy 5](examples/05-bay-5-hieu-sai-settimeout-timing.js)

> **Tóm gọn 1 câu:** Bẫy event loop đều là "đọc nhầm lịch": tưởng 0ms là ngay, tưởng promise chờ timer, tưởng task nặng không ảnh hưởng callback.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này nói về "địa bàn" của kiến thức event loop trong công việc. Đọc để biết nó dùng khi nào ngoài đời.

1. **Debug thứ tự thực thi** của promise so với setTimeout.
2. **Tối ưu UI** — đẩy tác vụ nặng ra khỏi main thread.
3. **Hiểu vì sao async/await** "treo" hàm mà không chặn chương trình.
4. **Xử lý race condition** trong concurrent async operations.
5. **Implement debounce/throttle** dùng setTimeout.
6. **Batch DOM updates** — gather changes rồi render một lần.

> **Tóm gọn 1 câu:** Hiểu event loop để debug thứ tự, tối ưu UI và không tự tay "bóp nghẹt" main thread.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 6 ví dụ đoán thứ tự log, từ basic đến polling pattern. Đọc kèm file code — đoán trước, chạy sau.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Basic event loop order | Sync → microtask → macrotask: đoán thứ tự 5 dòng log | [📄 `06-...order.js`](examples/06-vi-du-1-basic-event-loop-order.js) |
| 2 | Nested promise + timeout | Promise lồng nhau chạy trước macrotask — thứ tự A→E→C→D→B | [📄 `07-...timeout.js`](examples/07-vi-du-2-nested-promise-timeout.js) |
| 3 | Multiple microtasks in chain | Nhiều microtask + timer — P1→P2→T1→T2 theo hàng đợi | [📄 `08-...chain.js`](examples/08-vi-du-3-multiple-microtasks-in-chain.js) |
| 4 | Macro + microtask interleaving | Microtask sinh trong macrotask chạy ngay sau nó — 1→5→4→2→3 | [📄 `09-...interleaving.js`](examples/09-vi-du-4-macro-microtask-interleaving.js) |
| 5 | Real-world — polling pattern | Poll API mỗi interval bằng `await` + setTimeout | [📄 `10-...pattern.js`](examples/10-vi-du-5-real-world-polling-pattern.js) |
| 6 | Debounce với setTimeout | Hủy timer cũ, chỉ chạy sau keystroke cuối — search 300ms | [📄 `11-...settimeout.js`](examples/11-vi-du-6-debounce-voi-settimeout.js) |

## 🔬 So sánh với alternatives

| Khái niệm | Mô tả | Tương đương |
|-----------|-------|-------------|
| Call Stack | Ngăn xếp thực thi hàm | LIFO, một luồng |
| Web APIs | Browser/Node cung cấp | Không nằm trong JS engine |
| Microtask Queue | Promise callbacks | Chạy trước macrotask |
| Macrotask Queue | Timer/event callbacks | Chạy sau microtask |

> **Cách đọc bảng này:** bảng này là "giới thiệu nhân vật" — mỗi khái niệm một vai trong kịch bản async, cột Tương đương tóm tắt hành vi để nhớ nhanh.

## 📊 Performance & Best Practices

Mục này nói về thói quen tốt khi làm việc với event loop. Đọc để UI mượt và timer không "ngột ngạt".

- **Ưu tiên microtask cho kết quả khẩn cấp** — Promise.then chạy trước setTimeout.
- **Tránh tạo infinite microtask loop** — có thể block toàn bộ UI.
- **Đặt tác vụ nặng vào Web Worker** — không chặn main thread.
- **Dùng `requestAnimationFrame`** cho animation — sync với browser repaint.
- **Batch DOM reads/writes** — đọc nhiều lần rồi viết một lần để tránh reflow.
- **Hiểu rằng `setTimeout(fn, 0)` ≈ "as soon as possible"** — không phải "ngay lập tức".

> **Tóm gọn 1 câu:** Event loop tốt khi stack trống nhanh: microtask cho việc khẩn, worker cho việc nặng, rAF cho animation.

## 🔗 Liên kết chéo

- **Xem thêm:** `12_asynchronous-javascript/01_event-loop/00_js-runtime-deep-dive` — runtime architecture
- **Xem thêm:** `12_asynchronous-javascript/01_event-loop/01_introduce-sync-async` — sync vs async intro
- **Xem thêm:** `12_asynchronous-javascript/01_event-loop/03_settimeout-setinterval` — timer behavior
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/01_promise-theory` — promise microtask
- **Xem thêm:** `17_memory-management/01_memory-lifecycle-gc/01_garbage-collection` — heap memory
