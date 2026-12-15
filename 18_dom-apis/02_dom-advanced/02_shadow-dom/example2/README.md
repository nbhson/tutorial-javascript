# Shadow DOM — Example 2: Slot Content Projection — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu ví dụ về `<slot>` — cách đưa nội dung từ ngoài vào trong shadow DOM. Đọc nó để hiểu component đóng kín vẫn có "cửa" nhận nội dung.

**`<slot>`** cho phép content từ **light DOM** (bên ngoài) được đưa vào **shadow DOM** — gọi là **content projection**. Ví von: như **khe cắm thẻ ATM** — máy (shadow DOM) vẫn kín, nhưng ai cũng có thể thẻ của mình (light DOM) vào đúng khe. Tương tự React's `props.children`.

> 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)
> 📄 **Code ví dụ:** [`examples/02-khai-niem-cot-loi.html`](examples/02-khai-niem-cot-loi.html)

### Loại slot

| Loại | Mô tả |
|---|---|
| **Default slot** | Không có `name` attribute — nhận content không đánh dấu `slot` |
| **Named slot** | Có `name` attribute — nhận content có `slot="name"` attribute |
| **Fallback content** | Content bên trong `<slot>` tag — hiện khi không có light DOM content project vào |

> **Cách đọc bảng này:** mỗi dòng là một kiểu "khe" — đọc cột **Loại** rồi tới **Mô tả** để biết khe nào nhận nội dung nào; `default` nhận tất cả nội dung không đánh tên, `named` chỉ nhận đúng thẻ có `slot="tên"`, còn fallback là "món dự phòng" hiện khi khe trống.

### `::slotted()` selector
Dùng để style element được project vào slot từ bên trong shadow CSS:
> 📄 **Code ví dụ:** [`examples/03-slotted-selector.css`](examples/03-slotted-selector.css)

> **Tóm gọn 1 câu:** `<slot>` là khe cắm nội dung của hộp kín Shadow DOM — khe thường nhận mọi thứ, khe có tên chỉ nhận đúng thẻ đánh tên, khe trống thì hiện fallback.

## 📐 Cấu trúc / Cú pháp

Mục này dẫn tới các file ví dụ về slot: card component, nhiều named slots, và fallback content.

### Card component với slot
> 📄 **Code ví dụ:** [`examples/04-card-component-voi-slot.js`](examples/04-card-component-voi-slot.js)
> 📄 **Code ví dụ:** [`examples/05-card-component-voi-slot.html`](examples/05-card-component-voi-slot.html)

### Multiple named slots
> 📄 **Code ví dụ:** [`examples/06-multiple-named-slots.js`](examples/06-multiple-named-slots.js)

### Slot với fallback content
> 📄 **Code ví dụ:** [`examples/07-slot-voi-fallback-content.js`](examples/07-slot-voi-fallback-content.js)

## ✅ Điểm mạnh

Mục này tóm vì sao slot khiến component "mở cửa thông minh": kín style nhưng vẫn cho consumer tự do nội dung.

1. **Component reusable** — consumer custom hóa phần content qua slot.
2. **Giữ scope CSS của shadow DOM** — style nội bộ không bị ảnh hưởng bởi light DOM.
3. **Tương tự JSX `children` prop** trong React — familiar pattern cho React developers.
4. **Multiple slots** — chia content thành header/body/footer areas.
5. **Fallback content** — component vẫn hoạt động đẹp khi không có slot content.
6. **`::slotted()` styling** — style projected content từ trong shadow CSS.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là tập bẫy của slot: nội dung ai sở hữu, style ai áp, và những gì slot không làm được.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Slot không có `name` = default slot** | Slot không `name` nhận mọi content không đánh dấu `slot` từ light DOM | Đánh dấu content bằng `slot="name"` khi cần hướng vào named slot |
| 2 | **Nhiều default slot cùng tên sẽ được hợp nhất (merged)** | Nhiều default slot bị merge — toàn bộ unlabeled content vào cùng một slot | Dùng named slot khi cần tách các vùng content riêng biệt |
| 3 | **`::slotted(selector)`** chỉ áp dụng cho element trực tiếp trong slot, không recursive | `::slotted()` chỉ style element trực tiếp trong slot, không chạm descendents sâu hơn | Style element trực tiếp của slot; style sâu hơn để cho CSS light DOM |
| 4 | **Light DOM CSS vẫn ảnh hưởng** đến slotted content trước khi vào shadow | Slotted content giữ style từ light DOM — shadow CSS chỉ override sau | Chú ý style phía light DOM; dùng `::slotted()` để target đúng |
| 5 | **Slot chỉ project element, không project text trực tiếp** | Slot không project text thô trực tiếp — text phải nằm trong element | Wrap text trong element (vd `<span>`) trước khi project vào slot |
| 6 | **Dynamic slot content** | Thêm/bớt slotted element sau khi render cần update thủ công | Manual update khi thêm/xóa slotted element, hoặc re-render component |

> **Tóm gọn 1 câu:** Nhớ nguyên tắc "nội dung của khách, khung của chủ": slot chỉ project element và giữ nguyên style của light DOM — muốn chỉnh phải qua `::slotted` và chỉ được một tầng sâu.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này liệt kê các component hay dùng slot: card, modal, layout wrapper, button icon.

1. **Card component** với header/body/footer linh hoạt.
2. **Modal/dialog** có custom content — title, body, actions slots.
3. **Layout wrapper** (sidebar + main + aside) — flexible content areas.
4. **Button với icon slot** — icon + label flexibly.
5. **Table component** — custom header cells, row templates.
6. **Accordion/Tabs** — each panel content từ consumer.

## 🎯 Ví dụ minh họa

Mục này gồm năm ví dụ từ card component đến dashboard layout nhiều slot — mỗi ví dụ có cả file `.js` và `.html` để mở chạy ngay.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Card component với slot | `<my-card>` với named slot `media` + default slot, `::slotted(img)` | [📄 `08-...slot.js`](examples/08-vi-du-1-card-component-voi-slot.js) · [📄 `09-...slot.html`](examples/09-vi-du-1-card-component-voi-slot.html) |
| 2 | Modal với slots | `<app-modal>` slots `title`/`footer` + default body, nút đóng | [📄 `10-...slots.js`](examples/10-vi-du-2-modal-voi-slots.js) · [📄 `11-...slots.html`](examples/11-vi-du-2-modal-voi-slots.html) |
| 3 | Button với icon slot | `<icon-btn>` slot `icon` + default label, `::slotted(svg)` resize icon | [📄 `12-...slot.js`](examples/12-vi-du-3-button-voi-icon-slot.js) · [📄 `13-...slot.html`](examples/13-vi-du-3-button-voi-icon-slot.html) |
| 4 | Fallback content trong slot | `<panel>` hiện empty state khi slot không có content | [📄 `14-...slot.js`](examples/14-vi-du-4-fallback-content-trong-slot.js) |
| 5 | Multiple named slots — Dashboard layout | `<dashboard-layout>` grid với slots `header`, `sidebar`, `footer` | [📄 `15-...layout.js`](examples/15-vi-du-5-multiple-named-slots-dashboard-layout.js) |

## 🔗 Liên kết chéo

- Xem thêm: `18_dom-apis/02_dom-advanced/02_shadow-dom/` — Shadow DOM tổng quan.
- Xem thêm: `18_dom-apis/02_dom-advanced/02_shadow-dom/example1/` — basic Shadow DOM.
- File tham khảo: `app.js`, `index.html`, `style.css` trong folder `example2/`.
