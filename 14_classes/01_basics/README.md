# Classes — Khởi đầu (Basics) — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này "bóc vỏ" class để cho thấy bên trong vẫn là prototype — đọc để hiểu bản chất và không sợ khi gặp code constructor cũ.

Hãy hình dung `class` như một **khuôn làm bánh mới bóng bẩy**, nhưng cỗ máy bên trong vẫn là cỗ máy prototype đời trước: cùng một khuôn nguyên liệu, chỉ là bề mặt dễ nhìn và dễ dùng hơn. Ai nói "class là cái gì đó hoàn toàn mới" thì chưa nhìn vào bánh chín bên trong khuôn.

`class` là **syntactic sugar** của cơ chế **prototype**: những gì class viết gọn, phiên bản cũ phải viết bằng function constructor + `prototype` — cùng một bản chất.

So sánh:

> 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

Những điểm cốt lõi:
- **`constructor`** chạy khi `new` — khởi tạo dữ liệu của instance.
- **Phương thức khai báo trong class** được đặt trên `prototype` — mọi instance dùng chung, không tạo lại mỗi lần `new`.
- Vẫn có thể "núp" thêm method vào `Course.prototype` từ bên ngoài — chứng tỏ class không cô lập với prototype.
- `new Class(...)` tạo object mới, gọi constructor với `this = instance`.

> **Tóm gọn 1 câu:** Class là "chiếc khuôn" được đánh bóng của prototype — cú pháp mới, bản chất cũ.

## 📐 Cấu trúc / Cú pháp

Mục này mổ xẻ giải phẫu một class: constructor, method, cách tạo instance — rồi chốt bằng bảng so sánh class với constructor function.

### Class anatomy

> 📄 **Code ví dụ:** [`examples/02-class-anatomy.js`](examples/02-class-anatomy.js)

### Tạo instance

> 📄 **Code ví dụ:** [`examples/03-tao-instance.js`](examples/03-tao-instance.js)

### Bảng so sánh class vs constructor

| Đặc tính | Function Constructor | Class |
|----------|---------------------|-------|
| Syntax | `function Foo() { this.x = 1; }` | `class Foo { constructor() { this.x = 1; } }` |
| Hoisting | ✅ function declaration | ❌ must declare before use |
| Strict mode | Optional | Automatic |
| Prototype methods | `Foo.prototype.method = ...` | `method() { }` inside class |
| Readability | Verbose | Clean |

> **Cách đọc bảng này:** đọc theo từng hàng để thấy mỗi dòng của class đều có "bản dịch" ngược về constructor function — quan trọng nhất là hàng Hoisting và Strict mode vì chúng là nguồn gốc của hai bẫy bên dưới.

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này tổng hợp lý do nên viết code mới bằng class thay vì constructor function.

1. **Code ngắn gọn**, tổ chức rõ ràng hơn function constructor.
2. **Các method nằm trên `prototype`** → tiết kiệm bộ nhớ, easy for fix chung.
3. **Quen thuộc** với lập trình viên biết OOP từ ngôn ngữ khác (Java, C#, Python).
4. **Tương thích** với mọi thư viện/framework dùng `new`.
5. **Dễ debug** — stack trace rõ ràng hơn constructor pattern.
6. **IDE support** — auto-complete, type checking (với TypeScript).
7. **Extension dễ** — `extends` cho inheritance rõ ràng.
8. **Standard** — ES6+, supported trên tất cả trình duyệt hiện đại.

> **Tóm gọn 1 câu:** Class cho bạn code gọn, method dùng chung tiết kiệm bộ nhớ, và một "khuôn" quen thuộc với ai từng học OOP.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" của class — năm bẫy đều bắt nguồn từ chính đặc điểm "syntactic sugar" ở mục đầu.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Class không được hoisting** | Dùng class trước khi khai báo → `ReferenceError: Cannot access before initialization` | Khai báo class trước khi dùng — class không hoisting như function declaration |
| 2 | **Thân class luôn strict mode** | Code kiểu sloppy (gán biến chưa khai báo) ném `TypeError` trong class | Viết code chuẩn strict mode ngay từ đầu (khai báo `let`/`const`) |
| 3 | **Method không tự bind `this`** | Tách method khỏi instance (`const fn = btn.click`) làm mất `this` → undefined | Dùng `.bind(instance)` hoặc arrow function khi truyền method làm callback |
| 4 | **Thêm method vào prototype từ ngoài vẫn hoạt động** | `Class.prototype.method = ...` vẫn chạy — class không cô lập với prototype | Với code mới, định nghĩa method trong class; prototype ngoài chỉ cho code cũ |
| 5 | **`new` bỏ qua nếu quên — this = window/undefined** | Quên `new` khi gọi constructor → `this` trỏ globalThis, làm bẩn global scope | Luôn dùng `new Class(...)` khi tạo instance |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/04-bay-1-class-khong-uoc-hoisting.js) · [Bẫy 2](examples/05-bay-2-than-class-luon-strict-mode.js) · [Bẫy 3](examples/06-bay-3-method-khong-tu-bind-this.js) · [Bẫy 4](examples/07-bay-4-them-method-vao-prototype-tu-ngoai.js) · [Bẫy 5](examples/08-bay-5-new-bo-qua-neu-quen-this.js)

