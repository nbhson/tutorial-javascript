# DOM APIs — Cơ bản — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu tổng quan phần DOM cơ bản gồm những gì và học theo thứ tự nào. Đọc nó để định lộ trình trước khi lặn vào từng bài.

Phần này xây nền móng cho toàn bộ DOM — hãy hình dung DOM như **sơ đồ tổ chức của công ty**: mỗi phần tử là một nhân viên, có cấp trên (cha) và cấp dưới (con), và DOM API là bộ phận hành chính cho phép bạn hỏi thăm hoặc điều chuyển bất kỳ ai. Gồm hai nhóm chính:

### 01_f8-basic-dom — Chuỗi 12 bài thực hành (theo lộ trình F8)
Đi từ khái niệm đến nâng cao về DOM, mỗi thư mục con là một bài với code mở sẵn:

| # | Thư mục | Chủ đề | File chính |
|---|---|---|---|
| 1 | `1_dom-api` | HTML DOM là gì, DOM API là gì | `1.Html-Dom-Dom-Api.js` |
| 2 | `2_dom-object` | `document` — object gốc của DOM | `2.Dom-object.js` |
| 3 | `3_element` | Chọn element (id/class/tag/selector) | `app.js` + `index.html` |
| 4 | `4_attribute` | Thao tác attribute (`set/getAttribute`) | `app.js` + `index.html` |
| 5 | `5_text` | `innerText` vs `textContent` | `app.js` + `index.html` |
| 6 | `6_innerHTML-outerHTML` | Sửa nội dung / thẻ bao ngoài | `app.js` + `index.html` |
| 7 | `7_node-property` | Node property (`childNodes`, `children`, `sibling`...) | `app.js` + `index.html` |
| 8 | `8_dom-css-style` | Đổi style qua `element.style`, `Object.assign` | `app.js` + `index.html` |
| 9 | `9_class-property` | `classList.add/remove/contains/toggle` | `app.js` + `index.html` |
| 10 | `10_dom-event` | Gán sự kiện (`onclick`), object `MouseEvent` | `app.js` + `index.html` |
| 11 | `11_PreventDefault-StopPropagation` | Chặn hành vi mặc định & chặn nổi bọt | `app.js` + `index.html` |
| 12 | `12_EventListener` | `addEventListener`/`removeEventListener` | `app.js` + `index.html` |

> **Cách đọc bảng này:** đọc theo cột **#** từ 1 đến 12 — đó chính là thứ tự nên học; cột **Chủ đề** nói nhanh bài đó dạy gì, cột **File chính** là chỗ mở code ra chạy thử.

### 02_how-browser-reads-html — Rendering Pipeline
Trình duyệt nhận HTTP → parse HTML → dựng **DOM Tree + CSSOM** → kết hợp thành **Render Tree** → layout → paint → JS execution → `load`. Kèm nhiều ảnh minh họa (`DOM.png`, `HTML-Parsing.png`, `Painting-Phase*.png`, `node-structure-in-dom.png`).

Mấu chốt cần nắm ở phần cơ bản:
- **DOM là gì**: mô hình cây do W3C định nghĩa; **DOM API** là tập Web API truy xuất/chỉnh sửa cây đó.
- **Node vs Element**: node bao gồm element, text, comment; element chỉ là thẻ HTML.
- Cách **chọn phần tử**: `getElementById` (nhanh nhất), `querySelector`/`querySelectorAll` (phổ biến nhất).
- Cách **sửa nội dung**: `textContent` (an toàn), `innerHTML` (linh hoạt nhưng XSS risk).
- **Node property**: `childNodes` (kể text node), `children` (chỉ element).

> **Tóm gọn 1 câu:** Phần cơ bản này dạy bạn "vào vườn DOM": biết cây là gì, chọn đúng cây, và sửa cây mà không phá vườn.

## 📐 Cấu trúc / Cú pháp

Mục này dẫn tới các file ví dụ chạy được cho từng nhóm thao tác: chọn, sửa nội dung, node property, style/class và sự kiện.

### Chọn phần tử
> 📄 **Code ví dụ:** [`examples/01-chon-phan-tu.js`](examples/01-chon-phan-tu.js)

### Sửa nội dung
> 📄 **Code ví dụ:** [`examples/02-sua-noi-dung.js`](examples/02-sua-noi-dung.js)

### Node properties
> 📄 **Code ví dụ:** [`examples/03-node-properties.js`](examples/03-node-properties.js)

### Style và Class
> 📄 **Code ví dụ:** [`examples/04-style-va-class.js`](examples/04-style-va-class.js)

