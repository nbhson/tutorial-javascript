# DOM APIs — Tổng quan — [Level: Beginner → Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu DOM, DOM API và các khái niệm nền tảng (Node vs Element, event propagation, Shadow/Virtual DOM). Đọc nó để có bản đồ kiến thức trước khi đi sâu vào từng phần.

**DOM (Document Object Model)** là biểu diễn cây mà trình duyệt dựng từ tài liệu HTML — mỗi thẻ HTML trở thành một **node**, mỗi node có quan hệ cha/con, và toàn bộ cây treo dưới gốc `document`. Ví von: DOM là **cây gia phả của trang web** — ai là cha, ai là con đều rõ ràng; **DOM API** là bộ công cụ cho phép bạn tra cứu, thêm người mới, hay chuyển ai đó sang nhánh khác. DOM API là tập Web API mà JavaScript dùng để *truy xuất và chỉnh sửa* cây này: tìm element (`getElementById`, `querySelector`), sửa nội dung (`textContent`, `innerHTML`), thêm/xóa node (`appendChild`, `remove`), gắn sự kiện (`addEventListener`)...

DOM không phải là JavaScript — nó là một **interface được trình duyệt cung cấp**. JavaScript chỉ là ngôn ngữ bạn dùng để gọi các method trên DOM API. Ví von: DOM như **ổ điện trên tường** — chuẩn cắm cố định, ai cầm phích nào (JS, WebAssembly, Python qua Brython...) cắm được đều dùng được. Điều này có nghĩa: DOM API tồn tại độc lập với JS, và có thể được gọi từ WebAssembly, Python (via Brython), v.v.

### Node vs Element — phân biệt quan trọng
Mục này phân biệt hai từ dễ nhầm nhất của DOM: Node và Element — nhớ sai chỗ này là đếm childNodes cứ thiếu/thừa.

- **Node** là khái niệm cha (root của mọi thứ trong DOM). Có nhiều loại node:
  - `Element` (nodeType 1): thẻ HTML như `<div>`, `<p>`, `<span>`
  - `Text` (nodeType 3): văn bản bên trong element
  - `Comment` (nodeType 8): `<!-- comment -->`
  - `Document` (nodeType 9): gốc của cây DOM
  - `DocumentFragment` (nodeType 11): container tạm thời
- **Element** là tập con của Node — chỉ riêng thẻ HTML. Ví von: Node là **mọi người trong gia phả** (người, dòng chú thích, gia tài viết ra), còn Element chỉ là **những người mang họ** (thẻ HTML).
- API như `childNodes` (mọi node) khác `children` (chỉ element) — đây là bẫy phổ biến.

### Event Bubbling vs Capturing
Sự kiện lan theo hai pha:
- **Capturing (bắt)**: từ `window` đi xuống element đích — `addEventListener(type, fn, { capture: true })`.
- **Bubbling (nổi bọt)**: từ element đích đi ngược lên `window` — mặc định.
- `stopPropagation()` dừng đường lan truyền tại điểm gọi.

### Shadow DOM
Encapsulation — cây DOM riêng biệt bên trong một element, CSS/DOM cô lập khỏi trang. Nền tảng Web Components.

### Virtual DOM
Bản sao ảo trong bộ nhớ JS — khi state thay đổi, tạo cây ảo mới, **diff** với cây cũ, chỉ **patch** phần khác lên DOM thật. Tinh thần React.

### Reactivity
Hệ thống tự động đồng bộ data → UI — Proxy + re-render. Nền tảng Vue/Polymer.

Cấu trúc thư mục:
- `01_dom-basics/` — fundamentals: cây DOM, cách trình duyệt đọc HTML để dựng DOM/CSSOM/Render Tree.
- `02_dom-advanced/` — nâng cao phục vụ framework: DOM Manipulation, Shadow DOM, Virtual DOM, kết hợp các loại DOM, và **reactivity**.
- `03_events/` — sự kiện DOM: `addEventListener`, bubbling/capturing, preventDefault/stopPropagation, event delegation.

