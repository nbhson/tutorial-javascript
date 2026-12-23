# JavaScript Runtime — Đi sâu vào bộ máy của JS — [Level: Advanced]

## 🔑 Khái niệm cốt lõi

Mục này "mổ xẻ" bộ máy bên trong JS runtime: call stack, heap, Web APIs, event loop. Đọc để hiểu code của bạn thực sự chạy qua những "phòng ban" nào trước khi đi sâu vào event loop.

**JavaScript Runtime** là môi trường thực thi JS, gồm các thành phần phối hợp với nhau để chạy code. Nó không chỉ là V8 engine — runtime bao gồm cả browser/Node APIs, memory management, và event loop.

Hãy hình dung runtime như một nhà hàng: Call Stack là đầu bếp (nấu từng món theo thứ tự), Heap là kho nguyên liệu, Web APIs là các bếp phụ (nướng, hấp — làm việc ngoài lò chính), còn Event Loop là quản lý — khi đầu bếp rảnh tay, ông ta bê món đã xong từ bếp phụ ra trình lên.

```
┌────────────────────────────────────────────────────┐
│ JavaScript Runtime                                 │
│  ┌───────────────┐   ┌───────────────┐            │
│  │  Call Stack   │   │     Heap      │            │
│  │  (LIFO)       │   │  (bộ nhớ động)│            │
│  └───────────────┘   └───────────────┘            │
│  ┌──────────────────────────────────────────────┐  │
│  │            Event Loop                        │  │
│  └──────────────────────────────────────────────┘  │
│  ┌───────────────┐   ┌───────────────────┐        │
│  │ Callback Queue│   │    Web APIs       │        │
│  │ (macrotask)   │   │ setTimeout/fetch..│        │
│  │ Microtask Q.  │   └───────────────────┘        │
│  └───────────────┘                                │
└────────────────────────────────────────────────────┘
```

**Call Stack** (ngăn xếp): lưu các frames của hàm đang thực thi. Khi gọi hàm → push frame; khi return → pop frame. LIFO (Last In First Out). **Stack overflow** xảy ra khi đệ quy vô hạn.

**Heap** (vùng nhớ): lưu object, array, function — quản lý bởi Garbage Collector (GC). GC dùng **mark-and-sweep** algorithm để thu gom object không còn reference.

**Web APIs**: do browser/Node cung cấp, chạy ngoài JS thread chính — timer, DOM, fetch, file system...

**Event Loop**: đồng bộ Call Stack với các hàng đợi. Khi stack trống, lấy callback từ queue đưa vào stack.

**Task Queue (macrotask)** và **Microtask Queue**: nơi callback chờ lượt. Microtask ưu tiên cao hơn — dọn hết trước khi lấy macrotask tiếp.

> **Tóm gọn 1 câu:** Runtime = nhà hàng nhiều phòng ban: stack nấu, heap chứa, Web APIs làm việc phụ, event loop bê món ra — JS chỉ có một đầu bếp, nhưng nhờ hệ thống này mà không bao giờ "đứng bếp".

## 📐 Cấu trúc / Cú pháp

Mục này nói về chi tiết từng thành phần và vòng đời bộ nhớ. Đọc để có "sơ đồ phòng ban" trong đầu khi debug.

### Các thành phần chi tiết

| Thành phần | Chức năng | Vị trí | Quản lý bởi |
|------------|-----------|--------|-------------|
| **Call Stack** | Thực thi hàm, tracking execution context | Engine | V8/SpiderMonkey |
| **Heap** | Cấp phát động cho object/array | Engine | Garbage Collector |
| **Web APIs** | Timer, DOM, Network, File | Browser/Node | OS + Browser |
| **Callback Queue** | Macrotask waiting area | Browser/Node | Event Loop |
| **Microtask Queue** | Promise/MutationObserver queue | Browser/Node | Event Loop |
| **Event Loop** | Orchestrator giữa stack và queues | Engine | V8/SpiderMonkey |

> **Cách đọc bảng này:** mỗi dòng là một "phòng ban" của runtime — đọc cột Chức năng để biết nó làm gì, cột Quản lý bởi để biết ai là "ông chủ". Hai dòng cuối (queues + event loop) là trọng tâm của bài bất đồng bộ.

