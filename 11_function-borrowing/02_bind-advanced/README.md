# Function Borrowing — `bind` nâng cao — [Level: Advanced]

## 🔑 Khái niệm cốt lõi

Mục này nói về hai "nâng cấp" của bind sau khi đã nắm cơ bản: mượn method của object khác và partial application. Đọc để đưa bind từ "biết dùng" lên "dùng khéo".

Khi đã nắm `bind` cơ bản, ta khai thác hai sức mạnh lớn:

1. **Bind cho phương thức của object khác** — phổ biến nhất là `document.querySelector.bind(document)`: gán `$` như một shortcut sạch, và giữ đúng `this` là `document`. Kỹ thuật này biến method thành function độc lập, an toàn khi truyền qua nhiều scope.

2. **Partial application / currying** — chốt trước vài đối số vào thời điểm `bind`, phần còn lại truyền khi gọi. Kết hợp chốt cả `this` lẫn đối số trong một lần — đây là nền tảng của functional programming trong JS.

Ví von: nếu bind cơ bản là "đóng hộp cơm", thì partial application là "đổ sẵn gia vị vào nồi từ tối hôm trước" — sáng ra chỉ cần thả nguyên liệu còn lại vào là xong.

> 📄 **Code ví dụ:** [`examples/01-partial-application-pattern.js`](examples/01-partial-application-pattern.js)

> **Tóm gọn 1 câu:** Bind nâng cao = mượn method giữ đúng chủ + chốt trước một phần đối số — hai chiêu nền tảng của code gọn và functional.

Trong ứng dụng thực tế, `bind` còn dùng để tổ chức event delegation: một listener duy nhất trên container, `this` chính xác là object quản lý (app controller).

## 📐 Cấu trúc / Cú pháp

Mục này nói về 3 pattern kinh điển dùng bind nâng cao. Đọc để có sẵn "khuôn mẫu" khi cần áp dụng vào dự án.

### Partial Application pattern

> 📄 **Code ví dụ:** [`examples/01-partial-application-pattern.js`](examples/01-partial-application-pattern.js)

### DOM shortcut pattern

> 📄 **Code ví dụ:** [`examples/02-dom-shortcut-pattern.js`](examples/02-dom-shortcut-pattern.js)

### Event delegation + bind

> 📄 **Code ví dụ:** [`examples/03-event-delegation-bind.js`](examples/03-event-delegation-bind.js)

> **Tóm gọn 1 câu:** Ba pattern: partial application (chốt đối số), DOM shortcut (alias an toàn), event delegation (một listener — một chủ `this`).

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này liệt kê lợi ích của bind nâng cao. Đọc để thấy bind giải quyết được cả vấn đề kiến trúc, không chỉ giữ `this`.

1. **Shortcut DOM an toàn** — `const $ = document.querySelector.bind(document)` ngắn gọn, không bị mất context.
2. **Currying tự nhiên** — hàm chuyên biệt từ hàm tổng quát (đóng sẵn greeting, suffix...).
3. **Event delegation clean** — một listener, `this` chính xác là object quản lý.
4. **Không cần biến phụ** `that`/`self` khi viết callback.
5. **Reusable utilities** — tạo hàm tiện ích từ hàm chung với đối số cố định.
6. **Mock testing** — bind mock object để test method không phụ thuộc real data.
7. **Plugin architecture** — bind plugin method vào host object.
8. **Middleware pattern** — bind context cho middleware chain.

> **Tóm gọn 1 câu:** Bind nâng cao cho phép "phân xưởng hóa" hàm: một hàm tổng quát, nhiều bản chuyên biệt chốt sẵn context và đối số.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này nói về 5 bẫy của bind nâng cao. Đọc để tránh lạm dụng currying và quên bind ở chỗ cần.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | Quên bind — this rơi về global ([📄 `04-...bal.js`](examples/04-bay-1-quen-bind-this-roi-ve-global.js)) | Method được truyền đi mà không bind, `this` mất context và rơi về global/undefined | Luôn bind method khi truyền qua callback hoặc gán vào biến khác |
| 2 | Delegate + bind nhầm context ([📄 `05-...ext.js`](examples/05-bay-2-delegate-bind-nham-context.js)) | Event delegation bind handler vào sai object, `this` không trỏ về object quản lý | Bind handler vào đúng object sở hữu logic xử lý event |
| 3 | Currying quá nhiều đối số — khó đọc ([📄 `06-...kho.js`](examples/06-bay-3-currying-qua-nhieu-oi-so-kho.js)) | Chuỗi bind/curry nhiều tầng khiến code khó đọc và khó debug | Giữ curry tối đa ~3 tầng, thay bằng helper function khi cần sâu hơn |
| 4 | Bind lại không được — permanent binding ([📄 `07-...ing.js`](examples/07-bay-4-bind-lai-khong-uoc-permanent-binding.js)) | Hàm đã bind `this` không thể đổi `this` về object khác khi gọi lại | Chấp nhận bind là "cố định" hoặc dùng wrapper nhận `this` động nếu cần linh hoạt |
| 5 | Bind method không có `this` (static/utility) ([📄 `08-...tic.js`](examples/08-bay-5-bind-method-khong-co-this-static.js)) | Bind `this` cho hàm static/utility không dùng `this` là vô nghĩa, gây hiểu nhầm | Kiểm tra hàm có thực sự dùng `this` không; nếu không thì gọi trực tiếp |

