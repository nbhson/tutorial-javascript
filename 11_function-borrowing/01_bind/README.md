# Phương thức `bind()` — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này nói về bản chất của `bind()`: khóa `this` vĩnh viễn vào một object và tạo ra hàm mới. Đọc để hiểu tại sao bind "không gọi ngay" và tại sao nó giống "đóng gói sẵn".

`fn.bind(thisArg, arg1, arg2, ...)` trả về một **hàm mới** với `this` được khóa lại thành `thisArg` (và các đối số đầu có thể được truyền trước). Điểm then chốt: **`bind` không gọi hàm ngay** — bạn phải tự gọi hàm mới trả về bằng `()`.

Hãy hình dung `bind` như chuẩn bị hộp cơm trưa: bạn gói sẵn cơm (chốt `this` và vài đối số) vào hộp, nhưng **không ăn ngay** — khi nào cần thì mở hộp và ăn (gọi `()`). Hộp đó có thể mang đi đâu cũng được mà cơm vẫn nguyên.

Khi gọi `bind`, engine tạo một **closure wrapper** mới. Hàm mới này có vùng nhớ riêng, không bằng hàm gốc (`boundFn !== originalFn`). Mỗi lần gọi hàm mới, engine gọi lại hàm gốc với `this` đã được ép thành `thisArg`.

Các đối số truyền vào lúc `bind` được **ưu tiên hơn** khi gọi — chúng được chốt trước, phần còn lại truyền khi gọi hàm mới (partial application).

**Arrow function là ngoại lệ**: `call`/`apply`/`bind` đều bị bỏ qua, không ảnh hưởng gì.

> **Tóm gọn 1 câu:** `bind()` không gọi hàm mà tạo "bản sao có this khóa sẵn" — mở hộp bằng `()` khi muốn ăn, và không đổi được thẻ này.

## 📐 Cấu trúc / Cú pháp

Mục này nói về signature của `bind` và cách các tham số được ghép vào. Đọc để biết truyền gì vào lúc bind, gì lúc gọi.

### Signature đầy đủ

> 📄 **Code ví dụ:** [`examples/01-signature-ay-u.js`](examples/01-signature-ay-u.js)

### Bảng tham số

| Tham số | Bắt buộc? | Ý nghĩa |
|---------|-----------|---------|
| `thisArg` | ✅ | Object sẽ trở thành `this` bên trong hàm |
| `arg1, arg2, ...` | ❌ | Các đối số cố định, ghép trước khi gọi |

> **Cách đọc bảng này:** `thisArg` là "chủ mới" của `this` (bắt buộc), các đối số sau là "phần cơm gói sẵn" — truyền trước bao nhiêu thì lúc gọi chỉ cần đưa phần còn lại.

###.return value

| Trường hợp | Trả về |
|------------|--------|
| `fn.bind(obj)` | Hàm mới, `this` = `obj`, không có đối số cố định |
| `fn.bind(obj, a)` | Hàm mới, `this` = `obj`, đối số đầu = `a` |
| `fn.bind(obj, a, b)` | Hàm mới, `this` = `obj`, đối số đầu = `a`, second = `b` |

> **Tóm gọn 1 câu:** Bao nhiêu đối số bind trước thì "chốt" bấy nhiêu — hàm mới nhận nốt phần còn lại khi được gọi.

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này nói về lợi thế của bind so với cách giữ `this` thủ công. Đọc để thấy bind giải quyết được vấn đề gì mà callback thường hay dính.

1. **Tạo hàm "đóng gói sẵn"** — `this` đã khóa, dùng cho callback/event handler mà không sợ mất context.
2. **Partial application** — chốt trước một phần đối số, gọi sau với phần còn lại.
3. **Reusable bound function** — hàm mới có thể gọi nhiều lần với cùng `this`.
4. **Event handler pattern** — `el.onclick = obj.method.bind(obj)` giữ context object.
5. **Method borrowing** — mượn method object này cho object khác.
6. **Currying step** — từng bước chốt đối số, xây dựng hàm chuyên biệt.
7. **Safe callback passing** — truyền method làm callback mà không bị detached.
8. **Testing/mock pattern** — bind mock object để test method độc lập.

> **Tóm gọn 1 câu:** Bind là "hộp cơm đóng sẵn": khóa this + chốt đối số, mang đi đâu cũng không vỡ context.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này nói về 6 cái bẫy của bind. Đọc để tránh quên gọi hàm mới — bug số một của người mới học bind.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | Quên gọi hàm mới — bug phổ biến nhất | `bind` chỉ trả về hàm mới; thiếu `()` thì hàm gốc không bao giờ chạy (ví von: rót trà vào ấm mới nhưng quên rót ra chén) | Luôn gọi hàm trả về bằng `()` — [📄 `02-...pho.js`](examples/02-bay-1-quen-goi-ham-moi-bug-pho.js) |
| 2 | Bind permanent — không thể override sau đó | `this` đã khóa vĩnh viễn, `call`/`apply`/`bind` sau đó không ghi đè được | Chỉ bind khi thật sự cần khóa vĩnh viễn; ngược lại dùng `call`/`apply` — [📄 `03-...e-sau.js`](examples/03-bay-2-bind-permanent-khong-the-override-sau.js) |
| 3 | Bind arrow function = vô dụng | Arrow function bỏ qua `thisArg` của bind, `this` vẫn là lexical | Không bind arrow function; dùng function thường hoặc tận dụng lexical scope — [📄 `04-...dung.js`](examples/04-bay-3-bind-arrow-function-vo-dung.js) |
| 4 | Bind không hoạt động với method cần `this` động | Khóa `this` làm hỏng method phụ thuộc vào context thay đổi lúc gọi | Chỉ bind method không cần `this` động — [📄 `05-...thod.js`](examples/05-bay-4-bind-khong-hoat-ong-voi-method.js) |
| 5 | Mượn method cho object không tương thích | Method mượn về lỗi khi object đích thiếu cấu trúc/dữ liệu nó cần | Kiểm tra tương thích trước khi mượn method — [📄 `06-...uong.js`](examples/06-bay-5-muon-method-cho-object-khong-tuong.js) |
| 6 | Bind trong loop — tạo nhiều function object | Mỗi vòng lặp tạo một function object mới, tốn bộ nhớ | Bind một lần ngoài loop hoặc dùng arrow wrapper — [📄 `07-...tion.js`](examples/07-bay-6-bind-trong-loop-tao-nhieu-function.js) |

