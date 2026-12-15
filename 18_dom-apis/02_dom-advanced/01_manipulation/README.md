# DOM Manipulation — Thao Tác Trực Tiếp DOM — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này trả lời câu hỏi "DOM manipulation là gì và làm được những gì". Đọc nó để nắm bộ công cụ thao tác trực tiếp với cây DOM trước khi xem ví dụ.

**DOM Manipulation** (hay *JS DOM Manipulation*) là **quá trình thay đổi cấu trúc, nội dung và kiểu dáng của trang web** bằng cách tương tác trực tiếp với cây DOM qua JavaScript. Hãy hình dung trang web như một **bộ LEGO đã lắp xong**: DOM manipulation là bạn canh tay tháo, ghép, sơn lại từng viên gạch — không qua framework, không qua lớp trung gian ảo — bạn gọi API của trình duyệt để:

- **Tìm phần tử**: `document.getElementById`, `querySelector`, `querySelectorAll`.
- **Sửa nội dung**: `textContent`, `innerText`, `innerHTML`, `appendChild`, `remove`.
- **Sửa thuộc tính/style/class**: `setAttribute`, `element.style`, `classList`.
- **Lắng nghe sự kiện**: `addEventListener`.

Ưu điểm cốt lõi: **linh hoạt, tức thì, không phụ thuộc framework, tương thích mọi trình duyệt**. Nhược điểm cũng nằm ở chỗ đó: nếu thao tác quá nhiều (nhất là trong vòng lặp, hoặc làm rải rác nhiều chỗ cùng lúc) mỗi lần đổi DOM đều gây **reflow/layout và paint lại** → hiệu năng giảm, xác suất lỗi tăng khi code phình to.

### Các thao tác DOM cơ bản

| Thao tác | Method | Ví dụ |
|---|---|---|
| Tạo element | `document.createElement(tag)` | `const div = document.createElement('div')` |
| Thêm vào parent | `parent.appendChild(child)` | `container.appendChild(div)` |
| Chèn trước ref | `parent.insertBefore(new, ref)` | `container.insertBefore(new, ref)` |
| Thay thế | `parent.replaceChild(new, old)` | `container.replaceChild(new, old)` |
| Xóa con | `parent.removeChild(child)` | `container.removeChild(div)` |
| Xóa bản thân | `node.remove()` | `div.remove()` |
| Clone | `node.cloneNode(deep)` | `div.cloneNode(true)` |
| Set nội dung | `el.textContent = '...'` | `el.textContent = 'Hello'` |
| Set HTML | `el.innerHTML = '...'` | `el.innerHTML = '<b>Bold</b>'` |

> **Cách đọc bảng này:** mỗi dòng là một thao tác với 3 cột — **Thao tác** (bạn muốn làm gì), **Method** (lệnh dùng), **Ví dụ** (câu lệnh thật). Đọc theo cột Thao tác để tra nhanh đúng method cần dùng.

Thư mục này có 2 ví dụ:
- `example-1/` — nút "Click me": khi click sẽ cập nhật `innerText`, đổi `setAttribute("style", ...)` và thay luôn `outerHTML` thành một `<image>`.
- `example-2/` — **to-do list** thuần JS: `DOMContentLoaded`, `createElement('li')`, gắn sự kiện click để `remove()` task.

> **Tóm gọn 1 câu:** DOM manipulation là "tay nghề trực tiếp với bộ LEGO trang web": linh hoạt tức thì, nhưng mỗi lần tháo-lắp đều khiến trình duyệt phải tính lại — gộp thao tác thì mượt.

## 📐 Cấu trúc / Cú pháp

Mục này dẫn tới ba file ví dụ chia theo nhóm thao tác: node, nội dung, và class/style.

### Node manipulation methods
> 📄 **Code ví dụ:** [`examples/01-node-manipulation-methods.js`](examples/01-node-manipulation-methods.js)

### Content manipulation
> 📄 **Code ví dụ:** [`examples/02-content-manipulation.js`](examples/02-content-manipulation.js)

### Class and style manipulation
> 📄 **Code ví dụ:** [`examples/03-class-and-style-manipulation.js`](examples/03-class-and-style-manipulation.js)

## ✅ Điểm mạnh

Mục này tóm ưu điểm của cách thao tác DOM trực tiếp — từ độ linh hoạt đến chi phí bằng 0.

