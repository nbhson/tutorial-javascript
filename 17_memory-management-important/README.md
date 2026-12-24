# Quản lý bộ nhớ và hiệu năng — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này cho bạn bức tranh tổng quan về cách JavaScript quản lý bộ nhớ — đọc để hiểu vì sao bạn không phải "dọn rác" tay như C/C++, nhưng vẫn có thể tự gây rò rỉ bộ nhớ mà không hay biết.

Vậy bộ nhớ trong JavaScript được quản lý thế nào? Tin vui: **tự động**, nhờ cơ chế **Garbage Collection (GC)**. Hãy hình dung GC như đội vệ sinh hầm chung cư: bạn tạo biến, object, hàm — đồ đạc được khiêng lên kho (heap); khi thứ gì đó không còn ai dùng nữa, đội vệ sinh tự động khiêng đi bằng thuật toán **Mark & Sweep**. Tuy nhiên, developer vẫn có thể vô tình tạo **memory leak** nếu cứ giữ tham chiếu không cần thiết — như khóa cái thùng rác lại, đội vệ sinh muốn dọn cũng không dọn được.

Các mảng kiến thức trọng tâm:

### Stack vs Heap
Bộ nhớ chia làm hai "khu vực" — đọc mục này để biết cái gì nằm ở đâu và vì sao điều đó quan trọng:

- **Stack**: lưu giá trị nguyên thủy (number, string, boolean, null, undefined, symbol, bigint) và **tham chiếu** (reference) đến object. Kích thước cố định, truy cập nhanh. Hãy ví von như đống tài liệu đặt ngay trên bàn làm việc — lấy ra cực nhanh, nhưng diện tích có hạn.
- **Heap**: lưu object, array, function. Cấp phát động, kích thước thay đổi, được GC quản lý. Giống kho lớn phía sau: chở được nhiều đồ, nhưng muốn lấy thì phải tra "địa chỉ kệ". Biến chứa object chỉ giữ "địa chỉ" trỏ vào heap, không phải bản sao dữ liệu.

> 📄 **Code ví dụ:** [`examples/01-stack-vs-heap.js`](examples/01-stack-vs-heap.js)

### Vòng đời bộ nhớ
Mọi chương trình đều trải qua 3 bước — giống mượn sách ở thư viện: mượn, đọc, trả:
1. **Allocate (cấp phát)**: biến, object, hàm được cấp vùng nhớ khi khai báo/tạo.
2. **Use (sử dụng)**: đọc, ghi, truy cập dữ liệu.
3. **Release (giải phóng)**: trả vùng nhớ về hệ thống khi không dùng nữa — do GC làm.

### GC — Mark & Sweep
Đọc mục này để hiểu "đội vệ sinh" làm việc theo quy trình nào. Engine xuất phát từ các **root** (biến toàn cục, call stack, DOM hiển thị, module exports...) rồi **đánh dấu (mark)** mọi object reachable — giống nhân viên kiểm kê đi từng kệ, dán nhãn "còn dùng" lên đồ có người nhận. Phần không reachable bị **quét sạch (sweep)**. Khác với reference counting (đếm tham chiếu — bó tay với circular reference), mark & sweep loại bỏ cả vòng tròn tham chiếu.

### V8 Engine Pipeline
Đọc mục này để hiểu engine "sơ chế" code của bạn ra sao trước khi CPU chạy. V8 (Chrome/Node) chạy theo pipeline: **Parser → Ignition (bytecode) → TurboFan (JIT machine code)** — như dây chuyền chế biến: nguyên liệu thô → sơ chế → tinh chế. Với **hidden class** (class ẩn) và **inline caching** — truy cập property gần ngang ngôn ngữ tĩnh.

### Metaprogramming
`Proxy` và `Reflect` cho phép can thiệp hành vi object (validation, log, computed property, reactivity...) — như gắn camera và người gác cổng trước cửa object, ai vào ra đều bị ghi nhận — kỹ thuật nâng cao thường đi kèm các bài toán về hiệu năng/động.

Cấu trúc thư mục:
- `01_memory-lifecycle-gc/` — vòng đời bộ nhớ, GC, các loại memory leak.
- `03_v8-engine/` — cách V8 thực thi tối ưu JavaScript.
- `04_meta-programming/` — Proxy / Reflect.

