# Prototype-based Programming — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này trả lời câu hỏi "JavaScript kế thừa kiểu gì mà không có class?" — đọc để hiểu nền móng trước khi đụng vào `class` ES6.

**Prototype-based programming** là một phong cách **lập trình hướng đối tượng** trong đó **không có khái niệm "class" được định nghĩa tường minh** (trước ES6). Thay vì định nghĩa blueprint (khuôn mẫu) rồi tạo đối tượng từ nó, JavaScript cho phép: hãy hình dung thay vì có bản vẽ chung cư, mỗi căn hộ được xây bằng cách "nhìn qua" một căn hộ mẫu và tự hỏi "của mình đâu?" khi thiếu đồ — thiếu thì mượn tạm từ căn hộ mẫu đó. Cụ thể:

1. **Tạo đối tượng trực tiếp** từ đối tượng rỗng hoặc object literal `{}`.
2. **Một đối tượng mới kế thừa** từ một đối tượng có sẵn (gọi là *prototype*) qua cơ chế **prototype chain** — chuỗi các object nối tiếp nhau bằng `__proto__` (truy cập qua `Object.getPrototypeOf()`).
3. **Thêm/sửa thuộc tính và phương thức** bất cứ lúc nào — tính dynamic của prototype là sức mạnh cốt lõi.

### Cơ chế hoạt động bên trong JavaScript engine

Mục con này đi từng bước prototype lookup — đọc để hiểu chính xác JS "leo thang" tìm thuộc tính thế nào, vì nhiều bug khó hiểu đều xuất phát từ đây.

Khi bạn truy cập `obj.tênThuộcTính`, engine thực hiện **prototype lookup** theo các bước sau:

1. Kiểm tra xem `obj` có sở hữu thuộc tính `tênThuộcTính` không (own property). Nếu có → trả về giá trị, dừng.
2. Nếu không, engine theo `obj.__proto__` (prototype của `obj`) — tìm thuộc tính đó trong object prototype.
3. Tiếp tục leo lên chuỗi: `prototype.__proto__` → `Object.prototype.__proto__` → `null`.
4. Nếu tìm hết chuỗi mà không thấy → trả về `undefined`.

Đây gọi là **prototype chain**. Mỗi object trong JavaScript (trừ `Object.create(null)`) đều có một prototype — và prototype đó cũng là một object, cũng có prototype của riêng nó. Chuỗi kết thúc tại `null`.

```
obj
 └── __proto__ → Person.prototype
      └── __proto__ → Object.prototype
           └── __proto__ → null
```

### Cách tạo đối tượng trong JavaScript

| Cách | Cú pháp | Ghi chú |
|------|---------|---------|
| Object literal | `const obj = { a: 1 }` | Prototype mặc định là `Object.prototype` |
| `Object.create()` | `const obj = Object.create(proto)` | Tạo object kế thừa trực tiếp từ `proto` |
| Constructor function | `function Person() {}` + `new Person()` | Gắn method qua `Person.prototype` |
| ES6 `class` | `class Person {}` | Syntactic sugar trên constructor + prototype — bản chất vẫn là prototype |

> **Cách đọc bảng này:** mỗi dòng là một "cửa" tạo object, xếp từ gọn nhất đến trừu tượng nhất; đọc cột Cú pháp để nhớ cách viết, cột Ghi chú cho biết object tạo ra sẽ nối prototype vào đâu.

> **Tóm gọn 1 câu:** Prototype là cơ chế "không có thì mượn": object thiếu thuộc tính sẽ leo prototype chain tìm mượn, và mọi cách tạo object trong JS đều rơi về cơ chế này.

## 📐 Cấu trúc / Cú pháp

Mục này là ví dụ đối chiếu giữa lý thuyết ở trên và code thật — đọc cùng file code ví dụ để thấy prototype chain chạy trong thực tế.

> 📄 **Code ví dụ:** [`examples/01-cau-truc-cu-phap.js`](examples/01-cau-truc-cu-phap.js)

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này nêu những gì prototype mang lại — đọc để hiểu vì sao JS chọn cách kế thừa này thay vì class truyền thống.

