# Bài 8 — DOM CSS Style: Đổi Màu/Size Động — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này trả lời câu hỏi "đọc và ghi style bằng cách nào?" — đọc để hiểu vì sao có lúc `style.prop` trả về chuỗi rỗng dù phần tử vẫn có màu.

Có 2 cách đọc/ghi style element trong JS, và chúng **khác nhau căn bản**. Ví von: `element.style` là nhật ký do bạn tự tay ghi (chỉ thấy những gì bạn đã viết), còn `getComputedStyle` là bản sao chép cuối cùng sau khi mọi "phòng ban" (CSS file, inline, thừa kế) đã đóng dấu — phản ánh giá trị thật trên màn hình.

| Cách | Đọc | Ghi | Mô tả |
|---|---|---|---|
| `element.style.prop` | Inline style hiện tại | Ghi inline style | Chỉ đọc được style inline (directly set via JS/HTML `style=""`) |
| `getComputedStyle(el)` | Giá trị thực tế (sau cascade) | Không ghi được | Đọc computed value — tổng hợp CSS file + inline + inherited |

> **Cách đọc bảng này:** mỗi dòng là một cách; cột "Đọc" và "Ghi" cho biết nó làm được gì — lưu ý `getComputedStyle` đọc được tất cả nhưng không ghi được ngược lại.

### CSS property naming in JS
Thuộc tính CSS viết **camelCase** trong JavaScript:
- `background-color` → `style.backgroundColor`
- `font-size` → `style.fontSize`
- `z-index` → `style.zIndex`
- `margin-top` → `style.marginTop`
- `border-radius` → `style.borderRadius`
- `box-shadow` → `style.boxShadow`

### Khi nào `style.prop` trả về empty string
> 📄 **Code ví dụ:** [`examples/01-khi-nao-style-prop-tra-ve-empty-string.js`](examples/01-khi-nao-style-prop-tra-ve-empty-string.js)

> **Tóm gọn 1 câu:** `style.prop` ghi và đọc inline style, `getComputedStyle` đọc giá trị thật sau cascade — ghi qua style, đọc qua computed, đó là sự phân công.

## 📐 Cấu trúc / Cú pháp

Mục này đi kèm code ví dụ cho từng tình huống style — đọc để thấy cách đổi màu, đo kích thước, gán hàng loạt chạy ra sao.

### Đổi inline style
> 📄 **Code ví dụ:** [`examples/02-oi-inline-style.js`](examples/02-oi-inline-style.js)

### Đọc computed style
> 📄 **Code ví dụ:** [`examples/03-oc-computed-style.js`](examples/03-oc-computed-style.js)

### Hover effect động
> 📄 **Code ví dụ:** [`examples/04-hover-effect-ong.js`](examples/04-hover-effect-ong.js)

### Object.assign để set nhiều style cùng lúc
> 📄 **Code ví dụ:** [`examples/05-object-assign-e-set-nhieu-style-cung-luc.js`](examples/05-object-assign-e-set-nhieu-style-cung-luc.js)

### Đọc giá trị số từ computed style
> 📄 **Code ví dụ:** [`examples/06-oc-gia-tri-so-tu-computed-style.js`](examples/06-oc-gia-tri-so-tu-computed-style.js)

## ✅ Điểm mạnh

1. **`style.prop` thay đổi inline style ngay lập tức** — visible ngay, không cần reload CSS.
2. **`getComputedStyle` cho biết giá trị thực** (kể cả từ class, selector, inherit) — đọc được giá trị sau CSS cascade.
3. **Kết hợp 2 cách** — đọc computed, gán inline khi cần override.
4. **`Object.assign` batch multiple styles** — một lần set nhiều property.
5. **Transition support** — `style.transition` tạo animation mượt mà.
6. **Read-return-modify pattern** — đọc computed value, modify, set back (ví dụ: scale up).
7. **Zero dependency** — native browser API, không cần thư viện CSS-in-JS.

## ⚠️ Bẫy thường gặp & Hạn chế

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **`style.prop` trả về string rỗng `""` nếu value đến từ CSS class/file** | Không đọc được giá trị từ inline style vì value đến từ CSS class/file | Dùng `getComputedStyle` để đọc giá trị thực |
| 2 | **Đơn vị `px` phải thêm vào khi gán** | `el.style.width = "100"` không có hiệu lực | Thêm unit: `"100px"` — trừ property không cần unit (opacity, zIndex) |
| 3 | **`getComputedStyle` là đọc-only** | Không thể dùng để set style | Muốn set phải dùng `element.style.prop` |
| 4 | **Gọi `getComputedStyle` nhiều lần trong loop** | Browser phải tính lại cascade mỗi lần → chậm | Cache result vào biến rồi dùng lại |
| 5 | **Computed value được normalize** | `#ff7f50` → `"rgb(255, 127, 80)"`, `2em` → `"32px"` | Nhớ rằng giá trị đọc về đã bị chuẩn hóa; parse nếu cần số |
| 6 | **`style.cssText`** | Read/write toàn bộ inline style như string, dễ ghi đè mất style cũ | Dùng khi cần set nhiều property cùng lúc; cân nhắc kỹ vì nó overwrite |
| 7 | **CSS custom properties (variables)** | `getComputedStyle` đọc `--my-var` khác với property thường | Set qua `style.setProperty('--my-var', 'value')`, đọc qua `getPropertyValue` |

