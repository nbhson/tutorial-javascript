# Bài 6 — innerHTML / outerHTML: Chèn HTML Động — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu ba công cụ chèn HTML động — đọc để biết chỗ nào thay thế nguyên khối, chỗ nào chỉ "chèn thêm" mà không đụng tới cái cũ. Ví von: `innerHTML` là đổi nguyên nội dung cái hộp, `outerHTML` là thay cả cái hộp, còn `insertAdjacentHTML` là kẹp thêm tờ giấy vào các mặt của hộp mà không đụng tới đồ bên trong.

| Thuộc tính | Mô tả |
|---|---|
| `innerHTML` | Đọc/giá trị HTML **bên trong** element (children) |
| `outerHTML` | Đọc/giá trị HTML **bao gồm cả chính element đó** |
| `insertAdjacentHTML(pos, html)` | Chèn HTML tại vị trí relative với element |

> **Cách đọc bảng này:** mỗi dòng là một thuộc tính, xếp từ "thay đổi ít" (innerHTML) tới "thay đổi nhiều nhất" (outerHTML); cột "Mô tả" cho biết vùng ảnh hưởng của từng cái.

### insertAdjacentHTML positions
| Position | Ý nghĩa | Ví dụ |
|---|---|---|
| `"beforebegin"` | Trước element (sibling trước) | `<div>Trước</div><original/>` |
| `"afterbegin"` | Bên trong, trước child đầu tiên | `<original><div>Trước</div>...` |
| `"beforeend"` | Bên trong, sau child cuối cùng | `...<div>Sau</div></original>` |
| `"afterend"` | Sau element (sibling sau) | `<original/><div>Sau</div>` |

> **Cách đọc bảng này:** bốn vị trí đọc theo cặp — `beforebegin`/`afterend` nằm **ngoài** element (làm sibling), `afterbegin`/`beforeend` nằm **bên trong** (làm child); cột "Ví dụ" vẽ trực quan vị trí chèn.

### innerHTML vs insertAdjacentHTML — điểm khác biệt then chốt
- **`innerHTML` thay thế toàn bộ children** → mất hết event listeners trên children.
- **`insertAdjacentHTML` chèn thêm mà không destroy children** → giữ nguyên event listeners cũ.

> **Tóm gọn 1 câu:** `innerHTML` là "xóa hết vẽ lại" (mất listener), `insertAdjacentHTML` là "chèn thêm giữ nguyên" — và với dữ liệu người dùng, luôn nghĩ tới XSS trước khi gán.

## 📐 Cấu trúc / Cú pháp

Mục này đi kèm code ví dụ cho từng công cụ — đọc để thấy cách chèn HTML chạy ra sao trong thực tế.

### innerHTML cơ bản
> 📄 **Code ví dụ:** [`examples/01-innerhtml-co-ban.js`](examples/01-innerhtml-co-ban.js)

### outerHTML — bao gồm cả element
> 📄 **Code ví dụ:** [`examples/02-outerhtml-bao-gom-ca-element.js`](examples/02-outerhtml-bao-gom-ca-element.js)

### insertAdjacentHTML — 4 vị trí
> 📄 **Code ví dụ:** [`examples/03-insertadjacenthtml-4-vi-tri.js`](examples/03-insertadjacenthtml-4-vi-tri.js)

### render danh sách động
> 📄 **Code ví dụ:** [`examples/04-render-danh-sach-ong.js`](examples/04-render-danh-sach-ong.js)

## ✅ Điểm mạnh

1. **Viết HTML phức tạp trong 1 dòng JavaScript** — template literal + innerHTML gọn hơn createElement nhiều lần.
2. **`insertAdjacentHTML` giữ event listener đã gắn sẵn** — khác innerHTML replace toàn bộ.
3. **Parser HTML native** — hiểu semantic tags tốt, auto-close tags, handle nesting đúng.
4. **Batch DOM insertion** — 1 lần parse + append thay vì N lần createElement + appendChild.
5. **Read + write cùng property** — `innerHTML` vừa đọc được HTML string, vừa ghi được.
6. **Template literal integration** — `${variable}` interpolation tự nhiên trong HTML string.
7. **outerHTML thay thế element hoàn toàn** — tiện cho component swap (modal open/close).

## ⚠️ Bẫy thường gặp & Hạn chế — QUAN TRỌNG

### Bẫy 1: XSS Vulnerability — NGUY HIỂM NHẤT
> 📄 **Code ví dụ:** [`examples/05-bay-1-xss-vulnerability-nguy-hiem-nhat.js`](examples/05-bay-1-xss-vulnerability-nguy-hiem-nhat.js)

### Bẫy 2: innerHTML thay thế toàn bộ children → mất event listeners
> 📄 **Code ví dụ:** [`examples/06-bay-2-innerhtml-thay-the-toan-bo-children.js`](examples/06-bay-2-innerhtml-thay-the-toan-bo-children.js)

### Bẫy 3: outerHTML thay thế chính element → DOM reference biến mất
> 📄 **Code ví dụ:** [`examples/07-bay-3-outerhtml-thay-the-chinh-element-dom.js`](examples/07-bay-3-outerhtml-thay-the-chinh-element-dom.js)

### Bẫy 4: innerHTML không self-closing cho SVG/MathML
> 📄 **Code ví dụ:** [`examples/08-bay-4-innerhtml-khong-self-closing-cho-svg.js`](examples/08-bay-4-innerhtml-khong-self-closing-cho-svg.js)

