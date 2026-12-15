# F8 Basic DOM — 12 Bài Nền Tảng — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Chuỗi **12 bài thực hành** (phong cách F8) đi từ khái niệm đến nâng cao về DOM. Hãy hình dung DOM như sơ đồ tổ chức của một công ty: mỗi thẻ HTML là một nhân viên, muốn giao việc (đổi nội dung, gắn sự kiện) thì phải biết tên/vị trí người đó. Mỗi thư mục con là một bài với code mở sẵn — hầu hết gồm `app.js` + `index.html`, bạn mở `index.html` trên trình duyệt và bấm Console để xem output.

### Lộ trình chi tiết

Mục này là bản đồ 12 bài — đọc để biết hành trình học đi qua đâu và mỗi trạm học cái gì.

| # | Thư mục | Chủ đề | File chính | Nội dung chính |
|---|---|---|---|---|
| 1 | `1_dom-api` | HTML DOM là gì, DOM API là gì | `1.Html-Dom-Dom-Api.js` | `document` object, cấu trúc cây |
| 2 | `2_dom-object` | `document` — object gốc của DOM | `2.Dom-object.js` | `title`, `URL`, `cookie`, `location` |
| 3 | `3_element` | Chọn element (id/class/tag/selector) | `app.js` + `index.html` | `getElementById`, `querySelector`, `querySelectorAll` |
| 4 | `4_attribute` | Thao tác attribute | `app.js` + `index.html` | `getAttribute`, `setAttribute`, `dataset` |
| 5 | `5_text` | `innerText` vs `textContent` | `app.js` + `index.html` | Khác biệt parse HTML vs raw text |
| 6 | `6_innerHTML-outerHTML` | Sửa nội dung / thẻ bao ngoài | `app.js` + `index.html` | `innerHTML`, `insertAdjacentHTML`, XSS safety |
| 7 | `7_node-property` | Node property | `app.js` + `index.html` | `childNodes`, `children`, `sibling` |
| 8 | `8_dom-css-style` | Đổi style qua JS | `app.js` + `index.html` | `element.style`, `getComputedStyle` |
| 9 | `9_class-property` | `classList` methods | `app.js` + `index.html` | `add`, `remove`, `toggle`, `contains` |
| 10 | `10_dom-event` | Gán sự kiện qua property | `app.js` + `index.html` | `onclick`, `MouseEvent` |
| 11 | `11_PreventDefault-StopPropagation` | Chặn hành vi mặc định & bubbling | `app.js` + `index.html` | `preventDefault()`, `stopPropagation()` |
| 12 | `12_EventListener` | `addEventListener`/`removeEventListener` | `app.js` + `index.html` | Multiple handlers, options, cleanup |

> **Cách đọc bảng này:** mỗi dòng là một bài học, xếp theo thứ tự nên học — đi dọc cột "Chủ đề" là thấy lộ trình từ "DOM là gì" lên tới xử lý sự kiện; muốn vào ngay bài nào thì theo cột "Thư mục".

### Điểm mấu chốt để bật ra ngay

Mục này chắt lọc 6 ý "nhớ ngay cả khi ngủ" — đọc để ôn nhanh mà không cần mở lại từng bài.

- **HTML DOM**: chuẩn mô hình do W3C; **DOM API**: bộ Web API để JS truy/xuất và chỉnh sửa model đó.
- `document` là object đại diện toàn bộ website — mọi truy cập đều qua nó.
- `innerHTML` phân tích thẻ HTML; `innerText`/`textContent` chỉ là text (bài 5).
- **Node ≠ Element**: `childNodes` tính cả "text node"; `children` chỉ tính element (bài 7).
- Sự kiện: `onclick` gán được một handler; `addEventListener` cho nhiều handler và có thể gỡ (bài 10, 12).
- `preventDefault` chặn hành vi mặc định (link không navigate); `stopPropagation` chặn bubbling lên parent.

> **Tóm gọn 1 câu:** Chuỗi 12 bài này là "gym luyện tay" cho DOM — mỗi bài một nhóm cơ, từ chọn element, sửa nội dung, tới bắt sự kiện.

## 📐 Cấu trúc / Cú pháp — Tổng hợp 12 bài

Mục này gom code ví dụ theo từng bài — đọc khi muốn tra nhanh cú pháp của một bài cụ thể.

### Bài 1-2: Document basics
> 📄 **Code ví dụ:** [`examples/01-bai-1-2-document-basics.js`](examples/01-bai-1-2-document-basics.js)

