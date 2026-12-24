# Vòng đời bộ nhớ và Garbage Collection — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này giải thích vòng đời bộ nhớ từ lúc cấp phát đến lúc giải phóng, cùng hai thuật toán GC — đọc để hiểu vì sao JS "tự dọn rác" và dọn theo nguyên tắc nào.

Mọi chương trình máy tính đều trải qua vòng đời bộ nhớ ba bước cơ bản — như chu trình mượn-sử-dụng-trả đồ ở thư viện:

1. **Allocate (cấp phát)**: biến, object, hàm được cấp vùng nhớ khi khai báo hoặc tạo ra. Trong JavaScript, primitive values (number, string, boolean, null, undefined, symbol, bigint) được cấp trên **stack** — kích thước cố định, truy cập nhanh. Object, array, function được cấp trên **heap** — kích thước động, được quản lý bởi GC.

2. **Use (sử dụng)**: đọc, ghi, truy cập dữ liệu. Đây là giai đoạn code thực sự làm việc với dữ liệu.

3. **Release (giải phóng)**: trả vùng nhớ về hệ thống khi không còn dùng nữa. Trong JavaScript, bước này do **Garbage Collector (GC)** của engine tự động làm — bạn không gọi `free()` như trong C/C++.

Tuy GC tự động, developer vẫn có thể vô tình tạo **memory leak** bằng cách giữ tham chiếu không cần thiết — khiến GC không bao giờ thu hồi được bộ nhớ đó. Ví von: GC chỉ dọn được thứ "không ai giữ", nên hễ bạn còn nắm tay một món đồ thì dù món đó đã lỗi thời, nó vẫn nằm nguyên trong kho.

### Thuật toán GC: Mark & Sweep vs Reference Counting

Mục này đối chiếu hai thuật toán GC — đọc để hiểu vì sao engine hiện đại chọn Mark & Sweep và loại bỏ Reference Counting.

**Mark & Sweep** (thuật toán hiện đại, dùng bởi V8, SpiderMonkey, JavaScriptCore), hoạt động như một buổi kiểm kê kho:
1. **Mark phase**: bắt đầu từ các **root** (biến toàn cục, call stack, DOM đang hiển thị, module exports...), duyệt và **đánh dấu** mọi object reachable (có đường từ root tới).
2. **Sweep phase**: quét toàn bộ heap, **giải phóng** các object không được đánh dấu (unreachable).

Ưu điểm quyết định: **xử lý được circular reference**. ObjA trỏ ObjB, ObjB trỏ ObjA — cả hai đều unreachable từ root → GC thu hồi được cả hai.

**Reference Counting** (thuật toán cũ, không dùng làm chính trong engine hiện đại):
- Đếm số tham chiếu tới mỗi object; về 0 thì xóa.
- Thất bại với **circular reference**: obj1→obj2→obj1 không bao giờ về 0 → **leak vĩnh viễn**.

### Root là gì?
Root là các đối tượng mà GC luôn coi là "đang sống" — hãy ví von như những cây cột chính của ngôi nhà, mọi thứ trụ được vào cột thì còn tồn tại, rơi ra khỏi cột là sập:
- Biến toàn cục (`window`, `global`)
- Gọi stack frames đang active
- DOM nodes đang hiển thị trên trang
- Module exports
- Worker global scope

Thư mục này chia làm hai phần:
- `01_garbage-collection/` — demo đầy đủ: kịch bản tham chiếu, circular, các loại leak, WeakMap, object pooling, theo dõi `performance.memory`.
- `02_memory-leaks/` — các pattern rò rỉ bộ nhớ điển hình và cách sửa.

> **Tóm gọn 1 câu:** Bộ nhớ sống theo chu trình cấp phát → dùng → giải phóng, và GC Mark & Sweep dọn mọi thứ "không có đường từ root" — kể cả vòng tròn tham chiếu.

## 📐 Cấu trúc / Cú pháp

Mục này tổng hợp các công cụ theo dõi và kiểm soát bộ nhớ — đọc để biết dùng gì để "soi" GC đang làm việc.

### Theo dõi bộ nhớ qua API

> 📄 **Code ví dụ:** [`examples/01-theo-doi-bo-nho-qua-api.js`](examples/01-theo-doi-bo-nho-qua-api.js)

