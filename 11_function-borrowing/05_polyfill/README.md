# Polyfill cho `call` / `apply` / `bind` — [Level: Advanced]

## 🔑 Khái niệm cốt lõi

Mục này nói về polyfill: tự viết lại `call`/`apply`/`bind` để vừa tương thích môi trường cũ, vừa hiểu sâu cơ chế bên trong. Đọc để xem "mặt nạ" của ba phương thức này làm từ gì.

**Polyfill** là đoạn code bạn tự viết để **bổ sung tính năng** mà môi trường cũ (trình duyệt cũ) chưa hỗ trợ — bằng cách định nghĩa lại trên prototype. Thay vì chờ trình duyệt nâng cấp, ta tự "vá" một cách tương thích, hoạt động như bản gốc.

Hãy hình dung polyfill như mượn đồ chơi của hàng xóm khi nhà chưa có: đồ chơi tự làm có thể không bóng bẩy bằng hàng gốc, nhưng chơi được y hệt — và quý nhất là bạn hiểu chính mình đã lắp nó từ những mảnh gì.

Để hiểu cơ chế `call`/`apply`/`bind`, kỹ thuật phổ biến là viết lại chúng; kết quả chạy tương đương. Ý tưởng cốt lõi của `myCall`/`myApply`/`myBind`:

- Gắn hàm vào một **property tạm** của `context` (obj) — nhờ vậy gọi được với đúng `this`.
- Gọi property đó với các đối số, rồi **xóa property tạm** đi để không làm bẩn object.
- Không có `context` → gán bằng `globalThis` (hoặc undefined nếu strict).

Các bước của một `myCall(ctx, ...args)`:
1. Nếu `ctx` rỗng, dùng `globalThis`.
2. Đặt `ctx.fn = this` (hàm gốc).
3. `const result = ctx.fn(...args)` — `this` của hàm = `ctx`.
4. `delete ctx.fn`, trả về `result`.

> **Tóm gọn 1 câu:** Mẹo lõi của polyfill: "treo hàm lên tường của context, gõ cửa gọi, rồi tháo xuống" — gắn property tạm, gọi, xóa sạch.

## 📐 Cấu trúc / Cú pháp

Mục này nói về cách cài đặt từng polyfill. Đọc để xem mã giả ở trên biến thành code thật thế nào, từng bước một.

### myCall implementation

> 📄 **Code ví dụ:** [`examples/01-mycall-implementation.js`](examples/01-mycall-implementation.js)

### myApply implementation

> 📄 **Code ví dụ:** [`examples/02-myapply-implementation.js`](examples/02-myapply-implementation.js)

### myBind implementation

> 📄 **Code ví dụ:** [`examples/03-mybind-implementation.js`](examples/03-mybind-implementation.js)

### Bảng đặc điểm polyfill

| Polyfill | Input | Output | Ghi chú |
|----------|-------|--------|---------|
| `myCall` | `ctx, ...args` | Kết quả fn | Giống `call` |
| `myApply` | `ctx, [args]` | Kết quả fn | Giống `apply` |
| `myBind` | `ctx, ...bindArgs` | Function mới | Giống `bind` |

> **Cách đọc bảng này:** ba dòng là ba bản polyfill, cột Input/Output cho thấy chúng "nhận gì — trả gì" đúng như bản gốc: myCall/myApply trả kết quả, myBind trả hàm mới.

> **Tóm gọn 1 câu:** Polyfill bắt chước y signature bản gốc — myCall/myApply trả kết quả, myBind trả hàm mới khóa `this`.

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này nói về giá trị của việc tự viết polyfill. Đọc để hiểu vì sao đây vừa là công cụ vừa là "phòng gym tư duy".