| # | Điểm mạnh | Lý do & Khi nào |
|---|-----------|----------------|
| 1 | **Linh hoạt / dynamic** | Thêm, sửa, xóa thuộc tính bất cứ lúc nào — không cần biên dịch lại |
| 2 | **Tiết kiệm bộ nhớ qua prototype chain** | Phương thức đặt trên prototype dùng chung cho hàng nghìn instance |
| 3 | **Không cần boilerplate class** | Tạo object nhanh, prototyping MVP nhanh hơn |
| 4 | **Kế thừa thay đổi đồng bộ** | Sửa một method trên prototype → tất cả instance thấy ngay |
| 5 | **Mở rộng runtime** | Thêm method vào prototype của built-in object (cẩn trọng — xem bẫy) |
| 6 | **Foundation của ES6 class** | Hiểu prototype → hiểu `class` ES6 thực chất hoạt động thế nào |
| 7 | **Polyfill-friendly** | Thêm tính năng mới vào built-in prototype để tương thích ngược |
| 8 | **Flexible inheritance** | Kế thừa từ bất kỳ object nào, không bị giới hạn "single class tree" |

> **Cách đọc bảng này:** mỗi dòng là một lợi thế, dòng 2 và 4 là hai "khẩu hiệu" hay được nhắc nhất về prototype — đọc cột "Lý do & Khi nào" để biết lợi thế đó áp dụng vào hoàn cảnh nào.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là bản đồ mìn khi chơi với prototype — đặc biệt chú ý bẫy 2 (monkey-patching), nó có thể phá cả app chứ không chỉ một chỗ.

| # | Bẫy | Ví dụ code |
|---|-----|-----------|
| 1 | **`Object.create(null)` không có prototype** | `const obj = Object.create(null); obj.toString` → `undefined` — mất các method mặc định |
| 2 | **Monkey-patching global prototype** | `Array.prototype.push = ...` — ảnh hưởng TẤT CẢ mảng trong app, có thể phá code thư viện khác |
| 3 | **Khó truy vết hơn class** | Prototype chain dài, debug khó; nhiều team chọn `class` ES6 để rõ ràng hơn |
| 4 | **Kiểm tra kiểu bằng `instanceof` không an toàn** | `obj instanceof Person` chỉ đúng nếu prototype chain khớp — iframe khác nhau sẽ sai |
| 5 | **Ghi đè prototype accidental** | `Person.prototype = { ... }` sau khi đã tạo instance → instance cũ không thấy prototype mới |
| 6 | **Thuộc tính prototype không enumerable** | `for...in` bỏ qua method trên prototype nếu không setup đúng |
| 7 | **Constructor không phải lúc nào cũng `new`** | Gọi `Person()` thiếu `new` → `this` trỏ `window` (hoặc `undefined` trong strict mode) |
| 8 | **ES6 `class` khiến người mới nghĩ JS có class thật** | `class` ES6 chỉ là syntactic sugar — bản chất vẫn là prototype, không phải compile-time class |

> **Cách đọc bảng này:** mỗi dòng là một bẫy kèm tình huống tái hiện; dòng 1–2 là bẫy "thiệt hại lớn" (mất method mặc định, phá toàn app), còn dòng 5–7 là bẫy chi tiết gặp khi code dài ra.

> **Tóm gọn 1 câu:** Prototype cho bạn sức mạnh "sửa một phát, mọi instance thấy ngay" — và cũng chính sức mạnh đó là mối nguy nếu sửa nhầm built-in.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này gom các việc đời thực nên nhớ đến prototype — đọc để nhận ra khi nào nó đúng công cụ.

1. **Tạo họ đối tượng chia sẻ hành vi chung** — động vật, phương tiện, nhân vật game — không cần class blueprint.
2. **Define polyfill / thêm tiện ích** — thêm method vào `Array.prototype` cho trình duyệt cũ (làm cẩn thận).
3. **Kế thừa từ đối tượng model có sẵn** — ORM, mô hình dữ liệu từ API — dùng `Object.create()` để mở rộng.
4. **Hiểu cách `class` ES6 hoạt động** — debug lỗi prototype chain, tối ưu bộ nhớ, viết library.
5. **Cache metadata gắn với object** — dùng `WeakMap` (xem `03_data-structures/02_keyed-collections/02_weakmap/`) thay vì thêm property vào object.
6. **Tạo singleton / factory** — object duy nhất được chia sẻ, instance mới kế thừa cấu hình từ factory.
7. **Mixin pattern** — ghép nhiều prototype lại thành một object lai (common trong thư viện như jQuery, Ember).

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là phòng tập 5 ví dụ: từ tạo object rỗng đến nhận ra `class` ES6 cũng chỉ là prototype — làm tuần tự để theo dõi chuỗi hiểu nối tiếp nhau.

### Ví dụ 1: Tạo đối tượng từ object rỗng

> 📄 **Code ví dụ:** [`examples/02-vi-du-1-tao-oi-tuong-tu-object.js`](examples/02-vi-du-1-tao-oi-tuong-tu-object.js)

### Ví dụ 2: Object.create — kế thừa tường minh

> 📄 **Code ví dụ:** [`examples/03-vi-du-2-object-create-ke-thua-tuong.js`](examples/03-vi-du-2-object-create-ke-thua-tuong.js)

