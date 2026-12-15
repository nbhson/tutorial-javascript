# Function Borrowing (Mượn hàm) trong JavaScript — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này trả lời câu hỏi "làm sao dùng một hàm của object này cho object khác?". Đọc để nắm bức tranh toàn cảnh của call/apply/bind trước khi đi vào từng bài chi tiết.

**Function borrowing** là kỹ thuật **dùng chung một hàm** của object/class này cho object khác mà không cần copy hay kế thừa: bạn mượn function và ép cho nó chạy với `this` = object mong muốn.

Ví von: function borrowing như mượn đồ dùng nhà hàng xóm — dao thái của nhà A vẫn thái được hành của nhà B, miễn là bạn chỉ rõ "công cụ này đang làm việc cho bếp nhà nào" (tức `this` là ai).

Cơ chế nền tảng là **3 phương thức explicit binding** có sẵn trên mọi hàm (vì hàm là object trong JS, mọi hàm đều thừa kế `Function.prototype`):

| Phương thức | Gọi ngay? | Cách truyền đối số | Trả về |
|-------------|-----------|-------------------|--------|
| `fn.call(thisArg, arg1, arg2, ...)` | ✅ Có | Từng đối số, ngăn cách bằng dấu phẩy | Kết quả của `fn` |
| `fn.apply(thisArg, [arg1, arg2, ...])` | ✅ Có | Mảng đối số (một phần tử) | Kết quả của `fn` |
| `fn.bind(thisArg, arg1, arg2, ...)` | ❌ Không | Từng đối số (tùy chọn) | **Hàm mới** đã khóa `this` |

> **Cách đọc bảng này:** cột "Gọi ngay?" là ranh giới lớn nhất — call/apply chạy liền, bind trả hàm mới để dùng sau. Cột "Cách truyền đối số" quyết định chọn call (lẻ) hay apply (mảng).

Bản chất: cả ba đều làm đúng một việc — **quyết định `this` là ai**, rồi gọi hàm (hoặc chuẩn bị gọi sau). Khác nhau ở việc gọi ngay hay không và cách nhận đối số.

Arrow function là ngoại lệ: `call`/`apply`/`bind` **bị bỏ qua** vì arrow không có `this` riêng.

> **Tóm gọn 1 câu:** Function borrowing = "mượn dao nhà hàng xóm thái hành nhà mình" — call/apply mượn chạy ngay, bind mượn hẳn về đóng gói dùng dần.

## 📐 Cấu trúc / Cú pháp

Mục này nói về signature chi tiết và bảng so sánh đầy đủ của ba phương thức. Đọc để có bản tra cứu nhanh khi phân vân dùng cái nào.

### Signature chi tiết

> 📄 **Code ví dụ:** [`examples/01-signature-chi-tiet.js`](examples/01-signature-chi-tiet.js)

### Bảng so sánh chi tiết

| Đặc tính | `call` | `apply` | `bind` |
|----------|--------|---------|--------|
| Gọi ngay | ✅ | ✅ | ❌ |
| Truyền đối số | Danh sách | Mảng | Danh sách (optional) |
| Trả về | Kết quả hàm | Kết quả hàm | Hàm mới |
| Dùng cho callback | ❌ | ❌ | ✅ |
| Dùng cho inheritance | ✅ | ✅ | ⚠️ Không khuyến khích |
| Dùng cho borrowing | ✅ | ✅ | ✅ |

> **Cách đọc bảng này:** đọc theo cột dọc là "hồ sơ" của từng phương thức. Hai dòng quyết định lựa chọn thực tế: "Gọi ngay" (call/apply vs bind) và "Truyền đối số" (danh sách vs mảng).

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này nói về giá trị của function borrowing. Đọc để thấy nó giúp tái sử dụng code tới mức nào.

