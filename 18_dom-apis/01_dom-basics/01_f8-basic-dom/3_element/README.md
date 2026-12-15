# Bài 3 — DOM Element: Truy Vấn Phần Tử — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này trả lời câu hỏi "chọn element bằng cách nào?" — đọc để biết 5 phương thức truy vấn và nên dùng cái nào cho từng hoàn cảnh. Ví von: chọn element giống tìm người trong tòa nhà — biết số phòng (id) thì đi thẳng, chỉ nhớ tên bộ phận (class/tag) thì rà từng phòng, còn CSS selector là bản đồ cho phép tìm theo mô tả phức tạp.

**Element** là loại node đại diện cho một thẻ HTML (`<div>`, `<span>`, `<input>`…). Có 5 cách chính để truy vấn element trong DOM, mỗi cách có trade-off về performance, tính live/static, và độ linh hoạt của selector.

### Bảng so sánh 5 phương thức

| Method | Trả về | Selector | Performance | Live/Static |
|---|---|---|---|---|
| `getElementById(id)` | Element hoặc null | id duy nhất | ⭐⭐⭐ nhanh nhất (O(1)) | N/A (1 element) |
| `getElementsByClassName(name)` | HTMLCollection | class name(s) | ⭐⭐ | **Live** — tự cập nhật |
| `getElementsByTagName(tag)` | HTMLCollection | tag name | ⭐⭐ | **Live** — tự cập nhật |
| `querySelector(sel)` | Element hoặc null | CSS selector | ⭐ | N/A (1 element) |
| `querySelectorAll(sel)` | NodeList (static) | CSS selector | ⭐ | **Static** — snapshot |

> **Cách đọc bảng này:** mỗi dòng là một phương thức; cột "Performance" cho tốc độ, cột "Live/Static" cho hành vi sau khi DOM thay đổi — chọn method bằng cách trả lời hai câu: "tôi cần mấy element?" và "DOM có đổi sau khi lấy không?".

> **HTMLCollection** (live) — tự cập nhật khi DOM thay đổi. Nếu bạn thêm/xóa element, collection tự reflect.
> **NodeList** (static) — snapshot tại thời điểm gọi, không đổi khi DOM thay đổi sau đó.

### Sự khác biệt quan trọng

- `getElementsByClassName` nhận **space-separated** nhiều class: `.el.getElementsByClassName("btn primary")` tìm element có CẢ hai class.
- `getElementsByTagName` **không phân biệt hoa/thường** — `DIV` = `div`.
- `querySelector` chỉ trả **phần tử đầu tiên** matching — cần `querySelectorAll` để lấy tất cả.
- DOM lookup mỗi lần gọi — nên gán biến và reuse thay vì gọi lặp trong loop.

> **Tóm gọn 1 câu:** Biết id thì dùng `getElementById` (nhanh nhất), cần selector phức tạp thì dùng `querySelector` — và đừng quên: live collection tự cập nhật, static snapshot thì không.

## 📐 Cấu trúc / Cú pháp

Mục này đi kèm code ví dụ cho các tình huống truy vấn — đọc để thấy cách 5 method trên hành xử trong thực tế.

### 4 cách so sánh
> 📄 **Code ví dụ:** [`examples/01-4-cach-so-sanh.js`](examples/01-4-cach-so-sanh.js)

### Lặp qua NodeList vs HTMLCollection
> 📄 **Code ví dụ:** [`examples/02-lap-qua-nodelist-vs-htmlcollection.js`](examples/02-lap-qua-nodelist-vs-htmlcollection.js)

### Spread NodeList thành mảng
> 📄 **Code ví dụ:** [`examples/03-spread-nodelist-thanh-mang.js`](examples/03-spread-nodelist-thanh-mang.js)

### CSS selector power của querySelector
> 📄 **Code ví dụ:** [`examples/04-css-selector-power-cua-queryselector.js`](examples/04-css-selector-power-cua-queryselector.js)

## ✅ Điểm mạnh

1. **`querySelector` hỗ trợ mọi CSS selector phức tạp** — `div > p.class:nth-child(2)` viết được tất cả.
2. **`querySelectorAll` + spread `[...elements]`** biến NodeList thành mảng — dùng được `map`/`filter`/`reduce`.
3. **`getElementsBy*` live collection** — không cần gọi lại khi DOM đổi, tự update.
4. **`getElementById` O(1)** — nhanh nhất, dùng khi có id.
5. **`querySelector` return null nếu không tìm thấy** — an toàn hơn throw error.
6. **CSS specificity rules áp dụng** — selector đúng ngữ cảnh trang.
7. **Return first match** — `querySelector` dừng sớm, fast cho "first" search.

