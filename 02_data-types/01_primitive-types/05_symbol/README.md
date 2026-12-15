# Symbol — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu Symbol — kiểu dữ liệu "hàng độc" của JS: mỗi giá trị là duy nhất, không bao giờ đụng hàng. Đọc để hiểu vì sao nó được sinh ra và dùng vào việc gì.

**Symbol** là kiểu primitive **duy nhất (unique)** và **bất biến (immutable)**. Mỗi lần gọi `Symbol("mô tả")` ta nhận một instance mới **không bao giờ trùng** với Symbol khác — ngay cả khi cùng mô tả. Hãy hình dung như vé số: hai tấm in cùng dãy số mô tả cũng vẫn là hai tấm vé khác nhau, mỗi vé chỉ có một chủ.

> 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

**Mô tả (description)** chỉ dùng để debug — không ảnh hưởng giá trị:

> 📄 **Code ví dụ:** [`examples/02-khai-niem-cot-loi.js`](examples/02-khai-niem-cot-loi.js)

### Công dụng chính: làm key ẩn (hidden key) cho object

Mục con này trình bày "công việc chính" của Symbol: làm khóa ẩn trên object — đọc để hiểu cách tạo "sổ tiết kiệm bí mật" trong object mà vòng lặp thường không nhìn thấy.

Khác với string key, **Symbol key không xuất hiện** trong `Object.keys()`, `for...in`, hay `JSON.stringify()` — rất hợp để làm "private field" trước khi ES2022 có `#private`:

> 📄 **Code ví dụ:** [`examples/03-cong-dung-chinh-lam-key-an-hidden-key.js`](examples/03-cong-dung-chinh-lam-key-an-hidden-key.js)

> Muốn "liệt kê" các Symbol key thì dùng `Object.getOwnPropertySymbols(obj)`.

### Well-known Symbols (built-in symbols)

Mục con này giới thiệu bộ "ổ cắm chuẩn" do ngôn ngữ quy ước sẵn — gắn Symbol nào là object "cắm vào" được hành vi tương ứng.

JavaScript quy ước một loạt `Symbol.xxx` để móc vào hành vi nội bộ của object. Hai ví dụ kinh điển:

**`Symbol.iterator`** — đánh dấu object "iterate được" (dùng trong `for...of`, spread):

> 📄 **Code ví dụ:** [`examples/04-well-known-symbols-built-in-symbols.js`](examples/04-well-known-symbols-built-in-symbols.js)

**`Symbol.toStringTag`** — tùy biến kết quả `Object.prototype.toString`:

> 📄 **Code ví dụ:** [`examples/05-well-known-symbols-built-in-symbols.js`](examples/05-well-known-symbols-built-in-symbols.js)

**Các well-known symbol phổ biến:**

| Symbol | Mục đích |
|--------|----------|
| `Symbol.iterator` | Định nghĩa default iterator cho `for...of` |
| `Symbol.asyncIterator` | Định nghĩa async iterator cho `for await...of` |
| `Symbol.toStringTag` | Tùy biến `Object.prototype.toString.call(obj)` |
| `Symbol.toPrimitive` | Tùy biến chuyển object về primitive (`[Symbol.toPrimitive](hint)`) |
| `Symbol.hasInstance` | Tùy biến `instanceof` check |
| `Symbol.match`, `Symbol.replace`, `Symbol.search`, `Symbol.split` | RegExp method overrides |

> **Cách đọc bảng này:** mỗi dòng là một "ổ cắm" chuẩn; quan trọng nhất là dòng đầu `Symbol.iterator` — gắn nó vào object là `for...of` và spread tự hoạt động. Không cần nhớ hết, biết có và tra khi cần.

> **Tóm gọn 1 câu:** Symbol là "vé số không trùng" — dùng làm khóa ẩn cho object hay "ổ cắm chuẩn" để tùy biến hành vi ngôn ngữ, mà không sợ ai ghi đè nhầm.

## 📐 Cấu trúc nhóm

Mục này cho biết nhóm bài gồm những file nào — lướt qua để có bản đồ trước khi đọc tiếp.

```
02_data-types/01_primitive-types/05_symbol/
├── README.md         ← bài này
└── app.js            ← demo symbol usage
    └── index.html
```

