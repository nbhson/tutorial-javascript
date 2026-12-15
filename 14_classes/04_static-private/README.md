# Classes — Static và Private — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu hai "loại thành viên đặc biệt" của class — đọc để phân biệt cái thuộc về **chính class** (static) và cái **chỉ thấy trong class** (private).

Hãy hình dung một **trung tâm đào tạo**: `static` là tấm **biển hiệu treo trước sảnh** — thuộc về tòa nhà, ai đi ngang cũng đọc được, không cần là học viên; còn `#private` là **sổ nội bộ trong phòng giám đốc** — chỉ người trong phòng (code trong class) mới mở được, cửa khóa chặt với mọi ánh nhìn bên ngoài.

Class hỗ trợ hai hình thức thành viên đặc biệt:

### 1. `static` — thuộc tính/phương thức tĩnh

- Gắn với **chính class**, không phải instance.
- Truy cập qua `ClassName.staticMethod()` / `ClassName.staticField`.
- Bên trong static method, `this` trỏ tới **class** (không phải instance).
- Không thể truy cập instance properties (`this.prop`) — chỉ static properties khác.
- Không kế thừa qua instance — `(new Child()).staticMethod()` là **lỗi**.

### 2. `#private` — trường riêng tư (ES2022)

- Thuộc tính bắt đầu bằng `#` chỉ truy cập được **bên trong class**.
- Truy cập từ ngoài (`c.#value`) → **SyntaxError** (không phải TypeError — lỗi cú pháp, phát hiện lúc compile).
- Kết hợp getter/setter (`get value()` / `set value(v)`) để kiểm soát đọc/ghi.
- Private method `#methodName()` cũng chỉ accessible trong class.
- **Không kế thừa được** — subclass không thể truy cập parent private fields.

> **Tóm gọn 1 câu:** `static` gắn với class như biển hiệu gắn với tòa nhà, `#private` khóa chặt dữ liệu nội bộ — một cái cho mọi người dùng chung, một cái ai ngoài lớp cũng không mở được.

## 📐 Cấu trúc / Cú pháp

Mục này gồm ba code mẫu: static riêng, private riêng, và cách kết hợp cả hai — đọc để thấy "biển hiệu" và "phòng kín" cùng tồn tại trong một class ra sao.

### Static syntax

> 📄 **Code ví dụ:** [`examples/01-static-syntax.js`](examples/01-static-syntax.js)

### Private syntax

> 📄 **Code ví dụ:** [`examples/02-private-syntax.js`](examples/02-private-syntax.js)

### Combined static + private

> 📄 **Code ví dụ:** [`examples/03-combined-static-private.js`](examples/03-combined-static-private.js)

## ✅ Điểm mạnh — Tại sao nên dùng

1. **`static` dùng chung** dữ liệu/hàm tiện ích không cần instance (counter, config, helper).
2. **`#private` bảo vệ** dữ liệu nội bộ — không thể sửa trực tiếp từ ngoài.
3. **Getter/setter** cho phép kiểm soát (validate) khi đọc ghi.
4. **Đúng chuẩn OOP**: đóng gói (encapsulation) thật sự.
5. **Singleton pattern** dễ implement với static + private.
6. **Namespace organization** — static methods như utility functions trong class.
7. **Compile-time enforcement** — private fields gây SyntaxError nếu truy cập sai.

> **Tóm gọn 1 câu:** `static` cho tiện ích dùng chung không cần instance, `#private` cho dữ liệu nội bộ cần bảo vệ — cặp bài trương của encapsulation trong JS.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" của static/private — chú ý bẫy 3 và 4: private không kế thừa được, và vẫn có "chẽn hẹp" qua reflection.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Static method không truy cập được instance properties** | Trong static method `this` là class — `this.x` trả `undefined` | Chỉ dùng static properties; nếu cần instance thì truyền vào tham số |
| 2 | **Private field truy cập từ ngoài → SyntaxError** | `f.#x` từ ngoài class ném `SyntaxError` ngay lúc parse | Chỉ truy cập private qua public method/getter bên trong class |
| 3 | **Private fields không kế thừa được** | Subclass chạm `this.#secret` của parent → `ReferenceError` — không visible | Truy cập dữ liệu private của cha qua public method của cha |
| 4 | **Reflection có thể access private field qua String** | Private không hiện trong `Object.keys`/`Reflect.ownKeys`, nhưng có WeakMap workaround | Xem private là "khóa trong class", không phải security tuyệt đối |
| 5 | **Static fields không share giữa subclass và parent** | `Child.count` là namespace riêng — `Parent.increment()` không làm nó đổi | Gọi/ghi static field qua đúng tên class sở hữu nó |
| 6 | **ES2022 support — browser/Node cũ không chạy được** | Private fields cần Chrome 74+/Firefox 90+/Node 12+ — môi trường cũ fail | Kiểm tra support trước khi dùng; polyfill hoặc module closure cho target cũ |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/04-bay-1-static-method-khong-truy-cap-uoc.js) · [Bẫy 2](examples/05-bay-2-private-field-truy-cap-tu-ngoai.js) · [Bẫy 3](examples/06-bay-3-private-fields-khong-ke-thua-uoc.js) · [Bẫy 4](examples/07-bay-4-reflection-co-the-access-private-field.js) · [Bẫy 5](examples/08-bay-5-static-fields-khong-share-giua-subclass.js) · [Bẫy 6](examples/09-bay-6-es2022-support-browser-node-cu-khong.js)

