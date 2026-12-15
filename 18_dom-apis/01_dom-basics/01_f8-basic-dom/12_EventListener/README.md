# Bài 12 — EventListener Thường Dùng — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này là "menu sự kiện" chia 4 nhóm — đọc để chọn đúng event cho đúng tình huống. Ví von: chọn event giống chọn loại chuông — chuông gõ cửa (click), chuông nhấn giữ (keydown), chuông báo từ form (input/change)... mỗi loại kêu ở thời điểm khác nhau, chọn sai là nghe chuông không đúng lúc mình muốn.

Các event DOM chia làm 4 nhóm chính. Hiểu rõ từng nhóm giúp bạn chọn đúng event cho đúng tình huống — đặc biệt phân biệt `input` vs `change`, `mouseenter` vs `mouseover`, `DOMContentLoaded` vs `load`.

### Mouse Events

| Event | Kích hoạt | Bubbling? |
|---|---|---|
| `click` | Click trái chuột | ✅ Có |
| `dblclick` | Double click | ✅ Có |
| `mousedown` / `mouseup` | Nhấn / thả nút chuột | ✅ Có |
| `mousemove` | Di chuyển chuột (nhiều lần) | ✅ Có |
| `mouseenter` / `mouseleave` | Chuột vào/ra element | ❌ **Không** bubble |
| `mouseover` / `mouseout` | Chuột vào/ra element | ✅ Có (bubble đến con) |
| `contextmenu` | Right-click | ✅ Có |

> **Cách đọc bảng này:** mỗi dòng là một mouse event; cột "Bubbling?" là then chốt khi muốn event delegation — dòng ❌ không bubble nên không nghe được từ parent.

### Keyboard Events

| Event | Kích hoạt | Bubbling? |
|---|---|---|
| `keydown` | Nhấn phím (giữ → repeat) | ✅ Có |
| `keyup` | Thả phím | ✅ Có |
| `keypress` | ~~Deprecated~~ dùng keydown/keyup thay | ✅ Có |

### Form Events

| Event | Kích hoạt | Bubbling? |
|---|---|---|
| `submit` | Submit form | ✅ Có |
| `input` | Giá trị thay đổi ngay (real-time) | ✅ Có |
| `change` | Giá trị thay đổi + blur (sau khi rời input) | ✅ Có |
| `focus` / `blur` | Nhận/bỏ focus | ❌ **Không** bubble |
| `focusin` / `focusout` | Nhận/bỏ focus | ✅ Có (bubble) |

> **Cách đọc bảng này:** so sánh theo cặp — `input` kêu **trong lúc gõ**, `change` chỉ kêu **khi rời ô nhập**; tương tự `focus`/`blur` không bubble còn `focusin`/`focusout` bubble — cần delegation thì chọn hàng có ✅.

### Window/Document Events

| Event | Kích hoạt | Thời điểm |
|---|---|---|
| `DOMContentLoaded` | DOM parse xong (ảnh chưa load) | Sớm nhất |
| `load` | Tất cả tài nguyên (ảnh, CSS, iframe) load xong | Muộn nhất |
| `scroll` | Cuộn trang | Liên tục |
| `resize` | Đổi kích thước viewport | Liên tục |
| `visibilitychange` | Tab ẩn/hiện | Khi switch tab |
| `beforeunload` | Chuẩn bị rời trang | Trước khi unload |
| `hashchange` | Phần `#...` của URL đổi | SPA routing |

> **Cách đọc bảng này:** mỗi dòng là một event của cửa sổ/trang; cột "Thời điểm" cho biết nó kêu lúc nào — xếp từ sớm nhất (DOMContentLoaded) tới liên tục (scroll/resize), chọn theo thời điểm bạn cần phản ứng.

> **Tóm gọn 1 câu:** Mỗi event là một loại chuông kêu ở thời điểm riêng — nhớ bốn cặp phân biệt (`input`/`change`, `focus`/`focusin`, `DOMContentLoaded`/`load`, `mouseenter`/`mouseover`) là chọn đúng 90% tình huống.

## 📐 Cấu trúc / Cú pháp

