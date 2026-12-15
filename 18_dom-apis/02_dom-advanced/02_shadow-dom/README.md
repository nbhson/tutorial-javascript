# Shadow DOM — Encapsulation cho Component UI — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này giải thích Shadow DOM là gì và vì sao nó gọi là "công nghệ đóng gói". Đọc nó để hiểu cách tạo một khu DOM "phòng kín" không bị CSS bên ngoài xen vào.

**Shadow DOM** là công nghệ Web Components cho phép **gắn một cây DOM con riêng biệt** vào một element (gọi là **Shadow Host**) và bao nó trong **Shadow Boundary** — ranh giới cách ly. Ví von dễ nhớ nhất: như **bọc đồ trong hộp kín có niêm phong** — đồ trong hộp không bị bẩn bên ngoài dính vào, và bạn cũng không nhìn xuyên được vào trong hộp:

- **Shadow Host**: phần tử thường của trang mà bạn gắn Shadow DOM vào (`host.attachShadow({ mode: 'open'|'closed' })`).
- **Shadow Tree**: cây DOM ẩn bên trong host — bao gồm style và các element riêng.
- **Shadow Boundary**: "hộp kín" — **CSS và DOM bên trong không bị ảnh hưởng bởi trang**, và ngược lại, trang không nhìn thấy hay chỉnh được nội dung bên trong (khi mode `closed` càng chặt).

Mục tiêu: **encapsulation (đóng gói)** — build UI component **tái sử dụng độc lập** mà không lo xung đột style với phần còn lại của trang: không "CSS leak" ra ngoài, không bị CSS toàn cục xâm nhập, selector nội bộ không đụng nhau. Cùng với `customElements.define`, đây chính là bộ khung của tiêu chuẩn **Web Components** (như thẻ `<video>`, `<input>` nội bộ trình duyệt cũng dùng shadow tree).

### Shadow DOM mode

| Mode | Đặc điểm |
|---|---|
| `open` | `host.shadowRoot` truy cập được từ bên ngoài — thuận tiện cho debug |
| `closed` | `host.shadowRoot` trả về `null` — encapsulation strict hơn |

> **Cách đọc bảng này:** bảng chỉ 2 dòng, mỗi dòng một "mức độ khóa cửa": `open` là cửa hở (ai cũng vào được), `closed` là cửa khóa (bên ngoài không thấy). Mới học thì chọn `open` cho dễ debug.

**Lưu ý quan trọng**: `closed` mode không tuyệt đối — vẫn có thể leak qua `inspect()` trong DevTools. Đây là security qua obscurity, không phải encryption.

### Slot — content projection
`<slot>` cho phép content từ **light DOM** (bên ngoài) được đưa vào **shadow DOM** — gọi là **content projection**. Ví von: như **khe cắm thẻ** trên hộp kín — hộp vẫn kín, nhưng bạn có thể thả nội dung từ ngoài vào đúng khe đó. Tương tự React's `props.children`.

> 📄 **Code ví dụ:** [`examples/01-slot-content-projection.html`](examples/01-slot-content-projection.html)

Thư mục này có 2 ví dụ:
- `example1/app.js` — tạo shadow DOM **mode `closed`** trên `#appContainer`, thêm một `<div>` chữ "Hello from Shadow DOM!" cùng class `red_color`.
- `example2/app.js` — định nghĩa **custom element** `<custom-widget>` với shadow root **mode `open`**, style qua `:host`, đăng ký bằng `customElements.define`.

> **Tóm gọn 1 câu:** Shadow DOM là "hộp kín có niêm phong" gắn vào element — CSS và DOM bên trong không ai đụng được, và `<slot>` là khe thả nội dung từ ngoài vào.

## 📐 Cấu trúc / Cú pháp

Mục này dẫn tới các file ví dụ chia theo chủ đề: shadow DOM cơ bản, custom element, slot và CSS scoping.

### Basic shadow DOM
> 📄 **Code ví dụ:** [`examples/02-basic-shadow-dom.js`](examples/02-basic-shadow-dom.js)

### Custom element với shadow DOM
> 📄 **Code ví dụ:** [`examples/03-custom-element-voi-shadow-dom.js`](examples/03-custom-element-voi-shadow-dom.js)

### Slot content projection
> 📄 **Code ví dụ:** [`examples/04-slot-content-projection.js`](examples/04-slot-content-projection.js)