## ✅ Điểm mạnh — Tại sao nên dùng symbol

Mục này nêu lợi thế của Symbol — đọc để biết nó giải quyết vấn đề gì mà string key không làm được.

| # | Điểm mạnh | Lý do |
|---|-----------|-------|
| 1 | **Bảo đảm duy nhất** | Không bao giờ trùng khóa — tránh ghi đè ngẫu nhiên từ bên ngoài |
| 2 | **Ẩn với vòng lặp/Object.keys** | Thêm metadata mà không "vấy bẩn" dữ liệu enumerable |
| 3 | **Truy cập cần đúng biến symbol** | Tự nhiên thành "private" — code khác không biết key tồn tại |
| 4 | **Well-known Symbols tùy biến hành vi** | `Symbol.iterator`, `Symbol.toStringTag` — override built-in behavior |
| 5 | **Là primitive — nhẹ** | Memory footprint nhỏ, được nhiều thư viện (React key cache, redux) sử dụng |
| 6 | **Mixin pattern an toàn** | Ghép nhiều prototype không sợ name collision |

> **Cách đọc bảng này:** mỗi dòng là một lợi thế; dòng 1–3 là bộ ba "unique + ẩn + cần đúng chìa" — cột "Lý do" giải thích cơ chế đằng sau từng lợi thế.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là bản đồ mìn của Symbol — bẫy 1 ("không phải private thật") là hiểu lầm phổ biến nhất: symbol key ẩn nhưng không phải khóa kín.

| # | Bẫy | Ví dụ | Cách tránh |
|---|-----|-------|-----------|
| 1 | **Symbol không phải private hard** | `Object.getOwnPropertySymbols(obj)` vẫn liệt kê được | ES2022 dùng `#privateField` cho private thật sự |
| 2 | **`JSON.stringify` bỏ qua Symbol keys** | `JSON.stringify({[Symbol("x")]:1})` → `"{}"` | Không dùng symbol cho dữ liệu cần serialize |
| 3 | **`Symbol.for()` tạo global registry** | `Symbol.for("x") === Symbol.for("x")` → true (shared) | Dùng `Symbol()` local nếu không muốn shared |
| 4 | **Không dùng được `new Symbol()`** | `new Symbol()` → TypeError | Luôn dùng `Symbol()` function call |
| 5 | **Symbol key không enumerable** | `for...in` bỏ qua symbol keys | Hiểu rõ enumerable vs non-enumerable |

> **Cách đọc bảng này:** bảng có 4 cột — "Bẫy" nêu vấn đề, "Ví dụ" là hiện trường, "Cách tránh" là đơn thuốc; bẫy 1 và 2 xoay quanh "ẩn nhưng không phải biến mất".

> **Tóm gọn 1 câu:** Symbol key là "ngăn kéo giấu" chứ không phải "cái két sắt" — người tinh ý vẫn tìm ra được, nên private thật sự thì dùng `#privateField`.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này gom các tình huống Symbol phát huy tác dụng — đọc để biết nó "đúng việc" ở đâu.

1. **Thêm tính năng "private"/metadata cho object** truyền qua API — tránh đụng độ tên key với code khác.
2. **Tạo "enum" kiểu che giấu**: `const Status = { DONE: Symbol("done"), FAIL: Symbol("fail") }` — chỉ đúng giá trị của nó.
3. **Custom iterator**: gắn `[Symbol.iterator]` cho object học tự chạy được trong `for...of`.
4. **Cache key bảo mật**: tránh ghi đè từ bên ngoài bằng symbol key thay string key.
5. **Plugin/mixin pattern**: thêm method vào prototype mà không sợ collision với existing methods.
6. **Internal framework state**: lưu internal data trên DOM element mà không làm bẩn (polluting) public API.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là phòng tập 6 ví dụ: từ uniqueness đến Symbol.toStringTag — làm tuần tự để thấy Symbol "sống" trong code thật.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Symbol uniqueness — foundational concept | Mỗi lần gọi `Symbol()` trả về một instance duy nhất, không bao giờ trùng | [📄 `06-...cept.js`](examples/06-vi-du-1-symbol-uniqueness-foundational-concept.js) |
| 2 | Symbol làm hidden key trong object | Dùng symbol key làm "private field" không hiện trong `Object.keys()` | [📄 `07-...rong.js`](examples/07-vi-du-2-symbol-lam-hidden-key-trong.js) |
| 3 | Well-known Symbol — Symbol.iterator | Gắn `Symbol.iterator` để object chạy được trong `for...of` | [📄 `08-...tor.js`](examples/08-vi-du-3-well-known-symbol-symbol-iterator.js) |
| 4 | Custom iterator với Symbol.iterator | Tự viết iterator cho object của mình theo iterator protocol | [📄 `09-...tor.js`](examples/09-vi-du-4-custom-iterator-voi-symbol-iterator.js) |
| 5 | Symbol.for — global symbol registry | `Symbol.for()` chia sẻ symbol qua global registry theo string key | [📄 `10-...try.js`](examples/10-vi-du-5-symbol-for-global-symbol-registry.js) |
| 6 | Symbol.toStringTag — customize object inspection | Tùy biến kết quả `Object.prototype.toString` qua `Symbol.toStringTag` | [📄 `11-...ion.js`](examples/11-vi-du-6-symbol-tostringtag-customize-object-inspection.js) |

