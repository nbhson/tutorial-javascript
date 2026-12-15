# Bài 4 — DOM Attribute: Đọc/Ghi Thuộc Tính HTML — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu attribute — "tem dán sẵn" trên thẻ HTML — và 4 phương thức thao tác; đọc để biết đọc, ghi, xóa, kiểm tra attribute bằng cách nào.

**Attribute** là thông tin đi kèm element trong HTML: `id`, `class`, `src`, `href`, `disabled`, `data-*`, `title`, `aria-*`... Hãy ví von như giấy khai sinh của phần tử: những gì viết trong HTML source là attribute, còn trạng thái "hiện tại" trong DOM là property — hai thứ này hay bị nhầm là một. JavaScript truy cập qua 4 phương thức chính:

### 4 Phương thức attribute CRUD

| Method | Hành vi | Trả về |
|---|---|---|
| `getAttribute(name)` | Đọc giá trị attribute (hoặc `null` nếu không có) | string hoặc null |
| `setAttribute(name, value)` | Ghi/ghi đè attribute | void |
| `removeAttribute(name)` | Xóa attribute | void |
| `hasAttribute(name)` | Kiểm tra tồn tại | boolean |

> **Cách đọc bảng này:** bốn dòng tương ứng bốn thao tác CRUD (đọc, ghi, xóa, kiểm tra); cột "Trả về" quan trọng nhất — biết trước nhận về string/null/void/boolean thì không sập bẫy null.

### Dataset — shortcut cho `data-*` attributes
> 📄 **Code ví dụ:** [`examples/01-dataset-shortcut-cho-data-attributes.html`](examples/01-dataset-shortcut-cho-data-attributes.html)
> 📄 **Code ví dụ:** [`examples/02-dataset-shortcut-cho-data-attributes.js`](examples/02-dataset-shortcut-cho-data-attributes.js)

### Phân biệt Attribute vs Property — bẫy kinh điển
> 📄 **Code ví dụ:** [`examples/03-phan-biet-attribute-vs-property-bay-kinh-ien.html`](examples/03-phan-biet-attribute-vs-property-bay-kinh-ien.html)
> 📄 **Code ví dụ:** [`examples/04-phan-biet-attribute-vs-property-bay-kinh-ien.js`](examples/04-phan-biet-attribute-vs-property-bay-kinh-ien.js)
**Quy tắc**: attribute = định nghĩa trong HTML source; property = trạng thái hiện tại trong DOM. Với các attribute chuẩn (checked, disabled, selected), dùng property (`el.checked`) thay vì attribute getter/setter. Ví von: attribute là "mục khai sinh" ghi lúc lập giấy, property là "hộ chiếu hiện tại" — người ta có thể đổi tên sau khai sinh, nhưng hộ chiếu mới mới phản ánh ai đang là người thật sự.

## 📐 Cấu trúc / Cú pháp

Mục này tổng hợp các pattern thao tác attribute thường gặp — đọc để nắm dataset, lazy loading và boolean attributes.

### CRUD attribute cơ bản
> 📄 **Code ví dụ:** [`examples/05-crud-attribute-co-ban.js`](examples/05-crud-attribute-co-ban.js)

### Dataset pattern
> 📄 **Code ví dụ:** [`examples/06-dataset-pattern.js`](examples/06-dataset-pattern.js)

### Lazy loading ảnh với data-src
> 📄 **Code ví dụ:** [`examples/07-lazy-loading-anh-voi-data-src.js`](examples/07-lazy-loading-anh-voi-data-src.js)

### Boolean attributes
> 📄 **Code ví dụ:** [`examples/08-boolean-attributes.js`](examples/08-boolean-attributes.js)

> **Tóm gọn 1 câu:** Attribute là "khai sinh", property là "trạng thái hiện tại" — với checked/disabled/selected hãy dùng property, còn dữ liệu riêng của bạn thì để dataset.

## ✅ Điểm mạnh

1. **`getAttribute` không tự convert type** — giữ nguyên string, predictible behavior.
2. **`dataset` chuyển `data-user-id` → `el.dataset.userId`** — camelCase auto-conversion, gọn gàng.
3. **`hasAttribute` an toàn** — trả boolean, không null exception.
4. **`setAttribute` cho phép attribute không chuẩn** — `data-*`, `aria-*`, custom attributes đều được.
5. **Dataset tự động sync** — gán `dataset.x = 'y'` tự thêm/cập nhật `data-x` attribute.
6. **Read-only khi cần** — `getAttribute` không đổi DOM, safe cho inspection.
7. **HTML5 semantic** — `data-*` attributes là cách chuẩn lưu custom metadata trên element.

