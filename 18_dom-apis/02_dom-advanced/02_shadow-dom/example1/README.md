# Shadow DOM — Example 1: Basic Encapsulation — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu ví dụ đầu tiên về Shadow DOM — cách bọc markup và style trong một "shadow tree" tách biệt. Đọc nó để thấy encapsulation chạy thật như thế nào.

**Shadow DOM** là kỹ thuật đóng gói markup + style bên trong một "shadow tree" tách biệt khỏi main document DOM. Element chứa shadow tree gọi là **shadow host**. Ví von: như **phòng riêng trong chung cư** — bạn trang trí trong phòng thế nào cũng được, hàng xóm (trang chính) không nhìn thấy và cũng không bị ảnh hưởng.

> 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

### Mode: open vs closed

| Mode | Đặc điểm | Debugging | Use case |
|---|---|---|---|
| `open` | `host.shadowRoot` truy cập được từ bên ngoài | Dễ — DevTools hiển thị shadow tree | Development, debugging |
| `closed` | `host.shadowRoot` trả về `null` | Khó — phải qua DevTools Elements panel | Production, strict encapsulation |

> **Cách đọc bảng này:** so sánh 2 dòng theo cột **Debugging** — đó là khác biệt thực tế nhất khi mới học; cột **Use case** gợi ý mode nên dùng cho từng môi trường.

**Lưu ý**: `closed` mode không tuyệt đối bảo mật — DevTools vẫn hiển thị shadow tree trong Elements panel. Đây là encapsulation qua API, không phải security.

### CSS scoping trong Shadow DOM

- CSS trong shadow root **chỉ ảnh hưởng** đến nội dung trong shadow tree.
- CSS từ main document **không ảnh hưởng** được vào shadow tree.
- `:host` selector — target chính host element từ trong shadow.
- `::slotted(selector)` — target element được project vào slot từ light DOM.

> **Tóm gọn 1 câu:** Shadow DOM là "phòng riêng cách âm": CSS trong đó không rò ra, CSS ngoài không lọt vào — `:host` và `::slotted` là hai cánh cửa điều khiển style qua ranh giới.

## 📐 Cấu trúc / Cú pháp

Mục này dẫn tới ba file ví dụ: shadow DOM cơ bản, so sánh CSS scope trong/ngoài shadow, và `:host` selector.

### Shadow DOM cơ bản
> 📄 **Code ví dụ:** [`examples/02-shadow-dom-co-ban.js`](examples/02-shadow-dom-co-ban.js)

### So sánh CSS scope
> 📄 **Code ví dụ:** [`examples/03-so-sanh-css-scope.html`](examples/03-so-sanh-css-scope.html)
→ `.box` trong shadow luôn đỏ, `.box` bên ngoài luôn xanh — **không ảnh hưởng lẫn nhau**.

### Host selector
> 📄 **Code ví dụ:** [`examples/04-host-selector.css`](examples/04-host-selector.css)

## ✅ Điểm mạnh

Mục này tóm lợi ích cốt lõi của encapsulation — đọc để hiểu vì sao component "tự vệ" được hoàn toàn.

1. **Style bên trong không rò rỉ ra ngoài** — CSS global không ảnh hưởng, component tự chứa đầy đủ style.
2. **HTML/CSS bên trong không bị CSS global ghi đè** (trừ `::part` / `::slotted`) — encapsulation là thật.
3. **Basis của Web Components** — component tự chứa đầy đủ markup + style + behavior.
4. **Reusable across projects** — copy component sang project khác, style không xung đột.
5. **Performance** — browser có thể optimize style resolution tốt hơn với scoped CSS.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này nhắc bạn không đặt niềm tin sai chỗ: `closed` không phải khóa bảo mật, và query từ ngoài không vào được shadow.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **`closed` không tuyệt đối** | `closed` mode vẫn leak qua `inspect()` DevTools — không phải security | Đừng dựa vào `closed` mode cho security; không đặt bí mật trong shadow |
| 2 | **Shadow DOM không share CSS variables từ host** trừ khi define `:host` | CSS custom properties từ host vẫn được inherited vào shadow — cách ly không tuyệt đối | Define style qua context `:host` trong shadow root |
| 3 | **Debug khó hơn** | Element bị "ẩn" trong shadow boundary — soi xét phức tạp hơn DOM thường | Dùng mode `open` khi development; mở DevTools Elements panel để xem shadow tree |
| 4 | **Không được iframe sandbox nếu không cho `allow-same-origin`** | Shadow DOM trong iframe gặp restrictions khi thiếu `allow-same-origin` | Cấu hình sandbox flags của iframe phù hợp khi nhúng |
| 5 | **`computedStyle` từ ngoài không đọc được shadow internals** | `getComputedStyle(host)` từ bên ngoài không hiển thị styles trong shadow | Đọc styles qua `shadowRoot` (chỉ khả thi với mode `open`) |
| 6 | **JavaScript query từ ngoài không vào được shadow** | `host.querySelector('.box')` không tìm thấy element trong shadow tree | Query qua `shadowRoot.querySelector` (cần mode `open`) |

> **Tóm gọn 1 câu:** Bẫy số một: `closed` chỉ là "đóng cửa từ API", không phải két sắt — DevTools vẫn soi được, nên đừng đặt bí mật gì trong đó.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này chỉ ra lúc nào encapsulation kiểu shadow là lựa chọn đúng: web component, widget nhúng, design system.

1. **Web Components tái sử dụng** (custom element + shadow) — component tự chứa đầy đủ.
2. **Widget nhúng từ bên thứ ba** (iframe alternative) — nhẹ hơn iframe, cùng encapsulation.
3. **Design system component** cách ly style — button, card, modal reusableAcross projects.
4. **Third-party ads/widgets** — prevent CSS conflicts với main site.
5. **Library distribution** — ship component với scoped style, consumer không cần config.

## 🎯 Ví dụ minh họa

Mục này gồm ba ví dụ tăng dần: shadow DOM basic, modal đóng gói, và component nhận theme.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Shadow DOM basic | `attachShadow({ mode: 'open' })` + style scoped — CSS global không ảnh hưởng | [📄 `05-...basic.js`](examples/05-vi-du-1-shadow-dom-basic.js) |
| 2 | Encapsulated modal component | Custom element `<app-modal>` đóng gói hoàn toàn, đóng/mở qua attribute | [📄 `06-...component.js`](examples/06-vi-du-2-encapsulated-modal-component.js) |
| 3 | Theme-aware shadow component | Card dùng `:host` đọc CSS variables từ ngoài + named slot | [📄 `07-...component.js`](examples/07-vi-du-3-theme-aware-shadow-component.js) |

## 🔗 Liên kết chéo

- Xem thêm: `18_dom-apis/02_dom-advanced/02_shadow-dom/` — Shadow DOM tổng quan.
- Xem thêm: `18_dom-apis/02_dom-advanced/02_shadow-dom/example2/` — slot content projection.
- File tham khảo: `app.js`, `index.html`, `style.css` trong folder `example1/`.
