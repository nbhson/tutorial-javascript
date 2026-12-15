# Bài 10 — DOM Event: Gắn Sự Kiện — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu sự kiện trong DOM — đọc để hiểu cách "đặt tai nghe" lên phần tử và phản hồi khi người dùng thao tác. Ví von: gắn event giống cài chuông cửa — khách gõ (click, scroll, keydown) thì chuông kêu, và người ra mở cửa chính là hàm handler bạn đăng ký qua `addEventListener`.

**Event** là tín hiệu trình duyệt phát ra khi có điều gì đó xảy ra với trang: click, scroll, keydown, submit, load... JavaScript có thể **đăng ký lắng nghe** để phản hồi qua `addEventListener`.

### addEventListener syntax
> 📄 **Code ví dụ:** [`examples/01-addeventlistener-syntax.js`](examples/01-addeventlistener-syntax.js)

| Option | Kiểu mặc định | Ý nghĩa |
|---|---|---|
| `{capture: false}` | false | Chạy ở phase bubbling (mặc định) |
| `{capture: true}` | false | Chạy ở phase capturing (root → leaf) |
| `{once: false}` | false | Tự remove sau lần gọi đầu tiên |
| `{passive: false}` | false | Handler có thể gọi preventDefault(); `{passive: true}` thông báo handler không gọi preventDefault → browser optimize scroll |

> **Cách đọc bảng này:** mỗi dòng là một option của addEventListener; cột "Kiểu mặc định" cho biết không truyền gì thì hành vi ra sao — dùng bảng này khi muốn tinh chỉnh thứ tự chạy, tự dọn listener, hay tăng tốc scroll.

### Event object — thông tin truyền vào handler
> 📄 **Code ví dụ:** [`examples/02-event-object-thong-tin-truyen-vao-handler.js`](examples/02-event-object-thong-tin-truyen-vao-handler.js)

### Phân biệt target vs currentTarget — bẫy phổ biến
> 📄 **Code ví dụ:** [`examples/03-phan-biet-target-vs-currenttarget-bay-pho-bien.html`](examples/03-phan-biet-target-vs-currenttarget-bay-pho-bien.html)
> 📄 **Code ví dụ:** [`examples/04-phan-biet-target-vs-currenttarget-bay-pho-bien.js`](examples/04-phan-biet-target-vs-currenttarget-bay-pho-bien.js)

> **Tóm gọn 1 câu:** Event là "chuông cửa" — `addEventListener` cài chuông, event object là "thông tin khách" (ai gõ, gõ ở đâu: `target` vs `currentTarget`).

## 📐 Cấu trúc / Cú pháp

Mục này đi kèm code ví dụ cho từng option của addEventListener — đọc để thấy once, passive, capture chạy ra sao trong thực tế.

### Click handler cơ bản
> 📄 **Code ví dụ:** [`examples/05-click-handler-co-ban.js`](examples/05-click-handler-co-ban.js)

### Once option — tự remove sau lần đầu
> 📄 **Code ví dụ:** [`examples/06-once-option-tu-remove-sau-lan-au.js`](examples/06-once-option-tu-remove-sau-lan-au.js)

### Passive scroll handler
> 📄 **Code ví dụ:** [`examples/07-passive-scroll-handler.js`](examples/07-passive-scroll-handler.js)

### Capture để đóng modal click-outside
> 📄 **Code ví dụ:** [`examples/08-capture-e-ong-modal-click-outside.js`](examples/08-capture-e-ong-modal-click-outside.js)

### Multiple handlers trên cùng element
> 📄 **Code ví dụ:** [`examples/09-multiple-handlers-tren-cung-element.js`](examples/09-multiple-handlers-tren-cung-element.js)

## ✅ Điểm mạnh

1. **Nhiều handler trên cùng 1 element, 1 type** — chạy tuần tự theo thứ tự đăng ký, không ghi đè.
2. **`once` tự dọn sau lần đầu** — không cần `removeEventListener` thủ công, tránh leak.
3. **`capture` giúp "đóng modal khi click ngoài"** — bắt sự kiện từ document xuống, trước khi đến button close.
4. **`passive: true` tăng scroll performance** — browser biết handler không gọi preventDefault → optimize touch/scroll.
5. **Access full MouseEvent** — position, key, modifier keys (shift, ctrl, alt) đều có trong event object.
6. **Separation of concerns** — HTML không cần `onclick="..."`, JS quản lý hoàn toàn.
7. **Removable** — lưu reference handler → `removeEventListener` khi không cần.

