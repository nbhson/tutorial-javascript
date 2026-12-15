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

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Constructor subclass phải gọi `super()` trước `this`** | Chạm `this` trước `super()` → `ReferenceError: must call super first` | Luôn đặt `super(...)` làm statement đầu tiên trong subclass constructor |
| 2 | **Nếu subclass không có constructor — JS tự gọi `super(...arguments)`** | Không phải lỗi — JS tự sinh `constructor(...args) { super(...args); }` | Chỉ khai báo constructor khi subclass cần thêm field riêng của mình |
| 3 | **Kế thừa nhiều tầng sâu gây khó đọc** | Chuỗi A→B→C→D quá sâu — khó dò behavior, khó maintain | Giới hạn kế thừa 2-3 tầng; ưu tiên composition |
| 4 | **`instanceof` có thể sai với cross-realm (iframe)** | `iframeWindow.Array instanceof window.Array` trả `false` dù cùng loại | Dùng `Array.isArray()` hoặc `Object.prototype.toString.call()` |
| 5 | **Method không tự bind — khi tách ra callback vẫn mất this** | Truyền `app.increment` vào `setTimeout` làm mất `this` → lỗi | Dùng `app.increment.bind(app)` hoặc arrow function |
| 6 | **Static methods không kế thừa qua instance** | `Child.staticMethod()` chạy, nhưng `(new Child()).staticMethod()` → TypeError | Gọi static method qua tên class, không qua instance |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/03-bay-1-constructor-subclass-phai-goi-super-truoc.js) · [Bẫy 2](examples/04-bay-2-neu-subclass-khong-co-constructor-js.js) · [Bẫy 3](examples/05-bay-3-ke-thua-nhieu-tang-sau-gay.js) · [Bẫy 4](examples/06-bay-4-instanceof-co-the-sai-voi-cross.js) · [Bẫy 5](examples/07-bay-5-method-khong-tu-bind-khi-tach.js) · [Bẫy 6](examples/08-bay-6-static-methods-khong-ke-thua-qua.js)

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

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Basic inheritance với super.speak() | Override `speak()` — gọi `super.speak()` rồi thêm hành vi riêng | [📄 `09-...speak.js`](examples/09-vi-du-1-basic-inheritance-voi-super-speak.js) |
| 2 | instanceof kiểm tra | `instanceof` dò theo prototype chain: Dog, Animal, Object đều true | [📄 `10-...kiem-tra.js`](examples/10-vi-du-2-instanceof-kiem-tra.js) |
| 3 | Multiple levels inheritance | Chuỗi 3 tầng Creature → Animal → Dog, method kế thừa mỗi tầng | [📄 `11-...inheritance.js`](examples/11-vi-du-3-multiple-levels-inheritance.js) |
| 4 | Override với super() trong constructor | Car nhận brand/wheels qua `super(brand)`, thêm doors riêng | [📄 `12-...constructor.js`](examples/12-vi-du-4-override-voi-super-trong-constructor.js) |
| 5 | Error class hierarchy | AppError/NotFoundError/ValidationError extends Error kèm code | [📄 `13-...hierarchy.js`](examples/13-vi-du-5-error-class-hierarchy.js) |
| 6 | Polymorphism — same interface, different behavior | Circle/Rectangle cùng interface `area()`/`perimeter()` nhưng khác behavior | [📄 `14-...behavior.js`](examples/14-vi-du-6-polymorphism-same-interface-different-behavior.js) |
| 7 | Mixin + extends kết hợp | Mixin `Serializable` gắn vào prototype bằng `Object.assign` | [📄 `15-...hop.js`](examples/15-vi-du-7-mixin-extends-ket-hop.js) |
| 8 | Private field inheritance limitation | `#secret` của cha không truy cập trực tiếp từ subclass — chỉ qua public method | [📄 `16-...limitation.js`](examples/16-vi-du-8-private-field-inheritance-limitation.js) |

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