## ⚠️ Bẫy thường gặp & Hạn chế

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **`getElementsByClassName` nhận space-separated nhiều class** | `"btn primary"` yêu cầu element có CẢ hai class, không phải "btn HOẶC primary" | Mỗi class một lần gọi riêng, hoặc dùng `querySelector` với selector `.btn.primary` |
| 2 | **`getElementsByTagName` không phân biệt hoa/thường** | `DIV` = `div` = `DiV` — dễ bất ngờ khi quen CSS case-sensitive | Thống nhất viết thường tên tag |
| 3 | **`querySelector` chỉ trả phần tử đầu tiên** | Cần `querySelectorAll` để lấy tất cả | Dùng `querySelectorAll` khi cần nhiều phần tử |
| 4 | **DOM lookup mỗi lần gọi** | `document.querySelectorAll(...).length` trong loop condition gây lookup lặp | Gán biến trước rồi mới dùng trong loop |
| 5 | **`querySelectorAll` trả NodeList static** | Nếu DOM đổi sau khi query, NodeList không update | Dùng live HTMLCollection (`getElementsBy*`) khi cần auto-update |
| 6 | **ID phải unique** | `getElementById` chỉ trả element đầu tiên nếu có nhiều id trùng (invalid HTML) | Đảm bảo id không trùng lặp trong trang |
| 7 | **Selector invalid → SyntaxError** | `querySelector("[invalid")` throw error ngay | Validate selector; wrap try/catch nếu selector là dynamic |

## 💡 Khi nào dùng — Tình huống thực tế

1. **Lấy phần tử duy nhất theo id** → `getElementById` (nhanh nhất).
2. **Selector phức tạp** (nested, pseudo-class, attribute) → `querySelector`/`querySelectorAll`.
3. **Lấy nhiều phần tử theo class/tag** → `querySelectorAll` (static, predictable) hoặc `getElementsBy*` (live, auto-update).
4. **Duyệt danh sách** → `for...of` NodeList an toàn hơn `for` mảng truyền thống.
5. **React-style pattern** — query once, cache result, only re-query when DOM definitely changed.
6. **Dynamic content** — nếu element có thể thêm/xóa sau query, dùng live HTMLCollection.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | 4 cách truy vấn cơ bản | So sánh `getElementById`, `getElementsBy*`, `querySelector(All)` | [📄 `05-...co.js`](examples/05-vi-du-1-4-cach-truy-van-co.js) |
| 2 | Lặp qua NodeList an toàn | Duyệt NodeList bằng `for...of`, `Array.from`, hoặc spread | [📄 `06-...an-toan.js`](examples/06-vi-du-2-lap-qua-nodelist-an-toan.js) |
| 3 | Spread NodeList thành mảng + array methods | Chuyển NodeList thành mảng để dùng `map`/`filter`/`reverse` | [📄 `07-...array.js`](examples/07-vi-du-3-spread-nodelist-thanh-mang-array.js) |
| 4 | Complex CSS selector | Selector nâng cao: attribute, pseudo-class, nesting | [📄 `08-...selector.js`](examples/08-vi-du-4-complex-css-selector.js) |
| 5 | Live vs Static behavior demo | HTMLCollection tự update khi DOM đổi, NodeList thì không | [📄 `09-...demo.js`](examples/09-vi-du-5-live-vs-static-behavior-demo.js) |
| 6 | Cache query results in loop | Query một lần trước loop thay vì query mỗi iteration | [📄 `10-...loop.js`](examples/10-vi-du-6-cache-query-results-in-loop.js) |
| 7 | Safe query with null check | Wrapper `safeQuery` check null trước khi dùng element | [📄 `11-...check.js`](examples/11-vi-du-7-safe-query-with-null-check.js) |

## 🔬 So sánh với alternatives

| Method | Trả về | Live? | Selector power | Performance |
|---|---|---|---|---|
| `getElementById` | Element/null | N/A | Chỉ id | ⭐⭐⭐ |
| `getElementsByClassName` | HTMLCollection | ✅ Live | Class names | ⭐⭐ |
| `getElementsByTagName` | HTMLCollection | ✅ Live | Tag name | ⭐⭐ |
| `querySelector` | Element/null | N/A | Full CSS | ⭐ |
| `querySelectorAll` | NodeList (static) | ❌ Static | Full CSS | ⭐ |

> **Cách đọc bảng này:** đây là bản đối chiếu thứ hai với nhiều cột hơn — quét cột "Live?" để phân nhóm nhanh (live vs static), rồi mới so "Performance" trong từng nhóm; so tốc độ khác nhóm sẽ vô nghĩa vì selector power khác nhau.

## 📊 Performance & Best Practices

Mục này là thói quen truy vấn "sạch" — đọc để code không tự làm chậm chính mình.

- **Prefer `getElementById`** khi có id — O(1) lookup, nhanh nhất.
- **Cache query results** — gán biến `const el = ...` thay vì gọi lặp.
- **Batch DOM reads/writes** — đọc tất cả trước, ghi tất cả sau — tránh layout thrashing.
- **Use `for...of`** thay vì `for` vòng với index — cleaner, works với iterable.
- **Avoid `getElementsBy*` in performance-critical code** — live collection có overhead tracking DOM changes.
- **Prefer `querySelectorAll` + spread** over `getElementsBy*` — predictable static snapshot, array methods.
- **Test selector validity** — invalid CSS selector throw SyntaxError, wrap in try/catch nếu dynamic selector.

> **Tóm gọn 1 câu:** Query một lần, cache kết quả, chọn live hay static theo hành vi DOM — đó là bộ ba nguyên tắc của mọi code truy vấn element.

## 🔗 Liên kết chéo

- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/1_dom-api/` — document basics.
- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/4_attribute/` — attribute manipulation sau khi query.
- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/7_node-property/` — node properties sau khi có element.
- File tham khảo: `app.js`, `index.html` trong folder `3_element/`.
