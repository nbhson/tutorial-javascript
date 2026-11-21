# Classes trong JavaScript — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này là "bản đồ" của toàn chương class: nó là gì, bên trong là gì, và gồm những thành phần nào — đọc trước khi vào từng bài con.

Vậy class là gì? Hãy hình dung một **khuôn làm bánh**: bạn không ăn được cái khuôn, nhưng từ nó đúc ra bao nhiêu chiếc bánh (instance) đều giống hệt nhau. Cái thú vị của JS: khuôn này được **chế từ chính nguyên liệu cũ** (prototype) — cùng một cỗ máy, chỉ được đóng hộp đẹp hơn.

**Class** là cú pháp (ES6, 2015) để tạo **khuôn mẫu (blueprint)** sinh ra các object giống nhau. Quan trọng: class trong JS chỉ là **syntactic sugar** trên nền **prototype** — bản chất vẫn là function constructor + prototype chain, chỉ được viết gọn và rõ ràng hơn.

> 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

Dưới bề mặt, class trên tương đương với:
> 📄 **Code ví dụ:** [`examples/02-khai-niem-cot-loi.js`](examples/02-khai-niem-cot-loi.js)

Các thành phần của class:
- **`constructor()`** — hàm khởi tạo, tự chạy khi `new`.
- **Phương thức (methods)** — định nghĩa trên `prototype`, dùng chung cho mọi instance.
- **`extends`** — kế thừa lớp cha, đi cùng `super()`.
- **`static`** — thuộc tính/phương thức gắn với class, không phải instance.
- **`#field`** — thuộc tính **private** (ES2022), chỉ truy cập bên trong class.

> **Tóm gọn 1 câu:** Class = khuôn đúc object, được "đóng gói đẹp" từ prototype — biết vậy thì mọi hành vi lạ của class đều giải thích được bằng prototype.

## 📐 Cấu trúc / Cú pháp

Mục này cho xem hai cách khai báo class (declaration và expression) kèm bảng "ai truy cập được ai" giữa các thành viên.

### Class declaration

> 📄 **Code ví dụ:** [`examples/03-class-declaration.js`](examples/03-class-declaration.js)

### Class expression

> 📄 **Code ví dụ:** [`examples/04-class-expression.js`](examples/04-class-expression.js)

### Bảng thành viên class

| Thành viên | Truy cập từ | Ví dụ |
|------------|-------------|-------|
| `constructor` | `new ClassName()` | `new User("An")` |
| Instance method | `instance.method()` | `user.getName()` |
| Static method | `ClassName.method()` | `User.count()` |
| Private field `#x` | Inside class only | `this.#x` |
| Getter `get x()` | `instance.x` | `user.name` |
| Setter `set x(v)` | `instance.x = v` | `user.name = "New"` |

> **Cách đọc bảng này:** đọc cột "Truy cập từ" để nhớ mỗi thành viên có một "cửa ra vào" riêng — nhớ constructor qua `new`, static qua tên class, còn private chỉ trong class.

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này tổng hợp lý do dùng class — đọc để thấy nó gom bao nhiêu tiện lợi vào một cú pháp.

1. **Cú pháp sạch, dễ đọc** so với function constructor + prototype thủ công.
2. **Kế thừa bằng `extends` + `super()`** rõ ràng như các ngôn ngữ OOP khác.
3. **Đóng gói dữ liệu** với private field `#`.
4. **`instanceof`** kiểm tra quan hệ kế thừa dễ dàng.
5. **Nền tảng framework** — React class component, Angular, NestJS đều dựa trên class.
6. **Tooling support** — TypeScript, linters, IDE auto-complete tốt hơn.
7. **Code organization** — gom data + behavior vào một khuôn mẫu.
8. **Memory efficient** — methods trên prototype, không tạo lại mỗi instance.

> **Tóm gọn 1 câu:** Class cho bạn cú pháp sạch, kế thừa rõ ràng, đóng gói thật — mà vẫn tiết kiệm bộ nhớ nhờ prototype.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" — năm bẫy đều bắt nguồn từ tính chất syntactic sugar của class.

### Bẫy 1: Class không được hoisting — phải khai báo trước khi dùng

> 📄 **Code ví dụ:** [`examples/05-bay-1-class-khong-uoc-hoisting-phai-khai.js`](examples/05-bay-1-class-khong-uoc-hoisting-phai-khai.js)

### Bẫy 2: Thân class luôn chạy strict mode

> 📄 **Code ví dụ:** [`examples/06-bay-2-than-class-luon-chay-strict-mode.js`](examples/06-bay-2-than-class-luon-chay-strict-mode.js)

### Bẫy 3: Method không tự bind `this`

> 📄 **Code ví dụ:** [`examples/07-bay-3-method-khong-tu-bind-this.js`](examples/07-bay-3-method-khong-tu-bind-this.js)

### Bẫy 4: `super()` bắt buộc trước `this` trong subclass constructor

> 📄 **Code ví dụ:** [`examples/08-bay-4-super-bat-buoc-truoc-this-trong.js`](examples/08-bay-4-super-bat-buoc-truoc-this-trong.js)