### Memory lifecycle

```
Allocation → Usage → Collection (GC)
    ↑                              ↓
  new obj                    unreachable
                             (no references)
```

### Stack frame structure

```
┌─────────────────────────┐
│ Execution Context       │
│  ├─ Variable Environment│  (biến, hàm khai báo)
│  ├─ This Binding        │  (this value)
│  └─ Outer Environment   │  (scope chain)
├─────────────────────────┤
│ Return Address          │  (vị trí quay lại)
├─────────────────────────┤
│ Arguments               │  (tham số truyền vào)
└─────────────────────────┘
```

> **Tóm gọn 1 câu:** Mỗi lần gọi hàm là một "khối" chồng lên stack: biến cục bộ, this, và địa chỉ quay về — hiểu khối này là hiểu mọi lỗi stack.

## ✅ Điểm mạnh — Tại sao nên hiểu

Mục này nói về lợi ích khi hiểu runtime sâu. Đọc để thấy kiến thức nền này "đãi cát tìm vàng" ở đâu trong công việc thật.

1. **Nhìn thấy bức tranh toàn cảnh** từ lúc code chạy đến lúc trả kết quả.
2. **Giải thích chính xác lỗi `RangeError: Maximum call stack size exceeded`** (stack overflow).
3. **Hiểu hoisting, scope chain, closure, this binding** trong bối cảnh runtime thật.
4. **Phân biệt rõ thứ tự chạy** của sync, microtask, macrotask — nền tảng debug bất đồng bộ.
5. **Debug memory leak** — hiểu cách GC hoạt động, object nào bị giữ lại.
6. **Tối ưu performance** — tránh tạo object không cần, quản lý reference đúng cách.

> **Tóm gọn 1 câu:** Hiểu runtime là có "tấm X-quang" cho code: stack overflow, memory leak, thứ tự callback — hết mọi thứ đều nhìn thấu.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này nói về 5 bẫy ở tầng runtime — sâu hơn mức code bề mặt. Đọc để chẩn đoán đúng bệnh khi app chậm, treo, hoặc "ăn" RAM.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Stack overflow — đệ quy vô hạn** | Đệ quy không điểm dừng chồng frame lên stack — vọt `RangeError: Maximum call stack size exceeded` | Đổi sang vòng lặp iterative, hoặc giới hạn độ sâu đệ quy bằng điều kiện dừng |
| 2 | **Memory leak — global variable rò rỉ** | Gán biến chưa khai báo tạo property trên `globalThis` — không bao giờ được GC thu gom | Luôn khai báo `var`/`let`/`const`; bật strict mode để bắt global vô tình |
| 3 | **Closure giữ reference — GC không thu gom được** | Closure mang theo mảng lớn nên `bigArray` vẫn sống dù hàm đã return — chiếm bộ nhớ | Gỡ reference khi không dùng, hoặc dùng `WeakMap`/`WeakRef` cho cache tạm |
| 4 | **Dangling reference — object bị giữ bởi event listener** | Listener giữ element nên element không bị GC dù đã bỏ khỏi DOM | Gọi `removeEventListener` khi component unmount hoặc không còn cần |
| 5 | **setInterval không clear — chạy mãi** | Timer tiếp tục fire mãi mãi — tốn CPU và RAM, log tràn màn hình | Lưu id và gọi `clearInterval(id)` khi không còn cần thiết |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/01-bay-1-stack-overflow-e-quy-vo-han.js) · [Bẫy 2](examples/02-bay-2-memory-leak-global-variable-ro-ri.js) · [Bẫy 3](examples/03-bay-3-closure-giu-reference-gc-khong-thu.js) · [Bẫy 4](examples/04-bay-4-dangling-reference-object-bi-giu-boi.js) · [Bẫy 5](examples/05-bay-5-setinterval-khong-clear-chay-mai.js)

> **Tóm gọn 1 câu:** Bẫy runtime đều xoay quanh "giữ quá nhiều": stack giữ frame quá sâu, bộ nhớ giữ reference không cần, timer giữ vòng lặp không dứt.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này nói về khi nào kiến thức runtime cứu cánh. Đọc để biết nó dùng vào đâu ngoài đời.