## 🔬 So sánh với alternatives

Mục này đặt Symbol cạnh các cách giấu dữ liệu khác — đọc để chọn đúng "mức độ ẩn" cho nhu cầu của mình.

| Phương án | Ưu điểm | Nhược điểm | Phù hợp khi |
|-----------|---------|------------|-------------|
| **Symbol key** | Unique, hidden from enumeration | Không phải truly private (getOwnPropertySymbols) | Metadata, internal state, enum |
| **String key** | Visible, enumerable, JSON serializable | Dễ collision với key người dùng | Public API, data storage |
| **ES2022 `#privateField`** | Thật sự private, enforced by engine | Class syntax only, không áp dụng cho plain object | Class-based OOP |
| **WeakMap key** | Private data attached to object, GC-safe | Chỉ object key, không iterate được | Cache/metadata per object instance |
| **Closure private** | Truly private, no external access | Memory overhead per instance | Functional programming pattern |

> **Cách đọc bảng này:** xếp từ "ẩn nhẹ" đến "private thật sự"; cột "Phù hợp khi" là lời khuyên tóm tắt — đọc nó trước, quy tắc nhanh: metadata → Symbol, private thật → `#privateField` hoặc closure.

## 📊 Performance & Best Practices

Mục này gom thói quen tốt khi dùng Symbol — đọc để biết khi nào dùng, khi nào tránh.

- **Dùng `Symbol()` cho unique keys** — mỗi lần gọi tạo symbol mới, tránh collision.
- **Dùng `Symbol.for()` cho shared symbols** — global registry, cùng string = cùng symbol instance.
- **Dùng Symbol cho metadata/enum** — tránh name collision, không enumerable trong JSON.
- **Tránh Symbol cho dữ liệu cần serialize** — `JSON.stringify` bỏ qua symbol keys.
- **Implement `Symbol.iterator`** cho custom iterable objects — `for...of` và spread sẽ tự work.
- **Combine với `Object.getOwnPropertySymbols`** — debug/list symbol keys khi cần.
- **ES2022 `#privateField`** thay thế Symbol cho private class fields — cleaner syntax.

> **Tóm gọn 1 câu:** `Symbol()` cho khóa duy nhất cục bộ, `Symbol.for()` cho khóa chia sẻ toàn cục, tránh Symbol cho dữ liệu cần JSON — ba hướng dùng chuẩn của Symbol.

## 🔗 Liên kết chéo

Mục này chỉ đường sang các bài liên quan — đọc khi muốn đào sâu object keys, Map/Set, hay private fields.

- Xem thêm: `02_data-types/01_primitive-types/` — overview 7 primitive types
- Xem thêm: `02_data-types/02_objects-and-prototype/01_object-basics/` — object key types
- Xem thêm: `03_data-structures/02_keyed-collections/` — Map/Set dùng symbol keys
- Xem thêm: `15_iterators-and-generators/02_iterators/` — iterator protocol chi tiết
- Xem thêm: `14_classes/04_static-private/` — ES2022 private class fields `#`
- Tài liệu: [MDN — Symbol](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol), [javascript.info/symbol](https://javascript.info/symbol)