### Ví dụ 3: Constructor function + prototype (OOP kiểu cũ)

> 📄 **Code ví dụ:** [`examples/04-vi-du-3-constructor-function-prototype-oop-kieu.js`](examples/04-vi-du-3-constructor-function-prototype-oop-kieu.js)

### Ví dụ 4: Kiểm tra prototype chain

> 📄 **Code ví dụ:** [`examples/05-vi-du-4-kiem-tra-prototype-chain.js`](examples/05-vi-du-4-kiem-tra-prototype-chain.js)

### Ví dụ 5: ES6 class — bản chất vẫn là prototype

> 📄 **Code ví dụ:** [`examples/06-vi-du-5-es6-class-ban-chat-van.js`](examples/06-vi-du-5-es6-class-ban-chat-van.js)

## 🔬 So sánh với alternatives

Mục này đặt prototype cạnh các cách viết OOP khác — đọc để chọn đúng phong cách cho team và dự án của mình.

| Phương pháp | Ưu điểm | Nhược điểm |
|------------|---------|------------|
| **Prototype raw (Object.create)** | Linh hoạt, không boilerplate | Khó đọc với người quen OOP truyền thống |
| **Constructor function + prototype** | Nền tảng JS thật sự, hiểu được class | Nhiều boilerplate, `new` dễ quên |
| **ES6 `class` (syntactic sugar)** | Cú pháp quen thuộc, rõ ràng | Same value as constructor + prototype — chỉ là syntax layer |
| **Mixin pattern** | Ghép hành vi từ nhiều source | Dễ gây name collision, khó debug |
| **Factory function** | Không cần `new`, trả về object tùy ý | Không có `instanceof`, prototype chain phẳng hơn |

> **Cách đọc bảng này:** mỗi dòng là một phong cách, không có dòng nào thắng tuyệt đối — đọc cột "Ưu điểm" để thấy hợp với bài toán nào, rồi cân với "Nhược điểm" trước khi chọn.

## 📊 Performance & Best Practices

Mục này là cẩm nang "chạy mượt": mấy thói quen nhỏ giúp prototype gọn nhẹ và không gây surprise cho người khác đọc code.

- **Đặt method lên prototype** thay vì trong constructor — mỗi instance chỉ trỏ đến một function object duy nhất, tiết kiệm bộ nhớ đáng kể khi có hàng nghìn instance.
- **Tránh sửa prototype của built-in object** — `Array.prototype`, `Object.prototype` là global; sửa chúng ảnh hưởng toàn bộ app và có thể phá thư viện khác.
- **Dùng `Object.create(null)` khi cần object pure** — cho cache, dictionary, hash table — tránh xung đột với các method mặc định của `Object.prototype`.
- **Kiểm tra prototype chain** — `Object.getPrototypeOf(obj)`, `obj instanceof Constructor` — hữu ích khi debug.
- **Class ES6 vẫn dùng prototype** — hiểu prototype giúp bạn debug lỗi `this`, `super`, và hiểu tại sao `instanceof` hoạt động như vậy.
- **Shallow copy qua spread `{...obj}`** giữ prototype chain — `const copy = { ...obj }` → copy vẫn kế thừa từ prototype gốc.

> **Tóm gọn 1 câu:** Method lên prototype để tiết kiệm bộ nhớ, tránh đụng vào built-in, dùng `Object.create(null)` khi cần "tờ giấy trắng" — đó là bộ ba thói quen an toàn với prototype.

## 🔗 Liên kết chéo

Mục này chỉ đường sang các bài liên quan — đọc khi muốn đào sâu từng mảnh ghép của object và prototype.

- Xem thêm: `00_introduction/01_what-is-javascript/01_first-class-function/` — hàm là giá trị, nền tảng của prototype
- Xem thêm: `01_variables/02_hoisting/` — function declaration hoisted, function expression thì không
- Xem thêm: `02_data-types/02_objects-and-prototype/` — tổng quan object và prototype
- Xem thêm: `02_data-types/02_objects-and-prototype/01_object-basics/` — constructor function, prototype method
- Xem thêm: `02_data-types/02_objects-and-prototype/02_functions-as-objects/` — hàm cũng là object, có `prototype` property
- Xem thêm: `03_data-structures/02_keyed-collections/02_weakmap/` — WeakMap với prototype keys
- Xem thêm: `10_this-keyword/` — `this` binding ảnh hưởng bởi cách gọi method trên prototype
- Tài liệu: [MDN — Prototype](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Inheritance_and_the_prototype_chain), [javascript.info/prototype-inheritance](https://javascript.info/prototype-inheritance)
