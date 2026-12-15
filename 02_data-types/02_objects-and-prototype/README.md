# Objects và Prototype — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Trong JavaScript, **object** là kiểu tham chiếu lưu dữ liệu dạng cặp **khóa – giá trị** (`property: value`), trong đó giá trị có thể là dữ liệu hoặc hàm (khi đó gọi là **method**). Hãy hình dung object như một chiếc ví: mỗi "khe" là một khóa, bên trong khe có thể là tiền (dữ liệu) hoặc một tờ giấy ghi chú cần đọc lên (hàm). Gần như mọi thứ trong JS đều là object hoặc kế thừa từ object: array, function, Date, RegExp...

**Prototype** là nền tảng của object: mỗi object đều "mang theo" một prototype — một object khác để **học theo**. Ví von: mỗi tân sinh viên đều "kết bạn" với một đàn anh (prototype) để hỏi kinh nghiệm khi mình chưa biết; đàn anh không có thì hỏi tiếp lên đàn anh của đàn anh — đó chính là **chuỗi prototype (prototype chain)**. Khi truy cập một thuộc tính không có sẵn, JS lần qua chuỗi này từ trong ra ngoài cho đến khi gặp `null`.

```
obj
 ├── own properties: name, age
 └── __proto__ → Person.prototype
      ├── own methods: greet(), introduce()
      └── __proto__ → Object.prototype
           ├── own methods: toString(), hasOwnProperty()
           └── __proto__ → null  ← DỪNG
```

### Đặc tính cốt lõi của object

1. **Động (dynamic)** — thêm, xóa, sửa property bất kỳ lúc nào mà không cần khai báo trước.
2. **Key là string hoặc Symbol** — mọi key đều được convert thành string (trừ Symbol).
3. **Prototype chain cho kế thừa** — method đặt trên prototype dùng chung cho mọi instance.
4. **Reference type** — `const obj1 = obj2` chỉ copy tham chiếu, không tạo bản sao.
5. **Hàm cũng là object** — function có property/method, `typeof fn === "function"`.

> **Tóm gọn 1 câu:** Object là "ngăn tủ khóa–giá trị", prototype là "đàn anh để hỏi theo" — hai khái niệm này là móng nhà của toàn bộ JS.

### 3 bài con trong nhóm

Mục này là "lộ trình nội bộ" của nhóm: học đúng thứ tự 3 bài dưới đây thì hiểu object từ gốc lên đỉnh.

- `01_object-basics/` — tạo và thao tác object, constructor function, prototype.
- `02_functions-as-objects/` — vì sao "hàm cũng là object" và các loại hàm.
- `03_shallow-deep-clone/` — copy object đúng cách (shallow vs deep).

## 📐 Cấu trúc nhóm

```
02_data-types/02_objects-and-prototype/
├── README.md                  ← bài tổng quan này
├── 01_object-basics/
│   ├── README.md
│   ├── 1_object.js            ← object literal, thêm/xóa property
│   ├── 2_object_constructor.js ← constructor function, new
│   └── 3_object_prototype.js  ← prototype chain, inheritance
├── 02_functions-as-objects/
│   ├── README.md
│   ├── 1_app.js               ← function cơ bản, arguments
│   └── 2_Cac-loai-function.js ← declaration, expression, anonymous, method
└── 03_shallow-deep-clone/
    ├── README.md
    └── app.js                 ← {...obj}, Object.assign, structuredClone
```

## ✅ Điểm mạnh — Tại sao nên hiểu object & prototype

Mục này trả lời câu hỏi "học mảng kiến thức này để làm gì": 7 lý do, từ tiết kiệm bộ nhớ cho tới đọc hiểu class.

