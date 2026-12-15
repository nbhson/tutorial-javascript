# Bài 9 — classList: Quản Lý Class — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu `classList` — bộ điều khiển class an toàn — đọc để biết vì sao nên bỏ thói quen nối chuỗi `className +=`.

`element.classList` là **DOMTokenList** — một collection-like object chứa danh sách class tokens của element, với các phương thức tiện ích để thao tác an toàn. Hãy ví von: `className` là cả tấm thẻ tên viết tay — muốn sửa phải chép lại toàn bộ, dễ nhòe (duplicate), còn `classList` là hộp thẻ tên có ngăn kéo — thêm/bỏ từng thẻ sạch sẽ, không sót. Khác với `className` (string), `classList` tránh được lỗi duplicate class và parse sai.

### Bảng phương thức classList

| Method | Mô tả | Trả về |
|---|---|---|
| `.add(cls1, cls2, ...)` | Thêm một hoặc nhiều class | — (void) |
| `.remove(cls1, cls2, ...)` | Xóa một hoặc nhiều class | — (void) |
| `.toggle(className, force?)` | Bật/tắt class | boolean (true=đã có class) |
| `.contains(className)` | Kiểm tra có class không | boolean |
| `.replace(old, new)` | Thay thế class | boolean (thay đổi thành công) |
| `.item(index)` | Lấy class tại index | string hoặc null |
| `.toString()` | Chuyển thành string | string (giống className) |

> **Cách đọc bảng này:** mỗi dòng là một method, xếp theo tần suất dùng; cột "Trả về" cho biết nhận lại gì — `toggle`/`contains`/`replace` trả boolean nên dùng được trực tiếp trong if, còn `add`/`remove` chỉ làm và không trả gì.

### classList vs className — so sánh
> 📄 **Code ví dụ:** [`examples/01-classlist-vs-classname-so-sanh.js`](examples/01-classlist-vs-classname-so-sanh.js)

> **Tóm gọn 1 câu:** `classList` là hộp thẻ tên có ngăn kéo — thêm, bỏ, bật/tắt từng class mà không sợ duplicate.

## 📐 Cấu trúc / Cú pháp

Mục này đi kèm code ví dụ cho từng method — đọc để thấy toggle, force và dark mode pattern chạy ra sao.

### Toggle class cơ bản
> 📄 **Code ví dụ:** [`examples/02-toggle-class-co-ban.js`](examples/02-toggle-class-co-ban.js)

### Toggle có force parameter
> 📄 **Code ví dụ:** [`examples/03-toggle-co-force-parameter.js`](examples/03-toggle-co-force-parameter.js)

### Multiple classes và kiểm tra
> 📄 **Code ví dụ:** [`examples/04-multiple-classes-va-kiem-tra.js`](examples/04-multiple-classes-va-kiem-tra.js)

### Dark mode toggle pattern
> 📄 **Code ví dụ:** [`examples/05-dark-mode-toggle-pattern.js`](examples/05-dark-mode-toggle-pattern.js)

### Duyệt tất cả classes
> 📄 **Code ví dụ:** [`examples/06-duyet-tat-ca-classes.js`](examples/06-duyet-tat-ca-classes.js)

## ✅ Điểm mạnh

1. **Tránh lỗi duplicate class** — `className += "active"` có thể tạo `"active active"`; `classList.add` tự check.
2. **`toggle` có mode force** — `el.classList.toggle("open", isVisible)` — rõ ràng hơn if/else.
3. **`contains` nhanh O(1)** — tránh so sánh chuỗi thủ công `className.indexOf('active') > -1`.
4. **`replace` đổi class gốc** — giữ token khác nguyên vẹn, chỉ đổi class được chỉ định.
5. **Multi-class add/remove** — `.add('a', 'b', 'c')` thêm nhiều class cùng lúc.
6. **Boolean return từ toggle/replace** — biết được state trước/sau operation.
7. **Iterable** — `[...el.classList]` hoặc `for...of` để duyệt tất cả class names.

## ⚠️ Bẫy thường gặp & Hạn chế

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Không thể `classList.add("a b")` thêm 2 class cùng lúc như string** | Chuỗi có space sẽ bị hiểu sai token | Tách rời: `.add('a', 'b')` hoặc `.add(...'a b'.split(' '))` |
| 2 | **`className` (string) vẫn có ích** | Khi cần đọc toàn bộ class làm 1 chuỗi (ví dụ send lên server) | Dùng `className` khi cần nguyên chuỗi, còn lại dùng `classList` |
| 3 | **`toggle(className, force)`** | Nếu không truyền force, tự quyết định dựa trên presence — dễ hiểu sai | Truyền force khi cần ép trạng thái chắc chắn |
| 4 | **classList là read-only collection** | Không thể gán trực tiếp `el.classList = ...` | Muốn thay toàn bộ thì gán `el.className = ...` |
| 5 | **Empty class string** | Element không có class nào → `classList.length === 0`, `toArray()` trả `[]` | Check length/contains trước khi giả định có class |
| 6 | **Whitespace trong class name** | `.add("my class")` sẽ thêm token `"my class"` (có space) — thường không phải ý muốn | Dùng `.add('my', 'class')` thay thế |