### Bẫy 5: Performance — innerHTML parse HTML string tốn CPU
> 📄 **Code ví dụ:** [`examples/09-bay-5-performance-innerhtml-parse-html-string-ton.js`](examples/09-bay-5-performance-innerhtml-parse-html-string-ton.js)

## 💡 Khi nào dùng — Tình huống thực tến

1. **Render template HTML động** — danh sách sản phẩm, comment, feed.
2. **Chèn nhiều element con cùng lúc** — hiệu năng tốt hơn append từng cái (1 parse vs N append).
3. **Thay thế component hoàn toàn** — modal, dialog, loading state swap.
4. **Quick HTML injection** — prototyping, bookmarklet, userscript.
5. **Server-rendered HTML chunk injection** — paste HTML from API response.
6. **Template-based UI generation** — JSON data → HTML string → innerHTML.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

### Ví dụ 1: innerHTML cơ bản
> 📄 **Code ví dụ:** [`examples/10-vi-du-1-innerhtml-co-ban.js`](examples/10-vi-du-1-innerhtml-co-ban.js)

### Ví dụ 2: insertAdjacentHTML — giữ event listener
> 📄 **Code ví dụ:** [`examples/11-vi-du-2-insertadjacenthtml-giu-event-listener.js`](examples/11-vi-du-2-insertadjacenthtml-giu-event-listener.js)

### Ví dụ 3: Render danh sách động an toàn
> 📄 **Code ví dụ:** [`examples/12-vi-du-3-render-danh-sach-ong-an.js`](examples/12-vi-du-3-render-danh-sach-ong-an.js)

### Ví dụ 4: outerHTML thay thế element
> 📄 **Code ví dụ:** [`examples/13-vi-du-4-outerhtml-thay-the-element.js`](examples/13-vi-du-4-outerhtml-thay-the-element.js)

### Ví dụ 5: Loading state pattern
> 📄 **Code ví dụ:** [`examples/14-vi-du-5-loading-state-pattern.js`](examples/14-vi-du-5-loading-state-pattern.js)

### Ví dụ 6: Avoid innerHTML in loop — use DocumentFragment
> 📄 **Code ví dụ:** [`examples/15-vi-du-6-avoid-innerhtml-in-loop-use.js`](examples/15-vi-du-6-avoid-innerhtml-in-loop-use.js)

### Ví dụ 7: Template literal với data binding
> 📄 **Code ví dụ:** [`examples/16-vi-du-7-template-literal-voi-data-binding.js`](examples/16-vi-du-7-template-literal-voi-data-binding.js)

## 🔬 So sánh với alternatives

| Method | Parse HTML? | Keeps listeners? | XSS Risk? | Speed |
|---|---|---|---|---|
| **innerHTML** | ✅ Có | ❌ Destroy children | ⚠️ Cao nếu user input | Trung bình |
| **outerHTML** | ✅ Có | ❌ Replace element | ⚠️ Cao nếu user input | Trung bình |
| **insertAdjacentHTML** | ✅ Có | ✅ Giữ children | ⚠️ Cao nếu user input | Nhanh |
| **createElement + appendChild** | ❌ Không | ✅ Giữ listeners | ✅ An toàn | Chậm hơn (N append) |
| **DocumentFragment** | ❌ Không | ✅ Giữ listeners | ✅ An toàn | Nhanh (batch) |
| **textContent** | ❌ Không | ✅ Giữ listeners | ✅ An toàn | Nhanh nhất |

> **Cách đọc bảng này:** mỗi dòng là một cách đưa nội dung vào DOM; đọc cột "XSS Risk?" trước để loại phương pháp nguy hiểm với user input, rồi mới so "Keeps listeners?" và "Speed" giữa các dòng an toàn.

## 📊 Performance & Best Practices

Mục này là quy tắc an toàn + hiệu năng khi chèn HTML — đọc kỹ vì sai ở đây vừa chậm vừa dễ bị tấn công.

- **Escape user input luôn** — hàm `escapeHtml()` với `createElement+textContent` pattern.
- **Prefer `insertAdjacentHTML` over `innerHTML`** khi muốn giữ existing children/listeners.
- **Avoid `innerHTML +=` trong loop** — mỗi lần tạo mới HTML string + parse + reflow. Dùng DocumentFragment.
- **Batch với `innerHTML = join('')`** — 1 lần parse thay vì N lần append.
- **SVG/MathML**: dùng `createElementNS` thay vì innerHTML — browser handling khác.
- **Read innerHTML sparingly** — đọc innerHTML trigger style recalculation trong một số browser.
- **Use template `<template>` element** — `<template>` chứa HTML fragment, cloneNode(true) để insert — efficient + safe.

> **Tóm gọn 1 câu:** innerHTML nhanh gọn nhưng là "cửa sau" cho XSS — dữ liệu người dùng luôn đi đường `textContent`, còn template cố định thì `insertAdjacentHTML` là lựa chọn vừa nhanh vừa giữ listener.

## 🔗 Liên kết chéo

- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/5_text/` — textContent vs innerText.
- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/7_node-property/` — node structure.
- Xem thêm: `18_dom-apis/02_dom-advanced/01_manipulation/example-1/` — DOM manipulation advanced.
- File tham khảo: `app.js`, `index.html` trong folder `6_innerHTML-outerHTML/`.
