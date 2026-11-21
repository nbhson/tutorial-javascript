# Phương thức `apply()` — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này nói về `apply()`: anh em song sinh của `call`, khác mỗi kiểu "bê đối số". Đọc để biết khi nào dữ liệu dạng mảng thì apply là lựa chọn tự nhiên.

`fn.apply(thisArg, [arg1, arg2, ...])` **gọi ngay lập tức** hàm `fn` với `this` = `thisArg`, nhưng đối số được truyền **dưới dạng mảng** (array) thay vì danh sách.

Về bản chất `apply` giống hệt `call`, chỉ khác hình thức truyền đối số:
- `call`: `fn.call(ctx, a, b, c)` — từng đối số riêng lẻ
- `apply`: `fn.apply(ctx, [a, b, c])` — tất cả trong một mảng

Ví von: `call` và `apply` như hai cách giao hàng — call giao từng kiện một, apply chở cả container. Hàng hóa (đối số) như nhau, chỉ khác phương tiện.

`apply` rất hợp khi số lượng đối số không biết trước — ví dụ rải (`spread`) một mảng vào hàm nhận lẻ từng giá trị như `Math.max`, `Math.min`.

**Lưu ý quan trọng:** ES2015+ có spread operator `...` khiến `apply` ít cần hơn trong code hiện đại, nhưng `apply` vẫn quan trọng khi làm việc với `arguments` object (không phải array thật) hoặc legacy code.

> **Tóm gọn 1 câu:** `apply` = `call` phiên bản "chở cả container": nhận mảng đối số, gọi ngay một phát — hợp khi không biết trước số lượng đối số.

## 📐 Cấu trúc / Cú pháp

Mục này nói về cú pháp apply, so sánh với call, và cách thisArg đặc biệt được xử lý. Đọc để nắm "luật bốc hàng" của apply.

### Signature

> 📄 **Code ví dụ:** [`examples/01-signature.js`](examples/01-signature.js)

### Bảng so sánh call vs apply

| Đặc tính | `call` | `apply` |
|----------|--------|---------|
| Cách truyền đối số | `fn.call(ctx, a, b, c)` | `fn.apply(ctx, [a, b, c])` |
| Gọi ngay | ✅ | ✅ |
| Applicable when | Đối số cố định, biết trước | Đối số động, trong mảng/arguments |

> **Cách đọc bảng này:** dòng đầu là khác biệt duy nhất giữa hai phương thức; hai dòng sau cho biết cả hai đều "chạy liền". Khi data đã là mảng → apply, khi đối số lẻ → call.

### `thisArg` special values

| `thisArg` | Non-strict | Strict |
|-----------|------------|--------|
| Object | Object đó | Object đó |
| `null` / `undefined` | `window` / `globalThis` | `null` / `undefined` |
| Primitive | Boxed object | Primitive |

> **Tóm gọn 1 câu:** Bảng thisArg: truyền object thật thì this chuẩn; null/undefined và primitive sẽ bị "dịch chuyển" khác nhau tùy strict mode.

### Apply vs Spread operator (ES2015+)

> 📄 **Code ví dụ:** [`examples/02-apply-vs-spread-operator-es2015.js`](examples/02-apply-vs-spread-operator-es2015.js)

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này liệt kê lợi thế của apply. Đọc để thấy apply tỏa sáng ở đâu — đặc biệt với mảng động và `arguments`.

1. **Làm việc tự nhiên với mảng và object `arguments`** — đối số mềm của hàm.
2. **Dùng chung với `call`** cho mọi nhu cầu mượn hàm, bind this, kế thừa.
3. **Khi cần gọi hàm cha trong constructor**: `Parent.apply(this, arguments)` truyền thẳng toàn bộ đối số.
4. **Linh hoạt khi đối số đến từ mảng xây dựng động** — không cần biết trước số lượng.
5. **Math functions với array** — `Math.max.apply(null, arr)` tìm max dễ dàng.
6. **Copy array nhanh** — `Array.prototype.push.apply(arr1, arr2)` gộp array.
7. **Min/Max trên array lớn** — tránh loop thủ công.
8. **Legacy code compatibility** — code cũ thường dùng `apply`.
9. **Convert array-like to real array** — `Array.prototype.slice.apply(arguments)`.
10. **Function composition** — apply arguments from one function to another.