Mục này đi kèm code ví dụ cho các cặp event hay nhầm — đọc để thấy `input` vs `change`, `DOMContentLoaded` vs `load` khác nhau thế nào khi chạy.

### Search real-time với debounce
> 📄 **Code ví dụ:** [`examples/01-search-real-time-voi-debounce.js`](examples/01-search-real-time-voi-debounce.js)

### Tab visibility — pause video/audio
> 📄 **Code ví dụ:** [`examples/02-tab-visibility-pause-video-audio.js`](examples/02-tab-visibility-pause-video-audio.js)

### DOMContentLoaded vs load
> 📄 **Code ví dụ:** [`examples/03-domcontentloaded-vs-load.js`](examples/03-domcontentloaded-vs-load.js)

### Input vs Change — khác biệt quan trọng
> 📄 **Code ví dụ:** [`examples/04-input-vs-change-khac-biet-quan-trong.js`](examples/04-input-vs-change-khac-biet-quan-trong.js)

### Focusin/Focusout vs Focus/Blur (bubbling version)
> 📄 **Code ví dụ:** [`examples/05-focusin-focusout-vs-focus-blur-bubbling-version.js`](examples/05-focusin-focusout-vs-focus-blur-bubbling-version.js)

## ✅ Điểm mạnh

1. **`DOMContentLoaded` nhanh hơn `load`** — render content sớm, không chờ ảnh.
2. **`input` real-time tốt hơn `change`** cho search/filter — respond ngay khi keystroke.
3. **`mouseenter` không bubble** — tránh event delegation complication cho hover effects.
4. **`focusin/focusout` bubble** — khi cần listen focus change trên parent container.
5. **`visibilitychange`** — auto-pause video/audio khi tab ẩn, tiết kiệm battery.
6. **`hashchange`** — nền tảng SPA router kiểu hash-based.
7. **`beforeunload`** — xác nhận thoát trang có dữ liệu chưa lưu.

## ⚠️ Bẫy thường gặp & Hạn chế

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **`keypress` đã deprecated** | Không consistent giữa browsers | Dùng `keydown`/`keyup` thay thế |
| 2 | **`scroll` event fires rất nhiều lần** | Handler chạy liên tục gây lag trang | Dùng `{ passive: true }` hoặc debounce/throttle |
| 3 | **`resize` cũng fire nhiều** | Performance issue nếu xử lý nặng mỗi lần fire | Debounce/throttle bắt buộc |
| 4 | **`focus/blur` không bubble** | Không nghe được từ parent qua delegation | Dùng `focusin`/`focusout` nếu cần bubble lên parent |
| 5 | **`input` vs `change`** | `input` fire mọi khi value đổi; `change` chỉ fire khi blur hoặc enter | Chọn đúng event theo nhu cầu: real-time thì `input`, xác nhận thì `change` |
| 6 | **`load` event trên window** | Chỉ fire một lần, sau khi tất cả tài nguyên xong | Không dùng `load` cho DOM init — dùng `DOMContentLoaded` |
| 7 | **`DOMContentLoaded` không đảm bảo CSS loaded** | Đo computed style sớm có thể sai | Đợi `load` hoặc CSS ready check nếu cần đo style |

## 💡 Khi nào dùng — Tình huống thực tến

