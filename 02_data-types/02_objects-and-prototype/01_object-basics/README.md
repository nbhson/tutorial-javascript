# Object Basics (Cơ bản về Object) — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Vậy làm sao gom nhiều thông tin lại thành một "đơn vị" duy nhất? Dùng **Object** — một "hộp" chứa các cặp **khóa (key) – giá trị (value)**, gọi chung là **property**; nếu giá trị là hàm thì gọi là **method**. Hãy hình dung object như một ngăn tủ hồ sơ: mỗi ngăn có dán nhãn (key) và bên trong đựng một thứ gì đó (value) — nhãn "name" đựng tên, nhãn "greet" đựng cả một hàm chào hỏi. Object là nền tảng của JavaScript — học object là học "đơn vị dữ liệu cơ bản" của ngôn ngữ.

Trong JavaScript engine (V8), object được lưu trên **heap memory** dưới dạng **hidden class (map)** kết hợp với **property storage**:
- **In-object properties** — stored directly on the object for fast access.
- **Dictionary mode** — V8 chuyển sang hash table khi object có cấu trúc thay đổi liên tục (thêm/xóa property động).
- **Prototype chain** — mỗi object có internal slot `[[Prototype]]` (truy cập qua `Object.getPrototypeOf()`).

> **Tóm gọn 1 câu:** Object là "ngăn tủ có nhãn" của JS — property là nhãn, method là nhãn đựng hàm; bên dưới engine lưu rất tối ưu, nhưng bạn cứ thao tác tự do thêm/xóa như sắp xếp tủ.

### Tạo object literal và truy cập thuộc tính

Phần này cho bạn thấy cách tạo object nhanh nhất và hai cách "bấm nhãn" để đọc giá trị: dấu chấm cho key cố định, ngoặc vuông cho key biến động.

> 📄 **Code ví dụ:** [`examples/01-tao-object-literal-va-truy-cap-thuoc-tinh.js`](examples/01-tao-object-literal-va-truy-cap-thuoc-tinh.js)

**Bracket notation đặc biệt hữu ích** khi key được lưu trong biến hoặc là dynamic key:

> 📄 **Code ví dụ:** [`examples/02-tao-object-literal-va-truy-cap-thuoc-tinh.js`](examples/02-tao-object-literal-va-truy-cap-thuoc-tinh.js)

### Thêm / xóa thuộc tính bất cứ lúc nào (tính động của object)

> 📄 **Code ví dụ:** [`examples/03-them-xoa-thuoc-tinh-bat-cu-luc-nao.js`](examples/03-them-xoa-thuoc-tinh-bat-cu-luc-nao.js)

### Object constructor (hàm tạo)

Muốn tạo hàng chục object cùng một "khuôn" (cùng các property, cùng hành vi)? Đừng gõ tay từng cái — dùng constructor. Giống như khuôn đựng bánh: một khuôn, nướng ra bao nhiêu chiếc cùng hình dáng.

Dùng từ khóa `new` để tạo nhiều instance cùng "khuôn". Constructor function tạo:
1. **Object mới** — `this` trỏ đến object vừa tạo.
2. **Prototype link** — `new.target.prototype` được set làm prototype của object mới.

> 📄 **Code ví dụ:** [`examples/04-object-constructor-ham-tao.js`](examples/04-object-constructor-ham-tao.js)

### Prototype — dùng chung phương thức cho mọi instance

Thay vì mỗi instance có một bản sao riêng của method (tốn bộ nhớ), đặt method trên `prototype` — giống như chung cư đặt một phòng gym chung thay vì mỗi căn hộ tự lắp một phòng gym riêng: ai cũng dùng được, tốn đúng một lần xây.

> 📄 **Code ví dụ:** [`examples/05-prototype-dung-chung-phuong-thuc-cho-moi-instance.js`](examples/05-prototype-dung-chung-phuong-thuc-cho-moi-instance.js)

### Kế thừa qua prototype chain

Khi một property không có trên object, JS "đi hỏi lần lượt lên trên" qua chuỗi prototype — như đi hỏi các tầng: phòng này không có thì hỏi lên tầng trên, tầng trên không có thì hỏi lên roof, hết roof thì thôi (gặp `null`).

> 📄 **Code ví dụ:** [`examples/06-ke-thua-qua-prototype-chain.js`](examples/06-ke-thua-qua-prototype-chain.js)

## 📐 Cấu trúc nhóm