### Bài 3: Element selection
> 📄 **Code ví dụ:** [`examples/02-bai-3-element-selection.js`](examples/02-bai-3-element-selection.js)

### Bài 4: Attribute CRUD
> 📄 **Code ví dụ:** [`examples/03-bai-4-attribute-crud.js`](examples/03-bai-4-attribute-crud.js)

### Bài 5: Text content
> 📄 **Code ví dụ:** [`examples/04-bai-5-text-content.js`](examples/04-bai-5-text-content.js)

### Bài 6: HTML content
> 📄 **Code ví dụ:** [`examples/05-bai-6-html-content.js`](examples/05-bai-6-html-content.js)

### Bài 7: Node properties
> 📄 **Code ví dụ:** [`examples/06-bai-7-node-properties.js`](examples/06-bai-7-node-properties.js)

### Bài 8: CSS style
> 📄 **Code ví dụ:** [`examples/07-bai-8-css-style.js`](examples/07-bai-8-css-style.js)

### Bài 9: classList
> 📄 **Code ví dụ:** [`examples/08-bai-9-classlist.js`](examples/08-bai-9-classlist.js)

### Bài 10: DOM event property
> 📄 **Code ví dụ:** [`examples/09-bai-10-dom-event-property.js`](examples/09-bai-10-dom-event-property.js)

### Bài 11: PreventDefault & StopPropagation
> 📄 **Code ví dụ:** [`examples/10-bai-11-preventdefault-stoppropagation.js`](examples/10-bai-11-preventdefault-stoppropagation.js)

### Bài 12: EventListener
> 📄 **Code ví dụ:** [`examples/11-bai-12-eventlistener.js`](examples/11-bai-12-eventlistener.js)

## ✅ Điểm mạnh

1. **Lộ trình bài bản** — 12 bước từ lý thuyết tới sự kiện, đúng chuỗi phụ thuộc kiến thức.
2. **Mỗi bài có code chạy được** — workflow mở `index.html` → xem Console → sửa thử, không cần cài đặt.
3. **Ghi chú ngay trong code** — các comment giải thích cặn kẽ từng dòng, tiện tự học.
4. **Bao phủ đủ API tần suất cao** — selector, attribute, text, HTML, style, class, event — thứ bạn code hàng ngày.
5. **Chuẩn bị nền tảng DOM nâng cao** cho `02_dom-advanced` và events chuyên sâu trong `03_events`.
6. **Zero dependency** — chạy được trên mọi browser hiện đại, không cần build tool.
7. **Tự học hiệu quả** — mỗi bài độc lập, có thể học theo tốc độ riêng.
8. **Interview ready** — 12 chủ đề này cover hầu hết câu hỏi DOM trong phỏng vấn frontend.

## ⚠️ Bẫy thường gặp & Hạn chế

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **`getElementsByClassName`/`getElementsByTagName` trả HTMLCollection sống** | `querySelectorAll` trả NodeList tĩnh — đừng nhầm khi dùng `length` hay `map` | Nhớ sự khác biệt live/static; chọn đúng loại theo nhu cầu |
| 2 | **`setAttribute(name, value)` mới cho phép attribute không chuẩn** | Các thuộc tính hợp lệ thì buộc qua setter trực tiếp | Dùng setter trực tiếp cho thuộc tính chuẩn (ví dụ `link.href = ...`) |
| 3 | **`innerText` đọc theo cái hiển thị** | Setter `innerText` lại hoạt động như đặt text — sự lệch này hay bẫy người mới | Phân biệt hành vi đọc vs ghi của `innerText`; cân nhắc `textContent` |
| 4 | **Quên `event.stopPropagation()`** | Sự kiện vẫn lan lên phần tử cha | Gọi `stopPropagation()` khi cần chặn bubble |
| 5 | **`innerHTML` với user input = XSS risk** | HTML độc hại từ user được parse và execute | Luôn escape hoặc dùng `textContent` cho dữ liệu người dùng |
| 6 | **Anonymous function không remove được** | `removeEventListener` cần đúng reference — anonymous không có | Lưu handler vào biến để có reference khi remove |
| 7 | **`nodeType === 3` (text node)** | Thường gây nhầm lẫn khi đếm `childNodes.length` | Dùng `children.length` khi chỉ đếm element |
| 8 | **`getComputedStyle` là read-only** | Không thể dùng để set style | Set style qua `element.style` hoặc CSS class |

## 💡 Khi nào dùng — Tình huống thực tế