## ⚠️ Bẫy thường gặp & Hạn chế

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **`e.target` !== `e.currentTarget` khi event bubble từ con lên cha** | Target là element click thật, currentTarget là element đang listen — dễ dùng nhầm | Phân biệt rõ: `target` = nơi phát sự kiện, `currentTarget` = nơi gắn handler |
| 2 | **`removeEventListener` cần chính xác cùng function reference** | Anonymous function không remove được — listener còn sống | Lưu handler vào biến để có reference khi remove |
| 3 | **`passive: true` không tương thích với `e.preventDefault()`** | Browser ignore preventDefault và log warning | Chỉ dùng `passive: true` khi handler không gọi preventDefault |
| 4 | **Event listener trên detached element** | Element bị remove khỏi DOM nhưng listener vẫn tồn tại → memory leak | Remove listeners khi unmount/rời component |
| 5 | **Bubble vs Capture order** | Capture chạy trước (root→leaf), bubble chạy sau (leaf→root) — hiểu sai thứ tự gây bug | Nhớ thứ tự: capture trước, bubble sau; dùng capture khi cần chặn sớm |

> 📄 **Xem code từng bẫy:** [Bẫy 2](examples/10-bay-thuong-gap-han-che.js)

## 💡 Khi nào dùng — Tình huống thực tến

1. **Button click, form submit, input change** — tương tác cơ bản nhất.
2. **Scroll infinite load, resize responsive** — listen window scroll/resize.
3. **Keyboard shortcut (hotkeys)** — listen keydown trên document.
4. **Modal click-outside to close** — capture phase trên document check `!modal.contains(e.target)`.
5. **Event delegation** — 1 listener ở parent lo cho hàng nghìn child (see bài 12).
6. **Form validation real-time** — input event listener.
7. **Touch gestures** — touchstart, touchmove, touchend cho mobile.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Click handler cơ bản | Đọc `e.target`, `currentTarget`, tọa độ chuột, timeStamp | [📄 `11-...ban.js`](examples/11-vi-du-1-click-handler-co-ban.js) |
| 2 | Once option | Handler tự remove sau lần gọi đầu với `{ once: true }` | [📄 `12-...option.js`](examples/12-vi-du-2-once-option.js) |
| 3 | Passive scroll handler | Scroll handler `{ passive: true }` để browser optimize | [📄 `13-...handler.js`](examples/13-vi-du-3-passive-scroll-handler.js) |
| 4 | Capture để đóng modal click-outside | Capture phase trên document, `stopPropagation` khi cần | [📄 `14-...click.js`](examples/14-vi-du-4-capture-e-ong-modal-click.js) |
| 5 | Keyboard events | Hotkey Escape/Ctrl+S, `preventDefault` khi cần | [📄 `15-...events.js`](examples/15-vi-du-5-keyboard-events.js) |
| 6 | Multiple handlers trên cùng element | Gắn nhiều handler lên cùng element, chạy theo thứ tự | [📄 `16-...element.js`](examples/16-vi-du-6-multiple-handlers-tren-cung-element.js) |
| 7 | Touch events cho mobile | Slider kéo bằng touchstart/move/end, `{ passive: true }` | [📄 `17-...mobile.js`](examples/17-vi-du-7-touch-events-cho-mobile.js) |
| 8 | Event delegation pattern | 1 listener ở list lo mọi button.delete bên trong | [📄 `18-...pattern.js`](examples/18-vi-du-8-event-delegation-pattern.js) |

## 🔬 So sánh với alternatives

| Cách | Multiple handlers? | Removable? | Inline HTML? | Modern? |
|---|---|---|---|---|
| **addEventListener** | ✅ Nhiều | ✅ Có | ❌ Không | ✅ Chuẩn |
| **onclick property** | ❌ Chỉ 1 | ✅ Có | ⚠️ `<button onclick="...">` | ❌ Legacy |
| **inline onclick="..."** | ❌ Chỉ 1 | ❌ Khó | ✅ Có | ❌ Bad practice |

> **Cách đọc bảng này:** mỗi dòng là một cách gắn sự kiện; chốt chọn bằng cột "Modern?" — chỉ dòng đầu tiên là chuẩn hiện đại, hai dòng còn lại chỉ giữ lại khi đọc code cũ.

## 📊 Performance & Best Practices

Mục này là thói quen gắn event sạch và không gây leak — đọc trước khi code tương tác.

- **Prefer `addEventListener` over `onclick`** — multiple handlers, removable, cleaner.
- **Use `{ passive: true }` cho scroll/touch** — báo cho browser biết handler không preventDefault → optimize.
- **Use `{ once: true }` cho one-time handlers** — tự cleanup, tránh leak.
- **Event delegation khi có nhiều similar elements** — 1 listener thay N listeners.
- **Store handler reference** — cần `removeEventListener` → lưu function vào biến, không dùng anonymous.
- **Avoid listener trên document nếu không cần** — mỗi listener có overhead, giới hạn scope.
- **Remove listeners on unmount** — component cleanup để tránh memory leak.

> **Tóm gọn 1 câu:** `addEventListener` cài được nhiều chuông và gỡ được khi cần — nhớ `{once: true}`, `{passive: true}` và luôn giữ reference handler để gỡ đúng.

## 🔗 Liên kết chéo

- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/11_PreventDefault-StopPropagation/` — preventDefault và stopPropagation.
- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/12_EventListener/` — event types chi tiết.
- Xem thêm: `18_dom-apis/03_events/` — event bubbling/capturing deep dive.
- File tham khảo: `app.js`, `index.html` trong folder `10_dom-event/`.
