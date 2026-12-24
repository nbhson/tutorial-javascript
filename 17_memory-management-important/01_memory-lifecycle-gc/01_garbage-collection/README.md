# Garbage Collection (GC) — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này giải thích GC là gì và "ai là người dọn rác" trong JavaScript — đọc để hiểu cơ chế Mark & Sweep trước khi đi vào các demo.

**Garbage Collection (GC)** là quá trình tự động tìm và **xóa các object không còn được dùng nữa** trong bộ nhớ của JavaScript. Hãy hình dung bạn tổ chức một bữa tiệc: món đồ nào còn khách chạm tới thì giữ, món nào hết ai ngó ngàng thì dọn đi. Khi bạn tạo biến, object, function, chúng được lưu vào heap; nếu không có cơ chế dọn dẹp, bộ nhớ sẽ đầy và dẫn tới lỗi **"Out of Memory" (OOM)**.

GC trong JavaScript hiện đại dựa trên thuật toán **Mark and Sweep**, gồm hai pha — như hai lượt đi của một nhân viên kiểm kê:

### Pha 1: Mark (Đánh dấu)
Engine bắt đầu từ các **root** — những đối tượng chắc chắn đang sống:
- Biến toàn cục (`window.*`, `global.*`)
- Các frame trên call stack (biến cục bộ đang active)
- DOM nodes đang hiển thị trên trang
- Module exports
- Worker global scope

Từ mỗi root, engine **duyệt đệ quy** theo mọi tham chiếu, đánh dấu mọi object **reachable** (có đường đi từ root tới).

### Pha 2: Sweep (Quét)
Sau khi mark phase hoàn tất, engine quét toàn bộ heap. Mọi object **không được đánh dấu** (unreachable) bị **giải phóng** — bộ nhớ được trả lại cho hệ thống, sẵn sàng cấp phát mới.

### Reachability — chìa khóa của GC
Mục này nói về quy tắc sống còn của GC — hiểu được quy tắc này, bạn hiểu được vì sao có lúc dọn được, có lúc không. GC quyết định theo **reachability** (có đường từ root tới hay không), **không** phải theo bạn có gán `= null` hay không. Ví von: GC không đòi bạn phải "tắt đèn" bằng tay — nó chỉ kiểm tra xem còn dây dẫn nối về nguồn nào không; đứt dây là tự tắt. Đối tượng trong một `{}` kết thúc, không return, không gắn global/DOM/closure → tự mất reachability → bị GC thu hồi mà không cần null.

> 📄 **Code ví dụ:** [`examples/01-reachability-chia-khoa-cua-gc.js`](examples/01-reachability-chia-khoa-cua-gc.js)

### Tại sao không dùng Reference Counting?
Reference counting đếm số người trỏ đến object; về 0 thì xóa. Nhưng **circular reference** làm nó thất bại:
> 📄 **Code ví dụ:** [`examples/02-tai-sao-khong-dung-reference-counting.js`](examples/02-tai-sao-khong-dung-reference-counting.js)
Mark & Sweep khắc phục bằng cách check **đường đi từ root**, không đếm số ref.

Thư mục này là **demo hoàn chỉnh** gồm `index.html` (giao diện theo dõi memory trực quan), `garbage-collection-examples.js` (code ví dụ), và `HOW_TO_USE.md` (hướng dẫn chạy).

> **Tóm gọn 1 câu:** GC dùng Mark & Sweep để dọn mọi object "không có đường từ root tới" — hiểu reachability là hiểu được 90% về GC.

## 📐 Cấu trúc / Cú pháp

Mục này hướng dẫn cách quan sát GC đang làm việc qua DevTools và API — đọc để biết "soi" rác được dọn ở đâu.

### Theo dõi GC qua `performance.memory` (Chrome)
> 📄 **Code ví dụ:** [`examples/03-theo-doi-gc-qua-performance-memory-chrome.js`](examples/03-theo-doi-gc-qua-performance-memory-chrome.js)

### Force GC trong Node.js
> 📄 **Code ví dụ:** [`examples/04-force-gc-trong-node-js.sh`](examples/04-force-gc-trong-node-js.sh)
> 📄 **Code ví dụ:** [`examples/05-force-gc-trong-node-js.js`](examples/05-force-gc-trong-node-js.js)