> **Tóm gọn 1 câu:** Static không chạm được instance, private không chạm được từ ngoài (và không kế thừa) — nhớ hai "không" này là né được nửa bẫy.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này ghép từng tính năng với đúng tình huống — đọc để chọn đúng công cụ cho từng loại dữ liệu.

1. **`static`**: bộ đếm, hằng số cấu hình, method tiện ích không cần state instance.
2. **`#private`**: bảo vệ dữ liệu nhạy cảm (mật, tiền, token nội bộ), chống sửa bậy.
3. **Getter/setter**: kiểm tra giá trị trước khi gán (age >= 0, price > 0...).
4. **Singleton pattern**: `static getInstance()`.
5. **Utility classes**: class chỉ có static methods (Math, StringUtils).
6. **Configuration management**: static config readonly.

> **Tóm gọn 1 câu:** Data "của cả class" dùng static, data "bí mật của instance" dùng `#` — getter/setter là người gác cổng ở giữa.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 7 ví dụ — từ static counter đến singleton và private method pattern.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Static method cơ bản | Static method + static field — gọi trực tiếp qua tên class | [📄 `10-...ban.js`](examples/10-vi-du-1-static-method-co-ban.js) |
| 2 | Static counter | Bộ đếm static tăng mỗi lần `new` — dùng chung cho mọi instance | [📄 `11-...counter.js`](examples/11-vi-du-2-static-counter.js) |
| 3 | Private field với getter/setter | `#value` + getter/setter validate kiểu + private method nội bộ | [📄 `12-...setter.js`](examples/12-vi-du-3-private-field-voi-getter-setter.js) |
| 4 | Full example — Static + Private combined | BankAccount: static `#nextId`, private balance, getter kiểm soát đọc | [📄 `13-...combined.js`](examples/13-vi-du-4-full-example-static-private-combined.js) |
| 5 | Singleton pattern | `static #instance` + `getInstance()` — luôn trả cùng một instance | [📄 `14-...pattern.js`](examples/14-vi-du-5-singleton-pattern.js) |
| 6 | Private method pattern | `#encrypt`/`#decrypt` private — chỉ expose qua `encode`/`decode` | [📄 `15-...pattern.js`](examples/15-vi-du-6-private-method-pattern.js) |
| 7 | Static vs Instance behavior | Static `totalBuilt`/`info()` vs instance `describe()` — gọi lộn là lỗi | [📄 `16-...behavior.js`](examples/16-vi-du-7-static-vs-instance-behavior.js) |

## 🔬 So sánh với alternatives

Mục này đặt `#private` cạnh các cách "giấu dữ liệu" đời trước — đọc để hiểu vì sao ES2022 private là phương án mạnh nhất.

| Feature | Static | Private (#) | Module closure | WeakMap |
|---------|--------|-------------|----------------|---------|
| Access from outside | Class name | ❌ SyntaxError | ❌ Không | ⚠️ Technically yes |
| Inheritance | Shared namespace | Not inherited | N/A | Not inherited |
| Browser support | All (static methods), ES2022 (fields) | ES2022+ | All | All |
| Enforced by engine | Yes | Yes | Yes (closure) | No (runtime only) |

> **Cách đọc bảng này:** so theo cột "Access from outside" — chỉ `#private` và closure chặn triệt để; WeakMap thì "tưởng khóa mà chốt cửa chỉ hờ" vì vẫn soi được qua reflection.

## 📊 Performance & Best Practices

Mục này là "tắc kíp" hiệu năng và tương thích khi dùng static/private.

- **Static methods** — không có `this` binding overhead, gọi trực tiếp qua class name nhanh hơn instance method.
- **Private fields `#`** — engine tối ưu tốt, nhưng access slightly slower public fields (negligible).
- **Private methods** — tương đương private fields về performance.
- **Singleton với static + private** — pattern an toàn, tránh multiple instances.
- **Module pattern alternative** — nếu không cần OOP, dùng module closure cho encapsulation.
- **Check browser support** — private fields cần ES2022 (Chrome 74+, Node 12+).

> **Tóm gọn 1 câu:** `#private` là khóa vững nhất JS có, đổi lại cần ES2022 — nếu không cần OOP hẳn hoi, module closure vẫn là phương án gọn.

## 🔗 Liên kết chéo

- **Xem thêm:** `14_classes/01_basics` — class basics
- **Xem thêm:** `14_classes/02_constructor` — constructor patterns
- **Xem thêm:** `14_classes/03_inheritance` — inheritance with static/private
- **Xem thêm:** `10_this-keyword/README` — this binding trong static vs instance
- **Xem thêm:** `09_functions/02_scope-closure-strict-mode/03_closure` — closure alternative to private
- **Xem thêm:** `11_function-borrowing/05_polyfill` — polyfill cho private fields (pre-ES2022)
