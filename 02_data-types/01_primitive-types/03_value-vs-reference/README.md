# Value Types và Reference Types — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này giải thích "hai thế giới" của bộ nhớ JS: tham trị (copy bản sao) và tham chiếu (chia sẻ địa chỉ). Đọc để hiểu vì sao object "dính" nhau còn số thì không — đây là nền tảng quan trọng nhất của chủ đề data types.

JavaScript chia thành hai nhóm theo **cách lưu và gán giá trị** trong bộ nhớ. Hãy hình dung: tham trị như **photocopy tài liệu** — ai cũng có bản riêng, người này tô đậm không ảnh hưởng người kia; tham chiếu như **link Google Docs chung** — mọi ai giữ link đều viết lên cùng một tài liệu, người này sửa là người kia thấy ngay. Hiểu sự khác biệt này là **nền tảng quan trọng nhất** để tránh vô số bug về state, clone, và mutation.

### 1. Value Type (kiểu tham trị) — Primitive

Mục con này mô tả nhóm "photocopy": primitive — đọc để hiểu vì sao primitive luôn an toàn khi chia sẻ.

Mỗi lần gán hoặc truyền vào hàm, giá trị được **sao chép vào ô nhớ mới hoàn toàn**. Biến `b = a` tạo bản sao độc lập — thay đổi `a` sau đó không ảnh hưởng `b`.

> 📄 **Code ví dụ:** [`examples/01-1-value-type-kieu-tham-tri-primitive.js`](examples/01-1-value-type-kieu-tham-tri-primitive.js)

- Tất cả primitive đều là value type: `string`, `number`, `boolean`, `bigint`, `symbol`, `undefined`, `null`.
-primitive được lưu trên **stack memory** — truy cập nhanh, giải phóng ngay khi ra khỏi scope.

### 2. Reference Type (kiểu tham chiếu) — Object, Array, Function

Mục con này mô tả nhóm "link Google Docs": object, array, function — đọc để hiểu vì sao chúng "dính" nhau khi gán.

Biến chỉ lưu **tham chiếu (địa chỉ bộ nhớ)** trỏ đến object trong **heap**. Khi `b = a`, cả hai biến trỏ cùng một object — sửa `a` sẽ thấy kết quả ở `b`.

> 📄 **Code ví dụ:** [`examples/02-2-reference-type-kieu-tham-chieu-object-array.js`](examples/02-2-reference-type-kieu-tham-chieu-object-array.js)

- Object, array, function được lưu trên **heap memory** — shared reference, GC quản lý.
- `const` với object **chỉ khóa tham chiếu**, không khóa nội dung — vẫn sửa được thuộc tính!

> 📄 **Code ví dụ:** [`examples/03-2-reference-type-kieu-tham-chieu-object-array.js`](examples/03-2-reference-type-kieu-tham-chieu-object-array.js)

### Truyền vào hàm — value copy vs reference copy

Mục con này trả lời câu hỏi "hàm có làm hỏng dữ liệu của tôi không?" — đọc để biết khi nào hàm chỉ nhận bản sao, khi nào cầm link gốc.

> 📄 **Code ví dụ:** [`examples/04-truyen-vao-ham-value-copy-vs-reference-copy.js`](examples/04-truyen-vao-ham-value-copy-vs-reference-copy.js)

### `const` với object — hiểu đúng bản chất

Mục con này quay lại chủ đề const nhưng "tỏa sáng" ở đây: const khóa cái link chứ không khóa tài liệu.

> 📄 **Code ví dụ:** [`examples/05-const-voi-object-hieu-ung-ban-chat.js`](examples/05-const-voi-object-hieu-ung-ban-chat.js)

> **Tóm gọn 1 câu:** Primitive là photocopy (mỗi biến một bản riêng), object là link Google Docs (mọi biến viết chung một tài liệu) — hiểu điều này là hiểu nửa cuộc đời bug JS.

## 📐 Cấu trúc nhóm

Mục này cho biết nhóm bài gồm những file nào — lướt qua để có bản đồ trước khi đọc tiếp.

```
02_data-types/01_primitive-types/03_value-vs-reference/
├── README.md         ← bài này
└── app.js            ← demo value vs reference
    └── index.html
```

## ✅ Điểm mạnh — Tại sao hiểu value vs reference quan trọng