### Node.js heap statistics
> 📄 **Code ví dụ:** [`examples/02-node-js-heap-statistics.js`](examples/02-node-js-heap-statistics.js)

### Force GC (Node.js với flag)
> 📄 **Code ví dụ:** [`examples/03-force-gc-node-js-voi-flag.sh`](examples/03-force-gc-node-js-voi-flag.sh)
> 📄 **Code ví dụ:** [`examples/04-force-gc-node-js-voi-flag.js`](examples/04-force-gc-node-js-voi-flag.js)

### DevTools Memory Tab
1. Mở DevTools → **Memory** tab.
2. Chọn **Heap snapshot** → **Take snapshot**.
3. Thực hiện action (click, scroll, thêm element...).
4. Chụp snapshot lần 2 → so sánh **Summary** hoặc **Comparison**.
5. Tìm **Detached DOM** nodes — node đã gỡ khỏi trang nhưng JS vẫn giữ ref.

> **Cách đọc bảng này:** (dành cho chuỗi bước) — làm đúng thứ tự 1 → 5, snapshot lần 2 đóng vai trò "ảnh chụp sau" để đối chiếu với "ảnh chụp trước" ở bước 2.

## ✅ Điểm mạnh

1. **Tự động**: không cần quản lý bộ nhớ tay, giảm lỗi use-after-free / double-free — lỗi phổ biến trong C/C++.
2. **Hiểu vòng đời** = biết khi nào cắt tham chiếu để GC dọn được — tránh leak mà không cần tool phức tạp.
3. **Mark & Sweep mạnh mẽ**: vượt qua giới hạn circular reference của reference counting — thu hồi được cả vòng tròn tham chiếu.
4. **WeakMap / WeakRef** cho phép đánh dấu "tham chiếu yếu" — GC thoải mái thu hồi khi không còn key mạnh.
5. **Quan sát được** bằng `performance.memory` (Chrome) hoặc `v8.getHeapStatistics()` (Node).
6. **DevTools Heap Snapshot** cho biết chính xác object nào bị giữ và bởi ai (retainer path).
7. **Allocation timeline** cho thấy object được tạo khi nào, bởi hàm nào — debug leak chính xác.

## ⚠️ Lưu ý / Hạn chế

1. GC **không chạy ngay lập tức** khi bạn "không dùng nữa" — nó đợi lúc engine rảnh (idle). `usedJSHeapSize` có thể giảm chậm.
2. **Không có lệnh ép GC chuẩn** trong JS — `gc()` chỉ có trong DevTools Console hoặc Node `--expose-gc`.
3. `performance.memory` là API không tiêu chuẩn, **chỉ đáng tin trên Chrome/Chromium** — Firefox/Safari không support.
4. Reference counting là bài học lịch sử — engine hiện đại không dùng nó làm thuật toán chính, nhưng khái niệm vẫn hữu ích để hiểu "leak do 2-side tham chiếu".
5. GC tự nó **tốn CPU** — cấp phát rác nhiều (allocation spawn trong loop) gây giật màn hình → cần hạn chế tạo object thừa.
6. Heap snapshot **kích hoạt GC** — `usedJSHeapSize` có thể giảm đột ngột sau khi chụp, đừng ngạc nhiên.

## 💡 Khi nào dùng — Tình huống thực tế

