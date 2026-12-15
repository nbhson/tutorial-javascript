# DOM Combination — Kết Hợp Nhiều Loại DOM — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này trả lời câu hỏi "Virtual DOM và Shadow DOM có loại nhau không?" — đáp án là không, chúng giải hai bài toán khác nhau. Đọc nó để biết cách phối hợp cả hai trong một trang thật.

Virtual DOM và Shadow DOM giải quyết **hai bài toán khác nhau** — chúng không loại trừ nhau. Ví von: như **bếp trưởng (Virtual DOM) và khu bếp riêng cho món dị ứng (Shadow DOM)** — một người quyết định nấu món gì, một khu đảm bảo món đó không lẫn với món khác:

- **Virtual DOM** tối ưu **hiệu năng cập nhật**: giảm số lần đụng DOM thật bằng cách diff → patch tối thiểu.
- **Shadow DOM** tạo **encapsulation**: cô lập CSS và cây con của một component khỏi trang.

Không có lý do gì để chỉ chọn một. Trong một ứng dụng thực tế bạn có thể **kết hợp cả ba tầng** — giống một tòa nhà có ba tầng với ba nhiệm vụ khác nhau:

1. **Virtual DOM** ở tầng ứng dụng (React/Vue) quyết định "state thay đổi → UI nào cần sửa".
2. **DOM Manipulation** ở tầng render thực thi — `appendChild`, đổi `textContent`, `innerHTML`.
3. **Shadow DOM** ở tầng component (Web Components riêng biệt, widget của bên thứ ba) bọc kín giao diện con.

Ví dụ trong `README` hiện tại chính là demo như vậy: một trang có `#app-container` được **Virtual DOM-style render** (hàm `renderVirtualDOM(count)` viết lại toàn bộ `innerHTML` theo biến `count`, bấm nút thì tăng và render lại), cạnh đó một `#shadow-root-container` dùng **`attachShadow({ mode: "open" })`** để dựng nội dung cô lập (style `p { color: blue }` chỉ áp dụng trong shadow). Hai mảng DOM này cùng nằm trong một trang mà không xung đột.

Tóm lược: *Virtual DOM = tối ưu cập nhật*; *Shadow DOM = cô lập và tái sử dụng*; biết kết hợp là kỹ năng của frontend thực chiến.

> **Tóm gọn 1 câu:** Ba loại DOM không phải "đá nhau" mà là ba tầng mái nhà: Virtual DOM quyết định sửa gì, DOM Manipulation tay nghề thi công, Shadow DOM khoanh vùng riêng một căn phòng.

## 📐 Cấu trúc / Cú pháp

Mục này trình bày kiến trúc ba tầng bằng sơ đồ và bảng chọn cách tiếp cận theo tình huống.

### Combined pattern — Virtual DOM area + Shadow DOM area
> 📄 **Code ví dụ:** [`examples/01-combined-pattern-virtual-dom-area-shadow-dom-area.js`](examples/01-combined-pattern-virtual-dom-area-shadow-dom-area.js)

### Three-tier architecture diagram
```
┌──────────────────────────────────────┐
│  Application Layer (Virtual DOM)     │  State management, diffing
│  React/Vue component tree            │
├──────────────────────────────────────┤
│  Render Layer (DOM Manipulation)     │  Actual DOM operations
│  appendChild, textContent, etc.      │
├──────────────────────────────────────┤
│  Component Layer (Shadow DOM)        │  Encapsulation
│  Web Components, scoped styles       │
└──────────────────────────────────────┘
```

### When to use which approach

| Scenario | Recommended Approach |
|---|---|
| Simple page tweak | Vanilla DOM manipulation |
| Complex stateful app | Virtual DOM (React/Vue) |
| Reusable widget/library | Shadow DOM + Custom Elements |
| Third-party widget integration | Shadow DOM encapsulation |
| Micro-frontend architecture | Shadow DOM per micro-frontend |
| Design system components | Shadow DOM + Custom Elements |

