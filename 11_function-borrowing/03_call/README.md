# Phương thức `call()` — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này nói về `call()`: mượn hàm của người khác để chạy ngay một lần. Đọc để hiểu khác biệt then chốt giữa "chạy liền" (call) và "đóng gói để dùng sau" (bind).

`fn.call(thisArg, arg1, arg2, ...)` **gọi ngay lập tức** hàm `fn` với `this` được gán bằng `thisArg`, các đối số truyền theo kiểu **danh sách** (list). Nếu không truyền `thisArg`, `this` mặc định là object global (`window` trong browser, `globalThis` trong Node).

Khác biệt quan trọng nhất so với `bind`: `call` **không tạo hàm mới** — nó gọi luôn và trả về kết quả của hàm. `bind` chỉ khóa `this` để dùng sau; `call` làm xong luôn một lần.

Ví von: `call` giống mượn xe của hàng xóm chạy một chuyến rồi trả ngay — còn `bind` là đứng tên thuê hẳn chiếc xe để cả tháng chạy thoải mái.

Ba ứng dụng lớn của `call`:
1. **Bind `this` khi gọi** — `obj2.method.call(obj1)` mượn method của obj2 cho obj1.
2. **Kế thừa trong constructor** — `Parent.call(this, ...)` để child nhận property của parent.
3. **Mượn method built-in** — `Array.prototype.forEach.call(arguments, fn)` xử lý object giống mảng.

> **Tóm gọn 1 câu:** `call()` = "mượn hàm chạy một phát ăn ngay" — ép `this`, truyền đối số rời, trả kết quả luôn, không tạo hàm mới.

## 📐 Cấu trúc / Cú pháp

Mục này nói về cú pháp của `call` và cách `thisArg` ứng xử trong các mode khác nhau. Đọc để biết khi nào dùng call thay vì apply.

### Signature

> 📄 **Code ví dụ:** [`examples/01-signature.js`](examples/01-signature.js)

### Bảng so sánh call vs apply

| Đặc tính | `call` | `apply` |
|----------|--------|---------|
| Truyền đối số | Danh sách rời rạc: `fn.call(ctx, a, b)` | Mảng: `fn.apply(ctx, [a, b])` |
| Gọi ngay | ✅ | ✅ |
| Trả về | Kết quả của fn | Kết quả của fn |
| Phù hợp khi | Đối số cố định, biết trước | Đối số động, trong mảng/arguments |
| Đọc hiểu | Dễ hơn với ít đối số | Dễ hơn với mảng đã có sẵn |

> **Cách đọc bảng này:** hai cột cuối là hai anh em song sinh — chỉ khác "cách bê đối số": call bê lẻ từng cái, apply bê cả thùng (mảng). Chọn theo hình dạng dữ liệu bạn đang có.

### Bảng `thisArg` behavior

| `thisArg` truyền vào | Non-strict mode | Strict mode |
|---------------------|-----------------|-------------|
| Object cụ thể | Object đó | Object đó |
| `null` / `undefined` | `window` / `globalThis` | `null` / `undefined` |
| Primitive (string, number) | Boxed object | Primitive (nhưng method thường expect object) |

> **Cách đọc bảng này:** bảng trả lời câu hỏi "nếu truyền thisArg lạ thì `this` thành gì?" — so sánh hai cột Non-strict vs Strict để thấy strict mode "trung thực" hơn: không bọc, không đổi thành global.

> **Tóm gọn 1 câu:** `call(thisArg, ...args)`: truyền tường minh thì this chuẩn, truyền null trong strict mode thì this là null — biết rõ mode đang chạy để không bất ngờ.

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này nói về các lợi thế của call. Đọc để thấy call phù hợp nhất ở các tác vụ "mượn rồi trả ngay".

1. **Gọi hàm và ép `this` trong một cú pháp duy nhất** — trả về ngay kết quả, không cần biến trung gian.
2. **Kế thừa property+method** từ constructor khác không cần prototype phức tạp.
3. **Mượn method của Array/Math** cho mọi object "giống mảng" (arguments, NodeList, string).
4. **Hoạt động tốt trong strict mode** khi `this` được truyền tường minh — không phụ thuộc environment.
5. **One-liner borrowing** — `[].push.call(arr1, ...arr2)` gộp array nhanh.
6. **Super pattern pre-ES6** — gọi constructor cha trước ES6 class.
7. **Test mocking** — ép `this` thành mock object để test method độc lập.
8. **Function composition** — gọi function với context khác nhau trong pipeline.

> **Tóm gọn 1 câu:** Call mạnh nhất ở "mượn nhanh — trả ngay": một dòng code vừa ép this vừa có kết quả.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này nói về 5 bẫy của call. Đọc để tránh nhầm call với bind và hiểu giới hạn của kế thừa qua call.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | Quên `call` — method chạy với wrong `this` | Gọi method của object khác mà không ép `this` → `this` trỏ sai, method lỗi hoặc đọc dữ liệu sai | Luôn gọi `method.call(obj, ...)` để ép `this` tường minh — [📄 `02-...rong.js`](examples/02-bay-1-quen-call-method-chay-voi-wrong.js) |
| 2 | Không truyền `thisArg` trong strict mode | `this` thành `undefined` thay vì global → lỗi khi truy cập property | Truyền `thisArg` tường minh, đặc biệt trong strict mode — [📄 `03-...mode.js`](examples/03-bay-2-khong-truyen-thisarg-trong-strict-mode.js) |
| 3 | `call` gọi ngay — không dùng được cho callback | `fn.call(obj)` gán vào event handler nghĩa là hàm đã chạy lúc gán, handler chỉ nhận kết quả | Dùng `bind` (hoặc arrow function) khi cần chạy hàm sau — [📄 `04-...uoc.js`](examples/04-bay-3-call-goi-ngay-khong-dung-uoc.js) |
| 4 | Kế thừa qua `call` chỉ copy property, không nối prototype | `Parent.call(this)` copy property nhưng mất method nằm trên prototype của cha | Kế thừa chuẩn bằng ES6 `class ... extends` hoặc `Object.create` — [📄 `05-...copy.js`](examples/05-bay-4-ke-thua-qua-call-chi-copy.js) |
| 5 | Mượn method cho object không có cấu trúc phù hợp | Method giả định cấu trúc mảng/iterator → kết quả sai trên object thường | Chỉ mượn method cho object "array-like" (có `length`, index) — [📄 `06-...co.js`](examples/06-bay-5-muon-method-cho-object-khong-co.js) |

