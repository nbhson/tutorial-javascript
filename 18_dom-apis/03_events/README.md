# DOM Events — Sự Kiện Trong JavaScript — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu hệ thống sự kiện DOM: event là gì, lan truyền theo 3 pha ra sao, và kỹ thuật delegation. Đọc nó để hiểu "ai gọi hàm của bạn và khi nào".

**DOM Event** là tín hiệu trình duyệt phát ra khi có điều gì đó xảy ra với trang (click, nhấn phím, hover, submit form, load...) và JS có thể **đăng ký lắng nghe** để phản hồi. Ví von: sự kiện như **chuông cửa** — bạn không phải đứng canh cửa cả ngày, chỉ cần đăng ký "có chuông thì tôi chạy ra"; còn propagation là **tiếng chuông vọng trong toà nhà**: từ tầng dưới (target) bật ngược lên tầng thượng (window). Nền tảng nằm ở ba bài trong `01_f8-basic-dom`:

- **`10_dom-event`** — gán sự kiện qua *property* `element.onclick = fn`; object `MouseEvent` chứa mọi thông tin khi click.
- **`11_PreventDefault-StopPropagation`** — `preventDefault()` chặn hành vi mặc định của HTML (như click link điều hướng); `stopPropagation()` dừng sự lan truyền (bubbling) của sự kiện.
- **`12_EventListener`** — `addEventListener`/`removeEventListener`: đăng ký **nhiều listener** trên một element và **gỡ đúng listener** (bằng cùng tham chiếu hàm), hoặc tạm dừng bằng cách gán rỗng.

### Event Propagation — 3 pha

Mục này vẽ lại hành trình của một sự kiện: từ nóc nhà (window) đi xuống đúng căn phòng (target), rồi bật ngược lên — hiểu hành trình này là hiểu vì sao `stopPropagation` quan trọng.

```
window
  ↓ capture phase
document
  ↓
html
  ↓
body
  ↓
div.parent
  ↓
button (target)  ← event xảy ra tại đây
  ↑ bubble phase
div.parent
  ↑
body
  ↑
html
  ↑
document
  ↑
window
```

1. **Capturing phase** (bắt): từ `window` đi xuống element đích.
2. **Target phase**: event đến element đích.
3. **Bubbling phase** (nổi bọt): từ element đích đi ngược lên `window`.

`addEventListener(type, handler, { capture: true })` đăng ký ở pha capturing. Mặc định là bubbling (`capture: false`).

### Event Delegation — kỹ thuật quan trọng

Mục này dạy kỹ thuật tiết kiệm nhất của hệ thống sự kiện: một chuông ở sảnh thay cho chuông từng phòng.

Thay vì gắn listener vào từng child element, ta gắn **một listener duy nhất vào parent** và dùng `e.target` để xác định child nào được tương tác. Ví von: thay vì lắp **chuông cửa từng căn hộ**, tòa nhà lắp **một tổng đài ở sảnh** — ai bấm chuông, tổng đài nhìn màn hình hiển thị (e.target) là biết tầng nào gọi:

> 📄 **Code ví dụ:** [`examples/01-event-delegation-ky-thuat-quan-trong.js`](examples/01-event-delegation-ky-thuat-quan-trong.js)

> **Tóm gọn 1 câu:** DOM Event là "chuông cửa của trình duyệt": sự kiện đi xuống (capture), đến đích (target), bật ngược lên (bubble) — và delegation là lắp một chuông ở sảnh thay cho chuông từng phòng.

## 📐 Cấu trúc / Cú pháp

Mục này dẫn tới các file ví dụ: listener cơ bản, preventDefault/stopPropagation, delegation và thứ tự capture/bubble.

### Event listener basics
> 📄 **Code ví dụ:** [`examples/02-event-listener-basics.js`](examples/02-event-listener-basics.js)

### preventDefault + stopPropagation
> 📄 **Code ví dụ:** [`examples/03-preventdefault-stoppropagation.js`](examples/03-preventdefault-stoppropagation.js)

### Event delegation pattern
> 📄 **Code ví dụ:** [`examples/04-event-delegation-pattern.js`](examples/04-event-delegation-pattern.js)

### Capture vs Bubble order
> 📄 **Code ví dụ:** [`examples/05-capture-vs-bubble-order.js`](examples/05-capture-vs-bubble-order.js)

