# DOM APIs — Nâng cao — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu tổng quan phần DOM nâng cao — năm nhóm kiến thức mà mọi framework frontend đều xoay quanh. Đọc nó để biết lộ trình và phân biệt các khái niệm "đồng âm khác nghĩa" trước khi vào từng bài.

Phần nâng cao chuẩn bị cho bạn những khái niệm mà mọi framework frontend hiện đại đều xoay quanh — hãy xem phần này như **học xem quán ăn chạy sao phía sau cửa bếp**, trước khi bạn từng bước tự đứng bếp. Đây là cầu nối từ vanilla DOM sang understanding React, Vue, Angular.

### 5 Nhóm kiến thức

1. **01_manipulation** — kỹ thuật **DOM Manipulation** và các sự kiện vòng đời trang (`DOMContentLoaded`, `load`, `beforeunload`, `hashchange`, `resize`...) với ví dụ to-do list.
2. **02_shadow-dom** — **Shadow DOM**: encapsulation — cây DOM con được cô lập về CSS và cấu trúc khỏi trang chính (nền tảng Web Components).
3. **03_virtual-dom** — **Virtual DOM**: biểu diễn ảo của DOM trong bộ nhớ; khi state thay đổi thì tạo cây ảo mới, **diff** với cây cũ, chỉ **patch** phần khác lên DOM thật (đúng tinh thần React).
4. **04_dom-combination** — kết hợp Virtual DOM + Shadow DOM trong một ứng dụng (mỗi loại giải quyết một bài toán khác nhau).
5. **05_reactivity** — mức độ "phản ứng tự động": DOM manip (thấp) → Virtual DOM (cao) → Shadow DOM (trung bình-cao); minh họa reactive state bằng **Proxy**.

### Phân biệt 3 khái niệm then chốt

- **Virtual DOM** tối ưu **hiệu năng cập nhật** — giảm số lần đụng DOM thật thông qua diff + patch.
- **Shadow DOM** tập trung **cô lập và tái sử dụng** — CSS/DOM riêng, không xung đột giữa component và trang.
- **Reactivity** là "tự theo dõi dữ liệu thay đổi → tự cập nhật giao diện" — cách hiện thực có thể là Virtual DOM (React/Vue) hoặc Proxy + re-render thủ công.

### Levels of Reactivity

| Level | Cơ chế | Tự động update UI? | Performance | Framework example |
|---|---|---|---|---|
| **DOM Manipulation** | Hand-written DOM updates | ❌ Không — developer phải gọi tay | ⭐⭐⭐ Fastest | jQuery, vanilla JS |
| **Shadow DOM** | Encapsulated subtree | ❌ Không tự động — cần manual update | ⭐⭐⭐ Fast | Web Components |
| **Virtual DOM** | Diff + patch tree | ✅ Có — framework auto diff | ⭐⭐ Medium | React, Preact |
| **Proxy Reactivity** | Trap set/get on object | ✅ Có — fine-grained update | ⭐⭐ Medium | Vue 2, Polymer |
| **Signals** | Dependency tracking | ✅ Có — most granular | ⭐⭐⭐ Fast | Solid, Svelte, Vue 3 |

> **Cách đọc bảng này:** bảng xếp các mức reactivity từ "tay chân" (trên cùng) xuống "tự động mịn nhất" (dưới cùng); so từng dòng theo cột **Tự động update UI?** để thấy điểm khác nhau cốt lõi, cột **Framework example** giúp bạn nhận ra kiến thức này dùng cho framework nào.

> **Tóm gọn 1 câu:** Phần nâng cao này dạy bạn "bên trong cửa bếp" của framework: manipulation là tay nghề, Shadow DOM là khoanh vùng kín, Virtual DOM là bản nháp, reactivity là cầu tự động.

## 📐 Cấu trúc / Cú pháp

Mục này dẫn tới các file ví dụ đại diện cho từng pattern: manipulation, shadow, virtual, proxy.

### DOM Manipulation pattern
> 📄 **Code ví dụ:** [`examples/01-dom-manipulation-pattern.js`](examples/01-dom-manipulation-pattern.js)

### Shadow DOM pattern
> 📄 **Code ví dụ:** [`examples/02-shadow-dom-pattern.js`](examples/02-shadow-dom-pattern.js)

### Virtual DOM pattern
> 📄 **Code ví dụ:** [`examples/03-virtual-dom-pattern.js`](examples/03-virtual-dom-pattern.js)

### Proxy Reactivity pattern
> 📄 **Code ví dụ:** [`examples/04-proxy-reactivity-pattern.js`](examples/04-proxy-reactivity-pattern.js)