```
02_data-types/02_objects-and-prototype/01_object-basics/
├── README.md                ← bài này
├── 1_object.js              ← object literal, thêm/xóa property, method
├── 2_object_constructor.js  ← constructor function, new pattern
└── 3_object_prototype.js    ← prototype, prototype chain, inheritance
```

## ✅ Điểm mạnh — Tại sao nên dùng object

Mục này liệt kê 7 lý do object trở thành "đơn vị dữ liệu mặc định" của JavaScript — đọc để biết object mạnh ở điểm nào trước khi xuống phần bẫy.

| # | Điểm mạnh | Lý do |
|---|-----------|-------|
| 1 | **Linh hoạt** | Thêm/sửa/xóa property bất cứ lúc nào — không cần schema |
| 2 | **Constructor function tái sử dụng "khuôn"** | Tạo nhiều object cùng shape, consistent initialization |
| 3 | **Prototype tiết kiệm bộ nhớ** | Method dùng chung cho mọi instance, không duplicate |
| 4 | **Dot và bracket notation** | Dot cho static key, bracket cho dynamic key |
| 5 | **`delete`, `Object.assign`, spread** | Thao tác object nhanh gọn — CRUD operations |
| 6 | **Computed property keys** | `[symbolKey]: value`, `[dynamicKey]: value` |
| 7 | **Property shorthand** | ES6: `{ name, age }` thay `{ name: name, age: age }` |

> **Cách đọc bảng này:** cột giữa nêu khả năng, cột phải giải thích vì sao nó có giá trị thực — đọc nhanh cột giữa là đủ, thấy điểm nào nghi ngờ thì mới đọc lý do.

> **Tóm gọn 1 câu:** Object linh hoạt như tờ giấy nháp: muốn ghi thêm thì ghi, muốn xóa thì xóa — không cần ai duyệt schema trước.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "tường ghi nhớ tai nạn": 7 chỗ người mới ngã nhiều nhất khi làm việc với object. Đọc trước một lần để đỡ tự phát hiện bằng bug.

| # | Bẫy | Ví dụ | Cách tránh |
|---|-----|-------|-----------|
| 1 | **`delete` không xóa prototype property** | `delete obj.greet` → false nếu `greet` nằm trên prototype | Kiểm tra `obj.hasOwnProperty('greet')` trước |
| 2 | **`this` mất binding khi truyền method** | `const fn = obj.greet; fn()` → `this` là global | Dùng `fn.bind(obj)` hoặc arrow function |
| 3 | **Constructor thiếu `new`** | `User("Sơn")` (không `new`) → `this` leak ra window/global | Luôn dùng `new` hoặc class ES6 |
| 4 | **Key không hợp lệ phải bracket** | `obj.1stName` → SyntaxError; phải dùng `obj['1stName']` | Dùng camelCase cho key, bracket cho special |
| 5 | **Prototype property lookup chậm hơn own** | Mỗi lần truy cập → walk prototype chain | Cache frequent accessed values locally |
| 6 | **`for...in` include prototype properties** | `for (key in obj)` — lặp cả inherited enumerable props | Dùng `Object.keys()` hoặc check `hasOwnProperty` |
| 7 | **Object key được coerce về string** | `{ [1]: "a", [true]: "b" }` → `{ "1": "a", "true": "b" }` | Nhớ key luôn là string (trừ Symbol) |

> **Cách đọc bảng này:** đọc theo cột Bẫy là chính; khi thấy bẫy nào quen (đã từng gặp), đọc sang Ví dụ + Cách tránh của đúng dòng đó. Bẫy số 2 và 3 là hai lỗi gặp nhiều nhất với người mới.

> **Tóm gọn 1 câu:** Object tự do là con dao hai lưỡi — phần lớn bẫy xoay quanh `this` mất chỗ neo và key bị ép thành string.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này chuyển lý thuyết sang thực chiến: 7 tình huống đời thường mà object là "người được gọi tên đầu tiên".

1. **Nhóm dữ liệu logic với nhau** — thông tin người dùng, sản phẩm, cấu hình → object literal.
2. **Tạo nhiều đối tượng cùng cấu trúc** → constructor function (hoặc class ES6 cho syntax sạch).
3. **Chia sẻ hành vi cho tất cả instance** → `Prototype.method`.
4. **Dynamic key access** — `obj[userInput]` để lookup configuration, lookup table.
5. **API response** — server trả JSON → parse thành object, truy cập `data.user.name`.
6. **State management** — object giữ state của app, spread copy cho immutable update.
7. **Configuration object** — `const config = { host, port, timeout }` — grouped settings.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

