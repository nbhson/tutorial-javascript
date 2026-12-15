# Shallow vs Deep Clone (Copy nông vs Copy sâu) — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Khi "copy" một object/array, JavaScript chỉ gán **tham chiếu** nếu bạn viết `const person2 = person1`. Muốn thật sự có một bản sao độc lập, bạn cần **clone**. Hãy hình dung: gán bình thường là **đưa chìa khóa của cùng một căn nhà** cho người khác, còn clone là **xây một căn nhà mới**. Có hai mức "xây": **shallow copy** (chỉ copy tầng đầu — nhà mới nhưng đồ đạc tầng dưới vẫn "mượn tạm" nhà cũ) và **deep copy** (xây nguyên cả cụm, không mượn gì).

### Tại sao cần clone?

Mục này trả lời câu hỏi "gán rồi, sao phải clone?": vì object/array là **reference type** — khi gán hoặc truyền vào hàm, ta chỉ copy **địa chỉ bộ nhớ** trỏ đến object trên heap, như chép lại địa chỉ nhà chứ không xây thêm nhà. Nếu không clone, sửa đổi trên "bản sao" sẽ ảnh hưởng trực tiếp đến object gốc. Đây là nguyên nhân phổ biến nhất của bug "sửa dữ liệu này làm đổi luôn dữ liệu kia" trong state management, form editing, và data transformation.

### 1. Shallow copy (copy nông) — chỉ copy tầng đầu tiên

Mọi object/mảng lồng nhau **vẫn chia sẻ tham chiếu** với bản gốc:

> 📄 **Code ví dụ:** [`examples/01-1-shallow-copy-copy-nong-chi-copy-tang.js`](examples/01-1-shallow-copy-copy-nong-chi-copy-tang.js)

> **Lưu ý `Object.assign`**: đối số **đầu tiên** là object đích — nếu bạn ghi `Object.assign(person1, {...})` thì chính `person1` bị sửa. **Luôn đặt object đích rỗng `{}`** làm tham số đầu.

### 2. Deep copy (copy sâu) — tạo bản sao hoàn toàn độc lập

Mọi tầng đều được nhân bản — sửa bản copy không ảnh hưởng gốc:

> 📄 **Code ví dụ:** [`examples/02-2-deep-copy-copy-sau-tao-ban-sao.js`](examples/02-2-deep-copy-copy-sau-tao-ban-sao.js)

### 3. `structuredClone()` — giải pháp hiện đại (ES2022)

> 📄 **Code ví dụ:** [`examples/03-3-structuredclone-giai-phap-hien-ai-es2022.js`](examples/03-3-structuredclone-giai-phap-hien-ai-es2022.js)

> `structuredClone()` hỗ trợ: **Array, Object, Date, RegExp, Map, Set, ArrayBuffer, TypedArray, Blob, File, ImageData**. Không hỗ trợ: **function, Symbol, WeakMap, DOM nodes** (sẽ throw DataCloneError).

### Tóm tắt các cách copy

Mục này gom 6 cách "copy" phổ biến vào một bảng để đối chiếu nhanh — chỉ định nào giữ được Date/NaN và Function thì mới đáng tin cho dữ liệu phức tạp.

| Cách | Loại | Deep? | Giữ Date/NaN? | Giữ Function? | Syntax |
|------|------|-------|---------------|---------------|--------|
| `person2 = person1` | Reference | ❌ | — | — | ❌ Không phải clone |
| `{...obj}` | Shallow | ❌ | ✅ | ✅ | ES6 |
| `Object.assign({}, obj)` | Shallow | ❌ | ✅ | ✅ | ES6 |
| `JSON.parse(JSON.stringify(obj))` | Deep | ✅ | ❌ | ❌ | ES5 |
| `structuredClone(obj)` | Deep | ✅ | ✅ | ❌ | ES2022 |
| `lodash.cloneDeep(obj)` | Deep | ✅ | ✅ | ❌ | Library |

> **Cách đọc bảng này:** đọc theo cột từ trái sang phải như "kiểm tra hàng rào": cột Deep? cho biết có tách hết tầng lồng không, 2 cột giữa là những giá trị đặc biệt có sống sót qua phép copy không. Dòng `structuredClone` là đáp án "an toàn chung" hiện nay.

> **Tóm gọn 1 câu:** Gán là đưa chìa khóa, shallow copy là xây tầng 1, deep copy là xây cả tòa — `structuredClone` là công nhân xây tòa trọn gói hiện đại nhất.

## 📐 Cấu trúc nhóm