## ⚠️ Bẫy thường gặp & Hạn chế

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Thuộc tính HTML ≠ property DOM** | `el.getAttribute("checked")` ≠ `el.checked` — attribute là HTML source, property là state JS | Với boolean attributes (checked, disabled, selected) luôn dùng property |
| 2 | **`classList` ưu tiên hơn `className += " ..."`** | `className +=` dễ gây duplicate class và parse sai | Dùng `classList` (add/remove/toggle) thay vì nối chuỗi `className` |
| 3 | **`setAttribute` với giá trị không phải string sẽ bị convert ngầm** | `el.setAttribute("data-num", 42)` → `"42"` (string) | Luôn truyền string vào `setAttribute` |
| 4 | **`dataset` chỉ làm việc với `data-*`** | Không áp dụng cho `id`/`class`/`name` | Dùng `getAttribute`/property trực tiếp cho các attribute đó |
| 5 | **Dataset key là camelCase** | `data-user-id` → `dataset.userId`; gạch ngang thành chữ thường sau dấu | Nhớ quy đổi camelCase khi đọc/ghi dataset |
| 6 | **`getAttribute` trả null chứ không throw** | Attribute không tồn tại → nhận null, không lỗi | Vẫn cần null check trước khi dùng giá trị |
| 7 | **SVG attributes khác HTML** | `getAttribute("cx")` trên SVG circle trả number string, không qua DOM property | Đọc SVG attributes qua `getAttribute`, đừng đoán theo HTML |

## 💡 Khi nào dùng — Tình huống thực tến

1. **Đọc/ghi `href`, `src` động** — lazy loading ảnh, dynamic link routing.
2. **Toggle attribute `disabled`, `hidden`, `aria-*`** — accessibility, form validation state.
3. **Lưu metadata custom qua `data-*` attributes** — store ID, state, config trên element.
4. **Accessibility audit** — đọc/ghi `aria-label`, `aria-expanded`, `role` attributes.
5. **Data-driven UI** — element tự chứa data qua dataset, render từ đó.
6. **Form validation state** — `setCustomValidity()`, `reportValidity()` kết hợp attribute.
7. **Custom element development** — `data-*` attributes làm configuration.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | CRUD attribute cơ bản | Đọc/ghi/xóa attribute với `getAttribute`/`setAttribute`/`removeAttribute` | [📄 `09-...ban.js`](examples/09-vi-du-1-crud-attribute-co-ban.js) |
| 2 | Dataset — data-* attributes | Đọc/ghi/xóa `data-*` qua `dataset`, nhớ parse giá trị string | [📄 `10-...attributes.html`](examples/10-vi-du-2-dataset-data-attributes.html) · [📄 `11-...attributes.js`](examples/11-vi-du-2-dataset-data-attributes.js) |
| 3 | Lazy loading ảnh | Dùng `IntersectionObserver` + `data-src` để load ảnh khi hiện | [📄 `12-...anh.js`](examples/12-vi-du-3-lazy-loading-anh.js) |
| 4 | Toggle button state với attributes | Set `disabled`/`aria-busy` khi submit, restore sau khi xong | [📄 `13-...attributes.js`](examples/13-vi-du-4-toggle-button-state-voi-attributes.js) |
| 5 | Read all dataset keys dynamically | Duyệt mọi `[data-*]` và gom dataset vào object | [📄 `14-...dynamically.js`](examples/14-vi-du-5-read-all-dataset-keys-dynamically.js) |
| 6 | Attribute vs Property divergence | State checkbox đổi qua property nhưng attribute không tự cập nhật | [📄 `15-...divergence.js`](examples/15-vi-du-6-attribute-vs-property-divergence.js) |

## 🔬 So sánh với alternatives

| Cách | Ưu điểm | Nhược điểm | Phù hợp khi |
|---|---|---|---|
| **getAttribute/setAttribute** | Chuẩn, mọi attribute | String-only, verbose | Custom attributes, aria |
| **dataset** | Gọn, camelCase auto | Chỉ data-*, string values | Custom data storage |
| **Property direct** | Type-safe, auto-sync | Chỉ built-in attributes | checked, disabled, selected |
| **className** | Cả class string | Duplicate risk, parse needed | Read all classes at once |
| **classList** | Safe add/remove/toggle | Không đọc raw class string | Toggle classes |

> **Cách đọc bảng này:** mỗi dòng là một cách thao tác thuộc tính; đọc cột "Phù hợp khi" để chốt nhanh — boolean state dùng "Property direct", dữ liệu riêng dùng "dataset", class thì ưu tiên "classList".

## 📊 Performance & Best Practices

Mục này là mẹo dùng attribute không phát sinh chi phí thừa — đọc để tránh reflow không cần thiết.

- **Prefer property over attribute** cho boolean attributes (checked, disabled, selected) — type-safe, auto-sync.
- **Use dataset for custom data** — cleaner API, auto camelCase conversion.
- **Batch attribute changes** — gộp nhiều `setAttribute` thành `innerHTML` hoặc `Object.assign` khi có thể.
- **Null-check getAttribute result** — `const val = el.getAttribute('x') || 'default'`.
- **Avoid attribute changes in hot loop** — mỗi `setAttribute` trigger attribute change events + potential reflow.
- **Use hasAttribute before getAttribute** — nếu cần check tồn tại trước khi đọc.
- **dataset values are always strings** — parse với `parseInt()`, `parseFloat()`, `JSON.parse()` khi cần type khác.

> **Tóm gọn 1 câu:** `getAttribute` trả string, dataset auto camelCase, boolean attributes đi đường property — nhớ ba điều đó là ít khi bị attribute "choáng".

## 🔗 Liên kết chéo

- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/3_element/` — element selection.
- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/9_class-property/` — classList vs className.
- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/5_text/` — textContent vs innerText.
- File tham khảo: `app.js`, `index.html` trong folder `4_attribute/`.