## 💡 Khi nào dùng — Tình huống thực tến

1. **Animation/transition động** — color, position, size thay đổi theo tương tác người dùng.
2. **Tooltip position theo chuột** — đọc scroll position + mouse coordinates → set `left/top`.
3. **Responsive adjustments dựa trên window size** — đọc computed width, adjust khác element.
4. **Dynamic theme** — đổi màu sắc theme realtime qua style changes.
5. **Measurement before animation** — đọc computed dimension trước khi animate (calc-based).
6. **Progress bar / loader** — set `width` theo percentage động.
7. **CSS variable manipulation** — `style.setProperty('--primary-color', '#ff0000')`.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Đổi inline style cơ bản | Set width/height/màu/border qua `element.style`, nhớ unit `px` | [📄 `07-...ban.js`](examples/07-vi-du-1-oi-inline-style-co-ban.js) |
| 2 | Đọc computed style | `getComputedStyle` đọc giá trị thực kể cả từ CSS class | [📄 `08-...style.js`](examples/08-vi-du-2-oc-computed-style.js) |
| 3 | Hover effect động (read-compute-set) | Đọc width hiện tại rồi scale bằng `calc()` khi hover | [📄 `09-...compute.js`](examples/09-vi-du-3-hover-effect-ong-read-compute.js) |
| 4 | Batch style với Object.assign | Set nhiều property cùng lúc qua `Object.assign(box.style, ...)` | [📄 `10-...assign.js`](examples/10-vi-du-4-batch-style-voi-object-assign.js) |
| 5 | Dynamic CSS variable | Set/đọc CSS custom property trên `:root` bằng `setProperty` | [📄 `11-...variable.js`](examples/11-vi-du-5-dynamic-css-variable.js) |
| 6 | Scroll-based parallax | Dịch hero theo `pageYOffset` khi scroll | [📄 `12-...parallax.js`](examples/12-vi-du-6-scroll-based-parallax.js) |
| 7 | Read all computed styles (debug) | Log nhiều computed properties của element để debug | [📄 `13-...debug.js`](examples/13-vi-du-7-read-all-computed-styles-debug.js) |

## 🔬 So sánh với alternatives

| Cách | Đọc CSS file? | Ghi được? | Speed | Use case |
|---|---|---|---|---|
| **`style.prop`** | ❌ Chỉ inline | ✅ Có | ⭐⭐⭐ Nhanh | Set inline style |
| **`getComputedStyle`** | ✅ Tất cả | ❌ Không | ⭐⭐ Trung bình | Read actual rendered value |
| **`window.getComputedStyle`** | ✅ Tất cả | ❌ Không | ⭐⭐ | Same as above (global) |
| **CSS class toggle** | ✅ (via class) | ✅ (indirect) | ⭐⭐⭐ | Theme switching |
| **`element.sheet`** | ✅ (read CSSOM) | ✅ (modify CSSOM) | ⭐ Chậm | Dynamic stylesheet |

> **Cách đọc bảng này:** mỗi dòng là một cách tiếp cận style; cột "Ghi được?" là điều kiện lọc đầu tiên — cần sửa style thì chỉ chọn dòng ✅, cần đo giá trị thật thì chọn dòng có cột "Đọc CSS file?" là ✅.

## 📊 Performance & Best Practices

Mục này là mẹo đổi style không làm trang giật — đọc trước khi viết animation.

- **Cache `getComputedStyle` result** — gọi nhiều lần trong loop → chậm. Gán biến rồi dùng lại.
- **Prefer class toggle over inline style** — CSS class được browser optimize tốt hơn, dễ maintain.
- **Use `transition` CSS property** — `style.transition = 'all 0.3s'` tạo animation mượt mà.
- **Avoid style reads in write loop** — đọc `offsetWidth` rồi ghi `style.width` trong cùng iteration gây layout thrashing.
- **Batch style changes** — gộp nhiều `style.prop = ...` thành 1 lần repaint.
- **Use CSS variables for theming** — `setProperty('--var', val)` + read via `getPropertyValue`.
- **`cssText` for bulk inline** — `el.style.cssText = 'a:1;b:2;c:3'` — overwrite all inline styles.
- **Unit reminder** — hầu hết property cần unit (`px`, `%`, `em`); trừ opacity, zIndex, index-based properties.

> **Tóm gọn 1 câu:** Ghi style thì qua `element.style` (đừng quên `px`), đọc giá trị thật thì qua `getComputedStyle` — và đổi style hàng loạt thì gộp một lần cho khỏi giật.

## 🔗 Liên kết chéo

- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/9_class-property/` — classList vs style.
- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/4_attribute/` — attribute vs style.
- Xem thêm: `18_dom-apis/02_dom-advanced/02_shadow-dom/` — Shadow DOM scoped styles.
- File tham khảo: `app.js`, `index.html` trong folder `8_dom-css-style/`.