1. **Tái sử dụng code tối đa** — một hàm dùng cho vô số object, không cần viết lại.
2. **Kế thừa constructor dễ dàng** — `Parent.call(this, ...)` trong child constructor.
3. **Mượn method built-in** — `Array.prototype.forEach.call(arguments, ...)`, `Math.max.apply(null, arr)`.
4. **`bind` tạo hàm mới tiện cho callback** — khóa `this` và đối số, dùng sau.
5. **Partial application** — chốt trước một phần đối số, gọi sau với phần còn lại.
6. **Áp dụng được cho class lẫn object literal** — không cần đổi code nguồn.
7. **Event delegation pattern** — `bind` giữ context object trong listener.
8. **Polyfill pattern** — tự viết polyfill dựa trên nguyên lý borrowing.
9. **Mixin pattern** — gán method từ nhiều object khác nhau vào một object.
10. **Utility functions** — `Array.prototype.slice.call(nodeList)` chuyển NodeList thành array.

> **Tóm gọn 1 câu:** Function borrowing là "nghệ thuật dùng chung đồ": một hàm viết một lần, phục vụ cả nghìn object khác nhau.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này nói về 7 bẫy chung của call/apply/bind. Đọc để tránh các lỗi "kinh điển" khi mượn hàm.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **`bind` không gọi hàm ngay — quên `()`** | `obj.method.bind(obj)` trả hàm mới, không thực thi | Thêm `()` để gọi: `obj.method.bind(obj)()` |
| 2 | **`call` vs `apply` nhầm cách truyền đối số** | `call` nhận danh sách, `apply` nhận mảng | Nhớ: `call(a, b, c)` — `apply([a, b, c])` |
| 3 | **Arrow function + `call`/`apply`/`bind` = vô dụng** | `thisArg` bị bỏ qua, `this` vẫn là scope ngoài | Không mượn hàm cho arrow function |
| 4 | **`thisArg` là `null`/`undefined` trong strict mode** | `this` giữ nguyên `null`/`undefined` thay vì global | Truyền object hợp lệ làm `thisArg` |
| 5 | **`bind` chỉ ràng buộc `this` lần đầu — không gỡ được** | Đã bind rồi thì `call`/`apply` không đổi được `this` nữa | Chọn `this` cẩn thận trước khi bind |
| 6 | **Mượn method cho object không có cấu trúc tương thích** | Method giả định có property nội bộ → lỗi runtime | Chỉ mượn khi object có đủ cấu trúc (`length`, index...) |
| 7 | **`arguments` object không phải array thật** | Không có `map`, `forEach`... trên `arguments` | Chuyển thành array: `Array.from(arguments)` hoặc `[...arguments]` |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/02-bay-1-bind-khong-goi-ham-ngay-quen.js) · [Bẫy 2](examples/03-bay-2-call-vs-apply-nham-cach-truyen.js) · [Bẫy 3](examples/04-bay-3-arrow-function-call-apply-bind-vo.js) · [Bẫy 4](examples/05-bay-4-thisarg-la-null-undefined-trong-strict.js) · [Bẫy 5](examples/06-bay-5-bind-chi-rang-buoc-this-lan.js) · [Bẫy 6](examples/07-bay-6-muon-method-cho-object-khong-co.js) · [Bẫy 7](examples/08-bay-7-arguments-object-khong-phai-array-that.js)

> **Tóm gọn 1 câu:** Bẫy của borrowing xoay quanh 3 chữ: "quên gọi" (bind), "sai định dạng" (call/apply), "mượn sai người" (arrow, object không tương thích).

## 💡 Khi nào dùng — Tình huống thực tế

Mục này nói về "địa bàn" thật của function borrowing. Đọc để nhận diện các pattern sẵn có trong dự án của bạn.

1. **Mượn `Array.prototype` method** cho `arguments`, `NodeList`, object giống mảng.
2. **Gọi hàm cha (super)** trong function-constructor khi chưa có `class`: `Animal.call(this, name)`.
3. **Khóa `this` cho callback/event handler** bằng `bind`.
4. **Tính toán với mảng động** — `Math.max.apply(null, numbers)`.
5. **Viết polyfill** — tự implement `forEach`, `includes`...
6. **Mixin pattern** — gộp method từ nhiều source vào một object.
7. **Factory function** — tạo object có sẵn method borrowed từ prototype.
8. **Event delegation** — một handler duy nhất, `bind` giữ context controller.