> **Tóm gọn 1 câu:** Bẫy bind: quên `()` thì hàm không chạy, bind lại không đổi được this, và bind arrow thì như gói quà đã niêm phong.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này nói về các tình huống "đáng tiền" của bind trong dự án thật. Đọc để nhận ra pattern nào đang cần bind.

1. **Gán method làm callback** — `submit.onclick = obj.handle.bind(obj)`.
2. **Chốt context cho list handlers** — `document.querySelector.bind(document)`.
3. **Partial application** — `const add5 = add.bind(null, 5)`.
4. **Event delegation giữ context** — `root.onclick = app.handler.bind(app)`.
5. **Factory function** — tạo instance với method đã bind sẵn.
6. **Mock testing** — bind mock object để test method.
7. **Memoization wrapper** — bind cache object cho function.

> **Tóm gọn 1 câu:** Dùng bind khi cần "giao hàm đi xa mà giữ chủ" — callback, event handler, hay tạo hàm chuyên biệt bằng partial application.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 7 ví dụ từ bind this cơ bản đến class method field. Đọc kèm file code để thấy hàm mới hành xử thế nào.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Cơ bản — bind this | Khóa `this` vào object và gọi hàm mới trả về | [📄 `08-...his.js`](examples/08-vi-du-1-co-ban-bind-this.js) |
| 2 | Partial application — chốt đối số | Chốt trước một phần đối số lúc bind, truyền phần còn lại lúc gọi | [📄 `09-...i-so.js`](examples/09-vi-du-2-partial-application-chot-oi-so.js) |
| 3 | Event handler với bind | Giữ context object khi gán method làm callback/event handler | [📄 `10-...bind.js`](examples/10-vi-du-3-event-handler-voi-bind.js) |
| 4 | Method borrowing với bind | Mượn method của object này để dùng cho object khác | [📄 `11-...bind.js`](examples/11-vi-du-4-method-borrowing-voi-bind.js) |
| 5 | currying với bind | Chốt đối số từng bước để xây dựng hàm chuyên biệt | [📄 `12-...bind.js`](examples/12-vi-du-5-currying-voi-bind.js) |
| 6 | DOM shortcut với bind | Rút gọn gọi DOM, ví dụ `querySelector.bind(document)` | [📄 `13-...bind.js`](examples/13-vi-du-6-dom-shortcut-voi-bind.js) |
| 7 | Bind trong class method field (modern pattern) | Arrow class field tự bind `this` — pattern hiện đại thay bind thủ công | [📄 `14-...ield.js`](examples/14-vi-du-7-bind-trong-class-method-field.js) |

## 🔬 So sánh với alternatives

| Cách | `this` behavior | Gọi ngay? | Ưu điểm | Nhược điểm |
|------|-----------------|-----------|---------|------------|
| `bind()` | Ép thành object | ❌ | Tạo hàm reusable | Tạo thêm closure |
| `call()` | Ép thành object | ✅ | Gọi ngay, gọn | Không dùng cho callback |
| `apply()` | Ép thành object | ✅ | Nhận mảng đối số | Không tạo hàm mới |
| Arrow method | Lexical this | ✅ | Không cần bind | Không dùng làm constructor |
| `const that = this` | Closure reference | ✅ | Works legacy | Dài dòng |

> **Cách đọc bảng này:** mỗi dòng là một cách giữ `this`, cột "Gọi ngay?" là phân biệt then chốt — bind ❌ (trả hàm mới), call/apply ✅ (chạy liền). Chọn cột tùy bạn cần hàm để dùng sau hay chạy ngay.

## 📊 Performance & Best Practices

Mục này nói về chi phí hiệu năng của bind và các thói quen tốt. Đọc để tránh bind tràn lan trong loop.

- **Bind tạo một closure function** — overhead nhỏ (~1-2% slower), chấp nhận được cho event handlers.
- **Tránh bind trong loop** — tạo N function objects; dùng arrow wrapper hoặc pre-bind outside loop.
- **Pre-bind trong constructor** — nếu method dùng nhiều lần, bind một lần khi init.
- **Bind với `null`/`undefined`** — trong non-strict mode chuyển thành global, strict mode giữ nguyên.
- **Class field arrow** thay `bind` trong constructor — cleaner syntax, tự động bind.

> **Tóm gọn 1 câu:** Bind một lần, dùng nhiều lần — đừng bind trong loop; nếu class thì cân nhắc arrow field cho gọn.

## 🔗 Liên kết chéo

- **Xem thêm:** `11_function-borrowing/02_bind-advanced` — partial application, event delegation nâng cao
- **Xem thêm:** `11_function-borrowing/03_call` — gọi ngay thay vì tạo hàm mới
- **Xem thêm:** `11_function-borrowing/04_apply` — apply khác bind ở gọi ngay
- **Xem thêm:** `10_this-keyword/05_arrow-function` — arrow không cần bind
- **Xem thêm:** `11_function-borrowing/README` — overview function borrowing