> **Tóm gọn 1 câu:** DOM là cây gia phả của trang, DOM API là bộ công cụ để tra và sửa cây — nhớ phân biệt Node với Element, và nhớ DOM tồn tại độc lập với JavaScript.

## 📐 Cấu trúc / Cú pháp

Mục này trình bày cấu trúc cây DOM và hai bảng tra cứu quan trọng: chọn phần tử và sửa nội dung.

### Cây DOM cơ bản
```
document (Document Node, nodeType 9)
 └─ <html> (Element Node, nodeType 1)
      ├─ <head>
      │    └─ <title>...</title>
      └─ <body>
           ├─ <h1 id="title">Hello</h1>
           └─ <div class="box">
                ├─ Text node: "Content"
                └─ <span>Inline</span>
```

### Chọn phần tử — 5 phương thức chính
| Method | Trả về | Selector | Performance |
|---|---|---|---|
| `getElementById(id)` | Element hoặc null | id duy nhất | ⭐⭐⭐ nhanh nhất |
| `getElementsByClassName(name)` | HTMLCollection (live) | class | ⭐⭐ |
| `getElementsByTagName(tag)` | HTMLCollection (live) | tag name | ⭐⭐ |
| `querySelector(sel)` | Element hoặc null | CSS selector | ⭐ |
| `querySelectorAll(sel)` | NodeList (static) | CSS selector | ⭐ |

> **Cách đọc bảng này:** mỗi dòng là một cách "gọi tên" phần tử; cột **Trả về** cho biết bạn nhận được gì (live hay static!), cột **Performance** xếp hạng tốc độ — cần nhanh nhất thì `getElementById`, cần linh hoạt thì `querySelector`.

> **HTMLCollection** (live) — tự cập nhật khi DOM thay đổi.  
> **NodeList** (static) — snapshot tại thời điểm gọi, không đổi khi DOM thay đổi.

### Sửa nội dung
| Property | Mô tả | Parse HTML? |
|---|---|---|
| `textContent` | Raw text, giữ whitespace | ❌ Không |
| `innerText` | Rendered text, theo CSS | ❌ Không |
| `innerHTML` | HTML string, parse và render | ✅ Có |
| `outerHTML` | HTML bao gồm cả element | ✅ Có |

> **Cách đọc bảng này:** cột **Parse HTML?** là cột quyết định — mỗi ❌/✅ nói lên method có "đọc hiểu" chuỗi như HTML hay không; ✅ đồng nghĩa với chậm hơn và có rủi ro XSS nếu nội dung đến từ người dùng.

## ✅ Điểm mạnh

Mục này tóm ưu điểm của DOM API: chuẩn Web, zero dependency, và là nền tảng của mọi UI framework.

