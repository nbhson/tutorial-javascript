# Classes — Kế thừa (Inheritance) với `extends` — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu `extends` — cách một class "đứng trên vai" class khác — đọc để hiểu prototype chain đi lại như thế nào và `super`/`instanceof` đóng vai gì.

Hãy hình dung kế thừa như một **dòng họ có gia phả**: con thừa hưởng toàn bộ "tài sản" (method) của cha, có thể dùng lại nguyên vẹn (gọi `super`), hoặc làm lại theo ý mình (override) — nhưng gia phả thì không ai xóa được, ai hỏi `instanceof` đều tra được gốc rễ.

**`extends`** cho phép một class **kế thừa toàn bộ prototype** của class cha: subclass có đầy đủ phương thức/dữ liệu của cha, đồng thời có thể **ghi đè (override)** hoặc bổ sung của riêng mình.

> 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

Những điểm cốt lõi:
- **`super.speak()`** gọi phiên bản method của class cha — giữ lại hành vi cha rồi thêm hành vi con.
- **`super()`** trong constructor gọi constructor của cha (xem bài constructor).
- Prototype chain sau khi extends: `dog → Dog.prototype → Animal.prototype → Object.prototype`.
- **`instanceof`** kiểm tra theo **chuỗi prototype**: `dog instanceof Dog` và `dog instanceof Animal` đều `true`. Kiểm tra được cả cấp prototype của class: `Dog.prototype instanceof Animal` → `true`.

> **Tóm gọn 1 câu:** `extends` nối gia phả prototype — con thừa kế cha, `super` gọi lại của cha, `instanceof` tra gốc rễ theo cả chuỗi.

## 📐 Cấu trúc / Cú pháp

Mục này vẽ prototype chain "trần trụi" kèm bảng quy tắc dùng `super` ở từng vị trí — đọc để đừng lúng túng khi gặp lỗi liên quan đến super.

### Extends syntax

> 📄 **Code ví dụ:** [`examples/02-extends-syntax.js`](examples/02-extends-syntax.js)

### Prototype chain visualization

```
const child = new Child("a", "b");

child           → Child instance
  [[Prototype]] → Child.prototype
                   methods: method1(), method2()
                   [[Prototype]] → Animal.prototype (Parent)
                                   methods: constructor(), method1()
                                   [[Prototype]] → Object.prototype
                                                   methods: constructor(), toString(), ...
                                                   [[Prototype]] → null
```

### Bảng super usage

| Position | `super()` | `super.method()` |
|----------|-----------|------------------|
| Constructor | ✅ Bắt buộc (trước `this`) | ❌ Không dùng được |
| Instance method | ❌ Không dùng được | ✅ Gọi method của parent |
| Static method | ✅ (gọi parent static) | ✅ (gọi parent static method) |

> **Cách đọc bảng này:** tra theo hàng là "bạn đang đứng ở đâu" — constructor chỉ được gọi `super()`, method thường chỉ được gọi `super.method()`; nhớ hàng đầu tiên là né được bẫy phổ biến nhất.

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này tổng hợp lợi ích của kế thừa — và những giới hạn nên biết ở cuối danh sách.

1. **Tái sử dụng code cha**, tránh lặp lại logic — như con "hưởng tài sản" sẵn có thay vì làm lại từ đầu.
2. **Override linh hoạt** — gọi `super` rồi thêm hành vi riêng.
3. **Mối quan hệ "is-a"** (con là cha) kiểm tra được bằng `instanceof`.
4. **Phân cấp mô hình hóa** tự nhiên: Animal → Dog → Puppy...
5. **Polymorphism** — cùng method name, behavior khác nhau tùy instance type.
6. **Open/closed principle** — mở rộng behavior mà không sửa code cha.
7. **Interface contract** — subclass guaranteed có methods của parent.

> **Tóm gọn 1 câu:** `extends` cho bạn tái sử dụng, override, và polymorphism — nhưng cũng gắn chặt con vào cha, nên dùng có chừng mực.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" của kế thừa — bẫy về `super()` lặp lại từ bài constructor vì đây là chỗ sai nhiều nhất, cộng thêm các bẫy riêng như kế thừa sâu hay cross-realm.

### Bẫy 1: Constructor subclass phải gọi `super()` trước `this`

> 📄 **Code ví dụ:** [`examples/03-bay-1-constructor-subclass-phai-goi-super-truoc.js`](examples/03-bay-1-constructor-subclass-phai-goi-super-truoc.js)

### Bẫy 2: Nếu subclass không có constructor — JS tự gọi `super(...arguments)`

> 📄 **Code ví dụ:** [`examples/04-bay-2-neu-subclass-khong-co-constructor-js.js`](examples/04-bay-2-neu-subclass-khong-co-constructor-js.js)

### Bẫy 3: Kế thừa nhiều tầng sâu gây khó đọc

> 📄 **Code ví dụ:** [`examples/05-bay-3-ke-thua-nhieu-tang-sau-gay.js`](examples/05-bay-3-ke-thua-nhieu-tang-sau-gay.js)

### Bẫy 4: `instanceof` có thể sai với cross-realm (iframe)

> 📄 **Code ví dụ:** [`examples/06-bay-4-instanceof-co-the-sai-voi-cross.js`](examples/06-bay-4-instanceof-co-the-sai-voi-cross.js)

### Bẫy 5: Method không tự bind — khi tách ra callback vẫn mất this

> 📄 **Code ví dụ:** [`examples/07-bay-5-method-khong-tu-bind-khi-tach.js`](examples/07-bay-5-method-khong-tu-bind-khi-tach.js)

