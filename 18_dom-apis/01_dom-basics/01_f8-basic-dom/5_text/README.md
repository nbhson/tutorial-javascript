# Bài 5 — DOM Text: Nội Dung Text — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này so sánh các cách đọc/ghi text của element — đọc để biết `textContent` và `innerText` khác nhau ở đâu và nên dùng cái nào.

Có 2 thuộc tính chính để đọc/ghi text nội dung element, và chúng **KHÔNG giống nhau**. Ví von: `textContent` đọc như người đọc bản thảo thô — cả những trang bị ghim lại (tag ẩn) vẫn đọc được; `innerText` đọc như khán giả xem sân khấu — chỉ thấy phần đang được trình chiếu.

| Thuộc tính | Mô tả | Parse HTML? | Chạy CSS? | Tốc độ |
|---|---|---|---|---|
| `textContent` | Raw text — giữ toàn bộ whitespace, tags bị bỏ | ❌ Không | ❌ Không | ⭐⭐⭐ Nhanh nhất |
| `innerText` | Rendered text — theo CSS visibility | ❌ Không | ✅ Có | ⭐⭐ Chậm hơn |
| `outerText` | Text + thay thế element cha | ❌ Không | ✅ Có | ⭐ Chậm |

> **Cách đọc bảng này:** mỗi dòng là một thuộc tính; hai cột giữa (Parse HTML, Chạy CSS) giải thích vì sao tốc độ khác nhau — chạy CSS là phải tính layout nên chậm hơn.

### Khác biệt then chốt

- **`textContent`** đọc/giữ nguyên seluruh text trong DOM tree — kể cả text trong tag ẩn (`<style>`, `<script>`, `display:none`). Không trigger layout recalculation.
- **`innerText`** đọc text **như người dùng nhìn thấy** — bỏ qua text trong tag ẩn do CSS (`display:none`, `visibility:hidden`). Có trigger layout recalculation → chậm hơn đáng kể.
- Cả 2 đều **escape HTML** — gán `<b>text</b>` qua `textContent` sẽ hiển thị literal `<b>text</b>`, không phải in đậm.

> **Tóm gọn 1 câu:** `textContent` = đọc bản thô, nhanh và an toàn; `innerText` = đọc "màn hình đang hiển thị", đúng mắt người dùng nhưng đắt về hiệu năng.

## 📐 Cấu trúc / Cú pháp

Mục này đi kèm code ví dụ cho từng cách gán text — đọc để thấy rõ khác biệt giữa các thuộc tính khi chạy thật.

### So sánh textContent vs innerText
> 📄 **Code ví dụ:** [`examples/01-so-sanh-textcontent-vs-innertext.js`](examples/01-so-sanh-textcontent-vs-innertext.js)

### Gán text — an toàn chống XSS
> 📄 **Code ví dụ:** [`examples/02-gan-text-an-toan-chong-xss.js`](examples/02-gan-text-an-toan-chong-xss.js)

### Tạo text node thủ công
> 📄 **Code ví dụ:** [`examples/03-tao-text-node-thu-cong.js`](examples/03-tao-text-node-thu-cong.js)

### Performance benchmark
> 📄 **Code ví dụ:** [`examples/04-performance-benchmark.js`](examples/04-performance-benchmark.js)

## ✅ Điểm mạnh

1. **`textContent` nhanh hơn** vì không phải tính toán layout/CSS — chỉ đọc/giá trị raw text.
2. **`textContent` an toàn chống XSS** khi gán user input — không parse HTML, escape tự động.
3. **`innerText` hiển thị đúng những gì người dùng nhìn thấy** — bỏ qua CSS-hidden content.
4. **Cả 2 đều escape HTML** — `<b>` hiện thành text literal, không phải tag.
5. **`createTextNode`** cho phép tạo text node riêng — useful cho DOM manipulation phức tạp.
6. **`textContent` bao gồm text trong `<script>` và `<style>`** — hữu ích khi cần scrape toàn bộ text.
7. **Đơn giản, không có side effect** — gán textContent không trigger reflow đáng kể.

## ⚠️ Bẫy thường gặp & Hạn chế

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **`textContent` bao gồm text trong tag ẩn** | Đọc cả text trong `<style>`, `<script>`, `display:none` | Muốn chỉ text hiển thị thì dùng `innerText` |
| 2 | **`innerText` gây layout recalculation** | Chậm nếu gọi nhiều lần trong loop | Tránh `innerText` trong performance-critical code |
| 3 | **Cả 2 đều escape HTML** | `<b>` hiện thành text literal, không phải in đậm | Muốn render HTML thì dùng `innerHTML` (có ý thức XSS) |
| 4 | **`innerText` có thể không hoạt động đồng nhất trên Safari cũ** | Hành vi khác nhau giữa các browser | Prefer `textContent` cho cross-browser compatibility |
| 5 | **`outerText` chỉ hỗ trợ trên IE cũ** | Không hoạt động trong browser hiện đại | Không dùng `outerText` trong code hiện đại |
| 6 | **Gán `textContent` lên element rỗng vẫn trigger repaint** | Dù nhẹ hơn innerText nhưng vẫn có chi phí render | Batch nhiều thay đổi text thành một lần gán |
| 7 | **Đọc `innerText` trên element `display:none`** | Luôn return empty string, dù child có text | Kiểm tra trạng thái hiển thị trước khi đọc `innerText` |

