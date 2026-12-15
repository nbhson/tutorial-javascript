# Sự kiện trang web và vòng đời load — Ví dụ To-do List — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu một app to-do list hoàn chỉnh bằng vanilla JS, xoay quanh **các sự kiện vòng đời của trang**. Đọc nó để biết app "thức dậy" và "đi ngủ" ở những thời điểm nào.

Ví dụ này là một **to-do list thuần JavaScript** (`app.js` + `index.html` + `style.css`), tận dụng *các sự kiện vòng đời của trang* và DOM Manipulation để vận hành. Ví von: trang web cũng như con người — có lúc thức dậy (DOM ready), lúc làm việc (tương tác), và lúc ra đi (rời trang) — mỗi lúc đó browser bắn một sự kiện để bạn kịp "chào".

### Các sự kiện vòng đời trang

| Event | Khi nào fire | Dùng cho |
|---|---|---|
| `DOMContentLoaded` | HTML parse xong, DOM ready (ảnh/CSS chưa cần xong) | Gắn handler vào elements — thời điểm an toàn nhất |
| `load` | Tất cả tài nguyên (ảnh, CSS, font, iframe) load xong | Đo kích thước ảnh, lazy load init |
| `beforeunload` | Người dùng chuẩn bị rời trang (đóng tab/điều hướng) | Xác nhận lưu dữ liệu chưa save |
| `unload` | Trang đang bị đóng — cleanup cuối | Gửi ping, localStorage save |
| `hashchange` | Phần `#...` của URL đổi | SPA router kiểu hash-based |
| `resize` | Cửa sổ đổi kích thước | Responsive layout update |

> **Cách đọc bảng này:** mỗi dòng là một sự kiện vòng đời; đọc cột **Khi nào fire** để hình dung thời điểm, cột **Dùng cho** để biết việc gì nên gắn vào đúng lúc đó. `DOMContentLoaded` và `load` là hai dòng quan trọng nhất khi mới học.

### Tại sao `DOMContentLoaded` quan trọng?
Đây là thời điểm **đúng nhất** để gắn handler vào các phần tử — bảo đảm `getElementById` tìm được nút như `taskInput`, `addTaskBtn`, `taskList`. Nếu chạy sớm hơn (trước DOM parse xong), query sẽ trả `null`.

### Cơ chế core của to-do list
Mỗi lần bấm **Add task**, app `createElement('li')`, set `textContent`, gắn listener riêng để `remove()` khi click vào task. Vòng lặp DOM + events như vậy là nền tảng của mọi ứng dụng động — giống như tiếp nhận khách vào danh sách, gọi tên khi cần, và xóa tên khi khách rời đi.

> **Tóm gọn 1 câu:** App này là "vòng đời thu nhỏ": bám đúng thời điểm DOM ready để gắn sự kiện, rồi tạo/xóa node theo từng cú click.

## 📐 Cấu trúc / Cú pháp

Mục này dẫn tới hai file ví dụ: bản to-do list cơ bản và bản dùng sự kiện vòng đời đầy đủ.

### Basic to-do list
> 📄 **Code ví dụ:** [`examples/01-basic-to-do-list.js`](examples/01-basic-to-do-list.js)

### Lifecycle events
> 📄 **Code ví dụ:** [`examples/02-lifecycle-events.js`](examples/02-lifecycle-events.js)

## ✅ Điểm mạnh

Mục này tóm lý do mẫu to-do list này đáng học: tối giản, vanilla, và bao trùm các sự kiện vòng đời hay gặp.