## ✅ Điểm mạnh

Mục này tóm lý do phần nâng cao đáng học: đúng thứ framework cần, ví dụ chạy được, và bắc cầu từ vanilla sang thư viện lớn.

1. **Đúng thứ kiến thức framework cần** — nắm Virtual DOM / reactivity là hiểu vì sao React/Vue làm việc như họ làm.
2. **Encapsulation thật** — Shadow DOM chống CSS leak giữa component và trang.
3. **Hiệu năng tối ưu** — cập nhật tối thiểu lên DOM thật thay vì rebuild toàn bộ.
4. **Bản thân các ví dụ là module nhỏ chạy được** — học bằng thực hành.
5. **Bắc cầu từ DOM thường sang framework** — hiểu được cả cách làm tay (vanilla) lẫn "bên trong" thư viện lớn.
6. **Hiểu trade-offs** — biết khi nào dùng DOM direct vs Virtual DOM vs Shadow DOM.
7. **Foundation cho Web Components** — Shadow DOM + Custom Elements = chuẩn component system của web.
8. **Reactivity understanding** — nắm được cơ chế bên dưới Vue/Polymer/Svelte.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này nhắc bạn đừng "tôn thờ" công cụ nào: mỗi kỹ thuật có overhead riêng và không hoán đổi cho nhau được.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Virtual DOM có overhead** (tạo/diff cây ảo) | Tạo/diff cây ảo tốn overhead — app nhỏ thì sửa DOM trực tiếp còn nhanh hơn | App nhỏ sửa DOM trực tiếp; để dành VDOM cho UI phức tạp |
| 2 | **Shadow DOM làm truyền dữ liệu/events giữa ngoài-trong phức tạp hơn** | Truyền dữ liệu/sự kiện giữa ngoài và trong shadow phức tạp hơn | Dùng composed events và slot để truyền qua boundary |
| 3 | **Reactivity (Proxy) đọc/ghi qua proxy chậm hơn một chút** | Đọc/ghi qua Proxy chậm hơn direct access một chút và khó debug hơn | Chỉ wrap state cần reactivity; tránh Proxy trong hot loop |
| 4 | **Có ba loại DOM với mục đích khác nhau** | Ba loại DOM giải ba bài toán khác nhau — không hoán đổi cho nhau | Chọn loại theo bài toán: tối ưu cập nhật, cô lập, hay reactivity |
| 5 | **Virtual DOM không free** | Diff tree vẫn tốn CPU — đặc biệt với cây rất lớn | Key ổn định, giữ cây nhỏ, tránh re-render không cần |
| 6 | **Shadow DOM closed mode** | Mode `closed` không cho truy cập `shadowRoot` từ bên ngoài — khó debug | Dùng mode `open` khi development; chỉ cân nhắc `closed` ở production |
| 7 | **Proxy không work với primitive values** | Proxy không wrap được number/string trực tiếp | Wrap primitive trong object rồi mới đưa vào Proxy |

> **Tóm gọn 1 câu:** Bẫy lớn nhất phần này là "một công cụ cho mọi việc": Virtual DOM có phí diff, Shadow DOM có phí giao tiếp, Proxy có phí truy cập — chọn sai bài toán là trả thừa tiền.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này ghép từng kỹ thuật với từng tình huống: SPA, widget dùng chung, trang đơn giản, hay nghiên cứu kiến trúc.