| # | Điểm mạnh | Lý do |
|---|-----------|-------|
| 1 | **Primitive an toàn khi truyền vào hàm** | Không lo bị thay đổi ngoài ý muốn — pure function dễ reasoning |
| 2 | **Object/shared data dùng tham chiếu** | Tiết kiệm bộ nhớ, thay đổi đồng bộ giữa các biến |
| 3 | **Hiểu `const` đúng nghĩa** | `const` khóa tham chiếu, không khóa nội dung — tránh hiểu lầm |
| 4 | **Biết khi nào cần deep copy** | `structuredClone`, `JSON.parse/stringify`, hoặc library |
| 5 | **Debug state bug dễ hơn** | Nhận ra nguyên nhân "sửa copy làm đổi gốc" |
| 6 | **React/Redux state management** | Immutable pattern dựa trên hiểu value vs reference |

> **Cách đọc bảng này:** mỗi dòng là một lợi ích; dòng 1 và 5 dùng ngay từ đầu, dòng 6 là lý do dân React bắt buộc phải nắm bài này — cột "Lý do" giải thích vì sao.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là bản đồ mìn của tham chiếu — bẫy 1 (`b = a` không copy) và bẫy 4 (shallow copy) là cặp bug "sửa copy làm đổi gốc" kinh điển nhất.

| # | Bẫy | Ví dụ | Cách tránh |
|---|-----|-------|-----------|
| 1 | **`let b = a` với object không tạo bản sao** | `a.x = 1; b.x` cũng là 1 | Dùng `{...a}` hoặc `structuredClone(a)` để copy |
| 2 | **`const` object vẫn mutate được** | `const obj = {}; obj.x = 1;` — OK | Dùng `Object.freeze(obj)` nếu cần immutable |
| 3 | **`===` so sánh object theo tham chiếu** | `{} === {}` → `false` | Dùng deep equal library hoặc `JSON.stringify` compare |
| 4 | **Shallow copy `{...obj}` chỉ copy một lớp** | Nested object vẫn shared | Dùng `structuredClone` cho deep copy |
| 5 | **`JSON.parse(JSON.stringify(obj))` mất giá trị đặc biệt** | `undefined` → bỏ qua, `Date` → string, `NaN` → `null` | Dùng `structuredClone` thay thế |
| 6 | **Array push/pop trên const array** | `const arr = []; arr.push(1);` — OK | Hiểu `const` khóa reference, không contents |

> **Cách đọc bảng này:** bảng có 4 cột — "Bẫy" nêu vấn đề, "Ví dụ" là hiện trường, "Cách tránh" là đơn thuốc; bẫy 3–5 đều xoay quanh "cách copy object đúng".

> **Tóm gọn 1 câu:** Gán object là gửi link chứ không gửi file — muốn bản độc lập thì phải copy chủ động, và copy một tầng thì tầng sâu vẫn dùng chung.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này gom các tình huống "copy hay không copy" — đọc để biết quyết định đúng trong từng trường hợp.

1. **Primitive** — lưu ID, số, chuỗi — muốn mỗi biến tự trị, thay đổi không "lây".
2. **Object** — lưu cấu trúc dữ liệu phức tạp (user, product, config) — muốn share chung.
3. **Khi cần giữ nguyên object gốc** → copy sâu (`structuredClone`, `JSON.parse/stringify`, hoặc lodash `cloneDeep`).
4. **Truyền object vào hàm** — cẩn thận accidental mutation; tạo bản sao trước khi xử lý nếu cần giữ gốc.
5. **React state update** — immutable pattern: `setState({...state, key: newValue})` thay vì mutate directly.
6. **Memoization cache** — dùng object làm cache, hiểu rằng cache shared giữa calls.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là phòng tập 6 ví dụ: từ value copy đến const với object — làm tuần tự để "nhìn thấy" hai thế giới bộ nhớ.

### Ví dụ 1: Primitive — value copy

> 📄 **Code ví dụ:** [`examples/06-vi-du-1-primitive-value-copy.js`](examples/06-vi-du-1-primitive-value-copy.js)

### Ví dụ 2: Object — reference copy

> 📄 **Code ví dụ:** [`examples/07-vi-du-2-object-reference-copy.js`](examples/07-vi-du-2-object-reference-copy.js)

### Ví dụ 3: Array — reference copy