5 ví dụ dưới đây xếp từ dễ đến khó — mỗi cái là một "bài tập mở rộng" của section phía trên. Chạy thử từng file, đừng chỉ đọc.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Object literal cơ bản + dot/bracket notation | Tạo object literal và truy cập property bằng cả hai cách | [📄 `07-...dot.js`](examples/07-vi-du-1-object-literal-co-ban-dot.js) |
| 2 | Constructor function + prototype method | Tạo nhiều instance bằng constructor, method đặt trên prototype | [📄 `08-...hod.js`](examples/08-vi-du-2-constructor-function-prototype-method.js) |
| 3 | Object.create — prototype kế thừa trực tiếp | Kế thừa prototype trực tiếp không cần constructor | [📄 `09-...hua.js`](examples/09-vi-du-3-object-create-prototype-ke-thua.js) |
| 4 | Property descriptors | Kiểm soát hành vi property qua descriptors (writable, enumerable...) | [📄 `10-...tors.js`](examples/10-vi-du-4-property-descriptors.js) |
| 5 | Object.keys/values/entries | Duyệt object bằng các API trích xuất key/value | [📄 `11-...ries.js`](examples/11-vi-du-5-object-keys-values-entries.js) |

## 🔬 So sánh với alternatives

Trước khi "chốt đơn" với object, mục này cho bạn thấy 5 phương án thay thế và ranh giới chọn giữa chúng — vì đôi khi Map hoặc factory function mới là chân ái.

| Phương án | Ưu điểm | Nhược điểm | Phù hợp khi |
|-----------|---------|------------|-------------|
| **Object literal `{}`** | Nhanh, đơn giản, readable | Không có shared methods tự động | Data, config, API responses |
| **Constructor function** | Shared prototype methods, `instanceof` | `new` dễ quên, `this` confusing | Legacy OOP, class understanding |
| **ES6 `class`** | Clean syntax, `extends`, `super`, `static` | Syntactic sugar over prototype | Modern OOP, team familiarity |
| **`Object.create(proto)`** | Explicit prototype, no constructor needed | Less familiar to OOP devs | Factory functions, mixin pattern |
| **Map/Set** | Any key type, ordered, `size` | Not JSON serializable, different API | Key-value pairs with complex keys |

> **Cách đọc bảng này:** giữ nguyên cột "Phù hợp khi" làm cột quyết định — đó mới là chỗ trả lời "case của tôi nên chọn gì"; 2 cột giữa chỉ để cân nhắc thêm.

> **Tóm gọn 1 câu:** Chọn theo nhu cầu, không chọn theo thói quen: literal cho dữ liệu, class cho OOP, Map cho key động.

## 📊 Performance & Best Practices

Mục này là "cẩm nang tay nghề": 8 quy ước giúp code object của bạn vừa nhanh vừa sạch — nên đọc một lần trước khi vào dự án thật.

- **Đặt method trên prototype** thay vì trong constructor — tiết kiệm bộ nhớ cho hàng nghìn instances.
- **Dùng `const`** cho object references — prevents reassignment but allows mutation.
- **`Object.freeze()`** cho constants — shallow immutable, prevent accidental mutation.
- **`for...in` + `hasOwnProperty`** filter prototype properties — hoặc dùng `Object.keys()`.
- **Dùng spread `{...obj}`** thay `Object.assign({}, obj)` — cleaner syntax, same behavior.
- **Tránh `delete`** trên hot-path objects — gây dictionary mode in V8, slower property access.
- **Dùng `Object.hasOwn(obj, key)`** (ES2022) thay `hasOwnProperty.call(obj, key)` — cleaner syntax.
- **Prototype chain có thể làm chậm lookup** — deep chain = more lookups; keep chain shallow.

## 🔗 Liên kết chéo

- Xem thêm: `02_data-types/02_objects-and-prototype/` — overview objects & prototype
- Xem thêm: `02_data-types/02_objects-and-prototype/02_functions-as-objects/` — hàm là object
- Xem thêm: `02_data-types/02_objects-and-prototype/03_shallow-deep-clone/` — clone strategies
- Xem thêm: `00_introduction/01_what-is-javascript/02_prototype-based-programming/` — prototype deep dive
- Xem thêm: `14_classes/` — ES6 class, constructor, extends
- Tài liệu: [MDN — Objects](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_Objects), [javascript.info/object](https://javascript.info/object)
