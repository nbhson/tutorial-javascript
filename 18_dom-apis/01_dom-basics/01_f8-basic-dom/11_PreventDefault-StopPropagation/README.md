# Bài 11 — preventDefault & StopPropagation — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu ba công cụ "chặn" hành vi sự kiện — đọc để biết chặn mặc định của browser, chặn lan truyền, và chặn handler cùng element khác nhau thế nào. Ví von: preventDefault là "không cho khách tự vào cổng chính", stopPropagation là "không cho tin lan lên phòng trên", còn stopImmediatePropagation là "ngắt điện cả tầng đang ở".

Ba phương thức quan trọng nhất để kiểm soát hành vi event trong DOM:

| Method | Mục đích | Hiệu ứng |
|---|---|---|
| `event.preventDefault()` | Ngăn **hành vi mặc định** của browser | Link không navigate, form không submit, checkbox không toggle |
| `event.stopPropagation()` | Ngăn **bubble/capture** lên parent | Parent handler KHÔNG chạy |
| `event.stopImmediatePropagation()` | Ngăn cả các handler khác trên **cùng element** | Các listener cùng element cũng không chạy |

> **Cách đọc bảng này:** mỗi dòng là một "cửa chặn" đặt ở mức khác nhau — cột "Mục đích" cho biết chặn cái gì, cột "Hiệu ứng" cho biết ai sẽ không chạy nữa; ba dòng này độc lập, cần cái nào gọi cái đó.

### preventDefault — chặn hành vi mặc định
- `<a href="...">` → không navigate
- `<form submit>` → không reload trang
- `<input type="checkbox">` → không toggle check
- `<input type="radio">` → không select
- `right-click` → không hiện context menu
- `spacebar` trên input → không scroll trang

**Quan trọng**: `preventDefault` **không hủy event** — các handler khác vẫn chạy. Nó chỉ ngăn hành vi mặc định của browser.

### stopPropagation — chặn đường lan truyền
```
document
  └─ body
       └─ div.box
            └─ button
```
Nếu click `button` và gọi `stopPropagation()`, handler trên `div.box` và `document` sẽ **không chạy** (trong bubble phase).

### stopImmediatePropagation — chặn handler cùng element
> 📄 **Code ví dụ:** [`examples/01-stopimmediatepropagation-chan-handler-cung-element.js`](examples/01-stopimmediatepropagation-chan-handler-cung-element.js)

> **Tóm gọn 1 câu:** `preventDefault` chặn browser, `stopPropagation` chặn parent, `stopImmediatePropagation` chặn cả hàng xóm cùng element — ba cửa chặn độc lập, nhớ đúng mức là không phá app.

## 📐 Cấu trúc / Cú pháp

Mục này đi kèm code ví dụ cho từng phương thức — đọc để thấy cách chặn hành vi chạy ra sao trong form, link, modal.

### preventDefault — form validation
> 📄 **Code ví dụ:** [`examples/02-preventdefault-form-validation.js`](examples/02-preventdefault-form-validation.js)

### preventDefault — link trong-app navigation
> 📄 **Code ví dụ:** [`examples/03-preventdefault-link-trong-app-navigation.js`](examples/03-preventdefault-link-trong-app-navigation.js)

### stopPropagation — nested clickable elements
> 📄 **Code ví dụ:** [`examples/04-stoppropagation-nested-clickable-elements.js`](examples/04-stoppropagation-nested-clickable-elements.js)

### stopImmediatePropagation — cùng element
> 📄 **Code ví dụ:** [`examples/05-stopimmediatepropagation-cung-element.js`](examples/05-stopimmediatepropagation-cung-element.js)

## ✅ Điểm mạnh

1. **`preventDefault` giữ UX intact** — form validation rồi submit JS thay vì reload trang.
2. **`stopPropagation` cách ly event scope** — component không ảnh hưởng parent handler.
3. **Kết hợp cả 2** khi cần prevent default + chặn parent handler.
4. **`stopImmediatePropagation`** — kiểm soát chính xác thứ tự handler trên cùng element.
5. **SPA routing** — preventDefault trên link, dùng JS router thay vì browser navigate.
6. **Custom keyboard shortcuts** — preventDefault default browser behavior (F5 reload, Ctrl+S save).
7. **Context menu override** — preventDefault right-click, hiện custom menu.

## ⚠️ Bẫy thường gặp & Hạn chế

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **`preventDefault` không hủy event** | Handler khác vẫn chạy — chỉ ngăn hành vi mặc định của browser | Nhớ rằng preventDefault chỉ chặn default behavior, không chặn propagation |
| 2 | **`stopPropagation` không gọi `preventDefault`** | Hành vi mặc định vẫn xảy ra — hai phương thức độc lập | Gọi cả hai khi cần vừa chặn default vừa chặn bubble |
| 3 | **Không lạm dụng `stopPropagation`** | Có thể phá vỡ event delegation của thư viện bên thứ 3 | Chỉ dùng stopPropagation khi thật sự cần |
| 4 | **Trong `<form>`, `e.preventDefault()` trong submit handler là pattern chuẩn** | Quên preventDefault sẽ reload trang, mất dữ liệu async | Đặt `e.preventDefault()` ở đầu submit handler khi xử lý async |
| 5 | **`stopImmediatePropagation` chỉ effect trên cùng element** | Không ngăn bubbling lên parent | Dùng stopImmediatePropagation chỉ khi cần chặn handler cùng element |
| 6 | **Native control default behavior** | Một số event không thể preventDefault (ví dụ: `beforeunload` cần `returnValue`) | Kiểm tra event có hỗ trợ preventDefault không; dùng cách riêng nếu cần |
| 7 | **Event delegation + stopPropagation** | Nếu child stopPropagation, parent delegation listener sẽ không nhận được event | Tránh stopPropagation trong cây có delegation; kiểm tra kỹ propagation chain |