> **Cách đọc bảng này:** cột **Scenario** là tình huống bạn gặp, cột **Recommended Approach** là cách làm gợi ý — tra theo tình huống của bạn, đừng học thuộc cả bảng.

## ✅ Điểm mạnh

Mục này tóm lợi ích khi phối hợp các tầng DOM đúng vai — "best of both worlds" là cụm từ trung tâm.

1. **Lợi ích kép**: cập nhật nhanh (Virtual DOM) + component an toàn, đóng gói (Shadow DOM).
2. **Giảm xung đột khi integrate**: widget Shadow DOM không bị CSS của Virtual DOM app làm hỏng.
3. **Tái sử dụng xuyên dự án**: component "bọc kín" nhập vào bất kỳ React/Vue app nào.
4. **Tách trách nhiệm rõ**: ai lo render, ai lo cô lập — dễ bảo trì.
5. **Lộ trình giải thích framework**: hiểu vì sao khái niệm này đi cùng nhau trong thực tế.
6. **Gradual migration**: giữ widget cũ (Shadow DOM) bên trong app mới (Virtual DOM).
7. **Best of both worlds**: performance của Virtual DOM + isolation của Shadow DOM.
8. **Framework flexibility**: chọn Virtual DOM cho app logic, Shadow DOM cho UI components.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này cảnh báo chi phí của việc "gom nhiều tầng": mỗi tầng có phí riêng, và hai tầng chồng sai chỗ còn tốn gấp đôi.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Đừng "cắm" Virtual DOM chồng Shadow DOM cùng chỗ một cách dư thừa** | Chồng Virtual DOM vào Shadow DOM cùng chỗ chỉ thêm overhead không cần thiết | Mỗi phần dùng đúng một tầng phù hợp vai trò của nó |
| 2 | **Shadow DOM cản trở diff của framework** nếu framework định vẽ trực tiếp vào bên trong | Framework không diff được khi vẽ trực tiếp vào trong Shadow DOM | Truyền content qua slot/composed, không để framework render trực tiếp vào shadow |
| 3 | **Virtual DOM render toàn bộ bằng `innerHTML`** (như demo) | Ghi lại toàn bộ bằng `innerHTML` làm mất focus/state form — sai bản chất "patch từng phần" | Diff và patch từng phần như `example1/helper.js` thay vì ghi lại toàn bộ |
| 4 | **Tăng độ phức tạp codebase** khi phối hai hệ | Phối hợp hai hệ VDOM + Shadow DOM làm codebase phức tạp hơn | Define architecture rõ ràng: tầng nào sở hữu phần UI nào |
| 5 | **Debug phức tạp hơn** | Trace issue phải hiểu cả hai tầng VDOM và Shadow DOM | Làm rõ ranh giới tầng; inspect từng layer bằng DevTools |
| 6 | **Performance overhead compound** | diff và shadow boundary mỗi cái có chi phí riêng — cộng dồn | Profile combined overhead để đảm bảo không hại performance |
| 7 | **Event communication across boundary** | Event không tự vượt qua shadow boundary lên document | Đặt `composed: true` (kèm `bubbles: true`) cho event vượt boundary |

> **Tóm gọn 1 câu:** Kết hợp nhiều tầng DOM như ăn mặc nhiều lớp áo: đúng thời tiết thì ấm, mặc chồng lung tung thì nặng và khó cử động — mỗi tầng chỉ giữ đúng vai của nó.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này liệt kê các kịch bản thực chiến: micro-frontend, widget third-party, design system, migration dần dần.

1. **App chính dùng Virtual DOM (React/Vue)** nhưng cần nhúng **widget/bộ sưu tập Web Components** có Shadow DOM.
2. **Xây micro-frontend / plugin** — mỗi plugin là component đóng gói, phần layout chung dùng Virtual DOM.
3. **Thiết kế giao diện ghép nối**: bảng điều khiển (Virtual DOM) + popup/badge thành phần riêng (Shadow DOM).
4. **Gradual migration** — giữ widget cũ (Shadow DOM) bên trong app mới (Virtual DOM).
5. **Third-party widget integration** — nhúng widget từ vendor mà không lo CSS conflict.
6. **Design system distribution** — ship components dưới dạng Web Components (Shadow DOM) cho nhiều frameworks.
7. **E-commerce product page** — Virtual DOM cho product config, Shadow DOM cho review widget từ third-party.