> **Tóm gọn 1 câu:** Bẫy lớn nhất của call là quên nó "chạy liền" — gán `fn.call(obj)` vào event handler nghĩa là hàm đã chạy xong từ lúc gán, handler nhận chỉ có kết quả.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này nói về các tình huống thật của call. Đọc để nhận diện pattern kế thừa cũ và method borrowing trong codebase.

1. **Gọi constructor cha** ngay trong constructor con: `Animal.call(this, name, weight)`.
2. **Mượn array method** cho `arguments`/`NodeList`: `[].forEach.call(...)`, `[].slice.call(...)`.
3. **Ép `this` tức thời** khi muốn chạy hàm với object khác ngay lập tức.
4. **Mix-in pattern** — gán method của class này vào instance class khác.
5. **Test unit** — mock `this` để test method không phụ thuộc state.
6. **Function pipeline** — gọi cùng function với different contexts.
7. **Data transformation** — mượn array method cho custom collections.

> **Tóm gọn 1 câu:** Dùng call khi cần "mượn một lần trả ngay": gọi constructor cha, mượn array method cho arguments, hoặc ép this tức thời khi test.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 7 ví dụ từ mượn method đến mixin pattern. Đọc kèm file code để xem call vận hành trong từng case.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Basic call — mượn method | Gọi method của object khác với `this` được ép tường minh | [📄 `07-...thod.js`](examples/07-vi-du-1-basic-call-muon-method.js) |
| 2 | Inheritance qua call | `Parent.call(this, ...)` để constructor con nhận property của cha | [📄 `08-...call.js`](examples/08-vi-du-2-inheritance-qua-call.js) |
| 3 | Mượn Array method cho arguments | `[].forEach.call(arguments, fn)` xử lý `arguments` như mảng | [📄 `09-...ents.js`](examples/09-vi-du-3-muon-array-method-cho-arguments.js) |
| 4 | Mượn Array method cho string | Dùng array method trên string qua `call` | [📄 `10-...ring.js`](examples/10-vi-du-4-muon-array-method-cho-string.js) |
| 5 | Mượn Math method cho array | Áp dụng Math method lên từng phần tử của array | [📄 `11-...ray.js`](examples/11-vi-du-5-muon-math-method-cho-array.js) |
| 6 | Mixin pattern | Gán method của object này sang instance object khác | [📄 `12-...tern.js`](examples/12-vi-du-6-mixin-pattern.js) |
| 7 | Call với primitive thisArg | Xem `this` ứng xử khi `thisArg` là primitive (string, number) | [📄 `13-...arg.js`](examples/13-vi-du-7-call-voi-primitive-thisarg.js) |

## 🔬 So sánh với alternatives

| Cách | Gọi ngay? | Truyền đối số | Trả về | Khi nào dùng |
|------|-----------|---------------|--------|--------------|
| `call` | ✅ | Danh sách | Kết quả fn | Kế thừa, mượn hàm một lần |
| `apply` | ✅ | Mảng | Kết quả fn | Đối số trong mảng/arguments |
| `bind` | ❌ | Danh sách | Hàm mới | Callback, partial application |
| Direct call | ✅ | — | Kết quả fn | Không cần ép this |

> **Cách đọc bảng này:** hỏi bản thân 2 câu để chọn dòng: (1) có cần ép `this` không? (2) cần chạy ngay hay dùng sau? Call/apply cho "chạy ngay", bind cho "dùng sau", direct call cho "không cần ép this".

## 📊 Performance & Best Practices

Mục này nói về hiệu năng và thói quen tốt với call. Đọc để code sạch và không tốn công vô ích.

- **`call` vs `apply`**: performance tương đương — chọn theo readability và cách dữ liệu đến.
- **Spread `...args`** hiện đại thay `apply` khi engine hỗ trợ ES2015+.
- **Không gọi `call` trong loop** — tạo overhead nhỏ, pre-compute nếu có thể.
- **Luôn truyền `thisArg` tường minh** — đặc biệt trong strict mode.
- **Kết hợp `Object.assign`** với mixin pattern cho multiple method borrowing.

> **Tóm gọn 1 câu:** Call và apply nhanh ngang nhau — chọn theo dạng dữ liệu; code hiện đại thì cân nhắc spread `...` cho dễ đọc.

## 🔗 Liên kết chéo

- **Xem thêm:** `11_function-borrowing/04_apply` — apply khác call ở dạng đối số
- **Xem thêm:** `11_function-borrowing/01_bind` — bind tạo hàm mới
- **Xem thêm:** `11_function-borrowing/README` — overview call/apply/bind
- **Xem thêm:** `14_classes/02_constructor` — super() trong class kế thừa
- **Xem thêm:** `11_function-borrowing/05_polyfill` — tự viết myCall