1. **Tương tác trực tiếp, linh hoạt** — sửa bất kỳ phần nào của trang mà không cần tải lại.
2. **Chuẩn Web API** — chạy trên mọi trình duyệt hiện đại, không cần framework.
3. **Nền tảng cho mọi UI framework** — React/Vue/Angular đều xoay quanh DOM (qua Virtual DOM / reactivity).
4. **Kiểm soát sự kiện mịn** — bubbling + delegation giảm số listener, dễ quản lý.
5. **Encapsulation có sẵn** qua Shadow DOM giúp build component tái sử dụng an toàn.
6. **Không cần thư viện** — DOM API có sẵn trong browser, zero dependency.
7. **Debug dễ** — DevTools Elements panel hiển thị DOM realtime, có thể edit trực tiếp.
8. **Performance kiểm soát được** — biết reflow/threshold giúp tối ưu đúng chỗ.
9. **Accessibility built-in** — ARIA attributes qua DOM API giúp screen reader đọc đúng.
10. **Foundation cho Web Components** — Shadow DOM + Custom Elements = component system chuẩn.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là tập bẫy nổi tiếng của DOM: reflow giật lag, null quên check, XSS qua innerHTML, và listener leak.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Hiệu năng** | Sửa DOM quá nhiều trong vòng lặp gây reflow/render lại → giật | Batch changes hoặc dùng `DocumentFragment` |
| 2 | **Cần kiểm tra tồn tại** | `querySelector` trả `null` nếu không tìm thấy — quên check dễ lỗi "Cannot read properties of null" | Luôn check `null` trước khi dùng kết quả query |
| 3 | **`nodeList` từ `querySelectorAll` không phải array** | `nodeList` không phải array — không dùng được `map/filter` trực tiếp | Convert bằng `Array.from(nodes)` hoặc `[...nodes]` trước khi dùng |
| 4 | **XSS qua innerHTML** | Gán HTML từ user input chưa sanitize → hacker chèn `<script>` | Dùng `textContent` cho user content; escape trước khi vào `innerHTML` |
| 5 | **innerText vs textContent** | `innerText` trigger layout recalculation → chậm; `textContent` không xử lý CSS visibility | Dùng `textContent` khi không cần rendered text; `innerText` chỉ khi thật sự cần |
| 6 | **Event listener leak** | Quên `removeEventListener` khi unmount → closure giữ reference → memory leak | Gỡ listener khi unmount; lưu reference handler để gỡ được |
| 7 | **classList vs className** | `className += ' new'` dễ duplicate class | Dùng `classList.add/remove/toggle` — an toàn hơn `className` |
| 8 | **Virtual DOM overhead** | Tạo/diff VNode có overhead — app nhỏ sửa DOM trực tiếp còn nhanh hơn | App nhỏ sửa DOM trực tiếp; chỉ dùng VDOM khi app phức tạp |

> **Tóm gọn 1 câu:** Ba chữ vàng tránh bẫy DOM: **batch** (gộp thao tác), **check null** (tra trước khi dùng), **textContent** (chống XSS cho nội dung người dùng).

## 💡 Khi nào dùng — Tình huống thực tế

Mục này chỉ ra DOM API dùng được ở đâu: từ prototype nhanh, widget nhỏ, cho tới trang phức tạp có framework.

1. **Ứng dụng nhỏ / prototype** — thao tác DOM trực tiếp nhanh hơn cài framework.
2. **Thêm tính năng nhỏ** vào trang có sẵn (tự động fill, validate form, đếm lượt click).
3. **Web Components** (Shadow DOM) — đóng gói UI tái sử dụng cho nhiều dự án.
4. **Toàn bộ ứng dụng phức tạp** — dùng framework (Virtual DOM + reactivity) để dễ bảo trì.
5. **Debug & optimize** — nắm DOM để đo Performance và sửa các vấn đề layout/reflow.
6. **Micro-interaction** — animation, hover effect, tooltip — DOM manipulation trực tiếp là đủ.
7. **Integration với third-party widget** — inject DOM vào trang có sẵn mà không cần framework.
8. **SEO-critical content** — server-rendered HTML + DOM enhancement (progressive enhancement).

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này gồm tám ví dụ theo thứ tự tăng dần: chọn/sửa phần tử, batch, delegation, cho tới Shadow DOM và Proxy reactivity.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Tìm → đổi nội dung → gắn sự kiện | Query, check null, đổi `textContent`, gắn click listener | [📄 `01-...gan.js`](examples/01-vi-du-1-tim-oi-noi-dung-gan.js) |
| 2 | Node vs Element — hiểu khác biệt | `childNodes` kể cả text node vs `children` chỉ đếm element | [📄 `02-...khac.js`](examples/02-vi-du-2-node-vs-element-hieu-khac.js) |
| 3 | Batch DOM changes — DocumentFragment | Thêm 1000 node qua fragment — 1 reflow thay vì 1000 | [📄 `03-...documentfragment.js`](examples/03-vi-du-3-batch-dom-changes-documentfragment.js) |
| 4 | Event delegation — 1 listener cho N items | 1 listener ở cha xóa `<li>` khi click — con mới vẫn được lo | [📄 `04-...cho.js`](examples/04-vi-du-4-event-delegation-1-listener-cho.js) |
| 5 | CSS style qua JS | Inline `style` + `classList.toggle/add/remove` (preferred) | [📄 `05-...js.js`](examples/05-vi-du-5-css-style-qua-js.js) |
| 6 | Safe innerHTML với escape | `escapeHtml` qua `textContent` rồi render list an toàn | [📄 `06-...escape.js`](examples/06-vi-du-6-safe-innerhtml-voi-escape.js) |
| 7 | Shadow DOM encapsulation | `attachShadow` — CSS trong shadow không bị CSS ngoài ảnh hưởng | [📄 `07-...encapsulation.js`](examples/07-vi-du-7-shadow-dom-encapsulation.js) |
| 8 | Proxy reactivity cơ bản | Trap `set` — `proxy.count++` tự cập nhật UI | [📄 `08-...ban.js`](examples/08-vi-du-8-proxy-reactivity-co-ban.js) |