> **Tóm gọn 1 câu:** Apply mạnh ở "biến mảng thành danh sách đối số" — từ Math.max trên mảng đến chuyển tiếp `arguments` cho hàm cha.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này nói về 7 bẫy của apply. Đọc để tránh nhầm dạng đối số và hiểu giới hạn kích thước mảng.

### Bẫy 1: Truyền sai dạng đối số — call vs apply nhầm

Ví von: nhầm call với apply giống như đưa thùng hàng vào cửa "giao kiện lẻ" — cửa từ chối vì sai định dạng.

> 📄 **Code ví dụ:** [`examples/03-bay-1-truyen-sai-dang-oi-so-call.js`](examples/03-bay-1-truyen-sai-dang-oi-so-call.js)

### Bẫy 2: `arguments` không phải array thật

> 📄 **Code ví dụ:** [`examples/04-bay-2-arguments-khong-phai-array-that.js`](examples/04-bay-2-arguments-khong-phai-array-that.js)

### Bẫy 3: Mảng quá lớn — stack overflow

> 📄 **Code ví dụ:** [`examples/05-bay-3-mang-qua-lon-stack-overflow.js`](examples/05-bay-3-mang-qua-lon-stack-overflow.js)

### Bẫy 4: `null` thisArg trong strict mode

> 📄 **Code ví dụ:** [`examples/06-bay-4-null-thisarg-trong-strict-mode.js`](examples/06-bay-4-null-thisarg-trong-strict-mode.js)

### Bẫy 5: Quên `apply` gọi ngay — nhầm với `bind`

> 📄 **Code ví dụ:** [`examples/07-bay-5-quen-apply-goi-ngay-nham-voi.js`](examples/07-bay-5-quen-apply-goi-ngay-nham-voi.js)

### Bẫy 6: Apply với thisArg là primitive

> 📄 **Code ví dụ:** [`examples/08-bay-6-apply-voi-thisarg-la-primitive.js`](examples/08-bay-6-apply-voi-thisarg-la-primitive.js)

### Bẫy 7: Apply không hoạt động với arrow function

> 📄 **Code ví dụ:** [`examples/09-bay-7-apply-khong-hoat-ong-voi-arrow.js`](examples/09-bay-7-apply-khong-hoat-ong-voi-arrow.js)

> **Tóm gọn 1 câu:** Bẫy apply: sai dạng đối số, mảng quá lớn vỡ stack, và arrow function "không nhận hàng" — nhớ 3 điều này là an toàn phần lớn.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này nói về các tình huống thật của apply. Đọc để nhận diện chỗ nào mảng động đang cần apply (hoặc spread hiện đại).

1. **Gọi constructor cha**: `Animal.apply(this, arguments)` — truyền toàn bộ arguments.
2. **`Math.max.apply(null, numbers)`** tìm max của mảng không biết trước độ dài.
3. **Ghép/gộp mảng** vào hàm nhận danh sách đối số.
4. **Mượn hàm với đối số tập hợp sẵn trong mảng**.
5. **Convert array-like to array**: `Array.prototype.slice.apply(arguments)`.
6. **Copy array elements**: `Array.prototype.push.apply(arr1, arr2)`.
7. **Check if value in array** (pre-ES6 includes): `Array.prototype.indexOf.call(arr, val)`.
8. **Apply bindings for utility functions** — khi arguments đến từ một mảng đã build.

> **Tóm gọn 1 câu:** Dùng apply khi đối số "đã nằm sẵn trong mảng" và bạn muốn đổ thẳng vào hàm — Math.max, constructor cha, gộp mảng là ba sân khấu kinh điển.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 10 ví dụ từ apply cơ bản đến matrix operations. Đọc kèm file code để thấy mảng được "đổ" vào hàm thế nào.

### Ví dụ 1: Cơ bản — apply với mảng đối số

> 📄 **Code ví dụ:** [`examples/10-vi-du-1-co-ban-apply-voi-mang.js`](examples/10-vi-du-1-co-ban-apply-voi-mang.js)

### Ví dụ 2: Kế thừa qua arguments

> 📄 **Code ví dụ:** [`examples/11-vi-du-2-ke-thua-qua-arguments.js`](examples/11-vi-du-2-ke-thua-qua-arguments.js)

### Ví dụ 3: Math.max với array

> 📄 **Code ví dụ:** [`examples/12-vi-du-3-math-max-voi-array.js`](examples/12-vi-du-3-math-max-voi-array.js)