```
02_data-types/02_objects-and-prototype/03_shallow-deep-clone/
├── README.md         ← bài này
└── app.js            ← demo shallow, JSON deep, structuredClone
    └── index.html
```

## ✅ Điểm mạnh — Tại sao nên hiểu clone

Mục này giải thích vì sao kiến thức clone xứng đáng mất 30 phút học — lợi ích nằm chủ yếu ở việc "tránh được bug không nhìn thấy".

| # | Điểm mạnh | Lý do |
|---|-----------|-------|
| 1 | **Hiểu shallow/deep** | Biết được "bản sao đó có tách khỏi gốc hay không" — tránh bug mutation |
| 2 | **`structuredClone` an toàn** | Deep copy chính xác với Date, NaN, Map/Set — không mất data |
| 3 | **Shallow copy nhanh** | Đủ dùng cho object "một tầng" (config, props) — performance tốt |
| 4 | **React/Redux pattern** | Immutable state update: `{...state, key: newVal}` — bắt buộc shallow copy |
| 5 | **Tránh mutation bugs** | Clone trước khi pass vào third-party function, không lo "bị sửa" |
| 6 | **Form state snapshot** | Lưu "before" state để compare/cancel edit — cần deep copy |

> **Cách đọc bảng này:** dòng nào nhắc tới React/Redux thì đọc kỹ nếu bạn làm frontend; dòng còn lại là nền chung cho mọi dự án JS.

> **Tóm gọn 1 câu:** Hiểu clone = biết bản sao của mình "chạy ly khỏi gốc" đến đâu — và không bao giờ bị bug "sửa bản copy, mất dữ liệu gốc" đánh lén.

## ⚠️ Bẫy thường gặp & Hạn chế

7 bẫy dưới đây đều xoay quanh một chủ đề: "bản sao của bạn thực ra có độc lập không?". Bẫy số 1 và số 3 là hai kẻ phạm tội nhiều nhất.

| # | Bẫy | Ví dụ | Cách tránh |
|---|-----|-------|-----------|
| 1 | **`const b = a` không phải clone** | Chỉ thêm một "biệt danh" trỏ cùng vùng nhớ | Dùng spread hoặc structuredClone |
| 2 | **Shallow copy không tách nested** | `person1.networks` vẫn shared | Dùng `structuredClone` cho nested |
| 3 | **JSON clone phá giá trị đặc biệt** | `NaN → null`, `Date → string`, `function → mất` | Dùng `structuredClone` thay thế |
| 4 | **`structuredClone` throw on function/DOM** | `structuredClone({ fn: () => {} })` → DataCloneError | Xử lý function/DOM separately trước clone |
| 5 | **Circular reference** | `obj.self = obj; JSON.stringify(obj)` → TypeError | `structuredClone` xử lý được circular refs |
| 6 | **Performance cost deep clone** | Large nested object → slow | Chỉ deep clone khi cần; shallow cho flat data |
| 7 | **Map/Set key by reference** | Shallow copy `new Map(oldMap)` — keys vẫn shared | Deep clone Map entries manually if needed |

> **Cách đọc bảng này:** cột Bẫy + Ví dụ cho thấy "tai nạn", cột Cách tránh là hướng xử lý — nếu đang dùng JSON clone, đọc ngay dòng 3 và 5.

> **Tóm gọn 1 câu:** Bẫy lớn nhất của clone là tin nhầm "biệt danh" thành "bản sao" — kiểm tra bằng một câu hỏi: sửa bản copy, cái gốc có thay đổi không?

## 💡 Khi nào dùng — Tình huống thực tế

Mục này liệt kê 7 bối cảnh thật mà clone xuất hiện hằng ngày trong dự án — từ form cho tới Redux.

1. **Sửa dữ liệu form mà không muốn động đến giá trị gốc** → deep copy `structuredClone(formData)`.
2. **React state update** → `{...state, updatedKey}` — immutable shallow update.
3. **Lưu "snapshot" cấu hình trước khi thay đổi** → `const backup = structuredClone(config)`.
4. **Pass object vào third-party function** → clone trước để không bị unexpected mutation.
5. **Unit test fixtures** → deep copy test data để mỗi test case độc lập.
6. **Redux action payload** → immutable update: `[{...item, status: 'done'}]`.
7. **Object đơn tầng** → `{...obj}` nhanh và đủ; nested hoặc chứa Date/NaN → `structuredClone`.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