| # | Điểm mạnh | Lý do |
|---|-----------|-------|
| 1 | **Object là "đơn vị dữ liệu" linh hoạt** | Thêm/xóa/key thuộc tính bất cứ lúc nào — không cần schema cứng |
| 2 | **Prototype tái sử dụng phương thức** | Gắn method trên prototype dùng chung hàng nghìn instance, tiết kiệm bộ nhớ |
| 3 | **Constructor function nền tảng** | Hiểu để đọc code cũ và hiểu class ES6 thực chất là gì |
| 4 | **Clone đúng cách bảo vệ dữ liệu** | `structuredClone`, lodash — tránh bug "sửa copy làm đổi gốc" |
| 5 | **Hàm cũng là object** | Function có `name`, `length`, `arguments`, có thể thêm property |
| 6 | **Prototype chain cho inheritance** | Kế thừa không cần class — `Object.create(proto)` là đủ |
| 7 | **Nền tảng cho toàn bộ JS ecosystem** | Class, module, prototype — tất cả đều build trên object model |

> **Cách đọc bảng này:** dòng 1–2 là lý do "ngay và luôn", dòng 3–6 là "nâng trình", dòng 7 là động lực dài hạn — có thể đọc từ dưới lên nếu bạn muốn biết học cái này để làm gì trước đã.

> **Tóm gọn 1 câu:** Hiểu object & prototype là hiểu "gốc rễ" của JS — mọi tính năng lớn sau này đều mọc lên từ đây.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản ghi sự cố": 7 bẫy mà gần như ai học JS cũng từng vấp, đặc biệt là nhóm liên quan tới copy và prototype.

| # | Bẫy | Ví dụ | Cách tránh |
|---|-----|-------|-----------|
| 1 | **`person2 = person1` không phải clone** | Chỉ tăng tham chiếu — ai sửa ai cũng thấy | Dùng `{...obj}` hoặc `structuredClone()` |
| 2 | **Shallow copy không tách lớp lồng nhau** | `{...person1}` — `person1.networks` vẫn shared | Dùng `structuredClone()` cho deep copy |
| 3 | **`JSON.parse(JSON.stringify(obj))` mất giá trị** | `undefined`, `function`, `Date`, `NaN` bị biến đổi | Dùng `structuredClone()` thay thế |
| 4 | **Sửa `Object.prototype` ảnh hưởng mọi object** | `Object.prototype.evil = true` — mọi object đều có `evil` | NEVER modify built-in prototypes globally |
| 5 | **`typeof null === "object"`** | `typeof null` trả "object" — bug lịch sử | Dùng `value === null` kiểm tra |
| 6 | **`for...in` lặp qua prototype chain** | `for (const key in obj)` include prototype properties | Dùng `Object.keys()` hoặc `hasOwnProperty` check |
| 7 | **Constructor thiếu `new`** | `User("Sơn")` (không `new`) → `this` leak ra window | Luôn dùng `new` hoặc class ES6 |

> **Cách đọc bảng này:** các bẫy 1–3 liên quan tới copy (đọc ngay nếu bạn đang clone object), bẫy 4–6 liên quan tới prototype, bẫy 7 liên quan tới constructor — đọc theo cụm để nhớ theo chủ đề.

> **Tóm gọn 1 câu:** Nhớ 3 từ "tham chiếu": gán object là tham chiếu, `for...in` đi cả theo tham chiếu, và prototype bị sửa là ảnh hưởng mọi tham chiếu.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này chuyển lý thuyết thành 7 "kèo" thực chiến — mỗi dòng là một tình huống bạn chắc chắn gặp trong dự án thật.

1. **Lưu dữ liệu có cấu trúc** (user, product, cart) → object literal `{ name, price, quantity }`.
2. **Chia sẻ phương thức dùng chung** → gắn vào `prototype` thay vì lặp trong từng instance.
3. **Tạo nhiều đối tượng cùng "khuôn"** → constructor function hoặc class ES6.
4. **Cần bản sao độc lập để sửa không phá dữ liệu gốc** → deep clone `structuredClone(obj)`.
5. **Function là object** — dùng `fn.name`, `fn.length` khi debug, write higher-order functions.
6. **Prototype chain cho OOP** — hiểu cách `instanceof` hoạt động, debug `super` call.
7. **Dynamic key access** — `obj[dynamicKey]`, `obj[symbolKey]` — computed property.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

