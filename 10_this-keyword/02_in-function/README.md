# `this` trong hàm thường (không phải method của object) — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Khi một hàm được gọi **không qua object** — tức gọi trần `fn()` hoặc gọi qua biến tham chiếu đã tách từ object — JavaScript áp dụng quy tắc **default binding**. Hãy hình dung như con dấu tuột khỏi tay chủ nhân: không còn ai đứng trước dấu chấm để nhận trách nhiệm, nên JS chỉ còn cách gán `this` một giá trị mặc định. Giá trị của `this` trong trường hợp này phụ thuộc vào **strict mode**:

- **Non-strict mode:** `this` = `window` (browser) / `globalThis` (Node.js). Đây là object toàn cục.
- **Strict mode (`"use strict"`):** `this` = `undefined`. Engine không gán gì cả — an toàn hơn vì bắt lỗi sớm.

Trường hợp **"mất context"** kinh điển nhất: gán `const fn = obj.hi;` rồi gọi `fn()`. Về mặt kỹ thuật, hàm vẫn y nguyên nhưng **không còn ai đứng trước dấu chấm** khi gọi — nên `this` không còn là `obj` nữa mà rơi về default binding.

Đây là lỗi phổ biến hàng đầu khiến developer mới bối rối. Nhiều người nghĩ `this` được "ghép cứng" vào hàm khi khai báo, nhưng thực tế `this` được xác định **tại thời điểm gọi** (call-site).

> **Tóm gọn 1 câu:** Gọi hàm trần là "gọi không chủ ngữ": `this` rơi về `window` (non-strict) hoặc `undefined` (strict) — dù hàm có xuất thân từ object nào đi nữa.

## 📐 Cấu trúc / Cú pháp

Mục này tổng hợp các tình huống gọi hàm trần và giá trị `this` tương ứng — đọc để dự đoán đúng `this` trong từng trường hợp.

### Bảng so sánh default binding

| Scenario | Code | `this` trong hàm |
|----------|------|------------------|
| Gọi hàm trần (non-strict) | `function fn() {} fn()` | `window` / `globalThis` |
| Gọi hàm trần (strict) | `"use strict"; function fn() {} fn()` | `undefined` |
| Gọi qua biến đã tách | `const fn = obj.method; fn()` | Như trên — default binding |
| Gọi qua biến global | `let x = 1; function fn() { return x; }` | `window` (read `x` qua closure) |
| Constructor gọi trần | `Car("Ford")` thay vì `new Car("Ford")` | `window` / `undefined` |

> **Cách đọc bảng này:** mỗi dòng là một tình huống gọi hàm không qua object; cột **`this` trong hàm** trả lời "lúc đó `this` là ai". Dòng cuối đáng chú ý nhất: quên `new` là constructor biến thành hàm thường.

### Sự khác biệt giữa implicit và default

> 📄 **Code ví dụ:** [`examples/01-su-khac-biet-giua-implicit-va-default.js`](examples/01-su-khac-biet-giua-implicit-va-default.js)

> **Tóm gọn 1 câu:** Default binding là "mức sàn" của `this`: không có ai gọi qua object thì `this` bằng `window` (non-strict) hay `undefined` (strict).

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này tóm lại vì sao hiểu default binding đáng công sức — nó là mảnh ghép giải thích mọi lỗi `this` khó hiểu nhất.

1. **Hiểu cốt lõi `this`** — nắm được default binding là nền tảng để hiểu mọi quy tắc khác.
2. **Phát hiện lỗi sớm** — strict mode khiến `this` = `undefined` thay vì `window`, dễ throw TypeError.
3. **Vẫn hữu ích** — khi hàm không cần `this` (pure function), default binding không gây hại.
4. **Access global object** — trong non-strict mode, `this` cho phép truy cập `window` mà không cần tên biến.
5. **Nhận diện "detached method"** — biết rõ nguyên nhân khi method không hoạt động như mong đợi.
6. **Debug hiệu quả** — hiểu tại sao `this.name` là `undefined` giúp sửa lỗi nhanh hơn.

> **Tóm gọn 1 câu:** Hiểu default binding là "biết thất bại để thắng": nhận ra `this` mất context thì biết ngay cần `bind`, arrow hay gọi qua object.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" của `this` trong hàm trần — đọc để không bất ngờ khi strict mode đổi hành vi hay callback nuốt mất context.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | Strict mode khiến `this` = `undefined` | Gọi hàm trần trong strict mode: `this` là `undefined` thay vì `window`, truy cập property gây TypeError | Bật strict mode để lỗi hiện sớm; khi cần `this` thì dùng `bind` hoặc arrow function. Code: [📄 `02-...ined.js`](examples/02-bay-1-strict-mode-khien-this-undefined.js) |
| 2 | Tách method khỏi object — silent failure | `const fn = obj.hi; fn()` làm mất object, `this` rơi về default binding và method fail trong im lặng | Gọi qua object (`obj.hi()`) hoặc dùng `bind`/arrow wrapper. Code: [📄 `03-...lure.js`](examples/03-bay-2-tach-method-khoi-object-silent-failure.js) |
| 3 | Callback nhận method — mất context | Method được truyền làm callback sẽ bị gọi trần, `this` không còn là object gốc | Dùng `method.bind(obj)` hoặc arrow wrapper khi truyền callback. Code: [📄 `04-...text.js`](examples/04-bay-3-callback-nhan-method-mat-context.js) |
| 4 | `new` không được gọi — constructor hoạt động như hàm thường | `Car("Ford")` thiếu `new`: `this` rơi về `window`/`undefined`, không trả về instance | Luôn dùng `new`; kiểm tra `new.target` để bắt lỗi gọi trần. Code: [📄 `05-...hoat.js`](examples/05-bay-4-new-khong-uoc-goi-constructor-hoat.js) |
| 5 | Arrow function trong function thường vẫn kế thừa đúng | Arrow function không có `this` riêng — kế thừa từ outer scope, nên an toàn chứ không phải bẫy | Dùng arrow function khi muốn giữ nguyên `this` của scope ngoài. Code: [📄 `06-...van.js`](examples/06-bay-5-arrow-function-trong-function-thuong-van.js) |