1. **Thao tác DOM tối giản nhưng đủ** — tạo element, gắn text, thêm vào list, xóa bằng chính sự kiện click.
2. **Sự kiện vòng đời bao phủ đủ tình huống** load/tải/rời trang — một bộ kiến thức hay gặp khi làm SPA.
3. **Vanilla JS** — không phụ thuộc framework, hiểu được luồng trực tiếp.
4. **`removeEventListener` dễ thử** cùng mẫu — ôn lại bài 12 của `01_f8-basic-dom`.
5. **Event delegation ready** — mẫu này dễ nâng cấp lên delegation pattern.
6. **Lifecycle awareness** — hiểu khi nào DOM ready, khi nào resources loaded.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này liệt kê những chỗ dễ sảy chân khi làm việc với sự kiện vòng đời — đặc biệt là tin tưởng `unload` quá mức.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **`DOMContentLoaded` ≠ `load`** | Gắn handler vào `load` khiến trang đợi đủ mọi tài nguyên, phản ứng chậm với user | Gắn handler vào `DOMContentLoaded` — DOM ready là thời điểm an toàn nhất |
| 2 | **`unload`/`beforeunload` không đáng tin để lưu state quan trọng** | Hai event này có thể bị cancel hoặc chạy không đủ hoàn tất — mất dữ liệu chưa lưu | Lưu state qua `pagehide`/`visibilitychange` |
| 3 | **Listener remove gắn trực tiếp vào từng `<li>`** | List càng dài càng nhiều listener — tốn memory, khó quản lý | Dùng event delegation — 1 listener ở parent `taskList` |
| 4 | **`resize`/`hashchange` thường xuyên kích hoạt** | Callback nặng chạy liên tục khi resize/đổi hash làm chậm trang | Debounce/throttle callback |
| 5 | **Closure trong listener giữ reference** | Mỗi listener `<li>` giữ closure scope → memory overhead khi list dài | Dùng delegation 1 listener, tránh giữ closure per node |

> **Tóm gọn 1 câu:** Bẫy số một: `DOMContentLoaded` ≠ `load` — gắn handler "thức dậy" sớm để trang phản ứng nhanh, đừng đợi mọi tài nguyên về đủ.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này chỉ ra các tình huống thật sẽ dùng tới sự kiện vòng đời: gắn handler, cảnh báo rời trang, SPA hash router.

1. **Gắn handlers sau khi DOM parse xong** — chuẩn của mọi trang dùng JS.
2. **Xác nhận rời trang có dữ liệu chưa lưu** — `beforeunload` event.
3. **Điều hướng SPA đơn giản bằng hash** — `hashchange` event.
4. **Hiển thị UI đáp ứng đúng kích thước** — `resize` event + debounce.
5. **Vẽ danh sách động kiểu to-do** — thêm/xóa phần tử theo sự kiện.
6. **Page visibility API** — pause/resume content khi tab ẩn/hiện.

## 🎯 Ví dụ minh họa

Mục này mở rộng dần mẫu to-do list: delegation, localStorage, phím Enter — mỗi ví dụ một bước tiến.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | To-do list cơ bản | Thêm task bằng `createElement('li')`, click để `remove()` | [📄 `03-...ban.js`](examples/03-vi-du-1-to-do-list-co-ban.js) |
| 2 | Event delegation version (better for scale) | 1 listener ở `taskList` lo mọi click xóa — tiết kiệm listener khi list lớn | [📄 `04-...for.js`](examples/04-vi-du-2-event-delegation-version-better-for.js) |
| 3 | Lifecycle events đầy đủ | `DOMContentLoaded`, `load`, `beforeunload`, `hashchange`, `resize` + debounce | [📄 `05-...u.js`](examples/05-vi-du-3-lifecycle-events-ay-u.js) |
| 4 | Add "Clear All" button | Nút xóa sạch toàn bộ task bằng `taskList.innerHTML = ''` | [📄 `06-...button.js`](examples/06-vi-du-4-add-clear-all-button.js) |
| 5 | Enter key to add task | Bấm Enter trong input kích hoạt thêm task | [📄 `07-...task.js`](examples/07-vi-du-5-enter-key-to-add-task.js) |
| 6 | Persist tasks to localStorage | Lưu tasks vào `localStorage` mỗi thay đổi, load lại khi khởi động | [📄 `08-...localstorage.js`](examples/08-vi-du-6-persist-tasks-to-localstorage.js) |

## 🔗 Liên kết chéo

- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/12_EventListener/` — event types.
- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/10_dom-event/` — addEventListener basics.
- Xem thêm: `18_dom-apis/03_events/` — bubbling/capturing deep dive.
- Ôn sự kiện tiếp theo tại: `18_dom-apis/03_events/README.md`.
- File tham khảo: `app.js`, `index.html`, `style.css` trong folder `example-2/`.
