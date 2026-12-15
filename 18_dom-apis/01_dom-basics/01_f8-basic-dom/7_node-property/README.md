# Bài 7 — Node Property: Thuộc Tính Node Cơ Bản — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu các thuộc tính chung của mọi node — đọc để biết cách "duyệt cây gia phả" DOM chính xác, phân biệt element con với text node.

Mỗi node trong DOM đều có các thuộc tính chung (kể cả element, text, comment node). Hiểu rõ các property này giúp bạn **duyệt cây DOM chính xác**, phân biệt được element con vs text node, và tránh bẫy `childNodes.length` lớn hơn mong đợi. Ví von: DOM là một gia đình — mọi thành viên (node) đều biết cha mẹ là ai (`parentNode`), có anh chị em nào (`nextSibling`), và có "chứng minh nhân dân" riêng (`nodeType`).

### Bảng node properties

| Property | Giá trị | Mô tả |
|---|---|---|
| `nodeType` | số | Loại node: 1=Element, 3=Text, 8=Comment, 9=Document, 11=DocumentFragment |
| `nodeName` | string | Tên node: `"DIV"`, `"#text"`, `"#comment"`, `"#document"` |
| `nodeValue` | string/null | Giá trị node: null với Element, text với Text/Comment |
| `parentNode` | Node | Node cha |
| `childNodes` | NodeList | Tất cả children (element + text + comment) |
| `children` | HTMLCollection | Chỉ element children (bỏ text/comment) |
| `firstChild` / `lastChild` | Node | Node đầu/cuối |
| `firstElementChild` / `lastElementChild` | Element | Element đầu/cuối |
| `nextSibling` / `previousSibling` | Node | Anh/em cùng cấp (any node type) |
| `nextElementSibling` / `previousElementSibling` | Element | Element anh/em cùng cấp |

> **Cách đọc bảng này:** mỗi dòng là một property, xếp theo nhóm — 3 dòng đầu là "hồ sơ" của node, các dòng sau là "quan hệ họ hàng"; lưu ý cặp `Child`/`ElementChild`: có chữ Element là đã lọc bỏ text node.

### Bẫy phổ biến: childNodes vs children

> 📄 **Code ví dụ:** [`examples/01-bay-pho-bien-childnodes-vs-children.html`](examples/01-bay-pho-bien-childnodes-vs-children.html)
> 📄 **Code ví dụ:** [`examples/02-bay-pho-bien-childnodes-vs-children.js`](examples/02-bay-pho-bien-childnodes-vs-children.js)

> **Tóm gọn 1 câu:** `childNodes` đếm cả "khoảng trắng giữa các thành viên", `children` chỉ đếm người thật — muốn đếm element thì luôn dùng `children`.

## 📐 Cấu trúc / Cú pháp

Mục này đi kèm code ví dụ cho các thao tác duyệt cây — đọc để thấy bẫy whitespace và cách lọc node chạy ra sao.

### Kiểm tra nodeType
> 📄 **Code ví dụ:** [`examples/03-kiem-tra-nodetype.js`](examples/03-kiem-tra-nodetype.js)

### childNodes vs children — thực tế
> 📄 **Code ví dụ:** [`examples/04-childnodes-vs-children-thuc-te.js`](examples/04-childnodes-vs-children-thuc-te.js)

### Duyệt siblings
> 📄 **Code ví dụ:** [`examples/05-duyet-siblings.js`](examples/05-duyet-siblings.js)

### Filter text nodes hữu ích
> 📄 **Code ví dụ:** [`examples/06-filter-text-nodes-huu-ich.js`](examples/06-filter-text-nodes-huu-ich.js)

## ✅ Điểm mạnh

1. **`nodeType` kiểm tra chính xác loại node** — phân biệt element/text/comment rõ ràng.
2. **`children` (chỉ element) thường tiện hơn `childNodes` (có cả text node trống)** — length chính xác số element con.
3. **`nodeType === 3` để lọc text node** — useful khi cần xử lý chỉ text content.
4. **`firstElementChild`/`lastElementChild`** — bỏ qua text node, lấy element thật.
5. **`nextElementSibling`/`previousElementSibling`** — duyệt element cùng cấp, bỏ whitespace.
6. **`parentNode` universal** — mọi node đều có cha (trừ Document).
7. **Properties read-only** — không thể gán lại, đảm bảo DOM integrity.