> **Tóm gọn 1 câu:** Ba bẫy chính: strict mode cho `undefined`, tách method mất context, quên `new` — nhưng arrow function thì an toàn vì kế thừa `this` từ outer scope.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này là thực đơn tình huống — hiểu default binding chủ yếu để tránh nó và để đọc được code cũ.

1. **Pure utility functions** — hàm không cần `this`, ví dụ `Math.max()`, `parseNumber()`.
2. **Debugging `this` bugs** — hiểu default binding giúp tìm ra nguyên nhân `undefined`.
3. **Nền tảng học `bind`** — hiểu vì sao cần `bind` khi method bị mất context.
4. **Global helper** — trong non-strict mode, đôi khi dùng `this` để truy cập object toàn cục.
5. **Transition cũ → mới** — code legacy có thể dựa vào `window`, cần hiểu hành vi này.

> **Tóm gọn 1 câu:** Hàm "không cần chủ nhân" (pure function) thì default binding vô hại — còn hàm cần `this` thì đừng bao giờ gọi trần.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này gồm 6 ví dụ đi từ cơ bản đến nâng cao — đọc code theo thứ tự là thấy được cả non-strict lẫn strict hành xử thế nào.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Default binding — non-strict | Gọi hàm trần trong non-strict: `this` = `window`/`globalThis` | [📄 `07-...rict.js`](examples/07-vi-du-1-default-binding-non-strict.js) |
| 2 | Default binding — strict mode | Gọi hàm trần trong strict: `this` = `undefined` | [📄 `08-...mode.js`](examples/08-vi-du-2-default-binding-strict-mode.js) |
| 3 | Detached method — so sánh rõ ràng | So sánh gọi qua object vs gọi qua biến đã tách | [📄 `09-...h-ro.js`](examples/09-vi-du-3-detached-method-so-sanh-ro.js) |
| 4 | Constructor gọi không có `new` — hậu quả | Quên `new`: `this` rơi về default, không có instance | [📄 `10-...-new.js`](examples/10-vi-du-4-constructor-goi-khong-co-new.js) |
| 5 | Strict mode + constructor — lỗi sớm hơn | Strict mode giúp lỗi thiếu `new` throw sớm thay vì im lặng | [📄 `11-...-som.js`](examples/11-vi-du-5-strict-mode-constructor-loi-som.js) |
| 6 | Nested function — từng scope có `this` riêng | Mỗi hàm lồng có `this` riêng, xác định tại thời điểm gọi | [📄 `12-...e-co.js`](examples/12-vi-du-6-nested-function-tung-scope-co.js) |

> **Tóm gọn 1 câu:** Từ gọi trần đến nested function — mỗi ví dụ là một lần kiểm chứng "chủ ngữ nào thì `this` nấy".

## 🔬 So sánh với alternatives

Mục này đặt default binding cạnh các cách kiểm soát `this` khác — đọc để biết dùng công cụ nào "trả chủ ngữ" về cho hàm.

| Cách | Ưu điểm | Nhược điểm |
|------|---------|------------|
| Default binding (function thường) | Đơn giản, mặc định | Dễ mất context |
| `call`/`apply`/`bind` | Ép `this` tường minh | Cần chủ động gọi |
| Arrow function | Kế thừa `this` từ outer scope | Không dùng làm method được |
| `const that = this` | Works everywhere | Dài dòng, dễ quên |

> **Cách đọc bảng này:** mỗi dòng là một cách xử lý `this`; cột **Ưu điểm / Nhược điểm** cân nhắc giúp bạn. Default binding là mặc định của JS, các dòng còn lại là cách "trả chủ ngữ" khi nó bị mất.

## 📊 Performance & Best Practices

Mục này nói về thói quen viết tốt — đọc để `this` không bao giờ "tuột khỏi tay" một cách âm thầm.

- **Luôn bật strict mode** — giúp default binding trả về `undefined` thay vì `window`, dễ debug.
- **Kiểm tra `new.target`** trong constructor để bắt lỗi gọi trần.
- **Không dựa vào `this` trong hàm toàn cục** — code portable cần không phụ thuộc environment.
- Khi truyền method làm callback, **luôn bind** hoặc dùng **arrow wrapper**.

> **Tóm gọn 1 câu:** Bật strict mode để lỗi `this` "kêu to" thay vì lặng lẽ trỏ `window` — và luôn bind khi truyền method đi làm callback.

## 🔗 Liên kết chéo

- **Xem thêm:** `10_this-keyword/01_in-method` — implicit binding (đối lập với default)
- **Xem thêm:** `10_this-keyword/03_alone` — global `this` chi tiết
- **Xem thêm:** `11_function-borrowing/01_bind` — cách sửa detached method
- **Xem thêm:** `10_this-keyword/05_arrow-function` — arrow function không bị default binding
- **Xem thêm:** `11_function-borrowing/03_call` — explicit binding qua call