## 💡 Khi nào dùng — Tình huống thực tến

1. **Gán user-generated content** → ưu tiên `textContent` (an toàn + nhanh).
2. **Đọc text hiển thị thực tế cho UX** (tooltip, counter, accessibility scan) → `innerText`.
3. **Clone/nối text node** → `document.createTextNode()` cho control chính xác.
4. **Scrape toàn bộ text từ trang** (SEO tool, crawler) → `textContent` capture cả hidden text.
5. **Display dynamic message** (notification, status) → `textContent` — nhanh, an toàn.
6. **Accessibility audit** → đọc `innerText` để biết screen reader sẽ đọc gì.
7. **Text animation** (typing effect) → `textContent` — không trigger layout mỗi frame.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | So sánh textContent vs innerText | `textContent` đọc cả hidden text, `innerText` chỉ text hiển thị | [📄 `05-...innertext.js`](examples/05-vi-du-1-so-sanh-textcontent-vs-innertext.js) |
| 2 | Gán an toàn (chống XSS) | Gán user input bằng `textContent` — script chỉ hiện literal | [📄 `06-...xss.js`](examples/06-vi-du-2-gan-an-toan-chong-xss.js) |
| 3 | Tạo text node thủ công | `createTextNode` + `DocumentFragment` để mix text và element | [📄 `07-...cong.js`](examples/07-vi-du-3-tao-text-node-thu-cong.js) |
| 4 | Dynamic title với textContent | Cập nhật số notification trên badge bằng `textContent` | [📄 `08-...textcontent.js`](examples/08-vi-du-4-dynamic-title-voi-textcontent.js) |
| 5 | Reading rendered text for tooltip | Đọc `innerText` khi hover để hiện text người dùng thấy | [📄 `09-...tooltip.js`](examples/09-vi-du-5-reading-rendered-text-for-tooltip.js) |
| 6 | Typing animation effect | Hiệu ứng gõ chữ từng ký tự bằng `textContent` | [📄 `10-...effect.js`](examples/10-vi-du-6-typing-animation-effect.js) |
| 7 | Escape HTML helper (cho trường hợp cần innerHTML an toàn) | Escape HTML bằng `textContent` → `innerHTML` rồi mới render | [📄 `11-...truong.js`](examples/11-vi-du-7-escape-html-helper-cho-truong.js) |

## 🔬 So sánh với alternatives

| Method | Parse HTML | XSS Safe | Speed | Cross-browser |
|---|---|---|---|---|
| **textContent** | ❌ | ✅ | ⭐⭐⭐ | ✅ Tất cả |
| **innerText** | ❌ | ✅ | ⭐⭐ | ✅ Hầu hết (Safari cũ hạn chế) |
| **innerHTML** | ✅ | ❌ (risk) | ⭐ | ✅ Tất cả |
| **createTextNode** | ❌ | ✅ | ⭐⭐⭐ | ✅ Tất cả |
| **outerText** | ❌ | ✅ | ⭐ | ❌ Chỉ IE |

> **Cách đọc bảng này:** mỗi dòng là một phương pháp gán text; cột "XSS Safe" là hàng rào an ninh — dòng nào ❌ thì tuyệt đối không gán user input; cột "Speed" và "Cross-browser" là hai tiêu chí phụ để chốt.

## 📊 Performance & Best Practices

Mục này là mẹo gán text vừa nhanh vừa an toàn — đọc trước khi hiển thị nội dung động.

- **Prefer `textContent`** trong hầu hết trường hợp — nhanh hơn, an toàn hơn, predictible hơn.
- **Avoid `innerText` trong loop** — layout recalculation mỗi lần gọi → severe performance hit.
- **Batch text changes** — gán một lần với string dài thay vì many small appends.
- **Use `textContent` for dynamic content** — never `innerHTML` với user input tanpa sanitization.
- **`createTextNode` + `appendChild`** khi cần mix text và element nodes — precise control.
- **Read `innerText` only when you need rendered text** — accessibility, tooltip, visible content check.
- **For large text operations**, consider `DocumentFragment` + batch `textContent` assignment.

> **Tóm gọn 1 câu:** Mặc định dùng `textContent` — nhanh, an toàn XSS; chỉ đổi sang `innerText` khi thật sự cần "cái mà người dùng đang thấy".

## 🔗 Liên kết chéo

- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/6_innerHTML-outerHTML/` — so sánh với innerHTML.
- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/4_attribute/` — attribute manipulation.
- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/7_node-property/` — text node là nodeType 3.
- File tham khảo: `app.js`, `index.html` trong folder `5_text/`.