1. **Độ linh hoạt cao** — đóng/mở, thêm/sửa/xóa bất kỳ phần nào của trang không cần reload.
2. **Phản hồi nhanh, trực tiếp** — thao tác tức thì, không phải chờ change detection của framework.
3. **Tương thích rộng** — API chuẩn trên mọi trình duyệt, không yêu cầu framework/thư viện.
4. **Dễ học, dễ debug** — không có lớp diff — bạn thấy đúng hành vi mình viết.
5. **Kết hợp tốt với framework** — dùng trong hook/no-FW case, micro-interaction.
6. **Zero dependency** — không cần install gì, chạy trên mọi browser.
7. **Full control** — bạn kiểm soát exact DOM state tại mọi thời điểm.
8. **Performance predictable** — không có abstraction overhead, biết chính xác khi nào reflow xảy ra.
9. **Learning foundation** — hiểu DOM manipulation là nền tảng để hiểu React/Vue internals.
10. **Small bundle size** — không thêm dependency vào project.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là mặt trái của "tự tay làm mọi thứ": hiệu năng, bảo trì và bảo mật — đọc để biết lúc nào nên nhờ framework.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Hiệu suất** | Nhiều lần thay đổi trong vòng lặp / quá nhiều listener → reflow, render lại, giật | Gộp thao tác DOM bằng `DocumentFragment`, delegate sự kiện về parent |
| 2 | **Bảo trì khó khi to** | Cây DOM lớn, ít cấu trúc — việc quản lý code thao tác tay trở nên phức tạp | Cân nhắc declarative approach (framework) khi app lớn |
| 3 | **Rò rỉ bộ nhớ** | Quên `removeEventListener`, giữ ref tới node đã gỡ → detached DOM, memory leak | Luôn `removeEventListener` khi gỡ node; bỏ reference tới node đã remove |
| 4 | **Khác biệt trình duyệt nhỏ** | Vài API/khoảng trắng text node lệch nhẹ giữa các trình duyệt | Kiểm tra cross-browser và tinh chỉnh cần thiết |
| 5 | **innerHTML với user input = XSS risk** | Chèn input người dùng thô vào `innerHTML` có thể tiêm script | Luôn escape input hoặc dùng `textContent` |
| 6 | **No state management** | Phải tự track state và sync thủ công với DOM (framework làm việc này auto) | Tổ chức code theo pattern state rõ ràng, hoặc dùng framework |
| 7 | **Tight coupling** | DOM logic trộn với business logic, khó test unit | Tách DOM logic và business logic ra module riêng |
| 8 | **Scalability limit** | App lớn với nhiều DOM interactions khó maintain hơn declarative approach | Ưu tiên declarative approach cho ứng dụng quy mô lớn |

> **Tóm gọn 1 câu:** Sức mạnh của thao tác trực tiếp chính là điểm yếu của nó: tự do tối đa nhưng mọi thứ — hiệu năng, state, cleanup — đều tự bạn gánh.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này chỉ ra lúc nào thao tác DOM trực tiếp là lựa chọn đúng: app nhỏ, widget nhét vào, hoặc chỗ cần kiểm soát từng frame.

1. **Ứng dụng nhỏ / prototype** — thao tác trực tiếp đơn giản, linh hoạt.
2. **Thay đổi DOM tức thời** khi sự kiện xảy ra (đổi màu, hiện/ẩn, filter phía client).
3. **Thêm widget nhỏ** vào trang có sẵn mà không muốn đưa cả framework vào.
4. **Khi cần điều khiển chính xác từng nút** — micro-animation, được đo đếm thủ công.
5. **Progressive enhancement** — trang HTML cơ bản + JS enhancementlayers.
6. **Bookmarklet / userscript** — modify existing pages without framework.
7. **Performance-critical paths** — khi abstraction overhead không acceptable.
8. **Học tập / demonstration** — hiểu rõ mechanism trước khi dùng framework.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | DOM Manipulation cơ bản (example-1 pattern) | Click nút: đổi `innerText`, `setAttribute` style, thay `outerHTML` | [📄 `04-...example.js`](examples/04-vi-du-1-dom-manipulation-co-ban-example.js) |
| 2 | To-do list CRUD (example-2 pattern) | Thêm task bằng `createElement('li')`, click để `remove()` task | [📄 `05-...example.js`](examples/05-vi-du-2-to-do-list-crud-example.js) |
| 3 | Event delegation — scalable to-do | 1 listener ở `ul` lo mọi action: toggle completed, xóa task | [📄 `06-...to.js`](examples/06-vi-du-3-event-delegation-scalable-to-do.js) |
| 4 | Dynamic list rendering | Render danh sách từ dữ liệu bằng template string + escape HTML an toàn | [📄 `07-...rendering.js`](examples/07-vi-du-4-dynamic-list-rendering.js) |
| 5 | Batch DOM changes — DocumentFragment | Thêm nhiều node qua `DocumentFragment` — 1 reflow thay vì N reflow | [📄 `08-...documentfragment.js`](examples/08-vi-du-5-batch-dom-changes-documentfragment.js) |
| 6 | Accordion pattern | Bấm header toggle panel bằng `maxHeight`, đóng các panel khác | [📄 `09-...pattern.js`](examples/09-vi-du-6-accordion-pattern.js) |
| 7 | Modal with lifecycle events | Mở modal gắn listener overlay/Escape; đóng gỡ hết listener | [📄 `10-...events.js`](examples/10-vi-du-7-modal-with-lifecycle-events.js) |
| 8 | Infinite scroll pattern | Scroll đến cuối trang thì fetch thêm dữ liệu, dùng fragment batch append | [📄 `11-...pattern.js`](examples/11-vi-du-8-infinite-scroll-pattern.js) |