> 📄 **Code ví dụ:** [`examples/08-vi-du-3-array-reference-copy.js`](examples/08-vi-du-3-array-reference-copy.js)

### Ví dụ 4: Shallow vs Deep copy

> 📄 **Code ví dụ:** [`examples/09-vi-du-4-shallow-vs-deep-copy.js`](examples/09-vi-du-4-shallow-vs-deep-copy.js)

### Ví dụ 5: Truyền vào hàm — value vs reference

> 📄 **Code ví dụ:** [`examples/10-vi-du-5-truyen-vao-ham-value-vs.js`](examples/10-vi-du-5-truyen-vao-ham-value-vs.js)

### Ví dụ 6: const với object — tham chiếu cố định, nội dung thay đổi

> 📄 **Code ví dụ:** [`examples/11-vi-du-6-const-voi-object-tham-chieu.js`](examples/11-vi-du-6-const-voi-object-tham-chieu.js)

## 🔬 So sánh với alternatives

Mục này so các cách copy object — đọc để chọn đúng "cấp độ sao chép" cho bài toán của mình.

| Phương án | Ưu điểm | Nhược điểm | Phù hợp khi |
|-----------|---------|------------|-------------|
| **Native shallow copy (`{...obj}`, `[...arr]`)** | Nhanh, built-in, syntax gọn | Chỉ copy tầng 1 — nested vẫn shared | Object phẳng, không có nested |
| **`structuredClone()` (ES2022)** | Deep copy chính xác, giữ Date/NaN/Map/Set | Browser cũ không support | Modern apps, complex nested data |
| **`JSON.parse(JSON.stringify(obj))`** | Deep copy đơn giản, ubiquitous | Mất function/undefined/Date→string, NaN→null | Simple data, no special types |
| **Lodash `_.cloneDeep`** | Deep copy robust, edge cases handled | Extra dependency (~7KB gzipped) | Legacy projects, complex objects |
| **Immutable libraries (Immer, Immutable.js)** | Structural sharing, performant | Learning curve, API khác biệt | Redux state management |

> **Cách đọc bảng này:** xếp từ "copy nông" đến "copy sâu"; cột "Phù hợp khi" là lời khuyên tóm tắt — đọc nó trước, quy tắc nhớ nhanh: object phẳng → spread, nested phức tạp → `structuredClone`.

## 📊 Performance & Best Practices

Mục này gom thói quen copy an toàn — đọc để không bao giờ "sửa copy làm đổi gốc" nữa.

- **Mặc định dùng shallow copy `{...obj}`** cho object phẳng — nhanh và đủ.
- **Dùng `structuredClone()`** cho nested object hoặc object chứa Date/Map/Set — chính xác nhất.
- **Tránh `JSON.parse/stringify`** cho object chứa `undefined`, `function`, `Date` — dữ liệu bị biến đổi.
- **Dùng `Object.freeze()`** cho config/constants — shallow immutable, phòng mutate ngoài ý muốn.
- **React state: immutable update pattern** — `setState({...state, key: newVal})` thay vì mutate directly.
- **Truyền bản sao vào hàm mutate** — nếu hàm cần sửa object, copy trước rồi truyền vào, return lại.
- **Kiểm tra `Array.isArray()`** trước khi spread/array copy — `typeof [] === "object"`.

> **Tóm gọn 1 câu:** Spread cho object phẳng, `structuredClone` cho object sâu, `Object.freeze` cho config — chọn đúng cấp độ copy là cách dập tắt bug "đổi gốc".

## 🔗 Liên kết chéo

Mục này chỉ đường sang các bài liên quan — đọc khi muốn đào sâu clone, GC, hay array mutation.

- Xem thêm: `02_data-types/01_primitive-types/` — 7 primitive types (value types)
- Xem thêm: `02_data-types/02_objects-and-prototype/` — object reference types
- Xem thêm: `02_data-types/02_objects-and-prototype/03_shallow-deep-clone/` — clone strategies chi tiết
- Xem thêm: `03_data-structures/01_arrays/` — array mutation methods (push, splice...)
- Xem thêm: `17_memory-management/01_memory-lifecycle-gc/` — GC và reference counting
- Tài liệu: [MDN — Comparison operators](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Equality_comparisons_and_sameness), [javascript.info/reference-type](https://javascript.info/reference-type)