> **Tóm gọn 1 câu:** Class không hoisting, luôn strict mode, và không tự bind `this` — ba điểm nhớ này né được gần hết bẫy.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này chỉ chỗ nào class là lựa chọn đúng — quy tắc ngón tay: khi bạn cần tạo nhiều object "cùng khuôn" có dữ liệu + hành vi.

1. **Tạo nhiều instance cùng cấu trúc**: Course, User, Product...
2. **Gom dữ liệu + hành vi** vào một "khuôn" dễ tái sử dụng.
3. **Nền tảng** trước khi học `extends`, `static`, private fields.
4. **React class component** (legacy codebase).
5. **Node.js backend models** — User model, Product model.
6. **Game objects** — Player, Enemy, Item với methods riêng.

> **Tóm gọn 1 câu:** Cần đúc nhiều object từ một khuôn có data + hành vi — đó chính là lúc bấm `class`.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 7 ví dụ — từ class cơ bản, getter/setter, đến validate trong constructor.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Basic class với constructor | Class với constructor + method; tạo instance bằng `new` | [📄 `09-...constructor.js`](examples/09-vi-du-1-basic-class-voi-constructor.js) |
| 2 | Thêm method vào prototype từ ngoài | Gắn method vào `Course.prototype` từ bên ngoài class definition | [📄 `10-...tu.js`](examples/10-vi-du-2-them-method-vao-prototype-tu.js) |
| 3 | Getter và Setter | `get area` / `set scale` — truy cập tính chất như field thường | [📄 `11-...setter.js`](examples/11-vi-du-3-getter-va-setter.js) |
| 4 | Class với array storage (static) | Mảng static gom mọi instance; `getMembers()` trả tên tất cả | [📄 `12-...static.js`](examples/12-vi-du-4-class-voi-array-storage-static.js) |
| 5 | So sánh class vs constructor | Hai cách viết tương đương: class syntax và constructor function | [📄 `13-...constructor.js`](examples/13-vi-du-5-so-sanh-class-vs-constructor.js) |
| 6 | Class với default parameters | Constructor có tham số mặc định (`role = "user"`, `active = true`) | [📄 `14-...parameters.js`](examples/14-vi-du-6-class-voi-default-parameters.js) |
| 7 | Validate in constructor | Kiểm tra input ngay trong constructor — throw lỗi nếu sai | [📄 `15-...constructor.js`](examples/15-vi-du-7-validate-in-constructor.js) |

## 🔬 So sánh với alternatives

Mục này đặt class cạnh ba pattern tạo object khác — đọc khi bạn phân vân giữa OOP cổ điển, factory function hay kiểu tối giản.

| Pattern | Syntax | this binding | Private fields | Best for |
|---------|--------|--------------|----------------|----------|
| Class | Clean | Implicit | `#` (ES2022) | OOP modern JS |
| Constructor | Verbose | Implicit | None (convention) | Legacy code |
| Factory function | Flexible | Explicit return | Closure | Functional style |
| Object.create | Minimal | Manual | Symbols | Minimalist |

> **Cách đọc bảng này:** cột Private fields và Best for là hai cột quyết định — cần encapsulation thật thì class, thích phong cách functional thì factory function.

## 📊 Performance & Best Practices

Mục này là "tắc kíp" viết class lành mạnh: method lên prototype, tránh kế thừa sâu, cẩn thận với `instanceof`.

- **Methods trên prototype** — chỉ 1 bản cho tất cả instance, tiết kiệm memory.
- **Class fields (arrow methods)** — `method = () => {}` tạo method mới mỗi instance — dùng khi cần bind tự động.
- **Constructor validation** — validate inputs ngay trong constructor.
- **Avoid deep inheritance** — max 2-3 levels, prefer composition.
- **Use `instanceof`** cẩn thận — cross-realm (iframe) có thể sai.

> **Tóm gọn 1 câu:** Method lên prototype để dùng chung, constructor chỉ làm việc khởi tạo, và đừng xây "tháp" kế thừa quá cao.

## 🔗 Liên kết chéo

- **Xem thêm:** `14_classes/02_constructor` — constructor chi tiết
- **Xem thêm:** `14_classes/03_inheritance` — extends and super
- **Xem thêm:** `14_classes/04_static-private` — static và private
- **Xem thêm:** `10_this-keyword/README` — this binding trong class
- **Xem thêm:** `02_data-types/02_objects-and-prototype/01_object-basics` — prototype foundation
- **Xem thêm:** `11_function-borrowing/03_call` — call/apply trong inheritance
