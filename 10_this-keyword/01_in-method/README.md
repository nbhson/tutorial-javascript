# `this` bên trong method của object — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Khi một hàm được gọi **dưới dạng method** của một object — tức cú pháp `objectName.methodName()` — JavaScript áp dụng quy tắc **implicit binding**: `this` bên trong hàm chính là **object đang gọi method đó**. Đây là quy tắc cơ bản nhất và là nền tảng cho mọi khái niệm `this` sau này. Ví von: giống như chủ ngữ trong câu tiếng Việt — "Hùng nấu cơm" thì người nấu là Hùng. Trong `obj.method()`, object đứng ngay trước dấu chấm chính là "chủ ngữ", và `this` chính là chủ ngữ đó.

Cơ chế hoạt động: khi engine gặp `obj.method()`, nó đọc toán hạng trái của dấu chấm (`obj`) và gán nó làm `this` cho execution context của `method`. Điều này xảy ra **tại thời điểm gọi** (runtime), không phải tại thời điểm khai báo. Vì vậy cùng một method, gọi từ object khác nhau sẽ cho `this` khác nhau.

Một điểm quan trọng: với **nested object** (object lồng nhau), `this` luôn trỏ tới **object trực tiếp sở hữu method** — tức object đứng ngay trước dấu chấm cuối cùng trong chuỗi gọi, không phải object ngoài cùng.

```
obj.inner.method()  →  this = obj.inner  (không phải obj)
```

> **Tóm gọn 1 câu:** `this` trong method là "chủ ngữ đứng ngay trước dấu chấm" — ai gọi method thì `this` là người đó, xác định lúc gọi chứ không phải lúc khai báo.

## 📐 Cấu trúc / Cú pháp

Mục này tổng hợp các cú pháp gọi method và hành vi `this` tương ứng — đọc để biết cách gọi nào giữ được "chủ ngữ".

### Cú pháp gọi method

| Cú pháp | Cách gọi | `this` |
|---------|----------|--------|
| `obj.method()` | Gọi trực tiếp qua object | `obj` |
| `obj.nested.method()` | Gọi qua object lồng | `obj.nested` |
| `(obj.method)()` | Tách ra biến rồi gọi | ❌ default binding (không phải `obj`) |
| `obj["method"]()` | Gọi qua key string | `obj` |

> **Cách đọc bảng này:** mỗi dòng là một cách gọi method; hai cột đầu cho thấy cú pháp, cột **`this`** trả lời "chủ ngữ của câu gọi là ai". Chú ý dòng `(obj.method)()` — tách khỏi object là mất `this`.

### So sánh implicit vs explicit

> 📄 **Code ví dụ:** [`examples/01-so-sanh-implicit-vs-explicit.js`](examples/01-so-sanh-implicit-vs-explicit.js)

> **Tóm gọn 1 câu:** Implicit binding là "chủ ngữ tự nhiên": gọi qua dấu chấm thì `this` tự nhận object đứng trước chấm — muốn ép chủ ngữ bằng tay thì dùng `call`/`apply`/`bind`.

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này tóm lại vì sao quy tắc implicit binding hữu ích — nó là nền móng của phong cách lập trình hướng object trong JS.

1. **Code hướng object tự nhiên** — method truy cập trực tiếp dữ liệu của object chứa nó.
2. **Cùng method, khác object** — method `getInfo()` hoạt động đúng với bất kỳ object nào gọi nó.
3. **Không cần biến toàn cục** — dữ liệu đóng gói trong object, an toàn và sạch.
4. **Dễ mở rộng** — thêm object mới, chỉ cần đảm bảo có cùng cấu trúc method.
5. **Tiền đề cho prototype/class** — hiểu implicit binding là bước đầu học OOP trong JS.
6. **Hiệu suất tốt** — method trên object literal hoặc prototype đều nhanh, không tốn overhead.
7. **Debug dễ** — `console.log(this)` trong method cho thấy đúng object đang gọi.
8. **Tương thích với nhiều pattern** — function constructor, object literal, class đều dùng chung cơ chế.

> **Tóm gọn 1 câu:** Implicit binding giúp method "tự biết mình làm việc cho ai" — cùng một công thức, mỗi object gọi là dùng đúng dữ liệu của object đó.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" của `this` trong method — đọc để biết những tình huống nào làm "chủ ngữ" rời khỏi dấu chấm.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | Tách method ra biến — mất `this` ([📄 `02-...his.js`](examples/02-bay-1-tach-method-ra-bien-mat-this.js)) | Gọi `fn()` sau khi gán `const fn = obj.method` khiến `this` rớt khỏi object (default binding) | Dùng `.bind(obj)` hoặc bọc lại `() => obj.method()` khi truyền đi |
| 2 | Nested object — `this` là object trực tiếp, không phải object ngoài ([📄 `03-...ruc.js`](examples/03-bay-2-nested-object-this-la-object-truc.js)) | `obj.inner.method()` cho `this = obj.inner`, không phải `obj` — dễ nhầm "chủ ngữ" khi object lồng nhau | Nhớ quy tắc: object đứng ngay trước dấu chấm cuối cùng là `this`; không giả định `this` là object ngoài cùng |
| 3 | Arrow function làm method — `this` sai ([📄 `04-...sai.js`](examples/04-bay-3-arrow-function-lam-method-this-sai.js)) | Arrow function không có `this` riêng — nó kế thừa `this` từ scope khai báo, method "đọc" sai object | Dùng function thường cho method; chỉ dùng arrow cho callback bên trong |
| 4 | Callback trong method mất context ([📄 `05-...ext.js`](examples/05-bay-4-callback-trong-method-mat-context.js)) | Truyền `obj.method` trực tiếp làm callback khiến nó chạy mất `this` của object | Bọc `() => obj.method()` hoặc dùng `.bind(obj)` khi truyền callback |
| 5 | Phương thức gọi qua prototype chain ([📄 `06-...ain.js`](examples/06-bay-5-phuong-thuc-goi-qua-prototype-chain.js)) | Method kế thừa từ prototype vẫn giữ đúng `this` là instance gọi nó — nhưng tách ra thì vẫn mất context như bẫy 1 | Hiểu method prototype chia sẻ qua chain; vẫn gọi qua instance (`inst.method()`) để giữ `this` |

