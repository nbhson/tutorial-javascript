# Virtual DOM — Cập Nhật DOM Tối Thiểu — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này giải thích Virtual DOM là gì và vì sao framework cần nó. Đọc nó để hiểu bước đệm giữa state và DOM thật — nền tảng của React/Vue.

Thao tác DOM thủ công rất lộn xộn: khó theo dõi trạng thái trước/sau, và cập nhật toàn bộ DOM mỗi lần state đổi khiến ứng dụng chậm. **Virtual DOM** giải quyết bằng cách: bạn **mô tả lại toàn bộ giao diện** mỗi khi state thay đổi (viết code như đang "tạo lại cả DOM"), nhưng thay vì đụng DOM thật, bạn chỉ tạo một **cây ảo (VTree / VNode)** trong bộ nhớ. Ví von: trước khi sắp lại cả căn phòng, bạn **vẽ sơ đồ trên giấy** cho đến khi ưng ý — rồi mới dịch đúng những món cần dời sang phòng thật. Một lớp trung gian (thư viện `virtual-dom`, hay chính React) sẽ:

1. **Tạo Virtual DOM mới** từ state hiện tại.
2. **Diff** cây mới với cây cũ → tìm **những phần khác biệt** (patch list).
3. **Patch**: chỉ cập nhật đúng các phần đổi lên **DOM thực tế** — giảm tối đa thao tác trực tiếp và render lại toàn trang.

> **Tóm gọn 1 câu:** Virtual DOM là "bản nháp trên giấy" của giao diện: vẽ lại cả UI mỗi khi state đổi, rồi chỉ mang đúng phần khác biệt ra đụng vào DOM thật.

### Thuật toán Diff — vì sao nhanh?

Mục này giải thích phép so sánh hai cây ảo làm sao chạy được nhanh — nhờ vài "quy ước đoán trước" thay vì so từng cặp node trên đời.

Thuật toán diff cây với độ phức tạp O(n³) về lý thuyết, nhưng React và các library dùng **heuristic O(n)**:
- **Chỉ so sánh cùng level** — không diff cross-level (element A không so với element B ở level khác).
- **Type different → replace whole subtree** — nếu tag khác nhau (div → span), replace toàn bộ.
- **Key-based list diff** — dùng `key` prop để identify individual items, tránh reorder diff lãng phí.
- **Same type, different props → update props only** — không recreate element.

Thư mục này có `example1/` — một **mini virtual-dom tự viết**:
- `helper.js`: `createVNode(tag, props, children)` tạo node ảo; `render(vNode, container)` giữ `container._vNode` để diff; `createElementFromVNode` chuyển VNode → DOM thật (nhận biết text/event bắt đầu với `on`); `diff(oldVNode, newVNode)` so sánh text con và sinh patch `SET_PROP`; `patch/applyPatch` áp lên đúng node.
- `app.js`: state `{ counter }`, hàm `updateCounter()` tăng counter rồi `renderApp()` dựng lại VNode — nhờ diff, chỗ bị sửa chính là text của thẻ `<p>` counter.

## 📐 Cấu trúc / Cú pháp

Mục này dẫn tới các file ví dụ: cấu trúc VNode, các hàm cốt lõi, và pattern State → VNode → Render.

### VNode (Virtual Node) structure
> 📄 **Code ví dụ:** [`examples/01-vnode-virtual-node-structure.js`](examples/01-vnode-virtual-node-structure.js)

### Hàm cốt lõi
> 📄 **Code ví dụ:** [`examples/02-ham-cot-loi.js`](examples/02-ham-cot-loi.js)

### State → VNode → Render pattern
> 📄 **Code ví dụ:** [`examples/03-state-vnode-render-pattern.js`](examples/03-state-vnode-render-pattern.js)

## ✅ Điểm mạnh

Mục này tóm ưu điểm của Virtual DOM — từ hiệu năng đến kiểu viết declarative dễ test.

1. **Hiệu năng** — chỉ sửa phần thay đổi thay vì rebuild toàn bộ DOM → ít layout/paint, mượt hơn.
2. **Viết kiểu declarative** — tư duy "UI = f(state)" — dễ đọc, dễ test, dễ reason về UI.
3. **Quản lý state dễ** — nhờ tách mô hình dữ liệu khỏi thao tác DOM.
4. **Nền tảng React/Vue** — hiểu diff → hiểu bản năng tối ưu key trong `list.map`.
5. **Batch cập nhật** — framework gom nhiều thay đổi state thành một lần render.
6. **Predictable updates** — cùng state → cùng VNode → cùng DOM output (pure function).
7. **Cross-browser abstraction** — developer không lo browser DOM quirks.
8. **Server-side rendering** — VNode tree có thể render thành HTML string trên server.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này phá myth "Virtual DOM luôn nhanh": nó có phí overhead riêng, và sai `key` còn làm diff đi sai đường.

1. **Overhead thêm** — tạo + diff cây ảo tốn CPU/memory — với UI nhỏ, sửa DOM trực tiếp nhanh hơn.
2. **Diff không phải "miễn phí"** — cây càng lớn, so sánh càng tốn; sai `key` làm React render lại nhầm nhánh.
3. **Không thay được quản lý state** — vẫn cần công cụ khác (useState, Vuex, domain state) phía trên.
4. **Code vanilla kiểu này khó đọc** hơn so với tách framework ra cho đúng bài toán.
5. **Key prop quan trọng** — list diff tanpa stable key → performance degradation + wrong updates.
6. **False sharing** — VNode recreate unnecessary nếu state object reference change (React shallow compare).
7. **Debug abstraction leak** — khó trace từ DOM behavior ngược về VNode code.