## 🔬 So sánh với alternatives

| Cách tiếp cận | Ưu điểm | Nhược điểm | Phù hợp khi |
|---|---|---|---|
| **Vanilla DOM** | Không dependency, kiểm soát 100% | Bảo trì khó khi app lớn | App nhỏ, prototype |
| **Virtual DOM (React)** | Declarative, diff efficient | Overhead create+diff | App phức tạp, state nhiều |
| **Reactivity (Vue)** | Auto-update, fine-grained | Proxy overhead, hard debug | Data-driven UI |
| **Shadow DOM** | Encapsulation, reusable | Communication across boundary | Web Components, widgets |
| **Template strings** | Fast render | XSS risk, no diff | Static content injection |

> **Cách đọc bảng này:** mỗi dòng là một cách làm UI; đọc cột **Phù hợp khi** trước để chợt ra mình đang ở tình huống nào, rồi mới soi ưu/nhược để hiểu lý do.

## 📊 Performance & Best Practices

Mục này là cẩm nang DOM performance: gộp mutation, né layout thrashing, delegate event, debounce các event "ồn ào".

- **Batch DOM mutations**: dùng `DocumentFragment` hoặc `innerHTML` batch thay vì append từng node.
- **Avoid reflow in loop**: đọc `offsetWidth`/`offsetHeight` trong loop gây layout thrashing — batch reads trước, writes sau.
- **Prefer classList over style**: CSS class dựa vào engine optimization; inline style trigger reflow every change.
- **Use event delegation**: 1 listener ở parent thay vì N listeners ở children — giảm memory, tăng performance.
- **textContent > innerHTML for user data**: tránh XSS, faster (không parse HTML).
- **Debounce scroll/resize**: event fire nhiều lần → debounce 100-300ms để giảm work.
- **Lazy load DOM**: chỉ tạo element khi cần (virtual scroll, infinite scroll).
- **Use requestAnimationFrame**: cho animation DOM changes — sync với browser paint cycle.

> **Tóm gọn 1 câu:** Quy tắc sống còn với DOM: đọc gộp trước, ghi gộp sau, delegate event lên parent, và đừng chạm DOM nhiều hơn mức cần — mỗi lần chạm là một lần trình duyệt phải "dọn bàn".

## 🔗 Liên kết chéo

- Xem thêm: `18_dom-apis/01_dom-basics/` — 12 bài fundamentals DOM.
- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/` — chuỗi 12 bài thực hành F8.
- Xem thêm: `18_dom-apis/01_dom-basics/02_how-browser-reads-html/` — rendering pipeline.
- Xem thêm: `18_dom-apis/02_dom-advanced/` — DOM manipulation, Shadow DOM, Virtual DOM.
- Xem thêm: `18_dom-apis/03_events/` — event system chi tiết.
- Xem thêm: `17_memory-management/` — DOM node và memory leak relationship.
- Xem thêm: `19_browser-devtools/` — debug DOM qua DevTools.