## 💡 Khi nào dùng — Tình huống thực tến

1. **Toggle trạng thái UI** — active, open/close, dark mode, loading state.
2. **Conditional styling** — highlight selected item, error state, success state.
3. **Animation trigger bằng class change** — CSS transition chạy khi class thêm/bớt.
4. **Accessibility state** — `aria-expanded`, `aria-hidden` kết hợp class toggle.
5. **Form validation visual** — `.add('error')` / `.remove('error')` trên input.
6. **Component state management** — class như state machine trong vanilla JS.
7. **Feature detection fallback** — add `.no-js` trên `<html>`, JS load xong đổi thành `.js`.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Toggle class cơ bản | Bật/tắt class `active` khi click bằng `classList.toggle` | [📄 `07-...ban.js`](examples/07-vi-du-1-toggle-class-co-ban.js) |
| 2 | Toggle có force parameter | Ép trạng thái open bằng `toggle('open', isOpen)` + aria | [📄 `08-...parameter.js`](examples/08-vi-du-2-toggle-co-force-parameter.js) |
| 3 | Multiple classes và kiểm tra | Thêm nhiều class, `contains`, `replace` | [📄 `09-...kiem-tra.js`](examples/09-vi-du-3-multiple-classes-va-kiem-tra.js) |
| 4 | Dark mode toggle hoàn chỉnh | Toggle dark mode, lưu localStorage, restore khi load | [📄 `10-...chinh.js`](examples/10-vi-du-4-dark-mode-toggle-hoan-chinh.js) |
| 5 | Form validation with classList | Toggle `error`/`success` trên input khi blur | [📄 `11-...classlist.js`](examples/11-vi-du-5-form-validation-with-classlist.js) |
| 6 | Accordion pattern | Toggle panel, đóng các panel khác khi mở một cái | [📄 `12-...pattern.js`](examples/12-vi-du-6-accordion-pattern.js) |
| 7 | Reading all classes | Đọc toàn bộ class qua spread, `length`, `item`, `toString` | [📄 `13-...classes.js`](examples/13-vi-du-7-reading-all-classes.js) |
| 8 | Conditional class based on data | Gán class `status-*` theo trạng thái dữ liệu | [📄 `14-...data.js`](examples/14-vi-du-8-conditional-class-based-on-data.js) |

## 🔬 So sánh với alternatives

| Cách | Duplicate safe? | Multi-class? | Return value? | Browser support |
|---|---|---|---|---|
| **classList.add/remove/toggle** | ✅ Có | ✅ Nhiều args | toggle: boolean | ✅ IE10+ |
| **className +=** | ❌ Không | ✅ String concat | — | ✅ Tất cả |
| **className = ...** | ✅ Control | ✅ Full replace | — | ✅ Tất cả |
| **setAttribute('class',..)** | ✅ Có | ✅ | — | ✅ Tất cả |

> **Cách đọc bảng này:** mỗi dòng là một cách quản lý class; cột "Duplicate safe?" là tiêu chí an toàn hàng đầu — dòng nào ❌ thì dùng phải tự check trùng, còn "Return value?" cho biết có dùng được trong if không.

## 📊 Performance & Best Practices

Mục này là thói quen quản lý class sạch sẽ — đọc để code UI state gọn gàng.

- **Prefer classList over className manipulation** — safer, cleaner, no duplicate risk.
- **Batch class changes** — `.add('a', 'b', 'c')` một lần thay vì 3 lần gọi riêng.
- **Use toggle with force** — `classList.toggle('open', isVisible)` rõ nghĩa hơn if/else.
- **Cache classList reference** — `const cls = el.classList` nếu dùng nhiều lần.
- **Avoid className string ops** — regex replace trên className dễ lỗi edge cases.
- **classList is iterable** — `[...el.classList]` để convert sang array khi cần.
- **CSS class preference** — để browser optimize rendering khi đổi class (thay vì inline style).

> **Tóm gọn 1 câu:** `classList.toggle(name, force)` là con dao đa năng của UI state — bật/tắt, ép giá trị, và trả boolean cho bạn quyết định tiếp.

## 🔗 Liên kết chéo

- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/8_dom-css-style/` — style manipulation.
- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/4_attribute/` — attribute vs class.
- Xem thêm: `18_dom-apis/02_dom-advanced/02_shadow-dom/` — Shadow DOM scoped styles.
- File tham khảo: `app.js`, `index.html` trong folder `9_class-property/`.