## 🎯 Ví dụ minh họa

Mục này gồm năm ví dụ từ combo demo cơ bản đến micro-frontend — mỗi ví dụ một tình huống phối hợp khác nhau.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Combo demo — Virtual DOM area + Shadow DOM area | Một trang có vùng VDOM-style render cạnh vùng Shadow DOM cô lập | [📄 `02-...area.js`](examples/02-vi-du-1-combo-demo-virtual-dom-area.js) |
| 2 | Shadow DOM component inside Virtual DOM app | `<stat-card>` Web Component nhúng trong dashboard render bằng innerHTML | [📄 `03-...virtual.js`](examples/03-vi-du-2-shadow-dom-component-inside-virtual.js) |
| 3 | Event communication across shadow boundary | `<counter-widget>` dispatch `count-change` composed ra parent | [📄 `04-...boundary.js`](examples/04-vi-du-3-event-communication-across-shadow-boundary.js) |
| 4 | Avoid redundant Virtual DOM inside Shadow DOM | ❌ ghi lại `innerHTML` vs ✅ targeted update trong Shadow DOM | [📄 `05-...inside.js`](examples/05-vi-du-4-avoid-redundant-virtual-dom-inside.js) |
| 5 | Micro-frontend with Shadow DOM | `<auth-micro-frontend>` là Shadow DOM component gắn vào app chính | [📄 `06-...dom.js`](examples/06-vi-du-5-micro-frontend-with-shadow-dom.js) |

## 🔬 So sánh với alternatives

| Architecture | Virtual DOM | Shadow DOM | DOM Manipulation | Best for |
|---|---|---|---|---|
| **Pure Vanilla** | ❌ | ❌ | ✅ | Small apps |
| **VDOM only** | ✅ | ❌ | ✅ (internal) | Complex SPAs |
| **Shadow only** | ❌ | ✅ | ✅ | Widget libraries |
| **Combined** | ✅ | ✅ | ✅ | Mixed apps, micro-frontend |

> **Cách đọc bảng này:** các cột ✅/❌ cho biết kiến trúc đó có dùng tầng nào; đọc theo dòng để thấy "Combined" là dòng duy nhất đủ cả ba — và cột **Best for** nói khi nào đáng trả giá đó.

## 📊 Performance & Best Practices

Mục này gom quy tắc sống còn khi phối nhiều tầng: mỗi tầng đúng vai, tránh double-wrap, và đo tổng overhead.

- **Use each layer for its purpose**: Virtual DOM for app-level state, Shadow DOM for component encapsulation.
- **Avoid double-wrapping**: don't put Virtual DOM inside Shadow DOM or vice versa unnecessarily.
- **Event composed**: use `composed: true` for events crossing shadow boundary.
- **Measure combined overhead**: profile to ensure combination doesn't hurt performance.
- **Clear boundaries**: document which layer owns which part of the UI.
- **Slot-based communication**: prefer slots over direct shadowRoot access from parent.
- **Lazy load shadow components**: chỉ create custom element khi cần render.

> **Tóm gọn 1 câu:** Phối tầng DOM thành công khi ranh giới rõ ràng: state của Virtual DOM, encapsulation của Shadow DOM, và không bao giờ bọc tầng này vào tầng kia chỉ vì "có vẻ an toàn hơn".

## 🔗 Liên kết chéo

- Xem thêm: `18_dom-apis/02_dom-advanced/03_virtual-dom/` — Virtual DOM details.
- Xem thêm: `18_dom-apis/02_dom-advanced/02_shadow-dom/` — Shadow DOM details.
- Xem thêm: `18_dom-apis/02_dom-advanced/01_manipulation/` — DOM manipulation.
- Xem thêm: `18_dom-apis/02_dom-advanced/05_reactivity/` — Reactivity levels comparison.