### Sự kiện
> 📄 **Code ví dụ:** [`examples/05-su-kien.js`](examples/05-su-kien.js)

## ✅ Điểm mạnh

Mục này tóm lý do bộ 12 bài đáng học theo thứ tự — từ cách tổ chức kiến thức tới tính "sẵn sàng phỏng vấn".

1. **Học theo cấp độ** — 12 bước từ lý thuyết tới sự kiện, đúng chuỗi phụ thuộc kiến thức.
2. **Thực hành ngay** — mỗi bài có `app.js`/`index.html` sẵn, chạy trong browser để xem kết quả.
3. **Bắt nhịp diff cho framework** — hiểu render pipeline trước khi học React/Vue.
4. **Kiến thức tổ chức theo mảng** — selector, attribute, text, style, class, event — đúng thứ tự hay dùng.
5. **Ghi chú ngay trong code** — các comment giải thích cặn kẽ từng dòng, tiện tự học.
6. **Zero setup** — mở `index.html` trong browser là chạy được, không cần install gì.
7. **Foundation cho advanced** — `02_dom-advanced` và `03_events` đều dựa trên kiến thức phần này.
8. **Interview-ready** — 12 chủ đề này là câu hỏi thường gặp trong phỏng vấn frontend.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "tập bẫy" của người đi trước: chỗ nào dễ sai, chỗ nào tốn thời gian debug nhất khi mới học DOM.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **`innerHTML` với dữ liệu người dùng gốc = lỗ hổng XSS** | HTML độc hại từ user được parse và execute | Dùng `textContent` khi chỉ cần text |
| 2 | **`querySelectorAll` trả NodeList tĩnh, không phải array** | Muốn dùng `map` sẽ lỗi vì NodeList không có array methods | Dùng `Array.from` hoặc `[...nodes]` để chuyển thành array |
| 3 | **`innerText` khác `textContent`** | `innerText` theo những gì hiển thị, `textContent` theo nguồn HTML — dễ nhầm | Nhớ sự khác biệt; `innerText` trigger layout recalculation → chậm hơn, tránh trong loop |
| 4 | **Sửa trực tiếp `className` khi có nhiều class** | Dễ duplicate class và parse sai | Dùng `classList.toggle/add/remove` an toàn hơn |
| 5 | **`getElementsByClassName`/`getElementsByTagName` trả HTMLCollection sống** | Tự cập nhật khi DOM đổi; `querySelectorAll` trả NodeList tĩnh — dễ nhầm khi dùng `length` | Nhớ live vs static; chọn đúng loại theo nhu cầu |
| 6 | **`setAttribute(name, value)` mới cho phép attribute không chuẩn** | Các thuộc tính hợp lệ thì buộc qua setter trực tiếp | Dùng setter trực tiếp cho thuộc tính chuẩn (ví dụ `link.href = ...`) |
| 7 | **Quên `event.stopPropagation()`** | Sự kiện vẫn lan lên phần tử cha | Gọi `stopPropagation()` khi cần chặn bubble |
| 8 | **`onclick` chỉ giữ được 1 handler** | Gán handler sau sẽ ghi đè handler trước | Nhiều handler thì dùng `addEventListener` |

> **Tóm gọn 1 câu:** Bẫy lớn nhất của DOM cơ bản nằm ở chỗ "có vẻ giống nhau": `innerText` khác `textContent`, NodeList khác array, sống (live) khác tĩnh — nhớ 1 câu là tránh được nửa đường.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này chỉ ra lúc nào bạn sẽ nhờ tới DOM API trong công việc thật, từ tự động hóa trang tới debug layout.