### Bẫy 5: Class methods không tự động bind trong React

> 📄 **Code ví dụ:** [`examples/09-bay-5-class-methods-khong-tu-ong-bind.jsx`](examples/09-bay-5-class-methods-khong-tu-ong-bind.jsx)

> **Tóm gọn 1 câu:** Không hoisting, strict mode ngầm, `this` không tự gắn — ba tính chất "lặng lẽ" này là nguồn gốc của mọi bẫy class.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này chỉ chỗ nào class tỏa sáng — quy tắc ngón tay: cần "khuôn" có data + hành vi cho nhiều object.

1. **Mô hình hóa đối tượng** có dữ liệu + hành vi: User, Product, Order...
2. **Cần kế thừa và tái sử dụng code** giữa các "loại" đối tượng.
3. **Viết code hướng đối tượng** trong frontend/backend Node.js.
4. **Framework components** — React class component, Angular controller.
5. **Library/API design** — public class interface cho developer khác dùng.
6. **Stateful objects** — object cần giữ state và có methods thao tác state.

> **Tóm gọn 1 câu:** Khi bạn thấy mình đang định nghĩa "một loại đồ vật" (User, Order...) chứ không phải một việc đơn lẻ — đó là lúc viết class.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 7 ví dụ — từ class cơ bản đến mixin và pattern giả abstract.

### Ví dụ 1: Basic class

> 📄 **Code ví dụ:** [`examples/10-vi-du-1-basic-class.js`](examples/10-vi-du-1-basic-class.js)

### Ví dụ 2: Class với getter/setter

> 📄 **Code ví dụ:** [`examples/11-vi-du-2-class-voi-getter-setter.js`](examples/11-vi-du-2-class-voi-getter-setter.js)

### Ví dụ 3: Static methods và fields

> 📄 **Code ví dụ:** [`examples/12-vi-du-3-static-methods-va-fields.js`](examples/12-vi-du-3-static-methods-va-fields.js)

### Ví dụ 4: Private fields encapsulation

> 📄 **Code ví dụ:** [`examples/13-vi-du-4-private-fields-encapsulation.js`](examples/13-vi-du-4-private-fields-encapsulation.js)

### Ví dụ 5: Class với array of instances

> 📄 **Code ví dụ:** [`examples/14-vi-du-5-class-voi-array-of-instances.js`](examples/14-vi-du-5-class-voi-array-of-instances.js)

### Ví dụ 6: Mixin pattern với class

> 📄 **Code ví dụ:** [`examples/15-vi-du-6-mixin-pattern-voi-class.js`](examples/15-vi-du-6-mixin-pattern-voi-class.js)

### Ví dụ 7: Abstract-like class pattern

> 📄 **Code ví dụ:** [`examples/16-vi-du-7-abstract-like-class-pattern.js`](examples/16-vi-du-7-abstract-like-class-pattern.js)

## 🔬 So sánh với alternatives

Mục này đặt class cạnh ba cách tạo object khác — bảng tham khảo khi bạn chọn pattern cho project.

| Approach | Syntax | Inheritance | Private fields | Browser support |
|----------|--------|-------------|----------------|-----------------|
| Class (ES6) | Clean | `extends`/`super` | `#` (ES2022) | All modern |
| Constructor + prototype | Verbose | Manual | None (convention) | All |
| Object.create | Functional | Prototype chain | Symbols | All modern |
| Factory function | Flexible | Composition | Closures | All |

> **Cách đọc bảng này:** cột Private fields cho thấy class là pattern duy nhất có encapsulation "chính chủ" với `#` — điểm quyết định khi so với constructor function và factory.

## 📊 Performance & Best Practices

Mục này là "tắc kíp" viết class hiệu quả và dễ bảo trì.

- **Methods trên prototype** — chỉ tồn tại 1 bản, tiết kiệm bộ nhớ so với định nghĩa trong constructor.
- **Arrow field methods** (`method = () => {}`) tự bind this — tiện trong React nhưng tạo method mới mỗi instance.
- **Tránh class quá sâu** — kế thừa > 3 level khó bảo trì, dùng composition thay.
- **Static methods** cho utility không cần instance state.
- **Private fields `#`** — enforce encapsulation, nhưng không compile-time enforced (reflect có thể access).
- **Use `instanceof`** cẩn thận — cross-iframe/window khác nhau có thể sai.

> **Tóm gọn 1 câu:** Dùng class như dùng khuôn: method lên prototype, kế thừa nông, private khi cần — và luôn nhớ khuôn này đúc trên nền prototype.

## 🔗 Liên kết chéo

- **Xem thêm:** `14_classes/01_basics` — class fundamentals
- **Xem thêm:** `14_classes/02_constructor` — constructor chi tiết
- **Xem thêm:** `14_classes/03_inheritance` — extends và super
- **Xem thêm:** `14_classes/04_static-private` — static và private fields
- **Xem thêm:** `10_this-keyword/README` — this binding trong class
- **Xem thêm:** `02_data-types/02_objects-and-prototype/01_object-basics` — prototype foundation
- **Xem thêm:** `11_function-borrowing/03_call` — call trong inheritance pattern