4 ví dụ dưới đây là "trạm dừng chân" của nhóm: mỗi cái minh họa đúng một bài con phía trên.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Object literal cơ bản | Tạo object bằng `{}` và thao tác property cơ bản | [📄 `01-...ban.js`](examples/01-vi-du-1-object-literal-co-ban.js) |
| 2 | Prototype — chia sẻ phương thức | Gắn method trên prototype để nhiều instance dùng chung | [📄 `02-...thuc.js`](examples/02-vi-du-2-prototype-chia-se-phuong-thuc.js) |
| 3 | Kế thừa qua prototype chain | Object kế thừa thuộc tính/method qua chuỗi prototype | [📄 `03-...chain.js`](examples/03-vi-du-3-ke-thua-qua-prototype-chain.js) |
| 4 | Deep clone — structuredClone | Copy object sâu độc lập bằng `structuredClone()` | [📄 `04-...clone.js`](examples/04-vi-du-4-deep-clone-structuredclone.js) |

## 🔬 So sánh với alternatives

Mục này đặt 5 cách "tạo object có hành vi" cạnh nhau — từ literal cho tới factory function — để bạn biết đường nào chọn cho dự án của mình.

| Phương án | Ưu điểm | Nhược điểm | Phù hợp khi |
|-----------|---------|------------|-------------|
| **Object literal `{}`** | Nhanh, đơn giản, readable | Prototype = Object.prototype, không reuse pattern | Data grouping, config |
| **`Object.create(proto)`** | Explicit prototype, lightweight | Verbose hơn class | Prototype-based inheritance |
| **Constructor function** | Shared prototype methods, `new` pattern | `new` dễ quên, `this` confusing | Legacy code, understanding ES6 class |
| **ES6 `class`** | Clean syntax, `extends`, `super` | Still prototype-based underneath | Modern OOP, team familiarity |
| **Factory function** | No `new` needed, flexible return | No `instanceof`, prototype chain flat | Functional programming, avoiding `this` |

> **Cách đọc bảng này:** 5 phương án xếp từ "thủ công nhất" đến "hiện đại nhất" — đọc cột Phù hợp khi trước, cột ưu/nhược chỉ dùng để phá thế cân bằng khi 2 phương án đều hợp lý.

> **Tóm gọn 1 câu:** Literal cho dữ liệu một lần, class cho OOP hiện đại, factory cho code tránh `this` — chọn cách tạo object cũng là chọn phong cách lập trình.

## 📊 Performance & Best Practices

Mục này gom 6 quy ước "tay nghề cao" khi làm việc với object và prototype — đọc một lần là có thể áp dụng ngay.

- **Đặt method trên prototype** thay vì trong constructor — mỗi instance chỉ trỏ đến một function object, tiết kiệm bộ nhớ.
- **Dùng `structuredClone()`** thay `JSON.parse/stringify` cho deep copy — giữ Date, Map, Set, NaN.
- **Tránh sửa built-in prototype** — `Object.prototype`, `Array.prototype` là global, modify ảnh hưởng toàn app.
- **Dùng `Object.keys()`** thay `for...in` — chỉ trả về own enumerable properties, không include prototype chain.
- **`Object.hasOwn(obj, key)`** (ES2022) thay `hasOwnProperty.call()` — cleaner syntax.
- **Class ES6 vẫn là prototype** — hiểu prototype giúp debug `this` binding, `super`, `instanceof`.

## 🔗 Liên kết chéo

- Xem thêm: `02_data-types/02_objects-and-prototype/01_object-basics/` — object literal, constructor, prototype
- Xem thêm: `02_data-types/02_objects-and-prototype/02_functions-as-objects/` — hàm là object, arguments
- Xem thêm: `02_data-types/02_objects-and-prototype/03_shallow-deep-clone/` — clone strategies
- Xem thêm: `14_classes/` — ES6 class syntax, extends, super
- Xem thêm: `10_this-keyword/` — `this` binding trong method và prototype
- Tài liệu: [MDN — Working with objects](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_Objects), [javascript.info/prototype](https://javascript.info/prototype)