1. **SPA phức tạp, state thay đổi liên tục** → cần Virtual DOM / reactivity (chọn framework).
2. **Build thư viện UI / widget dùng chung nhiều trang** → Shadow DOM để bọc kín style.
3. **Trang đơn giản, cần thêm tính năng nhỏ** → không cần framework, DOM Manipulation là đủ.
4. **Cần validate/đồng bộ tự động dữ liệu ↔ UI** → lắp một layer reactivity bằng Proxy.
5. **Nghiên cứu kiến trúc trước khi chọn framework** — React: Virtual DOM; Vue: reactivity + Virtual DOM; Stencil/lit: Shadow DOM.
6. **Integrate third-party widget** → Shadow DOM encapsulation prevents CSS conflicts.
7. **Build design system** → Web Components (Shadow DOM + Custom Elements) cross-framework reuse.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này gồm tám ví dụ phủ đủ các pattern — từ state-to-DOM đến reactive state nhiều property.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Virtual DOM spirit — state to DOM | State đổi → render lại DOM theo tinh thần state-to-DOM | [📄 `05-...to.js`](examples/05-vi-du-1-virtual-dom-spirit-state-to.js) |
| 2 | Shadow DOM encapsulation | `attachShadow` mode `open` — style trong shadow không bị CSS ngoài ghi đè | [📄 `06-...encapsulation.js`](examples/06-vi-du-2-shadow-dom-encapsulation.js) |
| 3 | Proxy reactivity cơ bản | Trap `set` — `state.count += 1` tự cập nhật UI qua Proxy | [📄 `07-...ban.js`](examples/07-vi-du-3-proxy-reactivity-co-ban.js) |
| 4 | DOM Manipulation — to-do list | To-do list thuần DOM: thêm task, click để xóa | [📄 `08-...list.js`](examples/08-vi-du-4-dom-manipulation-to-do-list.js) |
| 5 | Event delegation trong manipulation | 1 listener ở parent xử lý mọi `<li>` — LI mới vẫn được xử lý | [📄 `09-...manipulation.js`](examples/09-vi-du-5-event-delegation-trong-manipulation.js) |
| 6 | Shadow DOM + Slot content projection | `<my-card>` với slot `media` + default, `::slotted(img)` | [📄 `10-...projection.js`](examples/10-vi-du-6-shadow-dom-slot-content-projection.js) |
| 7 | Combination — Virtual DOM + Shadow DOM | VDOM quản lý state/clicks + Shadow DOM component cô lập cạnh đó | [📄 `11-...dom.js`](examples/11-vi-du-7-combination-virtual-dom-shadow-dom.js) |
| 8 | Reactive state with multiple properties | Proxy cập nhật nhiều phần tử DOM khi `count`/`name` đổi | [📄 `12-...properties.js`](examples/12-vi-du-8-reactive-state-with-multiple-properties.js) |

## 🔬 So sánh với alternatives

| Approach | Automation | Performance | Learning Curve | Best for |
|---|---|---|---|---|
| **DOM Manipulation** | Manual | ⭐⭐⭐ Fastest | Thấp | App nhỏ, prototype |
| **Shadow DOM** | Semi (encapsulation) | ⭐⭐⭐ Fast | Trung bình | Web Components, widgets |
| **Virtual DOM** | Auto (diff+patch) | ⭐⭐ Medium | Trung bình | Complex SPAs |
| **Proxy Reactivity** | Auto (fine-grained) | ⭐⭐ Medium | Cao | Data-driven UI |
| **Signals** | Auto (granular) | ⭐⭐⭐ Fast | Cao | Modern frameworks |

> **Cách đọc bảng này:** mỗi dòng là một cách tiếp cận; cặp cột **Automation + Learning Curve** cho thấy quy luật chung — càng tự động càng khó học. Chọn theo cột **Best for** ứng với quy mô app của bạn.

## 📊 Performance & Best Practices

Mục này gom best practice theo từng kỹ thuật — mỗi gạch đầu dòng là một "quy tắc nhà bếp" cho một tầng DOM.

- **DOM Manipulation**: batch changes, avoid reflow in loops, use DocumentFragment.
- **Shadow DOM**: prefer `mode: 'open'` for debuggability; use `::slotted()` for styled projected content.
- **Virtual DOM**: ensure stable `key` in lists for efficient diffing; avoid unnecessary re-renders.
- **Proxy Reactivity**: wrap only top-level state; use shallow proxies for large nested objects.
- **Combination**: Virtual DOM for app-level state, Shadow DOM for component encapsulation — mỗi cái đảm nhận một vai trò.
- **Test in target browsers**: Shadow DOM support varies (all modern browsers except IE).
- **Accessibility**: Shadow DOM accessible content still needs ARIA attributes inside shadow.
- **Bundle size**: Shadow DOM + Custom Elements ~5KB minified; Virtual DOM frameworks ~30-100KB.

> **Tóm gọn 1 câu:** Mỗi tầng DOM một quy tắc riêng: manipulation thì gộp, shadow thì mở mode, virtual thì key ổn định, proxy thì shallow — nhớ quy tắc đúng tầng là code sạch và nhanh.

## 🔗 Liên kết chéo

- Xem thêm: `18_dom-apis/02_dom-advanced/01_manipulation/` — DOM manipulation techniques.
- Xem thêm: `18_dom-apis/02_dom-advanced/02_shadow-dom/` — Shadow DOM encapsulation.
- Xem thêm: `18_dom-apis/02_dom-advanced/03_virtual-dom/` — Virtual DOM diffing.
- Xem thêm: `18_dom-apis/02_dom-advanced/05_reactivity/` — Proxy-based reactivity.
- Xem thêm: `18_dom-apis/03_events/` — event system foundation.
- Xem thêm: `17_memory-management/04_meta-programming/` — Proxy/Reflect fundamentals.