> **Tóm gọn 1 câu:** Dùng borrowing khi hàm của "người khác" làm được đúng việc bạn cần: mượn array method, gọi super, khóa this cho callback.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 7 ví dụ so sánh cả ba phương thức. Đọc kèm file code để thấy chúng "phân công" thế nào.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Cơ bản — call, apply, bind so sánh | Ba phương thức cùng một hàm | [📄 `09-...bind.js`](examples/09-vi-du-1-co-ban-call-apply-bind.js) |
| 2 | Inheritance qua call | Gọi constructor cha với `this` con | [📄 `10-...call.js`](examples/10-vi-du-2-inheritance-qua-call.js) |
| 3 | Mượn array method cho arguments | Biến `arguments` thành array thật | [📄 `11-...ents.js`](examples/11-vi-du-3-muon-array-method-cho-arguments.js) |
| 4 | Math.max với apply | Tìm max của mảng động | [📄 `12-...apply.js`](examples/12-vi-du-4-math-max-voi-apply.js) |
| 5 | Partial application với bind | Tiền xử lý tham số cho hàm | [📄 `13-...bind.js`](examples/13-vi-du-5-partial-application-voi-bind.js) |
| 6 | Event handler với bind | Khóa `this` cho callback DOM | [📄 `14-...bind.js`](examples/14-vi-du-6-event-handler-voi-bind.js) |
| 7 | Polyfill pattern — self-implemented call | Tự viết lại `call` để hiểu cơ chế | [📄 `15-...call.js`](examples/15-vi-du-7-polyfill-pattern-self-implemented-call.js) |

## 🔬 So sánh với alternatives

| Cách | Ưu điểm | Nhược điểm | Khi dùng |
|------|---------|------------|----------|
| `call` | Gọi ngay, rõ ràng | Chỉ nhận danh sách đối số | Kế thừa constructor, mượn hàm một lần |
| `apply` | Nhận mảng đối số | Dài hơn call với ít đối số | `Math.max.apply(null, arr)`, `arguments` |
| `bind` | Tạo hàm mới, dùng lại | Không gọi ngay | Callback, event handler, partial application |
| Arrow lexical this | Không cần bind | Không đổi được this | Callback giữ context |
| Object.assign methods | Copy method | Duplicate code | Mixin đơn giản |

> **Cách đọc bảng này:** mỗi dòng là một cách "dùng hàm của người khác", đọc cột "Khi dùng" để quyết định nhanh. Call cho chạy một lần, bind cho dùng nhiều lần, arrow cho callback, Object.assign cho mixin.

## 📊 Performance & Best Practices

Mục này nói về hiệu năng và thói quen tốt khi borrowing. Đọc để mượn hàm mà không làm chậm chương trình.

- **`call` vs `apply`**: performance gần như tương đương — chọn theo thói quen và số đối số.
- **`bind` tạo closure mới** — tránh bind trong loop (tạo nhiều function object).
- **Mượn built-in method** là pattern hiệu quả — `Array.prototype.slice.call` nhanh hơn loop.
- **Luôn dùng `globalThis`** thay vì `window` trong polyfill cho cross-platform.
- **Không bind arrow function** — vô nghĩa và gây hiểu nhầm.

> **Tóm gọn 1 câu:** Borrowing nhanh và rẻ — chỉ nhớ 3 điều: bind một lần đừng lặp, arrow không mượn được, và luôn dùng `globalThis` trong polyfill.

## 🔗 Liên kết chéo

- **Xem thêm:** `11_function-borrowing/01_bind` — `bind()` chi tiết
- **Xem thêm:** `11_function-borrowing/02_bind-advanced` — partial application, event delegation
- **Xem thêm:** `11_function-borrowing/03_call` — `call()` chi tiết
- **Xem thêm:** `11_function-borrowing/04_apply` — `apply()` chi tiết
- **Xem thêm:** `11_function-borrowing/05_polyfill` — tự viết polyfill
- **Xem thêm:** `10_this-keyword/README` — 4 quy tắc this
- **Xem thêm:** `14_classes/02_constructor` — super() trong class kế thừa