### DevTools — Heap Snapshot
1. **Memory tab** → **Take heap snapshot**.
2. Chọn filter: **Summary** (theo constructor), **Constructor** (theo type), **Comparison** (so 2 snapshot).
3. **Retainers column** — xem object bị giữ bởi ai (đường từ root).
4. **Detached DOM** filter — tìm node đã gỡ khỏi DOM nhưng JS vẫn giữ ref.

> **Cách đọc bảng này:** (dành cho chuỗi bước) — đi theo thứ tự 1 → 4; bước 2 chọn "ống kính" nhìn, bước 3–4 là hai cặp mắt chuyên dùng để truy thủ phạm leak.

### WeakReference — ES2021
> 📄 **Code ví dụ:** [`examples/06-weakreference-es2021.js`](examples/06-weakreference-es2021.js)

## ✅ Điểm mạnh

1. **Giảm hẳn lớp người-quản-lý-bộ-nhớ** so với C/C++ — ít lỗi use-after-free, double-free, segfault.
2. **Mark & Sweep xử lý được circular reference** — vốn là tử huyệt của reference counting.
3. **Có thể giám sát** qua `performance.memory` (Chrome) và `v8.getHeapStatistics()` (Node).
4. **Hỗ trợ WeakMap / WeakSet / WeakRef** — "tham chiếu yếu" để GC thoải mái thu hồi khi cần.
5. **Compacting/Generational GC** (Minor young / Major old generation) giúp dọn nhanh với object tuổi thọ ngắn.
6. **Predictable deallocation** — biết được object nào reachable/unreachable qua retainer path.
7. **Zero-config** — không cần gọi free(), delete — engine lo hết.

## ⚠️ Bẫy thường gặp & Hạn chế

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **GC tự động, không thể điều khiển trực tiếp** | Không gọi GC được trực tiếp — `gc()` chỉ chạy với cờ `--expose-gc`, không có API chuẩn | Thay vì ép GC, viết code ít sinh rác; dùng DevTools khi cần quan sát |
| 2 | **Trễ và không tức thời** | Memory không giảm ngay khi cắt reference — chờ vài giây hoặc đến heap snapshot | Đừng đoán timing GC; đo bằng heap snapshot hoặc `performance.memory` |
| 3 | **`performance.memory` không tiêu chuẩn** | Chỉ Chrome có API này — code phụ thuộc break trên Firefox/Safari | Feature-detect trước khi dùng; fallback `v8.getHeapStatistics()` khi ở Node |
| 4 | **Chính GC cũng tốn CPU** | Tạo nhiều rác object trong loop gây GC pause — giật UI | Giảm cấp phát object trong hot path; dùng typed array hoặc object pooling |
| 5 | **Detached DOM leak** | Node đã `remove()` khỏi DOM nhưng JS còn giữ reference — GC không dọn | Cắt hết reference (listener, closure, cache) khi gỡ node khỏi DOM |
| 6 | **Closure capture** | Hàm inner giữ biến scope cha — biến không bị GC dù function scope đã kết thúc | Không closure giữ dữ liệu lớn không cần; giải phóng reference khi dùng xong |

## 💡 Khi nào dùng — Tình huống thực tế

