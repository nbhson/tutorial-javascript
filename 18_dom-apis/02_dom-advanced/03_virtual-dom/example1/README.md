# Virtual DOM — Nguyên Lý Hoạt Động — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này mổ xẻ nguyên lý Virtual DOM qua ba bước: tạo cây ảo, diff, patch. Đọc nó để hiểu cơ chế bên trong React/Vue chạy như thế nào.

**Virtual DOM (VDOM)** là bản sao trong bộ nhớ JS của DOM thật — hãy hình dung như **bản thiết kế kỹ thuật của ngôi nhà**: sửa trên bản vẽ trước, chỉ khi chốt mới đụng tới tường nhà thật. Khi state thay đổi:
1. Tạo VDOM tree mới từ state (render function)
2. **Diffing**: so sánh VDOM cũ vs mới (reconciliation)
3. **Patch**: áp dụng thay đổi nhỏ nhất lên DOM thật

React, Preact, Inferno… đều dùng cơ chế này. Ý tưởng cốt lõi: **thay vì thủ công tính toán phần nào cần đổi, hãy mô tả toàn bộ UI mới rồi để algorithm tìm difference**.

```
State change
    ↓
render() → VDOM tree (JS object)
    ↓
diff(oldVDOM, newVDOM)
    ↓
computes minimal patch set
    ↓
applyPatch(actual DOM)
```

### Tại sao diff lại quan trọng?

Mục này cho thấy sức mạnh của diff bằng một phép so sánh cụ thể — cùng một thay đổi nhỏ, hai cách làm chênh nhau bao nhiêu công.

Giả sử bạn có list 1000 items và chỉ thêm 1 item ở cuối:
- **Without VDOM**: rebuild toàn bộ 1000 DOM nodes → 1000 createElement + 1000 appendChild.
- **With VDOM**: diff chỉ tìm ra 1 difference → 1 createElement + 1 appendChild.

### Key prop — tại sao quan trọng?

Khi diff lists, algorithm cần biết item nào đã tồn tại, item nào mới, item nào bị xóa. **Key** là identifier ổn định giúp diff chính xác — giống như **số ghế trên vé xem phim**: đổi tư thế ngồi vẫn biết bạn là ai, nhưng ra khỏi rạp thì ghế đó trống.
> 📄 **Code ví dụ:** [`examples/01-key-prop-tai-sao-quan-trong.js`](examples/01-key-prop-tai-sao-quan-trong.js)

> **Tóm gọn 1 câu:** Virtual DOM là "bản vẽ kỹ thuật của UI": vẽ lại cả giao diện trong bộ nhớ, diff tìm khác biệt, và chỉ patch đúng chỗ cần đổi lên DOM thật.

## 📐 Cấu trúc / Cú pháp

Mục này dẫn tới các file ví dụ: VDOM tự viết không thư viện, bản React declarative, và một implementation minimal.

### VDOM đơn giản (không dùng thư viện)
> 📄 **Code ví dụ:** [`examples/02-vdom-on-gian-khong-dung-thu-vien.js`](examples/02-vdom-on-gian-khong-dung-thu-vien.js)

### React example (declarative)
> 📄 **Code ví dụ:** [`examples/03-react-example-declarative.jsx`](examples/03-react-example-declarative.jsx)

### Minimal Virtual DOM implementation
> 📄 **Code ví dụ:** [`examples/04-minimal-virtual-dom-implementation.js`](examples/04-minimal-virtual-dom-implementation.js)

## ✅ Điểm mạnh

Mục này tóm ưu điểm của cơ chế Virtual DOM — từ batch update đến khả năng test dễ dàng.