## 🔬 So sánh với alternatives

Mục này đặt thao tác DOM trực tiếp cạnh jQuery, React, Vue để bạn thấy đánh đổi giữa flexibility và maintainability.

| Approach | Flexibility | Performance | Maintainability | Bundle Size |
|---|---|---|---|---|
| **Vanilla DOM Manipulation** | ⭐⭐⭐ Highest | ⭐⭐⭐ Fastest | ⭐⭐ Medium | 0KB |
| **jQuery** | ⭐⭐⭐ High | ⭐⭐⭐ Fast | ⭐⭐⭐ Better | ~30KB |
| **React Virtual DOM** | ⭐⭐⭐ Declarative | ⭐⭐ Medium | ⭐⭐⭐ High | ~30-100KB |
| **Vue Reactivity** | ⭐⭐⭐ Declarative | ⭐⭐ Medium | ⭐⭐⭐ High | ~30-50KB |
| **Vanilla + Template Strings** | ⭐⭐ Medium | ⭐⭐⭐ Fast | ⭐⭐ Medium | 0KB |

> **Cách đọc bảng này:** mỗi dòng là một cách làm; nhìn theo cột thì **Maintainability** là cột quyết định khi app lớn, **Performance** quyết định khi cần mượt từng frame. Vanilla mạnh nhất về tốc độ và kích thước, nhưng mất điểm ở bảo trì.

## 📊 Performance & Best Practices

Mục này là cẩm nang "chạm DOM ít mà đạt nhiều": gộp thao tác, delegate sự kiện, dọn listener.

- **Batch DOM mutations**: dùng `DocumentFragment` hoặc `innerHTML` batch thay vì append từng node.
- **Avoid reflow in loop**: đọc `offsetWidth`/`offsetHeight` trong loop gây layout thrashing — batch reads trước, writes sau.
- **Event delegation**: 1 listener ở parent thay vì N listeners ở children — giảm memory, tăng performance.
- **Cache references**: `const el = document.querySelector(...)` thay vì gọi lặp.
- **Passive listeners for scroll**: `{ passive: true }` giúp browser optimize scroll handling.
- **Use `requestAnimationFrame`**: cho animation DOM changes — sync với browser paint cycle.
- **textContent > innerHTML for user data**: tránh XSS, faster (không parse HTML).
- **Clean up listeners**: `removeEventListener` khi component unmount — tránh memory leak.

> **Tóm gọn 1 câu:** Nguyên tắc vàng của DOM performance: đọc gộp trước, ghi gộp sau, sự kiện delegate về parent — càng ít lần chạm DOM, trang càng mượt.

## 🔗 Liên kết chéo

- Xem thêm: `18_dom-apis/02_dom-advanced/01_manipulation/example-1/` — click button demo.
- Xem thêm: `18_dom-apis/02_dom-advanced/01_manipulation/example-2/` — to-do list pattern.
- Xem thêm: `18_dom-apis/01_dom-basics/` — 12 bài fundamentals DOM.
- Xem thêm: `18_dom-apis/03_events/` — event system chi tiết.
- Xem thêm: `17_memory-management/01_memory-lifecycle-gc/02_memory-leaks/` — listener leak pattern.