### CSS scoping trong shadow DOM
> 📄 **Code ví dụ:** [`examples/05-css-scoping-trong-shadow-dom.css`](examples/05-css-scoping-trong-shadow-dom.css)

## ✅ Điểm mạnh

Mục này tóm lợi ích của encapsulation kiểu Shadow DOM — từ cô lập CSS đến khả năng chạy xuyên framework.

1. **Cô lập CSS triệt để** — style component không "tràn" ra trang, không bị trang làm hỏng.
2. **Che giấu cấu trúc nội bộ** — logic/DOM bên trong là chi tiết cài đặt — truy cập bên ngoài bị hạn chế.
3. **Tái sử dụng an toàn** — cùng một component dùng nhiều nơi, nhiều dự án mà không đụng nhau.
4. **Bảo mật kiểu** — ngăn thành phần bên ngoài (thư viện UI tích hợp) làm rối giao diện.
5. **Hiệu năng render tốt hơn** — trình duyệt biết rõ phạm vi, quản lý style scoped hiệu quả.
6. **Standard Web Components** — tích hợp sẵn trong browser, không cần polyfill (trừ IE).
7. **Cross-framework** — Web Components chạy được trong React, Vue, Angular cùng lúc.
8. **Slot-based API** — consumer customize content qua slot, component giữ structure.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này nói về cái giá của "hộp kín": khi tường quá dày, chính bạn cũng khó gửi dữ liệu, sự kiện và debug qua nó.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Giao tiếp ngoài-trong khó hơn** | Truyền dữ liệu/sự kiện qua shadow boundary không tự động — dễ "kẹt" bên ngoài | Truyền qua attributes, events, hoặc `composed: true` |
| 2 | **Mode `closed` hạn chế debug** | DevTools và code ngoài không mở được `shadowRoot` để xem bên trong | Prefer `mode: 'open'` khi development, chỉ cân nhắc `closed` khi production |
| 3 | **Style slider/các pseudo-class** | Một số style/pseudo-class bên trong shadow tree hoạt động giới hạn hơn | Kiểm tra kỹ hành vi style trong shadow; dùng `:host`/`::slotted()` đúng chỗ |
| 4 | **Đúng một mình Shadow DOM (không kèm `customElements`)** | Chỉ là cách cô lập — chưa phải "component đầy đủ" | Kết hợp Shadow DOM với `customElements.define` để có Web Components đầy đủ |
| 5 | **CSS variables inheritance** | CSS custom properties từ host vẫn inherited vào shadow — dễ gây nhầm lẫn scope | Đặt style qua context `:host` trong shadow root |
| 6 | **Event composed** | Sự kiện không composed mặc định không vượt qua shadow boundary lên document | Đặt `composed: true` (và `bubbles: true`) cho CustomEvent cần vượt boundary |
| 7 | **Third-party library integration** | Một số thư viện (chart, map) không hoạt động tốt bên trong shadow DOM | Test thư viện bên trong shadow trước khi tích hợp; cân nhắc render ngoài shadow |

> **Tóm gọn 1 câu:** Shadow DOM đóng càng kín càng an toàn — nhưng event, style và thư viện bên ngoài muốn "qua cửa" thì phải đi đúng lối (composed event, `:host`, slot).

## 💡 Khi nào dùng — Tình huống thực tế

Mục này chỉ ra các tình huống cần cách ly style thật sự: widget bán trên marketplace, plugin nhiều app chung trang, design system.

1. **Xây dựng thư viện/marketplace UI widget** cần bọc kín style và hành vi.
2. **Tổ chức multiple apps / plugin** trên cùng trang mà không được xung đột CSS.
3. **Build Web Components** để tái sử dụng xuyên framework (dùng trong React lẫn Vue).
4. **Nhúng third-party UI** mà không thể kiểm soát CSS toàn cục.
5. **Design system component** — cách ly style giữa các component trong design system.
6. **Iframe alternative** — Shadow DOM nhẹ hơn iframe, cùng encapsulation level.
7. **Learn scoped CSS concept** — rèn luyện trước khi gặp scoped CSS của Vue (`<style scoped>`) hay CSS Modules.

## 🎯 Ví dụ minh họa