## 💡 Khi nào dùng — Tình huống thực tến

1. **Form validation** — ngăn submit nếu dữ liệu sai, hiển thị error message.
2. **Link trong-app navigation** — ngăn reload, dùng SPA router thay thế.
3. **Modal/Dialog** — `Esc` key thoát modal (preventDefault focus steal).
4. **Nested clickable elements** — button trong link chỉ toggle, không navigate.
5. **Custom context menu** — thay thế native right-click menu.
6. **Keyboard shortcut** — override default browser shortcuts (Ctrl+S, F5).
7. **Infinite scroll** — preventDefault trên scroll events nếu cần custom logic.
8. **Touch gesture handling** — preventDefault trên touchmove để chặn scroll mặc định.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Form validation pattern | `preventDefault` khi submit sai, hiện error rồi mới gửi | [📄 `06-...pattern.js`](examples/06-vi-du-1-form-validation-pattern.js) |
| 2 | SPA hash routing | Chặn reload link `#`, scroll mượt + `history.pushState` | [📄 `07-...routing.js`](examples/07-vi-du-2-spa-hash-routing.js) |
| 3 | Nested element — stopPropagation | Ngăn bubble để click child không kích hoạt parent | [📄 `08-...stoppropagation.js`](examples/08-vi-du-3-nested-element-stoppropagation.js) |
| 4 | Button inside link — both methods | Button trong link: stopPropagation + preventDefault để không navigate | [📄 `09-...methods.js`](examples/09-vi-du-4-button-inside-link-both-methods.js) |
| 5 | Custom context menu | `preventDefault` contextmenu, hiện menu custom theo tọa độ chuột | [📄 `10-...menu.js`](examples/10-vi-du-5-custom-context-menu.js) |
| 6 | Keyboard shortcut | Override Ctrl+S/Escape/F5 bằng `preventDefault` | [📄 `11-...shortcut.js`](examples/11-vi-du-6-keyboard-shortcut.js) |
| 7 | stopImmediatePropagation | Chặn các handler sau trên cùng element | [📄 `12-...stopimmediatepropagation.js`](examples/12-vi-du-7-stopimmediatepropagation.js) |
| 8 | preventDefault trên checkbox | Không cho submit nếu chưa tick đồng ý điều khoản | [📄 `13-...checkbox.js`](examples/13-vi-du-8-preventdefault-tren-checkbox.js) |

## 🔬 So sánh với alternatives

| Method | Chặn default? | Chặn bubble? | Chặn same-element handlers? |
|---|---|---|---|
| **preventDefault** | ✅ | ❌ | ❌ |
| **stopPropagation** | ❌ | ✅ (upward) | ❌ |
| **stopImmediatePropagation** | ❌ | ❌ | ✅ (same element) |
| **return false** (jQuery) | ✅ | ✅ | ✅ |
| **inline `return false`** | ✅ | ❌ | ❌ |

> **Cách đọc bảng này:** mỗi dòng là một cách chặn; ba cột "Chặn..." là ba loại hành vi khác nhau — dấu ✅/❌ cho thấy phương thức nào chặn được mức nào, đọc từng cột dọc xuống sẽ thấy rõ sự phân công.

## 📊 Performance & Best Practices

Mục này là nguyên tắc dùng "cửa chặn" đúng chỗ — đọc để không phá vỡ event delegation của người khác.

- **Always call `preventDefault` at the start** của submit handler nếu muốn xử lý async.
- **Use `stopPropagation` sparingly** — có thể phá event delegation patterns.
- **Combine both when needed** — form submit: preventDefault + xử lý async.
- **Don't preventDefault on every event** — some default behaviors are important for accessibility.
- **Test with DevTools** — Event listener breakpoints để debug propagation chain.
- **Passive listeners + preventDefault conflict** — `{ passive: true }` khiến preventDefault bị ignore.

> **Tóm gọn 1 câu:** Chặn có mục đích, không chặn bừa — `preventDefault` cho hành vi browser, `stopPropagation` chỉ khi thật sự cần, vì mỗi lần chặn có thể cắt nốt nhạc của handler khác.

## 🔗 Liên kết chéo

- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/10_dom-event/` — event basics.
- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/12_EventListener/` — event types.
- Xem thêm: `18_dom-apis/03_events/` — bubbling/capturing deep dive.
- File tham khảo: `app.js`, `index.html` trong folder `11_PreventDefault-StopPropagation/`.