1. **Kiểm tra ứng dụng chạy lâu bị tăng RAM dần** — áp dụng vòng đời nhớ để tìm nơi giữ tham chiếu thừa.
2. **Dọn cache bằng WeakMap** thay vì Map để không biến cache thành leak — key tự động bị thu hồi.
3. **Quyết định null / removeEventListener / clear interval** khi component unmount trong SPA.
4. **Viết hệ thống stream / cấp phát tạm** với khối lượng lớn — biết rõ lúc nào memory được trả lại.
5. **Profile** bằng DevTools Memory / Node `--expose-gc` trước khi tối ưu — có baseline để so sánh.
6. **Detect detached DOM** — node bị `remove()` nhưng JS vẫn giữ ref → tìm qua "Detached" filter trong snapshot.
7. **Object pooling** cho game/simulator — tái sử dụng object thay vì alloc/free liên tục.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Basic reference — hiểu reachability | Hai tham chiếu cùng object — GC chỉ dọn khi hết cả hai | [📄 `05-...reachability.js`](examples/05-vi-du-1-basic-reference-hieu-reachability.js) |
| 2 | Circular reference — Mark & Sweep xử lý được | Vòng tham chiếu obj1↔obj2 — Mark & Sweep thu hồi được | [📄 `06-...xu.js`](examples/06-vi-du-2-circular-reference-mark-sweep-xu.js) |
| 3 | WeakMap — cache an toàn với GC | Cache theo element — entry tự GC khi key hết reference | [📄 `07-...voi.js`](examples/07-vi-du-3-weakmap-cache-an-toan-voi.js) |
| 4 | Monitor heap over time | Đo `performance.memory` trước/sau action để so sánh | [📄 `08-...time.js`](examples/08-vi-du-4-monitor-heap-over-time.js) |
| 5 | Object pooling pattern | Pool class — acquire/release tái sử dụng object | [📄 `09-...pattern.js`](examples/09-vi-du-5-object-pooling-pattern.js) |
| 6 | Leak qua closure — hiểu scope chain | Closure giữ buffer 10MB — hiểu scope chain để sửa | [📄 `10-...scope.js`](examples/10-vi-du-6-leak-qua-closure-hieu-scope.js) |
| 7 | Detached DOM node leak | Node detached nhưng JS giữ reference — GC không dọn | [📄 `11-...leak.js`](examples/11-vi-du-7-detached-dom-node-leak.js) |

## 🔬 So sánh với alternatives

| Phương pháp | Ưu điểm | Nhược điểm | Phù hợp khi |
|---|---|---|---|
| **Mark & Sweep (mặc định)** | Xử lý circular ref, tự động | Không control được timing | Hầu hết case |
| **Reference Counting (cũ)** | Đơn giản, immediate free | Circular ref leak | Không nên dùng |
| **WeakMap cache** | Auto-free khi key gone | Chỉ object key | Cache theo DOM node |
| **Manual null** | Kiểm soát được | Dễ quên, khó maintain | Resource lớn, lifecycle rõ |
| **Object pooling** | Giảm GC pressure | Phức tạp, phải quản lý | Game, high-frequency alloc |

> **Cách đọc bảng này:** mỗi dòng là một phương pháp quản lý bộ nhớ, đọc cột "Phù hợp khi" trước để lọc nhanh — còn hai cột giữa là lý do cân nhắc trước khi chọn.

## 📊 Performance & Best Practices

Mục này là checklist phòng leak — đọc để nắm thói quen viết code "thân thiện với GC".

- **Đo baseline trước**: chụp heap snapshot ở trạng thái clean, so sánh sau action.
- **Avoid large allocations in loops**: tạo `new Array()` trong loop → GC pressure → jank.
- **Null khi không cần**: `element = null`, `timerId = null` sau khi dùng xong.
- **Use `const` thay `let`**: `const` không thể reassign → engineer nhớ rõ hơn khi nào cắt ref.
- **Monitor trong dev**: Chrome DevTools → Memory → Allocation instrumentation on timeline.
- **Node production**: `--expose-gc` chỉ dùng trong test, không production.
- **`performance.memory` chỉ Chrome**: không dùng cho cross-browser monitoring.
- **GC pause**: heap lớn → sweep lâu → UI freeze. Tránh heap quá 100MB không cần thiết.

> **Tóm gọn 1 câu:** GC là "người dọn nhà tự động" nhưng làm việc theo nguyên tắc reachability — cắt đường dẫn tới đồ thừa đúng lúc là bạn đã làm hết phần việc của mình.

## 🔗 Liên kết chéo

- Xem thêm: `17_memory-management/01_memory-lifecycle-gc/01_garbage-collection/` — demo GC đầy đủ.
- Xem thêm: `17_memory-management/01_memory-lifecycle-gc/02_memory-leaks/` — 4 pattern leak kinh điển.
- Xem thêm: `17_memory-management/03_v8-engine/` — hidden class, inline cache, V8 pipeline.
- Xem thêm: `17_memory-management/04_meta-programming/` — Proxy/Reflect cho reactivity.
- Xem thêm: `19_browser-devtools/01_devtools-memory/` — thực hành heap snapshot tìm leak.
- Xem thêm: `18_dom-apis/02_dom-advanced/01_manipulation/` — DOM manipulation và memory implications.