Mục này đi từ shadow DOM cơ bản đến custom element, slot và so sánh open/closed — mỗi ví dụ một file chạy được.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Shadow DOM basic (example1 pattern) | `attachShadow({ mode: 'closed' })` + thêm div — ngoài không truy cập được | [📄 `06-...pattern.js`](examples/06-vi-du-1-shadow-dom-basic-example1-pattern.js) |
| 2 | Custom element (example2 pattern) | `CustomWidget extends HTMLElement`, style qua `:host`, `customElements.define` | [📄 `07-...pattern.js`](examples/07-vi-du-2-custom-element-example2-pattern.js) |
| 3 | Slot content projection | `<slot>` nhận content từ light DOM + `::slotted(*)`, theme theo attribute | [📄 `08-...projection.js`](examples/08-vi-du-3-slot-content-projection.js) |
| 4 | Read attribute in custom element | `connectedCallback` đọc `getAttribute('name')` rồi render vào shadow | [📄 `09-...element.js`](examples/09-vi-du-4-read-attribute-in-custom-element.js) |
| 5 | Open vs Closed mode comparison | `open` cho `shadowRoot` truy cập được; `closed` trả `null` từ bên ngoài | [📄 `10-...comparison.js`](examples/10-vi-du-5-open-vs-closed-mode-comparison.js) |
| 6 | Event passing through shadow boundary | CustomEvent `composed: true, bubbles: true` vượt boundary ra document | [📄 `11-...boundary.js`](examples/11-vi-du-6-event-passing-through-shadow-boundary.js) |

## 🔬 So sánh với alternatives

Mục này đặt Shadow DOM cạnh các cách cách ly CSS khác để bạn chọn đúng "mức đóng gói" cho nhu cầu.

| Approach | Encapsulation | Browser Support | Complexity | Bundle Size |
|---|---|---|---|---|
| **Shadow DOM** | ✅ Strong | ✅ Modern browsers | Trung bình | 0KB (native) |
| **CSS Modules** | ✅ Scoped | ✅ Cần build | Thấp | ~5KB tooling |
| **Scoped CSS (Vue)** | ✅ Scoped | ✅ Cần build | Thấp | ~3KB tooling |
| **Iframe** | ✅ Very strong | ✅ Tất cả | Cao | Overhead nặng |
| **BEM naming** | ⚠️ Convention only | ✅ Tất cả | Thấp | 0KB |
| **Inline styles** | ⚠️ Partial | ✅ Tất cả | Thấp | 0KB |

> **Cách đọc bảng này:** cột **Encapsulation** là cột quan trọng nhất — nó nói mức cách ly thật sự (✅) hay chỉ là "cam kết hứa suông" (⚠️ convention). So Shadow DOM với iframe để thấy hai mức đóng gói mạnh nhất, và với BEM để thấy khác biệt giữa chuẩn và quy ước.

## 📊 Performance & Best Practices

Mục này gom các thói quen tốt khi làm việc với Shadow DOM: chọn mode, style đúng chỗ, và kết hợp với Custom Elements.

- **Prefer `mode: 'open'`** trong development — dễ debug qua DevTools.
- **Use `:host` selector** để style host element từ trong shadow — cleanest approach.
- **Use `::slotted()`** để style projected content — precise targeting.
- **Custom events with `composed: true`** — cần thiết để event vượt qua shadow boundary.
- **Keep shadow DOM small** — nhiều shadow roots trong cùng trang có overhead.
- **Test cross-browser** — Shadow DOM support tốt trên modern browsers, nhưng IE không support.
- **Combine with Custom Elements** — Shadow DOM + Custom Elements + HTML Templates = đầy đủ Web Components.
- **Avoid deep nesting** — shadow DOM trong shadow DOM (nested shadow) rarely needed, phức tạp hóa debug.

> **Tóm gọn 1 câu:** Dùng Shadow DOM như dùng tủ khóa: dev thì để `open` cho tiện soi, lên production mới nghĩ tới `closed`, và đừng lồng tủ trong tủ nếu không cần.

## 🔗 Liên kết chéo

- Xem thêm: `18_dom-apis/02_dom-advanced/02_shadow-dom/example1/` — basic encapsulation demo.
- Xem thêm: `18_dom-apis/02_dom-advanced/02_shadow-dom/example2/` — slot content projection.
- Xem thêm: `18_dom-apis/02_dom-advanced/03_virtual-dom/` — Virtual DOM so với Shadow DOM.
- Xem thêm: `18_dom-apis/02_dom-advanced/04_dom-combination/` — kết hợp cả hai.
- Xem thêm: `17_memory-management/04_meta-programming/` — Proxy foundation cho reactivity.
- Ảnh: `rdxxidul7q_4.png`, `id968au9dy_1.png` — hidden class visualization.