> **Tóm gọn 1 câu:** Bind nâng cao càng mạnh thì bẫy càng tinh vi: quên bind mất this, curry quá sâu mất đọc — dùng vừa đủ, đừng "phô trương kỹ thuật".

## 💡 Khi nào dùng — Tình huống thực tế

Mục này nói về "địa bàn" thực chiến của bind nâng cao. Đọc để nhận ra chỗ nào trong code của bạn đang cần nó.

1. **Tạo alias cho DOM API** — `const $ = document.querySelector.bind(document)`, `const $$ = document.querySelectorAll.bind(document)`.
2. **Gắn method của object vào event** — `root.onclick = app.handleDelete.bind(app)`.
3. **Currying utility** — hàm `greet(greeting, name)` → `sayHello = greet.bind({ suffix: "!" }, "Hello ")`.
4. **Viết library/framework** — module IIFE cần giữ context nội bộ.
5. **Middleware binding** — bind app context cho middleware chain.
6. **Component lifecycle** — bind handler trong constructor để dùng trong lifecycle.
7. **State management** — bind store method cho action handlers.

> **Tóm gọn 1 câu:** Dùng bind nâng cao khi xây dựng utility, library hoặc tổ chức event delegation — những chỗ cần "một hàm gốc, nhiều bản chuyên trách".

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 7 ví dụ từ DOM shortcut đến edge case. Đọc kèm file code để thấy pattern vận hành ra sao.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | DOM shortcut — $ và $$ | Tạo alias `$`/`$$` từ `querySelector`/`querySelectorAll` bind vào `document` | [📄 `09-...va.js`](examples/09-vi-du-1-dom-shortcut-va.js) |
| 2 | Currying với bind | Chốt trước một phần đối số bằng bind để tạo hàm chuyên biệt | [📄 `10-...bind.js`](examples/10-vi-du-2-currying-voi-bind.js) |
| 3 | Event delegation với bind | Một listener duy nhất trên container, `this` bind về object quản lý | [📄 `11-...bind.js`](examples/11-vi-du-3-event-delegation-voi-bind.js) |
| 4 | Partial application — calculator | Xây calculator chốt sẵn toán tử, chỉ truyền số khi gọi | [📄 `12-...ator.js`](examples/12-vi-du-4-partial-application-calculator.js) |
| 5 | Multi-level binding (deep currying) | Bind nhiều tầng đối số liên tiếp để tạo hàm chuyên sâu | [📄 `13-...ying.js`](examples/13-vi-du-5-multi-level-binding-deep-currying.js) |
| 6 | Array method borrowing với bind | Mượn method của array (vd `map`) cho object array-like qua bind | [📄 `14-...bind.js`](examples/14-vi-du-6-array-method-borrowing-voi-bind.js) |
| 7 | Binding với NaN/undefined edge cases | Xử lý các giá trị biên NaN/undefined khi bind và gọi hàm | [📄 `15-...edge.js`](examples/15-vi-du-7-binding-voi-nan-undefined-edge.js) |

## 🔬 So sánh với alternatives

| Cách | Partial application | Reusable | Dễ đọc |
|------|--------------------|----------|--------|
| `bind()` | ✅ | ✅ | Trung bình |
| Arrow wrapper | ✅ | ⚠️ | Cao |
| Curry function | ✅✅ | ✅ | Cao |
| Default params | ⚠️ | ❌ | Cao |

> **Cách đọc bảng này:** mỗi dòng là một cách tạo hàm chuyên biệt, cột "Partial application" cho biết hỗ trợ chốt đối số tốt đến đâu. Nếu chỉ cần chốt 1–2 đối số, `bind` đủ dùng; cần chuỗi nhiều tầng thì nghĩ đến curry function.

> 📄 **Code ví dụ:** [`examples/16-so-sanh-voi-alternatives.js`](examples/16-so-sanh-voi-alternatives.js)

> **Tóm gọn 1 câu:** bind thắng ở chỗ vừa chốt `this` vừa chốt đối số trong một dòng — nhưng đừng lạm dụng khi một arrow wrapper đọc dễ hơn.

## 📊 Performance & Best Practices

Mục này nói về hiệu năng và thói quen tốt khi dùng bind nâng cao. Đọc để code vừa "xịn" vừa nhanh.

- **Pre-bind trong constructor/init** — bind một lần, dùng nhiều lần → hiệu quả hơn bind trong loop.
- **Arrow wrapper thay bind trong loop** — tránh tạo N closure objects.
- **Currying depth ≤ 3** — quá sâu khó đọc, dùng helper function thay thế.
- **Bind `null` khi hàm không dùng this** — ví dụ `Math.max.bind(null)` vô nghĩa, dùng trực tiếp.
- **Cache bound functions** — nếu cùng đối số bind nhiều lần, lưu lại để reuse.

> **Tóm gọn 1 câu:** Best practice bind nâng cao: bind một lần ở init, cache lại nếu dùng lặp, và giữ curry không quá 3 tầng.

## 🔗 Liên kết chéo

- **Xem thêm:** `11_function-borrowing/01_bind` — bind cơ bản
- **Xem thêm:** `11_function-borrowing/03_call` — call gọi ngay
- **Xem thêm:** `11_function-borrowing/05_polyfill` — polyfill bind
- **Xem thêm:** `10_this-keyword/06_arrow-lexical` — lexical this alternative
- **Xem thêm:** `09_functions/01_parameters-and-arrow/06_function-parameters` — rest parameters cho curry