## ✅ Điểm mạnh

Mục này tóm ưu điểm của hệ thống sự kiện DOM: phong phú, linh hoạt, và delegation giúp tiết kiệm tài nguyên.

1. **Tương tác phong phú** — mọi hành vi động của trang đều xoay quanh sự kiện.
2. **Nhiều listener trên một element** (30 `addEventListener`) — linh hoạt hơn `onclick` chỉ giữ được một.
3. **Delegation giảm số listener**: 1 listener ở cha lo được hàng nghìn con — nhẹ và bảo trì dễ.
4. **Kiểm soát mịn**: `preventDefault` / `stopPropagation` cho đúng ngữ nghĩa.
5. **Chuẩn, tương thích mọi trình duyệt** hiện đại.
6. **Event object rich** — `target`, `currentTarget`, `type`, `timeStamp`, mouse position, key info.
7. **Lifecycle events** — `DOMContentLoaded`, `load`, `beforeunload`, `hashchange`, `resize`.
8. **Custom events** — `new CustomEvent()` tạo event riêng cho component communication.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là tập bẫy kinh điển của events: listener không gỡ được, memory leak, và nhầm `preventDefault` với `stopPropagation`.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **`removeEventListener` chỉ gỡ được khi truyền đúng cùng hàm đã add** | Truyền hàm ẩn danh vào `removeEventListener` không work — khác function reference | Lưu handler vào biến trước khi add/remove; không dùng hàm ẩn danh |
| 2 | **Quên gỡ listener (hoặc giữ ref node đã gỡ) → memory leak / detached DOM** | Quên gỡ listener hoặc giữ reference tới node đã gỡ → memory leak / detached DOM | Gỡ listener khi unmount; bỏ reference tới node đã remove |
| 3 | **`stopPropagation` chặn cả đường lan truyền** | `stopPropagation` chặn cả đường bubbling — code khác cùng nhánh phụ thuộc bubble sẽ bị ảnh hưởng | Chỉ dùng khi thật sự cần dừng lan truyền; cân nhắc ảnh hưởng tới listener khác |
| 4 | **`preventDefault` chỉ chặn hành vi mặc định, không dừng sự lan truyền** | Nhầm `preventDefault` (chặn hành vi mặc định) với `stopPropagation` (dừng lan truyền) | Nhớ rõ: `preventDefault` chặn default; `stopPropagation` dừng propagation |
| 5 | **Nhiều listener nhiều nơi (không delegation) dễ chậm và khó gỡ lỗi** khi app phình to | Listener rải rác nhiều nơi chậm và khó debug khi app phình to | Dùng event delegation — 1 listener ở parent thay cho N listeners |
| 6 | **Event bubbling qua shadow boundary** | Event không tự vượt qua shadow boundary lên document | Đặt `composed: true` cho event cần vượt qua shadow DOM |
| 7 | **Passive listener + preventDefault conflict** | `{ passive: true }` khiến `preventDefault()` bị ignore | Chỉ dùng `passive: true` khi handler không cần preventDefault |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/06-bay-thuong-gap-han-che.js)

> **Tóm gọn 1 câu:** Bẫy số một của events: `removeEventListener` chỉ gỡ đúng "cùng một con người" (tham chiếu hàm) — dùng hàm ẩn danh là như gọi bảo vệ gỡ chuông mà không nói phòng nào.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này liệt kê mọi tình huống tương tác người dùng — gần như toàn bộ phần "động" của trang web đều nằm ở đây.

1. **Mọi tương tác người dùng**: click, input, keydown, submit, scroll, resize.
2. **Sự kiện động**: sự kiện cần tự hủy đúng lúc (dựa `options.once`, hoặc removeEventListener).
3. **Delegation cho danh sách lớn / phần tử sinh ra sau** (to-do, bảng dữ liệu, menu dropdown).
4. **Form UX**: `preventDefault()` submit để validate rồi fetch thay vì reload.
5. **SPA routing** theo hash (`hashchange`) hoặc khởi động sau khi DOM sẵn sàng (`DOMContentLoaded`).
6. **Touch gestures** — touchstart, touchmove, touchend cho mobile interactions.
7. **Intersection Observer** — lazy load, infinite scroll thay vì scroll event.
8. **Performance monitoring** — benchmark interaction timing qua event timestamps.

