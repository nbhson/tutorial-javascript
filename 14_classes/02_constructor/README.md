# Classes — Constructor — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này cho biết chuyện gì xảy ra "sau cánh cửa" khi bạn gõ `new` — đọc để hiểu quy trình 5 bước và các quy tắc bắt buộc của constructor.

Hãy hình dung `constructor` là **quầy đăng ký nhập học của một trường**: mỗi lần bạn `new User(...)`, quầy làm đúng một quy trình — cấp hồ sơ trống, gắn đúng phòng ban (prototype), điền thông tin theo giấy tờ bạn đưa, rồi trao lại "thẻ học sinh" hoàn chỉnh. Mỗi class chỉ có một quầy như vậy, không mở quầy phụ.

**`constructor`** là hàm khởi tạo của class — **mỗi class chỉ có một**. Khi bạn gọi `new User(...)`:

1. Tạo object mới (instance) — `{}`.
2. Set `[[Prototype]]` của object mới → `User.prototype`.
3. Gọi `constructor` với `this` = instance đó.
4. Instance được gán các thuộc tính (qua `this.name = ...`).
5. Trả về instance.

> **Tóm gọn 1 câu:** `new` chạy một quy trình 5 bước cố định: đúc object → gắn prototype → gọi constructor → gán dữ liệu → trả instance.

> 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

**Quy tắc với subclass:**
- Subclass **phải gọi `super(...)`** ở đầu constructor — **trước khi dùng `this`** — nếu không sẽ báo lỗi `ReferenceError`.
- `super(...)` chạy constructor của lớp cha, khởi tạo phần dữ liệu cha trước, sau đó subclass mới khởi tạo phần riêng.

**Default constructor:** Nếu không khai báo `constructor`, JS tự tạo empty constructor: `constructor() {}`.

## 📐 Cấu trúc / Cú pháp

Mục này cho xem chữ ký của constructor, cách subclass dùng `super()`, và bảng quy tắc — đọc để nhớ "luật chơi" khi kế thừa.

### Constructor signature

> 📄 **Code ví dụ:** [`examples/02-constructor-signature.js`](examples/02-constructor-signature.js)

### Subclass với super()

> 📄 **Code ví dụ:** [`examples/03-subclass-voi-super.js`](examples/03-subclass-voi-super.js)

### Bảng rules của constructor

| Quy tắc | Mô tả |
|---------|--------|
| Một class chỉ một constructor | Không overloading như Java/C# |
| `super()` bắt buộc trước `this` trong subclass | Nếu có constructor |
| Tự động gọi `super()` | Nếu subclass không khai báo constructor |
| Constructor có thể return object | Nhưng `new` luôn return instance (bỏ qua return value trừ khi return object khác) |
| Arrow function không thể là constructor | `new (() => {})()` → TypeError |

> **Cách đọc bảng này:** hai hàng đầu là luật quan trọng nhất (một constructor duy nhất, `super()` trước `this`) — hai hàng sau là "hiệu ứng phụ" ít gặp nhưng đáng nhớ khi debug.

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này tổng hợp lợi ích của constructor — đọc để thấy nó ép code của bạn vào khuôn khổ an toàn ra sao.

1. **Khởi tạo dữ liệu instance** ngay, rõ ràng và nhất quán — như quầy đăng ký luôn điền đủ hồ sơ trước khi trao thẻ.
2. **Bắt buộc quy trình cha → con** qua `super()` tránh quên khởi tạo class cha.
3. **Cú pháp một lần `new`** gọn gàng so với function constructor.
4. **Dễ thêm logic mặc định** — ép kiểu, giá trị fallback, validation.
5. **Encapsulation** — data được set ngay khi create, khó state inconsistency.
6. **Factory pattern alternative** — `new` rõ ràng hơn factory function.

> **Tóm gọn 1 câu:** Constructor ép mọi instance "khởi sinh" đúng một quy trình nhất quán — dữ liệu có từ giây đầu, không có state mồ côi.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" quanh constructor — bẫy 1 và 2 đều xoay quanh `super()`, là lỗi phổ biến nhất khi viết subclass.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Quên `super()` trong subclass constructor** | Dùng `this` khi chưa gọi `super()` → `ReferenceError: Must call super constructor` | Luôn gọi `super()` ở dòng đầu tiên của subclass constructor |
| 2 | **Gọi `super()` sau khi dùng `this`** | Chạm `this` trước `super()` → `ReferenceError` — gọi bù sau cũng không cứu được | Đặt `super()` làm statement đầu tiên, trước mọi thao tác với `this` |
| 3 | **Constructor không overloading — chỉ có một** | Khai báo hai constructor → `SyntaxError: duplicate constructor` | Dùng default parameters hoặc static factory method thay overloading |
| 4 | **Constructor return object khác — `new` bỏ qua** | Return object khác thay instance — mất dữ liệu `this` đã gán | Không return object từ constructor — để `new` trả về instance |
| 5 | **Gọi constructor không qua `new` — this = window/undefined** | Quên `new` → `this` trỏ globalThis, làm bẩn global scope | Luôn tạo instance bằng `new Class(...)` |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/04-bay-1-quen-super-trong-subclass-constructor.js) · [Bẫy 2](examples/05-bay-2-goi-super-sau-khi-dung-this.js) · [Bẫy 3](examples/06-bay-3-constructor-khong-overloading-chi-co-mot.js) · [Bẫy 4](examples/07-bay-4-constructor-return-object-khac-new-bo.js) · [Bẫy 5](examples/08-bay-5-goi-constructor-khong-qua-new-this.js)

