# DOM Manipulation — Example 1 — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu ví dụ minh họa các thao tác thêm/xóa/đổi vị trí node. Đọc nó để nắm bộ công cụ "ghép ghép gỡ gỡ" của DOM trước khi xem code.

Ví dụ này minh họa các thao tác **thêm/xóa/đổi vị trí node** trong DOM tree. Hãy hình dung DOM tree như **cây gia phả mà bạn được phép viết lại**: thêm người mới, chuyển người từ nhánh này sang nhánh kia, xóa một nhánh — tất cả qua các method dưới đây. Đây là nền tảng của mọi DOM manipulation — hiểu rõ các method này giúp bạn làm chủ việc xây dựng dynamic UI.

### Bảng methods thao tác node

| Method | Mô tả |
|---|---|
| `parent.appendChild(node)` | Đưa node vào cuối children |
| `parent.insertBefore(new, ref)` | Chèn node trước ref node |
| `parent.replaceChild(new, old)` | Thay thế old bằng new |
| `parent.removeChild(node)` | Xóa node khỏi parent |
| `node.cloneNode(deep)` | Clone node (deep=true clone cả children) |
| `node.remove()` | Xóa node (modern, tương đương removeChild) |
| `parent.append(...nodes)` | DOM Level 4 — thêm nhiều node, accept strings |
| `parent.prepend(...nodes)` | DOM Level 4 — thêm vào đầu |
| `node.replaceWith(...nodes)` | DOM Level 4 — thay thế node bằng nodes mới |
| `node.before(...nodes)` | DOM Level 4 — chèn trước node |
| `node.after(...nodes)` | DOM Level 4 — chèn sau node |

> **Cách đọc bảng này:** mỗi dòng là một method; ba dòng đầu là bộ "cổ điển" (phải gọi qua parent), các dòng từ `node.remove()` trở xuống là bộ "modern" (node tự gọi). Cột Mô tả đủ để nhớ method làm gì — chi tiết cú pháp xem trong file ví dụ.

> **Tóm gọn 1 câu:** DOM manipulation là "viết lại cây gia phả": thêm, chèn, thay, xóa node — và append một node đang tồn tại là di chuyển chứ không copy.

### Điểm quan trọng: append node đã tồn tại → DI CHUYỂN chứ không COPY
> 📄 **Code ví dụ:** [`examples/01-iem-quan-trong-append-node-a-ton-tai.js`](examples/01-iem-quan-trong-append-node-a-ton-tai.js)

## 📐 Cấu trúc / Cú pháp

Mục này dẫn tới ba file ví dụ: CRUD một todo list, clone node và reorder danh sách.

### Todo list CRUD
> 📄 **Code ví dụ:** [`examples/02-todo-list-crud.js`](examples/02-todo-list-crud.js)

### Clone và thêm
> 📄 **Code ví dụ:** [`examples/03-clone-va-them.js`](examples/03-clone-va-them.js)

### Reorder bằng drag (giả lập)
> 📄 **Code ví dụ:** [`examples/04-reorder-bang-drag-gia-lap.js`](examples/04-reorder-bang-drag-gia-lap.js)

## ✅ Điểm mạnh

Mục này tóm ưu điểm của bộ method thao tác node — đọc nhanh để biết vì sao nên dùng chúng.

1. **Di chuyển node không copy** — node biến khỏi vị trí cũ tự động, tiết kiệm bộ nhớ.
2. **`cloneNode(true)` copy nguyên subtree** — hữu ích cho template-based rendering.
3. **`append`/`prepend`/`replaceWith`/`before`/`after`** (DOM Level 4) gọn hơn phương thức cũ — accept multiple nodes và strings.
4. **`remove()` modern** — ngắn gọn hơn `removeChild`, không cần reference đến parent.
5. **Straightforward API** — dễ hiểu, dễ nhớ, không có abstraction layer.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là tập bẫy của người đi trước — đặc biệt bẫy số 1 (di chuyển thay vì copy) khiến rất nhiều người mới bất ngờ.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Append node đã tồn tại → di chuyển chứ không copy** | Append node đang có trong DOM khiến nó biến khỏi vị trí cũ (di chuyển, không copy) | Muốn copy thì gọi `cloneNode(true)` trước khi append |
| 2 | **`removeChild` cần reference đến node con** | `removeChild` yêu cầu reference tới node cần xóa — chỉ có selector thì không gọi được | Query lại node bằng `querySelector` trước khi gọi `removeChild` |
| 3 | **`cloneNode(false)` chỉ clone node itself, không clone children** | `cloneNode(false)` chỉ copy node gốc, bỏ qua toàn bộ children | Dùng `cloneNode(true)` khi muốn copy nguyên subtree |
| 4 | **Clone giữ event listeners?** | Clone không mang theo event listeners — node mới không có sự kiện đã gắn | Gắn lại `addEventListener` cho node clone sau khi append |
| 5 | **insertBefore với ref=null** | `insertBefore(node, null)` hoạt động y hệt `appendChild` (thêm vào cuối) | Khi thêm vào cuối, dùng `appendChild` cho rõ ý định |

> **Tóm gọn 1 câu:** Bẫy lớn nhất: append node đang tồn tại là "dọn nhà" chứ không phải "photocopy" — muốn bản sao phải `cloneNode` trước.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này chỉ ra các tình huống công việc thật cần thao tác node: todo list, drag & drop, table động, modal.

1. **Todo list**: add/remove/edit item động.
2. **Drag & drop reorder** — di chuyển element trong list.
3. **Dynamic table row addition/removal** — thêm/xóa dòng table.
4. **Template-based rendering** — clone template node, fill data, append.
5. **Modal/dialog insertion** — insert vào correct position trong DOM.
6. **Accordions/tabs** — show/hide content bằng append/remove.

## 🎯 Ví dụ minh họa

Mục này tăng dần độ khó từ CRUD cơ bản đến các method DOM Level 4 — mỗi ví dụ một file chạy được.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Todo list CRUD hoàn chỉnh | Thêm todo kèm nút xóa — `createElement`, `appendChild`, `remove()` | [📄 `05-...chinh.js`](examples/05-vi-du-1-todo-list-crud-hoan-chinh.js) |
| 2 | Clone template | `cloneNode(true)` template rồi fill data rồi append vào list | [📄 `06-...template.js`](examples/06-vi-du-2-clone-template.js) |
| 3 | Move to top | Đưa node lên đầu bằng `insertBefore(item, parent.firstChild)` | [📄 `07-...top.js`](examples/07-vi-du-3-move-to-top.js) |
| 4 | Replace entire list | Xóa `innerHTML` rồi build lại toàn bộ danh sách từ dữ liệu mới | [📄 `08-...list.js`](examples/08-vi-du-4-replace-entire-list.js) |
| 5 | DOM Level 4 methods (modern) | `prepend`, `append`, `before`, `after`, `replaceWith` — accept strings | [📄 `09-...modern.js`](examples/09-vi-du-5-dom-level-4-methods-modern.js) |

## 🔗 Liên kết chéo

- Xem thêm: `18_dom-apis/02_dom-advanced/01_manipulation/` — DOM manipulation tổng quan.
- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/7_node-property/` — node properties.
- File tham khảo: `app.js`, `index.html`, `style.css` trong folder `example-1/`.