## 🎯 Ví dụ minh họa

Mục này gồm tám ví dụ từ multiple handlers đến keyboard shortcuts — mỗi ví dụ một kỹ thuật sự kiện hay gặp trong dự án thật.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Multiple handlers + removal | Nhiều handler cùng element; gỡ đúng bằng reference hàm | [📄 `07-...removal.js`](examples/07-vi-du-1-multiple-handlers-removal.js) |
| 2 | preventDefault + stopPropagation | Chặn bubble lên div; `preventDefault` link ngoài facebook.com | [📄 `08-...stoppropagation.js`](examples/08-vi-du-2-preventdefault-stoppropagation.js) |
| 3 | Event delegation | 1 listener ở `taskList` lo mọi `<li>` — LI mới vẫn hoạt động | [📄 `09-...delegation.js`](examples/09-vi-du-3-event-delegation.js) |
| 4 | Capture vs Bubble | Thứ tự log: document capture → button → div → document bubble | [📄 `10-...bubble.js`](examples/10-vi-du-4-capture-vs-bubble.js) |
| 5 | Custom event communication | `CustomEvent` `bubbles + composed` — component B nghe qua boundary | [📄 `11-...communication.js`](examples/11-vi-du-5-custom-event-communication.js) |
| 6 | Form validation với events | Validate email qua `input`, `submit` preventDefault rồi fetch | [📄 `12-...events.js`](examples/12-vi-du-6-form-validation-voi-events.js) |
| 7 | Infinite scroll với debounce | Scroll listener debounce 100ms + `passive: true`, load khi đáy | [📄 `13-...debounce.js`](examples/13-vi-du-7-infinite-scroll-voi-debounce.js) |
| 8 | Keyboard shortcuts | `Ctrl+S` save, Escape đóng modal, mũi tên chuyển slide | [📄 `14-...shortcuts.js`](examples/14-vi-du-8-keyboard-shortcuts.js) |

## 🔬 So sánh với alternatives

| Approach | Multiple handlers? | Removable? | Delegatable? | Modern? |
|---|---|---|---|---|
| **addEventListener** | ✅ | ✅ | ✅ (via target) | ✅ Chuẩn |
| **onclick property** | ❌ Chỉ 1 | ✅ Có | ❌ Không | ❌ Legacy |
| **inline onclick=""** | ❌ Chỉ 1 | ❌ Khó | ❌ Không | ❌ Bad |

> **Cách đọc bảng này:** so ba dòng theo các cột ✅/❌ — mỗi ❌ là một giới hạn phải trả giá; dòng **addEventListener** đủ điểm mọi cột, đó là lý do nó là chuẩn hiện nay.

## 📊 Performance & Best Practices

Mục này gom thói quen tốt với events: delegate, lưu tham chiếu handler, dùng `once`/`passive`, và dọn dẹp trước khi unmount.

- **Event delegation** khi có nhiều similar elements — 1 listener thay N listeners.
- **Store handler reference** — cần `removeEventListener` → lưu function vào biến, không dùng anonymous.
- **Use `{ passive: true }` cho scroll/touch** — báo cho browser biết handler không preventDefault → optimize.
- **Use `{ once: true }` cho one-time handlers** — tự cleanup, tránh leak.
- **Remove listeners on unmount** — component cleanup để tránh memory leak.
- **Scope listeners** — không attach listener lên document nếu không cần.
- **Avoid listener density** — mỗi listener có memory + CPU overhead.
- **Test with DevTools** — Event listener breakpoints để debug propagation chain.

> **Tóm gọn 1 câu:** Sự kiện nhiều là chuông nhiều — delegate về một tổng đài, lưu địa chỉ handler để gỡ được, và khai báo `passive`/`once` để trình duyệt khỏi phải đoán.

## 🔗 Liên kết chéo

- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/10_dom-event/` — event basics.
- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/11_PreventDefault-StopPropagation/` — event control.
- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/12_EventListener/` — event types.
- Xem thêm: `18_dom-apis/02_dom-advanced/01_manipulation/example-2/` — lifecycle events.
- Xem thêm: `17_memory-management/01_memory-lifecycle-gc/02_memory-leaks/` — listener leak pattern.
- Tài liệu thêm: MDN Web Docs — Event interface, EventListener.