1. **Giải thích/output thứ tự console.log** trong code không đồng bộ.
2. **Chẩn đoán lỗi treo, memory leak, stack overflow**.
3. **Tối ưu performance** — tránh object "chết" trong bộ nhớ, debounce DOM access.
4. **Debug production issues** — hiểu tại sao app chậm, RAM tăng dần.
5. **Write efficient code** — biết khi nào tạo object, khi nào reuse.

> **Tóm gọn 1 câu:** Hiểu runtime để "bốc mệnh danh bệnh" cho app: thứ tự log lạ, RAM tăng vô cớ, stack overflow — đều có lời giải từ đây.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng thí nghiệm" 6 ví dụ quan sát runtime bằng code. Đọc kèm file code để tự chạy và nhìn stack/heap bằng mắt.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Call Stack trace | Quan sát frame push/pop khi các hàm gọi lồng nhau | [📄 `06-...trace.js`](examples/06-vi-du-1-call-stack-trace.js) |
| 2 | Stack overflow demonstration | Đệ quy sâu làm stack tràn — lỗi RangeError | [📄 `07-...demonstration.js`](examples/07-vi-du-2-stack-overflow-demonstration.js) |
| 3 | Heap allocation | Object/array sống trên heap — gán chỉ copy reference | [📄 `08-...allocation.js`](examples/08-vi-du-3-heap-allocation.js) |
| 4 | Garbage Collection demo | Closure của setTimeout giữ data — ví dụ memory leak | [📄 `09-...demo.js`](examples/09-vi-du-4-garbage-collection-demo.js) |
| 5 | Event Loop trong action | Sync → microtask → macrotask: thứ tự log A→D→C→B | [📄 `10-...action.js`](examples/10-vi-du-5-event-loop-trong-action.js) |
| 6 | Memory usage monitoring | Đọc heap size bằng `performance.memory` (Chrome/Node) | [📄 `11-...monitoring.js`](examples/11-vi-du-6-memory-usage-monitoring.js) |

## 🔬 So sánh với alternatives

| Runtime | Environment | Đặc điểm |
|---------|-------------|----------|
| **V8 (Chrome/Node)** | Browser + Node | Fast JIT, Chrome DevTools |
| **SpiderMonkey (Firefox)** | Firefox | Mozilla engine, similar architecture |
| **JavaScriptCore (Safari)** | Safari/Safari extensions | Apple engine, WebKit |
| **Rhino (Java)** | Java environment | Pure JS interpreter |

> **Cách đọc bảng này:** mỗi dòng là một engine JS, cột Đặc điểm cho biết "cá tính" riêng. Kiến thức trong bài áp dụng chung cho cả 4 — chỉ khác tên engine, bản chất giống nhau.

## 📊 Performance & Best Practices

Mục này nói về thói quen code tốt để không "ngộp thở" runtime. Đọc để có checklist phòng bệnh.

- **Giảm stack depth** — dùng iterative thay recursive khi có thể.
- **Clear timers** — `clearTimeout`/`clearInterval` khi component unmount.
- **Remove event listeners** — tránh memory leak từ dangling references.
- **Use WeakMap/WeakSet** — cho cache không giữ reference mạnh.
- **Profile memory** — DevTools Memory tab, Heap snapshot.
- **Avoid global variables** — tăng GC pressure.
- **Reuse objects** — tránh thường xuyên allocation/deallocation.

> **Tóm gọn 1 câu:** Care cho runtime như chăm sức khỏe: giảm stack depth, clear timer, bỏ listener, tránh biến global — bốn "vitamin" hàng ngày.

## 🔗 Liên kết chéo

- **Xem thêm:** `12_asynchronous-javascript/01_event-loop/02_event-loop` — event loop chi tiết
- **Xem thêm:** `17_memory-management/01_memory-lifecycle-gc/01_garbage-collection` — GC algorithms
- **Xem thêm:** `17_memory-management/01_memory-lifecycle-gc/02_memory-leaks` — leak patterns
- **Xem thêm:** `10_this-keyword/README` — this binding trong execution context
- **Xem thêm:** `09_functions/02_scope-closure-strict-mode/03_closure` — closure memory behavior