1. **Hiểu sâu bản chất `this` và `call`/`apply`/`bind`** — "mã nguồn" tự tay viết.
2. **Tạo code tương thích ngược** cho browser cũ (IE, Edge cũ) thiếu method hiện đại.
3. **Tự tin gỡ lỗi** khi behavior của built-in không như mong đợi.
4. **Phong cách lập trình áp dụng cho cả** `Array.prototype.includes`, `String.prototype.includes`...
5. **Learning tool** — cách tốt nhất để hiểu cách engine hoạt động.
6. **Custom behavior** — thêm logging, error handling vào polyfill.
7. **Avoid dependency** — không cần thư viện ngoài cho feature nhỏ.
8. **Interview preparation** — viết polyfill là câu hỏi phỏng vấn phổ biến.

> **Tóm gọn 1 câu:** Tự viết polyfill như tự sửa xe: hiểu từng bộ phận, tự tin gỡ lỗi, và sẵn sàng cho cả phỏng vấn.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này nói về 6 bẫy khi viết polyfill. Đọc để tránh làm "bẩn" object và đè lên method native.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | Không được dùng chính `call`/`apply`/`bind` trong polyfill | Viết polyfill bằng chính hàm đang polyfill giống như dạy bơi bằng cách ném người học xuống hồ — nó chỉ hoạt động nếu thứ đang "vá" đã tồn tại sẵn. | Dùng `Function.prototype.call.call(...)` hoặc kỹ thuật attach-property thủ công. ([📄 `04-...apply.js`](examples/04-bay-1-khong-uoc-dung-chinh-call-apply.js)) |
| 2 | Property tạm đụng tên có sẵn | Gắn `ctx.fn = this` có thể đè mất property `fn` thật của object. | Dùng key Symbol hoặc tên rất ngẫu nhiên, rồi xóa sạch. ([📄 `05-...san.js`](examples/05-bay-2-property-tam-ung-ten-co-san.js)) |
| 3 | Quên `delete` — rò rỉ property | Property tạm vẫn nằm lại trên object sau khi gọi, làm "bẩn" object. | Luôn `delete ctx.fn` (kể cả khi fn ném lỗi — dùng try/finally). ([📄 `06-...erty.js`](examples/06-bay-3-quen-delete-ro-ri-property.js)) |
| 4 | `bind` trong polyfill phải trả về hàm mới | myBind trả về kết quả gọi hàm thay vì một hàm đã khóa `this`. | Trả về `function(...args) { return fn.call(ctx, ...args); }`. ([📄 `07-...ve.js`](examples/07-bay-4-bind-trong-polyfill-phai-tra-ve.js)) |
| 5 | Polyfill chỉ nên thêm khi chưa tồn tại | Gắn đè lên method native làm mất behavior gốc và phá code khác. | Kiểm tra `if (!Proto.method)` trước khi define. ([📄 `08-...chua.js`](examples/08-bay-5-polyfill-chi-nen-them-khi-chua.js)) |
| 6 | Arrow function không hoạt động với polyfill call/apply | Arrow function không có `this` riêng nên `call`/`apply`/`bind` không thay được `this`. | Không polyfill cho arrow function — dùng closure hoặc method thường. ([📄 `09-...voi.js`](examples/09-bay-6-arrow-function-khong-hoat-ong-voi.js)) |

> **Tóm gọn 1 câu:** Polyfill phải "sạch tay": property tạm nhớ xóa, check method chưa có mới gắn, và đừng mơ polyfill cho arrow function.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này nói về "địa bàn" thật của polyfill. Đọc để biết khi nào cần vá, khi nào chỉ cần hiểu cho vui.

1. **Hỗ trợ trình duyệt cũ** (IE, phiên bản cũ) thiếu method hiện đại.
2. **Viết thư viện dùng chung** cần bảo đảm luôn có method (`Array.prototype.includes`).
3. **Học sâu** bằng cách tự tái hiện cơ chế lõi của ngôn ngữ.
4. **Debugging built-in** — hiểu cách polyfill hoạt động giúp debug native method.
5. **Custom behavior** — thêm logging, analytics vào method call.
6. **Education/training** — teaching tool cho junior developers.