6 ví dụ dưới đây chạy theo đúng trình tự "lỗi → nhận ra → sửa": đầu tiên là demo sai lầm, sau đó là các giải pháp từng bước.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Reference assignment — NOT cloning | Gán `b = a` chỉ tạo alias cùng vùng nhớ, không phải clone | [📄 `04-...ning.js`](examples/04-vi-du-1-reference-assignment-not-cloning.js) |
| 2 | Shallow copy — nested objects still shared | `{...obj}` copy tầng đầu, nested objects vẫn shared với gốc | [📄 `05-...till.js`](examples/05-vi-du-2-shallow-copy-nested-objects-still.js) |
| 3 | JSON deep copy — simple but with pitfalls | `JSON.parse/stringify` deep copy đơn giản nhưng mất Date/NaN/function | [📄 `06-...but.js`](examples/06-vi-du-3-json-deep-copy-simple-but.js) |
| 4 | `structuredClone` — the modern solution | Giải pháp hiện đại ES2022, deep copy chính xác Date/NaN/Map/Set | [📄 `07-...tion.js`](examples/07-vi-du-4-structuredclone-the-modern-solution.js) |
| 5 | Lodash cloneDeep — library approach | Cách tiếp cận bằng library, xử lý edge cases phức tạp | [📄 `08-...ach.js`](examples/08-vi-du-5-lodash-clonedeep-library-approach.js) |
| 6 | Performance comparison — khi nào dùng cách nào | So sánh hiệu năng từng cách copy và khi nào nên dùng | [📄 `09-...dung.js`](examples/09-vi-du-6-performance-comparison-khi-nao-dung.js) |

## 🔬 So sánh với alternatives

Mục này đặt 5 "ứng viên copy" cạnh nhau để chọn đúng người cho từng hạng mục công việc — từ React state cho tới dữ liệu lồng sâu.

| Phương án | Ưu điểm | Nhược điểm | Phù hợp khi |
|-----------|---------|------------|-------------|
| **Shallow `{...obj}`** | Nhanh nhất, simple syntax | Nested shared, not truly independent | Flat config objects, React state |
| **`Object.assign({}, obj)`** | Shallow copy, ES6, merge support | Same as spread | Merge multiple objects |
| **`JSON.parse/stringify`** | Deep copy, ubiquitous | Date→string, NaN→null, function lost | Simple data, no special types |
| **`structuredClone()`** | Deep, preserves Date/NaN/Map/Set | No functions/DOM, needs modern browser | Modern apps, complex nested data |
| **Lodash `cloneDeep`** | Most robust, handles functions | Extra dependency | Legacy projects, complex objects |

> **Cách đọc bảng này:** dùng cột "Phù hợp khi" làm cột ra quyết định — 2 cột giữa chỉ là chi tiết để bạn lý giải vì sao.

> **Tóm gọn 1 câu:** Chọn copy theo độ "phức tạp dữ liệu": phẳng thì spread, lồng sâu thì `structuredClone`, dự án cũ thì lodash.

## 📊 Performance & Best Practices

Mục này là "kịch bản chọn nhanh" theo từng loại dữ liệu — nên bookmark để tra khi gặp case thật.

- **Object phẳng (1 tầng)** → `{...obj}` hoặc `Object.assign({}, obj)` — fastest, simplest.
- **Nested object chứa Date/NaN/Map/Set** → `structuredClone()` — accurate deep copy.
- **JSON-safe data only** → `JSON.parse(JSON.stringify(obj))` — simple deep copy fallback.
- **Project có lodash** → `_.cloneDeep(obj)` — most robust, handles edge cases.
- **React state** → always immutable: `{...state, updatedKey}` or spread copy before modify.
- **Large deeply nested** → consider **structural sharing** (Immer.js) instead of full deep clone.
- **Avoid circular refs** in plain data — `structuredClone` handles them but indicates design issue.
- **Performance profiling** → clone in hot loops = expensive; cache and reuse where possible.

## 🔗 Liên kết chéo

- Xem thêm: `02_data-types/02_objects-and-prototype/01_object-basics/` — object literal, constructor
- Xem thêm: `02_data-types/01_primitive-types/03_value-vs-reference/` — value vs reference foundation
- Xem thêm: `03_data-structures/01_arrays/` — array copy: `[...arr]` vs `structuredClone`
- Xem thêm: `20_modern-javascript/02_destructuring-spread-rest/` — spread syntax chi tiết
- Tài liệu: [MDN — structuredClone](https://developer.mozilla.org/en-US/docs/Web/API/structuredClone), [MDN — Object.assign](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/assign)