> **Tóm gọn 1 câu:** JavaScript tự dọn bộ nhớ bằng GC, nhưng bạn vẫn phải "không khóa thùng rác" — tức là đừng giữ tham chiếu thừa.

## ✅ Điểm mạnh

1. **Hiểu vòng đời bộ nhớ** giúp viết code không rò rỉ, ổn định khi chạy lâu — biết khi nào phải cắt tham chiếu.
2. **Nắm GC (Mark & Sweep)** tự tin dùng closure, listener, cache — biết khi nào dữ liệu được giải phóng thực sự.
3. **Hiểu V8 + hidden class/inline cache** giúp viết code "thân thiện JIT", tránh deopt hay tạo shape object rời rạc.
4. **WeakMap/WeakSet** cho cache an toàn — mục GC thu hồi tự do khi key hết reference.
5. **Proxy/Reflect** mở ra reactivity, validation, logging mà không sửa code gốc — kỹ năng framework-level.
6. **DevTools Memory** cho phép chụp heap snapshot, so sánh trước/sau để tìm leak chính xác.
7. **Performance.memory API** (Chrome) cho monitor heap usage real-time — useful cho debugging.
8. **Node `--expose-gc`** cho phép ép GC thủ công trong test environment.

## ⚠️ Bẫy thường gặp & Hạn chế

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Không có API JS thống nhất để ép GC** | Không cách chuẩn nào ép GC — chỉ đoán qua snapshot, `performance.memory`, `--expose-gc` | Đo bằng heap snapshot thay vì ép GC; `--expose-gc` chỉ dùng trong test |
| 2 | **Chỉ dùng `performance.memory` được trên Chrome/Chromium** | API không tiêu chuẩn — Firefox/Safari không có, code phụ thuộc sẽ break | Feature-detect trước khi dùng; fallback `v8.getHeapStatistics()` khi ở Node |
| 3 | **`used ≤ total ≤ limit`** | `usedJSHeapSize` giảm chậm (GC trễ đến idle), `totalJSHeapSize` giữ capacity | Đừng suy ra leak từ một số đo; so sánh snapshot trước/sau action |
| 4 | **Proxy làm úp mở hành vi** | Gỡ lỗi khó; hidden class mất ổn định (deopt) khi thêm/xóa property không nhất quán | Giữ handler mỏng; giữ shape object nhất quán khi dùng proxy |
| 5 | **GC không chạy ngay** | Memory giảm sau vài giây, hoặc phải chờ heap snapshot mới thấy rõ | Đừng đoán timing GC; chụp heap snapshot before/after để đo |
| 6 | **Circular reference không phải lúc nào cũng leak** | Mark & sweep xử lý được circular — chỉ leak khi còn đường từ root | Đừng lo circular ref; kiểm tra còn đường tham chiếu từ root không |

## 💡 Khi nào dùng — Tình huống thực tế

1. **Kiểm tra/sửa memory leak** trong SPA chạy lâu — danh sách không lọc, tab chuyển qua lại, toast accumulate.
2. **Tối ưu render/reflow** cho ứng dụng lớn — giảm tần suất can thiệp trực tiếp vào DOM.
3. **Viết thư viện/framework** cần kiểm soát bộ nhớ, cache, hoặc phản ứng với dữ liệu (reactivity).
4. **Xử lý dữ liệu lớn** (stream, bảng dài) — tránh giữ toàn bộ trong bộ nhớ, dùng WeakMap thay Map.
5. **Metaprogramming**: proxy-validate input, biến object thành reactive, tạo "computed property".
6. **Benchmark performance** — đo hidden class impact, inline cache hit rate qua `--trace-opt`.
7. **Debug detached DOM** — node bị gỡ khỏi trang nhưng JS vẫn giữ reference → tìm qua heap snapshot.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Leak qua global variable (quên let/const) | Quên `let/const` — biến global sống mãi, GC không dọn | [📄 `02-...quen.js`](examples/02-vi-du-1-leak-qua-global-variable-quen.js) |
| 2 | GC dọn được circular reference | Vòng a↔b — Mark & Sweep thu hồi cả hai khi hết ref từ root | [📄 `03-...reference.js`](examples/03-vi-du-2-gc-don-uoc-circular-reference.js) |
| 3 | WeakMap — cache an toàn | Key yếu trong WeakMap — entry tự GC khi key hết reference | [📄 `04-...an-toan.js`](examples/04-vi-du-3-weakmap-cache-an-toan.js) |
| 4 | Event listener leak | Quên `removeEventListener` khi unmount — closure giữ mãi | [📄 `05-...leak.js`](examples/05-vi-du-4-event-listener-leak.js) |
| 5 | Closure giữ data lớn | Closure giữ mảng lớn — fix bằng null khi không cần | [📄 `06-...lon.js`](examples/06-vi-du-5-closure-giu-data-lon.js) |
| 6 | Timer leak | Quên `clearInterval` — callback chạy mãi sau unmount | [📄 `07-...leak.js`](examples/07-vi-du-6-timer-leak.js) |
| 7 | Hidden class pattern (V8 optimization) | Cùng shape → tái sử dụng hidden class; sai thứ tự → deopt | [📄 `08-...optimization.js`](examples/08-vi-du-7-hidden-class-pattern-v8-optimization.js) |
| 8 | Proxy reactivity cơ bản | Trap `set` bắt mọi thay đổi — tự cập nhật UI | [📄 `09-...ban.js`](examples/09-vi-du-8-proxy-reactivity-co-ban.js) |