> **Tóm gọn 1 câu:** Polyfill dùng thật khi môi trường thiếu tính năng, dùng học khi muốn "mổ xẻ" cơ chế của ngôn ngữ.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "xưởng lắp ráp" 7 ví dụ từ myCall đến myBind phức tạp. Đọc kèm file code để tự tay viết lại từng bước.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | myCall cơ bản | Tự viết lại `call` bằng attach-property tạm lên context. | [📄 `10-...ban.js`](examples/10-vi-du-1-mycall-co-ban.js) |
| 2 | myApply cơ bản | Tự viết lại `apply` nhận mảng đối số rồi spread vào fn. | [📄 `11-...ban.js`](examples/11-vi-du-2-myapply-co-ban.js) |
| 3 | myBind cơ bản | Tự viết lại `bind` trả về hàm mới đã khóa `this`. | [📄 `12-...ban.js`](examples/12-vi-du-3-mybind-co-ban.js) |
| 4 | Polyfill cho String.prototype.includes | Vá method `includes` cho String trên môi trường cũ. | [📄 `13-...udes.js`](examples/13-vi-du-4-polyfill-cho-string-prototype-includes.js) |
| 5 | Polyfill cho Array.prototype.forEach | Vá method `forEach` cho Array với callback + thisArg. | [📄 `14-...each.js`](examples/14-vi-du-5-polyfill-cho-array-prototype-foreach.js) |
| 6 | Polyfill cho Array.prototype.map | Vá method `map` trả về mảng kết quả mới. | [📄 `15-...map.js`](examples/15-vi-du-6-polyfill-cho-array-prototype-map.js) |
| 7 | Complex — myBind với partial application | myBind nâng cao: gom đối số bind trước, nối với đối số gọi sau. | [📄 `16-...tion.js`](examples/16-vi-du-7-complex-mybind-voi-partial-application.js) |

## 🔬 So sánh với alternatives

| Cách | Độ tin cậy | Khó bảo trì | Use case |
|------|-----------|---------|----------|
| Native built-in | ✅ Cao | ❌ Không sửa được | Production code |
| Polyfill (custom) | ⚠️ Trung bình | ✅ Sửa được | Legacy support, education |
| Babel polyfill | ✅ Cao | ❌ External dependency | Build pipeline |
| Core.js / polyfill.io | ✅ Cao | ❌ External | Production |

> **Cách đọc bảng này:** đọc theo cột "Độ tin cậy" và "Use case": production thật → dùng native hoặc thư viện chuẩn; học và support legacy → polyfill tự viết mới là lựa chọn.

## 📊 Performance & Best Practices

Mục này nói về chi phí hiệu năng và quy tắc an toàn khi viết polyfill. Đọc để không tự tay "vá" mà làm chậm cả ứng dụng.

- **Polyfill chỉ dùng khi cần thiết** — native built-in luôn nhanh hơn và đã tối ưu.
- **Dùng `Symbol`** làm property key để tránh xung đột tên.
- **Luôn kiểm tra `if (!Proto.method)`** trước khi define — tránh override native.
- **Test polyfill với edge cases** — `null`, `undefined`, sparse array, hole.
- **Arrow function không polyfill được** — không có `this` riêng nên call/apply/bind không hoạt động.
- **Performance penalty**: polyfill chậm hơn native ~2-5x do thêm bước attach/detach property.

> **Tóm gọn 1 câu:** Polyfill là "đồ tự chế": dùng khi thiếu, hiểu khi học — nhưng native luôn nhanh hơn, chỉ thêm khi `if (!Proto.method)` cho phép.

## 🔗 Liên kết chéo

- **Xem thêm:** `11_function-borrowing/01_bind` — bind native implementation
- **Xem thêm:** `11_function-borrowing/03_call` — call native implementation
- **Xem thêm:** `11_function-borrowing/04_apply` — apply native implementation
- **Xem thêm:** `11_function-borrowing/README` — overview function borrowing
- **Xem thêm:** `10_this-keyword/05_arrow-function` — arrow không polyfill được
- **Xem thêm:** `20_modern-javascript/02_destructuring-spread-rest/02_spread` — spread operator alternative