> **Tóm gọn 1 câu:** Virtual DOM là phép đánh đổi: trả phí CPU/memory cho bản nháp + diff để đổi lấy code declarative dễ quản lý — app nhỏ có khi trả trực tiếp DOM còn nhanh hơn.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này chỉ ra lúc nào Virtual DOM phát huy tác dụng: app nhiều trạng thái, danh sách lớn, cần tách rõ dữ liệu khỏi UI.

1. **Ứng dụng có nhiều trạng thái động**, render lại liên tục trên nhiều thành phần.
2. **Danh sách lớn** cần cập nhật từng dòng — khai báo `key` ổn định để diff chính xác.
3. **Cần tách biết "dữ liệu → UI"** rõ ràng — model truyền thẳng vào render function.
4. **Khi build multi-component app** — mỗi component trả về VNode, framework chỉ patch phần đổi.
5. **Muốn tự viết một renderer tí hon** — chính là `example1/helper.js`.
6. **Learning framework internals** — hiểu Virtual DOM giúp hiểu cơ chế hoạt động của React/Vue.
7. **Progressive enhancement** — bắt đầu với vanilla, gradually add virtual layer.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này mổ xẻ từng khâu của mini virtual-dom: render, diff, key, patch — đọc theo thứ tự để tự lắp được một VDOM tí hon.

### Ví dụ 1: Mini Virtual DOM — State & Render (file `app.js`)
> 📄 **Code ví dụ:** [`examples/04-vi-du-1-mini-virtual-dom-state-render.js`](examples/04-vi-du-1-mini-virtual-dom-state-render.js)

### Ví dụ 2: Diff algorithm cơ bản
> 📄 **Code ví dụ:** [`examples/05-vi-du-2-diff-algorithm-co-ban.js`](examples/05-vi-du-2-diff-algorithm-co-ban.js)

### Ví dụ 3: Key-based list diff
> 📄 **Code ví dụ:** [`examples/06-vi-du-3-key-based-list-diff.js`](examples/06-vi-du-3-key-based-list-diff.js)

### Ví dụ 4: createElementFromVNode
> 📄 **Code ví dụ:** [`examples/07-vi-du-4-createelementfromvnode.js`](examples/07-vi-du-4-createelementfromvnode.js)

### Ví dụ 5: applyPatch
> 📄 **Code ví dụ:** [`examples/08-vi-du-5-applypatch.js`](examples/08-vi-du-5-applypatch.js)

### Ví dụ 6: Full example — counter app
> 📄 **Code ví dụ:** [`examples/09-vi-du-6-full-example-counter-app.js`](examples/09-vi-du-6-full-example-counter-app.js)

## 🔬 So sánh với alternatives

| Approach | Update Strategy | Performance | Complexity | Use case |
|---|---|---|---|---|
| **Direct DOM** | Manual patch | ⭐⭐⭐ Fastest (small UI) | Thấp | App nhỏ |
| **Virtual DOM** | Diff + patch | ⭐⭐ Medium | Trung bình | Complex SPAs |
| **Fine-grained reactivity** | Dependency tracking | ⭐⭐⭐ Fast | Cao | Vue 3, Solid |
| **Server-side render** | HTML string | ⭐⭐⭐ Best FCP | Cao | SEO-critical |
| **Template strings** | Full replace | ⭐⭐ Medium | Thấp | Simple lists |

> **Cách đọc bảng này:** cột **Update Strategy** nói cách mỗi approach cập nhật UI, cột **Performance** xếp hạng tốc độ — lưu ý cột này phụ thuộc quy mô app: với UI nhỏ, Direct DOM lại nhanh nhất. So từng dòng theo **Use case** để chọn đúng cho bài toán của bạn.

## 📊 Performance & Best Practices

Mục này gom các thói quen giúp diff rẻ nhất có thể: key ổn định, tránh re-render thừa, đo trước khi tối ưu.

- **Stable keys in lists** — dùng index chỉ khi list không reorder; dùng unique ID tốt hơn.
- **Avoid unnecessary re-renders** — memoize VNode creation khi state không đổi.
- **Batch state updates** — gom nhiều state changes thành một render cycle.
- **Lazy render** — chỉ render phần visible (virtual scrolling).
- **Key prop importance** — thiếu key → worst-case O(n²) diff; có key → O(n).
- **Don't over-optimize** — với UI nhỏ, direct DOM manipulation có thể nhanh hơn VDOM overhead.
- **Measure real impact** — dùng Performance panel để verify diff savings thực tế.

> **Tóm gọn 1 câu:** Virtual DOM nhanh hay chậm nằm ở "chất liệu bản nháp": key ổn định, cây nhỏ, update gộp — và luôn đo để biết diff có đáng tiền không.

## 🔗 Liên kết chéo

- Xem thêm: `18_dom-apis/02_dom-advanced/03_virtual-dom/example1/` — nguyên lý hoạt động chi tiết.
- Xem thêm: `18_dom-apis/02_dom-advanced/01_manipulation/` — DOM manipulation basics.
- Xem thêm: `18_dom-apis/02_dom-advanced/05_reactivity/` — Proxy reactivity so với Virtual DOM.
- Xem thêm: `17_memory-management/04_meta-programming/` — Proxy foundation.
- Tham khảo thư viện: <https://github.com/Matt-Esch/virtual-dom>.