### Bẫy 6: Static methods không kế thừa qua instance

> 📄 **Code ví dụ:** [`examples/08-bay-6-static-methods-khong-ke-thua-qua.js`](examples/08-bay-6-static-methods-khong-ke-thua-qua.js)

> **Tóm gọn 1 câu:** Kế thừa có "luật gia phả" riêng: `super()` trước `this`, static không qua instance, `instanceof` không tin được qua frame khác — và gia phả càng sâu càng khó dò.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này chỉ "dòng họ" nào đáng xây — từ Animal/Dog kinh điển đến CustomError hầu như project nào cũng gặp.

1. **Các loại đối tượng có chung gốc**: Animal (Dog/Cat), Shape (Circle/Square)...
2. **Muốn mở rộng class có sẵn**: thêm method, đổi hành vi speak.
3. **Tổ chức code nền tảng framework**, base class dùng chung.
4. **Component hierarchy** trong UI framework (React, Vue).
5. **Error class hierarchy**: `class CustomError extends Error`.
6. **Repository/DAO pattern**: base repository với CRUD methods, subclass override.

> **Tóm gọn 1 câu:** Dùng kế thừa khi nhiều class "chung một gốc" và hành vi khác nhau từng chút — CustomError extends Error là ví dụ đáng nhớ nhất.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 8 ví dụ — từ super.speak() kinh điển đến mixin, polymorphism và giới hạn private field trong kế thừa.

### Ví dụ 1: Basic inheritance với super.speak()

> 📄 **Code ví dụ:** [`examples/09-vi-du-1-basic-inheritance-voi-super-speak.js`](examples/09-vi-du-1-basic-inheritance-voi-super-speak.js)

### Ví dụ 2: instanceof kiểm tra

> 📄 **Code ví dụ:** [`examples/10-vi-du-2-instanceof-kiem-tra.js`](examples/10-vi-du-2-instanceof-kiem-tra.js)

### Ví dụ 3: Multiple levels inheritance

> 📄 **Code ví dụ:** [`examples/11-vi-du-3-multiple-levels-inheritance.js`](examples/11-vi-du-3-multiple-levels-inheritance.js)

### Ví dụ 4: Override với super() trong constructor

> 📄 **Code ví dụ:** [`examples/12-vi-du-4-override-voi-super-trong-constructor.js`](examples/12-vi-du-4-override-voi-super-trong-constructor.js)

### Ví dụ 5: Error class hierarchy

> 📄 **Code ví dụ:** [`examples/13-vi-du-5-error-class-hierarchy.js`](examples/13-vi-du-5-error-class-hierarchy.js)

### Ví dụ 6: Polymorphism — same interface, different behavior

> 📄 **Code ví dụ:** [`examples/14-vi-du-6-polymorphism-same-interface-different-behavior.js`](examples/14-vi-du-6-polymorphism-same-interface-different-behavior.js)

### Ví dụ 7: Mixin + extends kết hợp

> 📄 **Code ví dụ:** [`examples/15-vi-du-7-mixin-extends-ket-hop.js`](examples/15-vi-du-7-mixin-extends-ket-hop.js)

### Ví dụ 8: Private field inheritance limitation

> 📄 **Code ví dụ:** [`examples/16-vi-du-8-private-field-inheritance-limitation.js`](examples/16-vi-du-8-private-field-inheritance-limitation.js)

## 🔬 So sánh với alternatives

Mục này đặt kế thừa cạnh mixin/composition — đọc để biết khi nào nên "nhờ cậy" thay vì "truyền dòng họ".

| Pattern | Syntax | Code reuse | Flexibility | Complexity |
|---------|--------|------------|-------------|------------|
| `extends` + `super` | Clean | High | Medium | Medium |
| Mixin / Composition | Flexible | Medium | High | High |
| Prototype delegation | Low-level | Low | Very High | High |
| Copy properties | Simple | Low | Low | Low |

> **Cách đọc bảng này:** cột Flexibility tăng dần từ trên xuống trong khi Code reuse giảm — class extends dễ dùng nhất, composition linh hoạt nhất; chọn theo mức độ phức tạp bạn chấp nhận.

## 📊 Performance & Best Practices

Mục này là "tắc kíp" kế thừa an toàn: giới hạn độ sâu, ưu tiên composition, và nhớ các giới hạn của private/static.

- **Giới hạn inheritance depth ≤ 3** — sâu hơn khó debug, khó maintain.
- **Prefer composition over inheritance** — tránh tight coupling giữa parent/child.
- **Override có gọi `super()`** — giữ hành vi cha, mở rộng thêm.
- **Dùng `instanceof`** cẩn thận — cross-frame không đáng tin.
- **Private fields `#` không accessible** từ subclass — design cho encapsulation.
- **Static methods** không override được qua instance — gọi qua class name.

> **Tóm gọn 1 câu:** Kế thừa là "vay gia sản" — vay đúng 2-3 đời là đẹp, vay quá sâu là cả dòng họ rối như tơ vò.

## 🔗 Liên kết chéo

- **Xem thêm:** `14_classes/01_basics` — class fundamentals
- **Xem thêm:** `14_classes/02_constructor` — constructor và super() requirement
- **Xem thêm:** `14_classes/04_static-private` — static và private fields trong inheritance
- **Xem thêm:** `10_this-keyword/README` — this binding trong inherited methods
- **Xem thêm:** `02_data-types/02_objects-and-prototype/01_object-basics` — prototype chain foundation
- **Xem thêm:** `11_function-borrowing/03_call` — Parent.call(this) pre-class inheritance