> **Tóm gọn 1 câu:** Constructor nghiêm khắc như thi vào trường: thiếu `super()`, gọi sai thứ tự, hay quên `new` là bị "loại vòng gửi xe" ngay.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này chỉ khi nào nên đẩy logic vào constructor — và khi nào nên giữ nó nhẹ nhàng.

1. **Tạo instance cần tham số đầu vào** — name, age, price...
2. **Chuẩn hóa dữ liệu đầu vào** khi khởi tạo — trim, number, default...
3. **Subclass cần khởi tạo lớp cha** rồi mới thêm thuộc tính riêng.
4. **Validation đầu vào** — throw error nếu params không hợp lệ.
5. **Side effects during creation** — log, register, subscribe.

> **Tóm gọn 1 câu:** Constructor là nơi "sàng lọc giấy tờ" — chuẩn hóa và validate ngay từ khi object chào đời.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 8 ví dụ — từ constructor cơ bản đến static factory và cách `super()` tự chuyển tiếp tham số.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Basic constructor | Constructor khởi tạo name/age — `new` trả về instance | [📄 `09-...constructor.js`](examples/09-vi-du-1-basic-constructor.js) |
| 2 | Subclass với super() | Subclass gọi `super(...)` trước, rồi thêm field riêng | [📄 `10-...super.js`](examples/10-vi-du-2-subclass-voi-super.js) |
| 3 | Constructor với default parameters | Giá trị mặc định cho tham số (`price = 0`, `category = "general"`) | [📄 `11-...parameters.js`](examples/11-vi-du-3-constructor-voi-default-parameters.js) |
| 4 | Constructor validation | Validate input ngay trong constructor — throw lỗi nếu sai | [📄 `12-...validation.js`](examples/12-vi-du-4-constructor-validation.js) |
| 5 | Default constructor (implicit) | Không khai báo constructor — JS tự sinh empty constructor | [📄 `13-...implicit.js`](examples/13-vi-du-5-default-constructor-implicit.js) |
| 6 | Constructor với computed property names | Tên thuộc tính động bằng `this[\`_${key}\`]` từ object settings | [📄 `14-...names.js`](examples/14-vi-du-6-constructor-voi-computed-property-names.js) |
| 7 | Static factory method alternative | Static method `fromISO`/`fromMs` tạo instance từ dữ liệu thô | [📄 `15-...alternative.js`](examples/15-vi-du-7-static-factory-method-alternative.js) |
| 8 | Super() không đối số — automatic arguments forwarding | `super(...args)` tự chuyển tiếp toàn bộ tham số lên lớp cha | [📄 `16-...automatic.js`](examples/16-vi-du-8-super-khong-oi-so-automatic.js) |

## 🔬 So sánh với alternatives

Mục này đặt constructor của class cạnh các cách khởi tạo object khác — đọc khi bạn cân nhắc `new` hay factory.

| Pattern | Constructor call | Init logic | Inheritance |
|---------|-----------------|------------|-------------|
| Class + constructor | `new Foo()` | Inside constructor | `super()` |
| Constructor function | `new Foo()` | Inside function | `Parent.call(this)` |
| Factory function | `createFoo()` | Inside function | Composition |
| Object.create | `Object.create(proto)` | Manual | Prototype chain |

> **Cách đọc bảng này:** cột Inheritance cho thấy khác biệt lớn nhất — class kế thừa "thuần" bằng `super()`, còn các pattern khác phải tự xoay xở.

## 📊 Performance & Best Practices

Mục này là "tắc kíp" viết constructor sạch: nhanh, fail fast, và không làm việc ngoài chức năng khởi tạo.

- **Constructor nên nhanh** — tránh heavy computation, side effects phức tạp.
- **Validation sớm** — throw error ngay trong constructor để fail fast.
- **Default parameters** thay vì check `if (arg === undefined)` trong constructor body.
- **Static factory methods** cho complex creation logic — giữ constructor simple.
- **Không return object khác** từ constructor — gây confusing behavior.
- **Super() trước this** — quy tắc bắt buộc trong subclass.

> **Tóm gọn 1 câu:** Constructor tốt = nhanh, validate sớm, và không ôm việc — logic tạo phức tạp hãy đẩy cho static factory method.

## 🔗 Liên kết chéo

- **Xem thêm:** `14_classes/01_basics` — class basics overview
- **Xem thêm:** `14_classes/03_inheritance` — extends và super chi tiết
- **Xem thêm:** `14_classes/04_static-private` — static methods và private fields
- **Xem thêm:** `11_function-borrowing/03_call` — Parent.call(this) pattern (pre-class)
- **Xem thêm:** `10_this-keyword/README` — this binding trong constructor
- **Xem thêm:** `02_data-types/02_objects-and-prototype/01_object-basics` — prototype foundation