> **Tóm gọn 1 câu:** Quy tắc vàng: `this` là object đứng ngay trước dấu chấm **tại thời điểm gọi** — tách biến, bọc `()`, hay dùng arrow đều làm rớt "chủ ngữ" đó.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này là thực đơn tình huống — nơi implicit binding phát huy tác dụng trong code thật, từ model đến API client.

1. **Tạo object model** — `const user = { name, role, whoAmI() {...} }` — mỗi user có hành vi riêng.
2. **Form validation** — method `validate()` đọc `this.inputs` để kiểm tra.
3. **State management** — object có `state`, `setState()`, `getState()` truy cập bằng `this`.
4. **API client wrapper** — object `const api = { baseUrl, get(url) {...} }` dùng `this.baseUrl`.
5. **Component pattern (trước React)** — object đại diện component, method render DOM.
6. **Utility module** — object chứa các helper function dùng chung `this.config`.

> **Tóm gọn 1 câu:** Dù bạn có bao nhiêu object "chung khuôn", chỉ cần gọi qua dấu chấm là method tự biết lấy dữ liệu của đúng chủ nhân nó.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này gồm 5 ví dụ đi từ cơ bản đến nâng cao — đọc code theo thứ tự là thấy được cả phần "đúng" lẫn phần "mất context".

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Method cơ bản | Method đơn giản trên object literal — `this` là object gọi nó | [📄 `07-...ban.js`](examples/07-vi-du-1-method-co-ban.js) |
| 2 | Nested object — `this` đúng object trực tiếp | Object lồng nhau: `this` trỏ object đứng ngay trước dấu chấm cuối | [📄 `08-...ect.js`](examples/08-vi-du-2-nested-object-this-ung-object.js) |
| 3 | Same method, different objects | Cùng một method gọi từ nhiều object khác nhau — mỗi lần cho `this` khác | [📄 `09-...cts.js`](examples/09-vi-du-3-same-method-different-objects.js) |
| 4 | Method trên prototype (hiểu sâu hơn) | Method định nghĩa trên prototype vẫn nhận đúng `this` là instance gọi nó | [📄 `10-...sau.js`](examples/10-vi-du-4-method-tren-prototype-hieu-sau.js) |
| 5 | Mất context — bài tập tự sửa | Bài tập thực hành: phát hiện và sửa các tình huống mất `this` | [📄 `11-...tu.js`](examples/11-vi-du-5-mat-context-bai-tap-tu.js) |

> **Tóm gọn 1 câu:** Từ method cơ bản đến bài tập sửa mất context — mỗi ví dụ là một lần "soi chủ ngữ trước dấu chấm".

## 🔬 So sánh với alternatives

Mục này đặt implicit binding cạnh các cách kiểm soát `this` khác — đọc để biết lúc nào nên ép `this` bằng tay.

| Cách tiếp cận | Ưu điểm | Nhược điểm |
|---------------|---------|------------|
| `obj.method()` implicit binding | Tự động, gọn, chuẩn | Dễ mất context nếu tách biến |
| `Function.prototype.call(obj)` | Ép this tường minh | Dài dòng hơn, không tự động |
| Arrow function method | Không bao giờ mất context | Không thể dùng làm method đúng nghĩa |
| `.bind(obj)` | Giữ context khi truyền callback | Tạo hàm mới, overhead nhẹ |

> **Cách đọc bảng này:** mỗi dòng là một cách kiểm soát `this`; cột **Ưu điểm / Nhược điểm** cân nhắc giúp bạn. Implicit binding là mặc định, các dòng còn lại là "phao cứu sinh" khi context bị rớt.

## 📊 Performance & Best Practices

Mục này nói về bộ nhớ và thói quen viết tốt — đọc để method của bạn vừa đúng `this` vừa không tốn bộ nhớ thừa.

- **Method trong object literal** được tạo lại mỗi lần khởi tạo object — nếu object tạo nhiều lần, method được copy nhiều lần. prefers prototype.
- **Method trên prototype** — chỉ tồn tại 1 bản, tất cả instance chia sẻ → tiết kiệm bộ nhớ.
- Luôn dùng **strict mode** để phát hiện sớm lỗi `this` mất context (trả về `undefined` thay vì `window`).
- Không bao giờ dùng arrow function làm method của object nếu cần `this` trỏ object.

> **Tóm gọn 1 câu:** Gọi qua dấu chấm là cách giữ `this` đơn giản nhất — còn method dùng chung cho nhiều instance thì chuyển lên prototype để chỉ có một bản.

## 🔗 Liên kết chéo

- **Xem thêm:** `10_this-keyword/02_in-function` — default binding khi tách method
- **Xem thêm:** `10_this-keyword/03_alone` — global `this` ở scope ngoài
- **Xem thêm:** `11_function-borrowing/01_bind` — cách sửa bằng `bind`
- **Xem thêm:** `14_classes/01_basics` — class kế thừa cơ chế method prototype
- **Xem thêm:** `02_data-types/02_objects-and-prototype/01_object-basics` — nền tảng object