## 🔬 So sánh với alternatives

Mục này xếp các chiến lược quản lý bộ nhớ cạnh nhau — đọc để chọn hướng phù hợp với bài toán của bạn.

| Cách tiếp cận | Ưu điểm | Nhược điểm | Khi nào chọn |
|---|---|---|---|
| **Thuần JS GC** | Không cần config, tự động | Khó kiểm soát exact timing | App thông thường |
| **WeakMap cache** | Auto GC khi key hết ref | Chỉ accept object key | Cache theo object |
| **Manual null** | Kiểm soát được | Dễ quên, buggy | Tài nguyên lớn, lifecycle rõ |
| **Objec pool** | Tái sử dụng, giảm allocate | Phức tạp, phải quản lý | Performance-critical path |
| **Disposable pattern** | Rõ ràng, testable | Boilerplate thêm | Framework, library |

> **Cách đọc bảng này:** mỗi dòng là một cách tiếp cận, đọc từ trái sang phải theo trật tự "ưu → nhược → hoàn cảnh phù hợp"; chốt chọn bằng cột "Khi nào chọn" — khớp hoàn cảnh của bạn là chọn được.

## 📊 Performance & Best Practices

Mục này gom các nguyên tắc "vàng" khi làm việc với bộ nhớ — đọc để có checklist trước khi tối ưu.

- **Đo trước khi sửa**: luôn có baseline từ heap snapshot hoặc `performance.memory` trước khi optimize.
- **Avoid allocations in hot loops**: tạo object mới trong vòng lặp dày → GC pressure → jank.
- **Use typed arrays** cho số: `Int32Array` nhanh hơn `Array<number>` và ít GC pressure hơn.
- **Dispose pattern**: component unmount → clear all timers, remove all listeners, null all refs.
- **WeakMap over Map for caches**: khi key là object và muốn GC tự dọn.
- **Batch DOM mutations**: dùng `DocumentFragment` hoặc `innerHTML` batch thay vì append từng node.
- **Monitor trong dev**: DevTools Memory tab — take snapshot trước/sau action, so sánh retained size.
- **Production tip**: `performance.getEntriesByType('memory')` đọc heap stats trên Chrome.

> **Tóm gọn 1 câu:** Đo trước, sửa sau — cắt tham chiếu thừa đúng lúc là 80% công cuộc chống leak.

## 🔗 Liên kết chéo

- Xem thêm: `17_memory-management/01_memory-lifecycle-gc/` — chi tiết GC và vòng đời bộ nhớ.
- Xem thêm: `17_memory-management/01_memory-lifecycle-gc/01_garbage-collection/` — demo GC đầy đủ.
- Xem thêm: `17_memory-management/01_memory-lifecycle-gc/02_memory-leaks/` — 4 pattern leak kinh điển.
- Xem thêm: `17_memory-management/03_v8-engine/` — hidden class, inline cache, JIT pipeline.
- Xem thêm: `17_memory-management/04_meta-programming/` — Proxy/Reflect cho reactivity.
- Xem thêm: `19_browser-devtools/01_devtools-memory/` — thực hành heap snapshot tìm leak.
- Xem thêm: `18_dom-apis/` — detached DOM nodes và memory leak trong SPA.
