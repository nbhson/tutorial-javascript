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

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Overhead thêm** | Tạo + diff cây ảo tốn CPU/memory — UI nhỏ thì sửa DOM trực tiếp còn nhanh hơn | UI nhỏ thì thao tác DOM trực tiếp; chỉ dùng VDOM khi UI lớn, phức tạp |
| 2 | **Diff không phải "miễn phí"** | Cây càng lớn diff càng tốn; sai `key` khiến framework render lại nhầm nhánh | Giữ cây nhỏ; dùng `key` ổn định cho list |
| 3 | **Không thay được quản lý state** | VDOM chỉ là lớp cập nhật UI — không giải quyết việc quản lý state | Dùng công cụ quản lý state phía trên (useState, Vuex, domain state) |
| 4 | **Code vanilla kiểu này khó đọc** | Code VDOM tự viết khó đọc và bảo trì hơn | Dùng framework có sẵn cho đúng bài toán thay vì tự viết VDOM |
| 5 | **Key prop quan trọng** | List diff thiếu key ổn định → performance degradation + wrong updates | Luôn khai báo `key` stable, unique cho list (không dùng index khi reorder) |
| 6 | **False sharing** | VNode recreate không cần thiết khi state object reference thay đổi (React shallow compare) | Tránh mutate state object; giữ reference ổn định khi dữ liệu không đổi |
| 7 | **Debug abstraction leak** | Khó trace từ DOM behavior ngược về code VNode | Trace qua DevTools Components; log state tại mỗi lần render |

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

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Mini Virtual DOM — State & Render (file `app.js`) | State counter → dựng lại VNode → chỉ patch text `<p>` khi bấm | [📄 `04-...render.js`](examples/04-vi-du-1-mini-virtual-dom-state-render.js) |
| 2 | Diff algorithm cơ bản | So tag/props/children hai VNode, sinh patch MOUNT/REPLACE | [📄 `05-...ban.js`](examples/05-vi-du-2-diff-algorithm-co-ban.js) |
| 3 | Key-based list diff | `keyMap` map key → index, sinh patch INSERT/MOVE chính xác | [📄 `06-...diff.js`](examples/06-vi-du-3-key-based-list-diff.js) |
| 4 | createElementFromVNode | Chuyển VNode → DOM thật; props `on*` thành event listener | [📄 `07-...createelementfromvnode.js`](examples/07-vi-du-4-createelementfromvnode.js) |
| 5 | applyPatch | Áp patch lên container: MOUNT, REPLACE, SET_TEXT, SET_PROP | [📄 `08-...applypatch.js`](examples/08-vi-du-5-applypatch.js) |
| 6 | Full example — counter app | trọn bộ helper + app: createVNode, diff, patch cho counter | [📄 `09-...app.js`](examples/09-vi-du-6-full-example-counter-app.js) |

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