1. **Bắt đầu học DOM** hoặc **ôn nhanh** trước khi bước vào DOM nâng cao/framework.
2. **Cần mẫu thao tác cụ thể** — sửa text, đổi class theo điều kiện, đổi style qua `Object.assign`.
3. **Code trong công việc hàng ngày** cần nhớ lại cách dùng `classList.toggle` / `removeEventListener` / `preventDefault`.
4. **Làm giáo án / hướng dẫn học viên** đi từng bước nhỏ dễ hiểu.
5. **Debug trang web** — dùng Console để test DOM API trực tiếp mà không cần sửa code.
6. **Viết bookmarklet / userscript** — automate task trên trang web.
7. **Prototype feature** nhanh trước khi đưa vào framework.
8. **Onboarding developer mới** — 12 bài này là curriculum DOM chuẩn.

## 🎯 Ví dụ minh họa — Tổng hợp từ 12 bài

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Từ bài 3: Chọn element linh hoạt | Tổng hợp cách chọn element: id, class, tag, CSS selector, spread NodeList | [📄 `12-...hoat.js`](examples/12-tu-bai-3-chon-element-linh-hoat.js) |
| 2 | Từ bài 5-6: Text vs HTML | So sánh `textContent`, `innerHTML` và `insertAdjacentHTML` | [📄 `13-...html.js`](examples/13-tu-bai-5-6-text-vs-html.js) |
| 3 | Từ bài 7: Node vs Element | Phân biệt `childNodes` (kể cả text node) và `children` | [📄 `14-...element.js`](examples/14-tu-bai-7-node-vs-element.js) |
| 4 | Từ bài 10-12: Event system | onclick, `preventDefault`, `stopPropagation`, addEventListener | [📄 `15-...system.js`](examples/15-tu-bai-10-12-event-system.js) |
| 5 | Tổng hợp: Mini to-do list (kết hợp nhiều bài) | Mini to-do list: thêm task, classList, remove, DOMContentLoaded | [📄 `16-...hop.js`](examples/16-tong-hop-mini-to-do-list-ket-hop.js) |

## 🔬 So sánh với alternatives

| Phương pháp | Ưu điểm | Nhược điểm | Phù hợp khi |
|---|---|---|---|
| **12 bài F8 này** | Bài bản, dễ theo dõi | Chỉ vanilla DOM | Học nền tảng |
| **jQuery** | Selector mạnh, chainable | Thư viện nặng | Legacy codebase |
| **Vanilla raw** | Không dependency | Boilerplate nhiều | App nhỏ, performance-critical |
| **Framework (React/Vue)** | Declarative, diff | Overhead, learning curve | App phức tạp |

> **Cách đọc bảng này:** mỗi dòng là một cách tiếp cận DOM; cột "Phù hợp khi" là chốt nhanh — đang học nền tảng thì chọn dòng 1, xây app phức tạp thì hướng tới dòng cuối.

## 📊 Performance & Best Practices

Mục này là mẹo viết DOM "sạch và nhanh" — đọc để tránh những sai lầm khiến trang giật lag.

- **Cache query results** — `const el = document.querySelector(...)` thay vì gọi lặp.
- **Prefer `textContent` over `innerHTML`** cho user data — an toàn XSS + faster.
- **Use `classList` over `className` concatenation** — tránh duplicate, cleaner.
- **Batch DOM writes** — gộp nhiều style changes → 1 reflow.
- **DOMContentLoaded > window.load** cho init code — sớm hơn, không chờ ảnh.
- **Event delegation** khi có nhiều similar elements — 1 listener thay N listeners.
- **Passive listener cho scroll/ touch** — `{ passive: true }` giúp browser optimize.
- **Avoid synchronous layout read in write loop** — `offsetWidth` rồi `style.width` trong cùng iteration gây layout thrashing.

> **Tóm gọn 1 câu:** Cache kết quả query, ghi DOM thành đợt, và dùng `textContent` cho dữ liệu người dùng — ba thói quen này giúp DOM code vừa nhanh vừa an toàn.

## 🔗 Liên kết chéo

- Xem thêm: `18_dom-apis/01_dom-basics/02_how-browser-reads-html/` — rendering pipeline.
- Xem thêm: `18_dom-apis/02_dom-advanced/01_manipulation/` — DOM manipulation nâng cao.
- Xem thêm: `18_dom-apis/03_events/` — event system chi tiết (bubbling, delegation).
- Xem thêm: `17_memory-management/01_memory-lifecycle-gc/02_memory-leaks/` — listener leak pattern.
- Xem thêm: `19_browser-devtools/` — debug DOM qua Elements panel.
- Các file `app.js` + `index.html` trong từng thư mục con là code runnable thực tế.