1. **Bạn mới học DOM** hoặc cần ôn lại nền tảng trước khi làm UI phức tạp.
2. **Cần chọn/sửa phần tử tự động trong trang** — thêm class, đổi text, thay attribute.
3. **Muốn hiểu vì sao trình duyệt vẽ lại trang** khi bạn sửa DOM (render pipeline).
4. **Làm foundation để hiểu các khái niệm nâng cao** ở `02_dom-advanced` (Shadow DOM, Virtual DOM, reactivity).
5. **Viết script tự động hóa trang** — greasemonkey/userjs style.
6. **Prototype nhanh** tính năng UI mà không muốn cài framework.
7. **Debug issue CSS/layout** — inspect DOM tree qua DevTools Elements panel.
8. **Tích hợp third-party widget** — inject DOM vào trang có sẵn.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Chọn + đổi text (bài 5) | Chọn h1, đọc/ghi `innerText` — so sánh với `innerHTML` | [📄 `06-...bai-5.js`](examples/06-vi-du-1-chon-oi-text-bai-5.js) |
| 2 | Node vs Element (bài 7) | `childNodes` kể cả text node, `children` chỉ element | [📄 `07-...bai-7.js`](examples/07-vi-du-2-node-vs-element-bai-7.js) |
| 3 | Sự kiện qua property (bài 10) | Gán `onclick` — chỉ giữ 1 handler, gán sau ghi đè trước | [📄 `08-...bai.js`](examples/08-vi-du-3-su-kien-qua-property-bai.js) |
| 4 | PreventDefault (bài 11) | Chặn navigate mặc định của link, trừ link được phép | [📄 `09-...bai-11.js`](examples/09-vi-du-4-preventdefault-bai-11.js) |
| 5 | Multiple listeners + gỡ listener (bài 12) | Gắn nhiều handler, `removeEventListener` sau 5s | [📄 `10-...bai.js`](examples/10-vi-du-5-multiple-listeners-go-listener-bai.js) |
| 6 | Batch DOM change với DocumentFragment | 100 lần append qua fragment — 1 reflow thay vì 100 | [📄 `11-...documentfragment.js`](examples/11-vi-du-6-batch-dom-change-voi-documentfragment.js) |
| 7 | Event delegation pattern | 1 listener ở table lo mọi td, kể cả td thêm mới | [📄 `12-...pattern.js`](examples/12-vi-du-7-event-delegation-pattern.js) |
| 8 | Render pipeline awareness | `DOMContentLoaded` để init, `load` cho code cần ảnh | [📄 `13-...awareness.js`](examples/13-vi-du-8-render-pipeline-awareness.js) |

## 🔬 So sánh với alternatives

Mục này đặt vanilla DOM cạnh jQuery, React/Vue để bạn biết lúc nào nên dùng cái gì — đọc trước khi quyết định "có cần framework không".

| Cách tiếp cận | Ưu điểm | Nhược điểm | Phù hợp khi |
|---|---|---|---|
| **Vanilla DOM (12 bài này)** | Không dependency, kiểm soát 100% | Bảo trì khó khi app lớn | Học tập, app nhỏ |
| **jQuery** | Selector mạnh, chainable | Thư viện nặng (~30KB) | Legacy project |
| **Vanilla + frameworks** |-best of both | Learning curve | App trung bình |
| **React/Vue** | Declarative, diff optimized | Overhead, dependency | App phức tạp |

> **Cách đọc bảng này:** so sánh theo cột **Phù hợp khi** trước — đó là cột ra quyết định; hai cột ưu/nhược chỉ là lý do đằng sau. App của bạn càng lớn, càng nghiêng về các dòng dưới.

## 📊 Performance & Best Practices

Mục này gom các thói quen giúp code DOM chạy nhanh: chọn đúng API, cache tham chiếu, gộp thao tác ghi.

- **`getElementById` nhanh nhất** — O(1) lookup, dùng khi có id.
- **`querySelector` đủ cho 90% case** — CSS selector mạnh, readable.
- **Cache reference** — gán `const el = document.querySelector(...)` thay vì gọi lặp trong loop.
- **Batch DOM writes** — gộp nhiều style/class changes thành một lần repaint.
- **Avoid synchronous layout read** — đọc `offsetWidth` rồi ghi `style.width` trong cùng loop gây layout thrashing.
- **Passive listener cho scroll** — `addEventListener('scroll', fn, { passive: true })` giúp browser optimize scroll.
- **DOMContentLoaded vs load** — DOMContentLoaded sớm hơn, dùng cho init app; load muộn hơn, dùng cho image-dependent code.

> **Tóm gọn 1 câu:** DOM nhanh hay chậm do thói quen: chọn đúng API, cache trước, ghi gộp sau — đừng chạm DOM nhiều hơn mức cần.

## 🔗 Liên kết chéo

- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/` — 12 bài chi tiết từng chủ đề.
- Xem thêm: `18_dom-apis/01_dom-basics/02_how-browser-reads-html/` — rendering pipeline.
- Xem thêm: `18_dom-apis/02_dom-advanced/` — DOM manipulation, Shadow DOM, Virtual DOM.
- Xem thêm: `18_dom-apis/03_events/` — event system chi tiết.
- Xem thêm: `17_memory-management/` — DOM node và memory leak relationship.
- Xem thêm: `19_browser-devtools/` — debug DOM qua Elements/Console panels.