1. **Debug tăng RAM từ từ** trong SPA — kiểm tra xem object "xong việc" còn reachable hay không.
2. **Quyết định dùng WeakMap** cho cache tạm (cache theo key object) thay vì Map — cho GC thoải mái thu hồi.
3. **Tối ưu vòng lặp lớn** — giảm cấp phát object lặp đi lặp lại, dùng typed array thay Array.
4. **Quan sát used ≤ total ≤ limit** để biết heap đang áp lực ra sao — nếu used gần limit, nguy cơ OOM.
5. **Trước khi "gán null" để cleanup** — xác định xem thực sự cần cắt tham chiếu hay scope đã tự mất.
6. **So sánh heap snapshot trước/sau action** — tìm object tăng bất thường → xác định leak source.
7. **Profile allocation rate** — dùng "Allocation instrumentation on timeline" để thấy hàm nào tạo nhiều object nhất.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Basic reference — hiểu reachability | Hai tham chiếu cùng object — chỉ GC khi cả hai cắt | [📄 `07-...reachability.js`](examples/07-vi-du-1-basic-reference-hieu-reachability.js) |
| 2 | Circular reference — Mark & Sweep xử lý được | Vòng a↔b — Mark & Sweep thu hồi, reference counting thì không | [📄 `08-...xu.js`](examples/08-vi-du-2-circular-reference-mark-sweep-xu.js) |
| 3 | Scope tự cleanup (không cần null) | Biến cục bộ tự unreachable khi hàm return — không cần gán null | [📄 `09-...can.js`](examples/09-vi-du-3-scope-tu-cleanup-khong-can.js) |
| 4 | WeakMap — cache tự GC | Cache theo DOM element — entry tự GC khi element gone | [📄 `10-...gc.js`](examples/10-vi-du-4-weakmap-cache-tu-gc.js) |
| 5 | Leak qua closure — hiểu cơ chế | Closure giữ buffer 10MB — handler sống là buffer sống | [📄 `11-...co.js`](examples/11-vi-du-5-leak-qua-closure-hieu-co.js) |
| 6 | Object pooling — giảm GC pressure | Tái sử dụng object qua pool thay vì alloc liên tục | [📄 `12-...pressure.js`](examples/12-vi-du-6-object-pooling-giam-gc-pressure.js) |
| 7 | Monitor heap trong loop | Đo heap trước/sau vòng lặp cấp phát lớn bằng `performance.memory` | [📄 `13-...loop.js`](examples/13-vi-du-7-monitor-heap-trong-loop.js) |
| 8 | Detached DOM detection | Tạo node detached rồi giữ reference — phát hiện qua heap snapshot | [📄 `14-...detection.js`](examples/14-vi-du-8-detached-dom-detection.js) |

## 🔬 So sánh với alternatives

| Thuật toán | Cơ chế | Circular ref | Engine hiện đại |
|---|---|---|---|
| **Mark & Sweep** | Root → mark reachable → sweep unreachable | ✅ Xử lý được | ✅ V8, JSC, SpiderMonkey |
| **Reference Counting** | Count refs → free when 0 | ❌ Thất bại | ❌ (chỉ dùng làm phần phụ) |
| **Mark & Compact** | Mark + sweep + copy về đầu heap | ✅ | ✅ V8 (generational) |
| **Tracing GC** | Duyệt graph từ root | ✅ | Tất cả engine hiện đại |

> **Cách đọc bảng này:** mỗi dòng là một thuật toán GC; cột "Circular ref" là vòng loại trực tiếp — thuật toán nào không dấu ✅ ở đây là bị loại khỏi engine hiện đại.

## 📊 Performance & Best Practices

Mục này là bộ quy tắc "sống hòa bình với GC" — đọc để giảm GC pressure ngay từ khâu viết code.

- **Giảm allocation rate**: tạo ít object mới trong hot path → giảm GC frequency → smoother UI.
- **Typed arrays thay Array**: `new Float64Array(1000)` nhanh hơn và ít GC pressure hơn `new Array(1000)`.
- **Batch operations**: gộp nhiều DOM changes thành một lần (DocumentFragment, template literal) → ít reflow + ít allocation.
- **WeakMap cho metadata**: attach data lên DOM element mà không gây leak — GC tự dọn khi element gone.
- **Avoid global variables**: global sống suốt app lifecycle — dễ thành leak source.
- **Profile định kỳ**: dùng DevTools Memory tab trong dev để phát hiện leak sớm.
- **GC pause awareness**: heap > 100MB → sweep lâu → potential freeze. Limit heap size khi không cần.
- **Test on target browser**: `performance.memory` chỉ Chrome — test memory behavior trên target audience browsers.

> **Tóm gọn 1 câu:** Giảm allocation trong hot path là cách rẻ nhất để GC "được nghỉ ngơi" — và app của bạn chạy mượt hơn.

## 🔗 Liên kết chéo

- Xem thêm: `17_memory-management/01_memory-lifecycle-gc/` — vòng đời bộ nhớ tổng quan.
- Xem thêm: `17_memory-management/01_memory-lifecycle-gc/02_memory-leaks/` — 4 pattern leak chi tiết.
- Xem thêm: `17_memory-management/03_v8-engine/` — V8 pipeline, hidden class, inline cache.
- Xem thêm: `17_memory-management/04_meta-programming/` — Proxy cho reactivity.
- Xem thêm: `19_browser-devtools/01_devtools-memory/` — thực hành heap snapshot tìm leak.
- Xem thêm: `garbage-collection-examples.js` — code demo đầy đủ chạy trong browser/Node.
- Xem thêm: `HOW_TO_USE.md` — hướng dẫn chạy demo.