### Ví dụ 4: Gộp array với push.apply

> 📄 **Code ví dụ:** [`examples/13-vi-du-4-gop-array-voi-push-apply.js`](examples/13-vi-du-4-gop-array-voi-push-apply.js)

### Ví dụ 5: Convert arguments to array

> 📄 **Code ví dụ:** [`examples/14-vi-du-5-convert-arguments-to-array.js`](examples/14-vi-du-5-convert-arguments-to-array.js)

### Ví dụ 6: Min/Max trên dynamic data

> 📄 **Code ví dụ:** [`examples/15-vi-du-6-min-max-tren-dynamic-data.js`](examples/15-vi-du-6-min-max-tren-dynamic-data.js)

### Ví dụ 7: Check if value in array (pre-ES6 includes)

> 📄 **Code ví dụ:** [`examples/16-vi-du-7-check-if-value-in-array.js`](examples/16-vi-du-7-check-if-value-in-array.js)

### Ví dụ 8: Apply với function nhận nhiều đối số

> 📄 **Code ví dụ:** [`examples/17-vi-du-8-apply-voi-function-nhan-nhieu.js`](examples/17-vi-du-8-apply-voi-function-nhan-nhieu.js)

### Ví dụ 9: Matrix operations với apply

> 📄 **Code ví dụ:** [`examples/18-vi-du-9-matrix-operations-voi-apply.js`](examples/18-vi-du-9-matrix-operations-voi-apply.js)

### Ví dụ 10: Binding methods with pre-filled args

> 📄 **Code ví dụ:** [`examples/19-vi-du-10-binding-methods-with-pre-filled.js`](examples/19-vi-du-10-binding-methods-with-pre-filled.js)

## 🔬 So sánh với alternatives

| Cách | Spread vs Apply | Performance | Readability | Use case |
|------|-----------------|-------------|-------------|----------|
| `apply(null, arr)` | Legacy, array input | Nhanh | Trung bình | arguments object, dynamic args |
| `fn(...arr)` | ES2015+ spread | Nhanh tương đương | Cao | Modern code, known array |
| `reduce` | Loop-based | Chậm hơn | Cao | Functional style |
| `for` loop | Manual | Nhanh nhất | Thấp | Performance-critical |

> **Cách đọc bảng này:** so apply với spread hiện đại và các cách loop thủ công. Code mới → spread `fn(...arr)` dễ đọc nhất; code cũ hoặc `arguments` → apply vẫn là chân ái.

> 📄 **Code ví dụ:** [`examples/20-so-sanh-voi-alternatives.js`](examples/20-so-sanh-voi-alternatives.js)

> **Tóm gọn 1 câu:** Apply vẫn đủ nhanh, nhưng spread `...` hiện đại hơn cho code mới — giữ apply cho `arguments` và legacy code.

## 📊 Performance & Best Practices

Mục này nói về hiệu năng và thói quen tốt với apply. Đọc để biết giới hạn kích thước mảng và thay thế hiện đại.

- **Spread `...` hiện đại hơn** — `Math.max(...nums)` đọc dễ hơn `Math.max.apply(null, nums)`.
- **Apply vẫn cần cho `arguments`** — arguments không hỗ trợ spread trong function signature cũ.
- **Tránh apply với mảng > 100k phần tử** — có thể gây stack overflow.
- **Prefer `call` khi đối số cố định**, `apply` khi đối số trong mảng/arguments.
- **Arrow function không dùng apply** — arrow không có `this` riêng, apply không ảnh hưởng.
- **Khi có thể, dùng native methods** — `.reduce()`, `.find()` thay vì borrow apply.

> **Tóm gọn 1 câu:** Best practice apply: dùng spread khi được, giữ apply cho `arguments`/legacy, và đừng "đổ" mảng quá lớn vào một lần gọi.

## 🔗 Liên kết chéo

- **Xem thêm:** `11_function-borrowing/03_call` — call tương tự, khác ở dạng đối số
- **Xem thêm:** `11_function-borrowing/01_bind` — bind tạo hàm mới
- **Xem thêm:** `11_function-borrowing/README` — overview call/apply/bind
- **Xem thêm:** `14_classes/02_constructor` — super() thay thế apply trong class
- **Xem thêm:** `11_function-borrowing/05_polyfill` — tự viết myApply
- **Xem thêm:** `20_modern-javascript/02_destructuring-spread-rest/02_spread` — spread operator alternative