1. **Search live** — `input` event + debounce 200-300ms.
2. **Tab visibility** — `visibilitychange` cho auto-pause video/audio.
3. **Infinite scroll** — `scroll` event + threshold check.
4. **Resize responsive** — `resize` event + debounce.
5. **Form real-time validation** — `input` event trên mỗi field.
6. **Track page unload** — `beforeunload` để warn unsaved changes.
7. **Hash-based SPA routing** — `hashchange` event lắng nghe URL fragment.
8. **Initialize after DOM ready** — `DOMContentLoaded` cho DOM manipulation.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Debounce search input | Debounce `input` event để search không gọi liên tục | [📄 `06-...input.js`](examples/06-vi-du-1-debounce-search-input.js) |
| 2 | Tab visibility — pause video | `visibilitychange` để pause/play video khi ẩn/hiện tab | [📄 `07-...video.js`](examples/07-vi-du-2-tab-visibility-pause-video.js) |
| 3 | DOMContentLoaded vs load | DOM ready để init, `load` để đo ảnh/lazy load | [📄 `08-...load.js`](examples/08-vi-du-3-domcontentloaded-vs-load.js) |
| 4 | Input vs Change comparison | `input` fire mỗi keystroke, `change` chỉ khi blur/enter | [📄 `09-...comparison.js`](examples/09-vi-du-4-input-vs-change-comparison.js) |
| 5 | Infinite scroll | Load thêm khi scroll gần đáy, `{ passive: true }` | [📄 `10-...scroll.js`](examples/10-vi-du-5-infinite-scroll.js) |
| 6 | Beforeunload — warn unsaved changes | Cảnh báo khi rời trang nếu chưa lưu (`returnValue`) | [📄 `11-...changes.js`](examples/11-vi-du-6-beforeunload-warn-unsaved-changes.js) |
| 7 | Hash-based routing | `hashchange` để render trang theo hash, chạy cả lần đầu | [📄 `12-...routing.js`](examples/12-vi-du-7-hash-based-routing.js) |
| 8 | Resize debounce | Debounce `resize` 150ms trước khi re-layout | [📄 `13-...debounce.js`](examples/13-vi-du-8-resize-debounce.js) |

## 🔬 So sánh với alternatives

| Event | Fire khi | Best for |
|---|---|---|
| **`input`** | Mỗi giá trị đổi (keystroke, paste, dropdown) | Real-time search, live validation |
| **`change`** | Giá trị đổi + blur/enter | Final value confirmation |
| **`keydown`** | Nhấn phím (repeat nếu giữ) | Keyboard shortcuts, game controls |
| **`keyup`** | Thả phím | Detect single key press completion |
| **`click`** | Click trái chuột | Button action, link navigation |
| **`dblclick`** | Double click | Specific double-click actions |
| **`scroll`** | Cuộn (nhiều lần) | Infinite scroll, parallax |
| **`resize`** | Cửa sổ đổi kích thước | Responsive layout updates |
| **`DOMContentLoaded`** | DOM parse xong | DOM initialization |
| **`load`** | Tất cả resources xong | Image measurement, lazy load init |
| **`visibilitychange`** | Tab ẩn/hiện | Video/audio pause-resume |
| **`hashchange`** | URL hash đổi | SPA hash routing |

> **Cách đọc bảng này:** đây là "bảng tra nhanh" khi phân vân giữa hai event — đọc cột "Fire khi" để biết thời điểm, cột "Best for" là gợi ý tình huống chuẩn của từng event.

## 📊 Performance & Best Practices

Mục này là mẹo nghe sự kiện mà không làm trang chậm — đọc trước khi gắn scroll/resize/input.

- **Debounce scroll/resize** — 100-300ms delay để giảm frequency.
- **Throttle input** — nếu search API call, debounce 200-300ms.
- **Passive scroll listener** — `{ passive: true }` giúp browser optimize.
- **Use `DOMContentLoaded` cho init** — không đợi `load` nếu không cần ảnh.
- **`input` > `change` cho real-time** — respond ngay khi user type.
- **`focusin` > `focus` cho delegation** — bubble lên parent container.
- **`mouseenter` > `mouseover` cho hover** — không bubble, ít false triggers.
- **Remove listener khi unmount** — component cleanup để tránh leak.

> **Tóm gọn 1 câu:** Sự kiện kêu liên tục (scroll, resize, input) thì phải debounce/throttle — còn kêu một lần (load, DOMContentLoaded) thì chọn thời điểm sớm nhất đủ dùng.

## 🔗 Liên kết chéo

- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/10_dom-event/` — event basics.
- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/11_PreventDefault-StopPropagation/` — event control.
- Xem thêm: `18_dom-apis/03_events/` — bubbling/capturing deep dive.
- Xem thêm: `18_dom-apis/01_dom-basics/02_how-browser-reads-html/` — DOMContentLoaded timing.
- File tham khảo: `app.js`, `index.html` trong folder `12_EventListener/`.