## ⚠️ Bẫy thường gặp & Hạn chế

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **`childNodes` bao gồm text node** | Text node (dấu cách/newline giữa các thẻ) tính vào length → lớn hơn mong đợi | Muốn đếm element thì dùng `children` thay `childNodes` |
| 2 | **`children` bỏ qua text node** | Độ dài chính xác số element con — dễ nhầm nếu cần cả text node | Dùng `children` khi chỉ quan tâm element |
| 3 | **Thuộc tính này là đọc-only** | Không thể gán lại `el.childNodes = ...` | Muốn sửa cây DOM thì dùng phương thức append/removeChild |
| 4 | **`firstChild` có thể là text node** | Whitespace/newline giữa tags tạo text node "ma" | Dùng `firstElementChild` để an toàn |
| 5 | **`nodeValue` của element luôn null** | Chỉ text/comment node có nodeValue | Check `nodeType` trước khi đọc `nodeValue` |
| 6 | **`childNodes` là NodeList static** | Không tự update khi DOM đổi (khác `children` là HTMLCollection live) | Query lại khi DOM thay đổi; dùng `children` nếu cần live |
| 7 | **Whitespace text nodes** | Browser tạo text node cho mỗi xuống dòng trong HTML source | `.trim()` khi đọc text; filter nodeType trước khi xử lý |

## 💡 Khi nào dùng — Tình huống thực tến

1. **Duyệt toàn bộ cây DOM** để sinh HTML/export — cần access cả text và element nodes.
2. **Tìm kiếm node theo điều kiện loại** — filter only ELEMENT_NODE, only TEXT_NODE.
3. **Xử lý comment nodes** — `nodeType === 8` để tìm và xử lý `<!-- comment -->`.
4. **Count chính xác element children** — dùng `children.length` thay vì `childNodes.length`.
5. **Traverse sibling elements** — `nextElementSibling` bỏ qua whitespace text nodes.
6. **DOM serialization** — convert DOM tree thành string, cần biết loại node.
7. **Custom DOM walker** — recursive traversal với nodeType check.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Kiểm tra nodeType cơ bản | Phân biệt element/text node qua `nodeType`, `nodeName`, `nodeValue` | [📄 `07-...ban.js`](examples/07-vi-du-1-kiem-tra-nodetype-co-ban.js) |
| 2 | childNodes vs children | `childNodes` đếm cả whitespace text node, `children` chỉ element | [📄 `08-...children.js`](examples/08-vi-du-2-childnodes-vs-children.js) |
| 3 | Duyệt siblings an toàn | Dùng `*ElementSibling` để bỏ qua whitespace text node | [📄 `09-...an-toan.js`](examples/09-vi-du-3-duyet-siblings-an-toan.js) |
| 4 | Recursive DOM walker | Duyệt đệ quy cây DOM, in theo depth và loại node | [📄 `10-...walker.js`](examples/10-vi-du-4-recursive-dom-walker.js) |
| 5 | Tìm và xử lý comment nodes | Recursive tìm node `COMMENT_NODE` và thu thập nội dung comment | [📄 `11-...comment.js`](examples/11-vi-du-5-tim-va-xu-ly-comment.js) |
| 6 | Extract all text (ignore tags) | Đệ quy gom toàn bộ text trong article, bỏ qua tag | [📄 `12-...tags.js`](examples/12-vi-du-6-extract-all-text-ignore-tags.js) |
| 7 | Node relationship chain | Đi qua chuỗi quan hệ: parent, sibling, ownerDocument của một node | [📄 `13-...chain.js`](examples/13-vi-du-7-node-relationship-chain.js) |

## 🔬 So sánh với alternatives

| Approach | Access | Includes text? | Live? | Use case |
|---|---|---|---|---|
| **childNodes** | All nodes | ✅ Có | ❌ Static | Full tree traversal |
| **children** | Elements only | ❌ Không | ✅ Live | Count/loop elements |
| **firstChild** | Any node | ✅ Có | ❌ Static | Find first node |
| **firstElementChild** | Element only | ❌ Không | ❌ Static | Find first element |
| **querySelector** | CSS selector | N/A | ❌ Static | Targeted selection |

> **Cách đọc bảng này:** mỗi dòng là một cách tiếp cận; cột "Includes text?" là then chốt — nếu bạn không muốn text node xen vào, chỉ chọn các dòng ❌ ở cột này.

## 📊 Performance & Best Practices

Mục này là mẹo duyệt cây DOM an toàn và nhanh — đọc để tránh đụng phải text node ma.

- **Prefer `children` over `childNodes`** khi chỉ cần element — tránh xử lý whitespace text nodes.
- **Use `firstElementChild` thay `firstChild`** — tránh text node whitespace trap.
- **`.trim()` text nodes** — whitespace text nodes thường empty sau trim.
- **Cache `childNodes` length** — không gọi lại nhiều lần trong loop.
- **NodeList là iterable** — dùng `for...of` thay vì `forEach` (NodeList không có forEach trong older browsers).
- **Avoid deep recursive traversal** — cây DOM sâu > 10 level có thể stack overflow.

> **Tóm gọn 1 câu:** Muốn "người" thì dùng `children`/`firstElementChild`, muốn "tất cả" mới dùng `childNodes` — một quy tắc nhỏ cứu bạn khỏi những con số lệch lạ lùng.

## 🔗 Liên kết chéo

- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/3_element/` — element selection.
- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/5_text/` — text content properties.
- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/6_innerHTML-outerHTML/` — HTML manipulation.
- File tham khảo: `app.js`, `index.html` trong folder `7_node-property/`.