1. **Batch updates** — nhiều state change hợp nhất thành 1 DOM update.
2. **Cross-browser** — abstraction layer, developer không lo browser quirks.
3. **Predictable** — mỗi lần render cùng state → cùng output (pure function).
4. **Optimized diff** — O(n) algorithm thay vì O(n³) brute force.
5. **Declarative UI** — mô tả "what" thay vì "how", code dễ đọc hơn.
6. **Server-side rendering** — VNode tree có thể serialize thành HTML string.
7. **Hot reload** — state preserved khi code thay đổi (development).
8. **Testing-friendly** — VNode tree là plain JS object, dễ mock và test.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này chỉ ra Virtual DOM không phải "phép màu miễn phí" — có overhead, và key sai là bẫy kinh điển.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **VDOM overhead** | Bộ nhớ + CPU cho diffing — không free | App đơn giản thì direct DOM còn nhanh hơn; đo trước khi tin VDOM |
| 2 | **Không phải lúc nào cũng nhanh hơn DOM trực tiếp** | Với simple app, DOM manipulation raw nhanh hơn qua VDOM | Chọn theo quy mô app: UI nhỏ dùng direct DOM, UI lớn mới cần VDOM |
| 3 | **React 18+ có concurrent mode** giảm bớt issue này | Render đồng bộ lớn chặn UI — issue concurrent mode muốn giải quyết | Tận dụng concurrent features của React 18+: time-slicing, progressive rendering |
| 4 | **Framework không dùng VDOM** (Solid, Svelte, Vue 3 with signals) đang lên ngôi | Diff cấp cây kém hiệu quả hơn fine-grained reactivity | Cân nhắc framework fine-grained (Solid, Svelte, Vue 3 signals) khi ưu tiên hiệu năng |
| 5 | **Key prop sai** | Dùng index làm key khi list reorder → wrong updates, mất focus/scroll state | Dùng unique ID ổn định làm key; tránh index cho list reorderable |
| 6 | **Unnecessary re-renders** | Parent re-render kéo con re-render dù props con không đổi | Dùng `React.memo`/memoization để bỏ qua re-render khi props không đổi |

> **Tóm gọn 1 câu:** VDOM có "phí thuê bản vẽ": app nhỏ trả trực tiếp DOM cho rẻ, app lớn mới thấy đáng — và key là thứ quyết định diff đi đúng hay lạc đường.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này chỉ ra các tình huống VDOM tỏa sáng: UI phức tạp nhiều component, state đổi liên tục, cần declarative code.

1. **App có UI phức tạp, nhiều component re-render** — VDOM diff giảm DOM operations.
2. **State change liên tục** (dashboard, game, chat) — batch updates mượt mà.
3. **Cần declarative UI** (describe what, not how) — code dễ maintain.
4. **Cross-platform** — cùng VNode tree render thành DOM (web), native (React Native), terminal (ink).

## 🎯 Ví dụ minh họa

Mục này gồm hai ví dụ nền tảng: counter với VDOM và list rendering với key — mở file chạy là thấy diff hoạt động.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Counter với VDOM | VNode tự dựng, diff và patch — chỉ sửa text counter khi bấm | [📄 `05-...vdom.js`](examples/05-vi-du-1-counter-voi-vdom.js) |
| 2 | List rendering với key | Render list `<li>` với `key` ổn định để diff chính xác | [📄 `06-...key.js`](examples/06-vi-du-2-list-rendering-voi-key.js) |

## 🔬 So sánh với alternatives

| Approach | Update Granularity | Performance | Learning Curve |
|---|---|---|---|
| **Virtual DOM** | Component/Tree level | ⭐⭐ Good | Thấp-Trung bình |
| **Fine-grained (Signals)** | Individual DOM node | ⭐⭐⭐ Best | Cao |
| **Direct DOM** | Exact node | ⭐⭐⭐ Best (simple) | Thấp |
| **Template strings** | Full replacement | ⭐⭐ Medium | Thấp |

> **Cách đọc bảng này:** cột **Update Granularity** cho biết mỗi approach "sửa đến mức nào" (cả cây, từng node, hay thay toàn bộ) — granularity càng mịn, càng ít công vô ích nhưng code càng khó; so với cột Learning Curve để cân nhắc độ khó khi chọn.

## 📊 Performance & Best Practices

Mục này gom các thói quen giúp VDOM diff rẻ: key ổn định, memoize, giữ cây nhỏ, đo trước khi tối ưu.

- **Use stable keys** — unique ID, không dùng index khi list reorderable.
- **Memoize expensive computations** — `useMemo`/`memo` tránh re-render không cần.
- **Keep VDOM tree small** — phân chia component hợp lý, tránh giant component.
- **Batch state updates** — framework tự batch, nhưng hiểu cơ chế giúp write better code.
- **Profile before optimizing** — DevTools Performance panel identify real bottlenecks.

> **Tóm gọn 1 câu:** Mẹo nhớ nhanh: key ổn định = vé đúng chỗ, cây nhỏ = bản vẽ mỏng, đo trước = biết phí thuê bản vẽ có đáng không.

## 🔗 Liên kết chéo

- Xem thêm: `18_dom-apis/02_dom-advanced/03_virtual-dom/` — Virtual DOM overview.
- Xem thêm: `18_dom-apis/02_dom-advanced/05_reactivity/` — Proxy reactivity so với VDOM.
- File tham khảo: `app.js`, `helper.js`, `index.html`, `style.css` trong folder `example1/`.
