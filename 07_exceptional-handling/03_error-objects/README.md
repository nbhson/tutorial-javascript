# Error Objects — Các đối tượng lỗi chuẩn (Thực hành chi tiết) — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu "họ hàng lỗi chuẩn" của JavaScript — mỗi loại lỗi một "họ", mỗi em sinh ra trong một tình huống riêng. Đọc để nhận diện lỗi qua `name`, đọc thông điệp qua `message`, truy vết qua `stack`.

JavaScript cung cấp sẵn các **"họ" lỗi chuẩn** (built-in error types) để biểu thị từng kiểu lỗi khác nhau. Tất cả đều kế thừa từ `Error` và có ba thuộc tính quan trọng:

| Thuộc tính | Mô tả |
|---|---|
| `name` | Tên loại lỗi (`"TypeError"`, `"SyntaxError"`, ...) |
| `message` | Mô tả chi tiết lỗi |
| `stack` | Dấu vết ngăn xếp gọi hàm — giúp debug chính xác vị trí lỗi |

> **Cách đọc bảng này:** đây là "hộp chiếu hồ sơ" của một Error object — `name` là họ, `message` là lời khai, `stack` là dấu vết hành trình. Khi debug, đọc theo thứ tự name → message → stack là nhanh nhất.

Các loại lỗi chuẩn phổ biến:

| Loại | Khi nào xuất hiện | Ví dụ |
|---|---|---|
| `Error` | Lỗi chung, hoặc do bạn `throw new Error(...)` | `throw new Error("something went wrong")` |
| `TypeError` | Gọi hàm/đọc thuộc tính sai kiểu | `null.f()`, `undefined()` |
| `ReferenceError` | Truy cập biến chưa khai báo | `console.log(undeclaredVar)` |
| `SyntaxError` | Sai cú pháp (thường gặp khi `eval` chuỗi sai) | `eval("a b")` |
| `RangeError` | Số nằm ngoài phạm vi hợp lệ | `new Array(-1)`, đệ quy vô hạn |
| `URIError` | Dùng hàm URI với chuỗi sai quy tắc | `decodeURIComponent("%")` |

> **Cách đọc bảng này:** đây là "hồ sơ nhân dạng" từng họ lỗi — cột **Khi nào xuất hiện** chính là cách nhận diện. Nhìn lỗi trong console, dò cột này là biết ngay "họ hàng nào" đang la làng.

File `app.js` trong thư mục có ba lần kiểm chứng điển hình:
1. `null.f()` → `TypeError` (`e.name === "TypeError"`, `instanceof TypeError` là `true`).
2. `eval("a b")` → `SyntaxError` (chuỗi không phải cú pháp hợp lệ).
3. `new RangeError("range").name` → `"RangeError"`.

**Cơ chế bên trong**: khi lỗi xảy ra, engine tạo một instance của error class tương ứng, điền vào `name`, `message`, và `stack`. `stack` là chuỗi mô tả call stack tại thời điểm throw — mỗi dòng là một frame hàm, giúp truy vết từ lỗi đến nguyên nhân gốc. Hãy hình dung `stack` như sổ điểm danh ngược: bắt đầu từ chỗ đổ vỡ, lần ngược về từng người (hàm) có mặt tại hiện trường.

> **Tóm gọn 1 câu:** Error object là "hồ sơ sự cố" chuẩn: `name` cho biết họ lỗi, `message` mô tả chuyện gì, `stack` chỉ nguyên nhân gốc — và bạn có thể tạo "họ riêng" bằng subclass.

## 📐 Cấu trúc / Cú pháp

Mục này hướng dẫn ba thao tác cơ bản: tạo Error object, kiểm tra loại lỗi (instanceof), và đọc các thuộc tính — mỗi thao tác một file code.

### Tạo Error objects
> 📄 **Code ví dụ:** [`examples/01-tao-error-objects.js`](examples/01-tao-error-objects.js)

### Kiểm tra loại lỗi
> 📄 **Code ví dụ:** [`examples/02-kiem-tra-loai-loi.js`](examples/02-kiem-tra-loai-loi.js)

### Error properties
> 📄 **Code ví dụ:** [`examples/03-error-properties.js`](examples/03-error-properties.js)

> **Tóm gọn 1 câu:** Tạo lỗi bằng `new TypeError(...)`, phân loại bằng `instanceof`, đọc chi tiết bằng `name`/`message`/`stack` — ba bước đó là toàn bộ kỹ năng cơ bản.

## ✅ Điểm mạnh

Mục này kể 10 "sở trường" của hệ thống error chuẩn — từ stack trace tự động cho tới error cause chaining (ES2022).

1. **Chuẩn hóa thông tin lỗi**: `name` + `message` + `stack`, ai cũng hiểu được — không cần docs riêng.
2. **Phân loại lỗi bằng `instanceof` và `name`** → viết `catch` theo từng loại lỗi cụ thể, xử lý đúng cách.
3. **Kế thừa từ `Error`** nên dùng chung được với tất cả cấu trúc xử lý lỗi (`try/catch`, promises, async/await).
4. **Giúp debug nhanh**: nhìn `name` biết ngay lỗi kiểu gì (gọi sai phương thức, biến thiếu, cú pháp sai...).
5. **Có thể tự tạo subclass của `Error`** cho lỗi nghiệp vụ của dự án — thêm `code`, `field`, `status` tùy chỉnh.
6. **`stack` trace tự động** — biết chính xác file/dòng nào, hàm nào gọi, giúp fix bug nhanh hơn nhiều.
7. **Browser và Node.js đều support** — cross-platform error handling.
8. **Error cause chaining** (ES2022) — `new Error("wrapper", { cause: innerError })` giữ lại chain lỗi.
9. **Có thể serialize** — `JSON.stringify` bỏ qua `stack`, nhưng `message` và `name` vẫn giữ được.
10. **Internationalization friendly** — `message` có thể chứa tiếng Việt, dễ hiển thị cho user.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "ghi chú từ hiện trường tai nạn" — 7 hiểu lầm và hạn chế với error objects: nhầm TypeError, lỗi cú pháp không bắt được, stack bị cắt ngắn...
1. **Nhầm lẫn `TypeError`**: là do **thao tác trên giá trị sai kiểu** (như `null.f()`, gọi số như hàm), chứ không phải "kiểu dữ liệu sai khi so sánh".
   > 📄 **Code ví dụ:** [`examples/04-bay-thuong-gap-han-che.js`](examples/04-bay-thuong-gap-han-che.js)

2. **Lỗi cú pháp của chương trình** (file JS bị sai cú pháp) không bắt được bằng `try...catch` — nó xảy ra lúc parse, không phải lúc chạy.
   > 📄 **Code ví dụ:** [`examples/05-bay-thuong-gap-han-che.js`](examples/05-bay-thuong-gap-han-che.js)

3. **Dùng `instanceof` đáng tin hơn** so với đọc chuỗi `message` — vì message có thể được tùy biến, còn `instanceof` dựa vào prototype chain.
   > 📄 **Code ví dụ:** [`examples/06-bay-thuong-gap-han-che.js`](examples/06-bay-thuong-gap-han-che.js)

4. **Khi phải handle mọi kiểu lỗi**, đừng chỉ dựa vào `TypeError` — có cả `EvalError`, `URIError`, lỗi custom, lỗi từ third-party library.
   > 📄 **Code ví dụ:** [`examples/07-bay-thuong-gap-han-che.js`](examples/07-bay-thuong-gap-han-che.js)

5. **`stack` trace có thể bị truncate** trong browser nếu error được tạo sớm (trước khi throw).
6. **Error objects tạo overhead** — không nên tạo quá nhiều trong vòng lặp tight.
7. **Một số lỗi không có `stack`** — ví dụ lỗi từ `eval()` trong một số environment.

> **Tóm gọn 1 câu:** Error object chuẩn là công cụ debug mạnh nhưng không toàn năng — nhớ được "TypeError là thao tác sai kiểu" và "lỗi parse không try/catch được" là tránh được phần lớn hiểu lầm.

## 💡 Khi nào dùng

Mục này là "7 tình huống tận dụng họ lỗi chuẩn" — từ hiển thị thông báo thân thiện cho tới map lỗi sang HTTP status.

1. **Bắt lỗi và hiển thị thông báo phù hợp** theo từng loại lỗi — TypeError hiện "Sai kiểu dữ liệu", SyntaxError hiện "Cấu trúc dữ liệu sai".
2. **Debug ngay tại console**: đọc `e.name`/`e.message`/`e.stack` để truy vết nhanh.
3. **`JSON.parse` / `eval`** — bắt `SyntaxError` để xử lý chuỗi đầu vào xấu, fallback sang default.
4. **Viết guard cho thư viện**: `throw new TypeError("tham số phải là number")` — self-documenting API.
5. **Giám sát lỗi sản phẩm** (Sentry, logging) dựa trên `name` và `stack` — group lỗi theo type.
6. **Validation layer** — throw specific error types cho từng trường validation fail.
7. **API error responses** — map error type to HTTP status code (TypeError → 400, RangeError → 422).

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng triển lãm từng họ lỗi" — mỗi họ một ví dụ thật (TypeError, SyntaxError, RangeError...), rồi nâng dần lên custom subclass và error cause.

### Ví dụ 1: TypeError — null.f() (file `app.js`)
> 📄 **Code ví dụ:** [`examples/08-vi-du-1-typeerror-null-f-file-app.js`](examples/08-vi-du-1-typeerror-null-f-file-app.js)

### Ví dụ 2: SyntaxError — eval chuỗi sai (file `app.js`)
> 📄 **Code ví dụ:** [`examples/09-vi-du-2-syntaxerror-eval-chuoi-sai-file.js`](examples/09-vi-du-2-syntaxerror-eval-chuoi-sai-file.js)

### Ví dụ 3: RangeError — constructor mảng âm (file `app.js`)
> 📄 **Code ví dụ:** [`examples/10-vi-du-3-rangeerror-constructor-mang-am-file.js`](examples/10-vi-du-3-rangeerror-constructor-mang-am-file.js)

### Ví dụ 4: ReferenceError — biến chưa khai báo
> 📄 **Code ví dụ:** [`examples/11-vi-du-4-referenceerror-bien-chua-khai-bao.js`](examples/11-vi-du-4-referenceerror-bien-chua-khai-bao.js)

### Ví dụ 5: URIError — decodeURIComponent chuỗi sai
> 📄 **Code ví dụ:** [`examples/12-vi-du-5-urierror-decodeuricomponent-chuoi-sai.js`](examples/12-vi-du-5-urierror-decodeuricomponent-chuoi-sai.js)

### Ví dụ 6: Custom Error subclass
> 📄 **Code ví dụ:** [`examples/13-vi-du-6-custom-error-subclass.js`](examples/13-vi-du-6-custom-error-subclass.js)

### Ví dụ 7: Phân loại lỗi bằng instanceof trong catch
> 📄 **Code ví dụ:** [`examples/14-vi-du-7-phan-loai-loi-bang-instanceof.js`](examples/14-vi-du-7-phan-loai-loi-bang-instanceof.js)

### Ví dụ 8: Error cause chaining (ES2022)
> 📄 **Code ví dụ:** [`examples/15-vi-du-8-error-cause-chaining-es2022.js`](examples/15-vi-du-8-error-cause-chaining-es2022.js)

### Ví dụ 9: Map lỗi sang HTTP status
> 📄 **Code ví dụ:** [`examples/16-vi-du-9-map-loi-sang-http-status.js`](examples/16-vi-du-9-map-loi-sang-http-status.js)

### Ví dụ 10: Logger errors with context
> 📄 **Code ví dụ:** [`examples/17-vi-du-10-logger-errors-with-context.js`](examples/17-vi-du-10-logger-errors-with-context.js)

## 🔬 So sánh với alternatives

| Phương án | Ưu điểm | Nhược điểm | Phù hợp khi |
|---|---|---|---|
| Built-in Error types | Chuẩn, có sẵn, `instanceof` works | Hạn chế loại lỗi | Lỗi runtime thông thường |
| Custom Error subclass | Mở rộng thêm field/code | Cần viết thêm code | Business logic errors |
| String throw | Đơn giản | Mất stack, khó debug | Quick scripts, không production |
| Object throw | Tự do cấu trúc | Không có stack, không instanceof | API internal, non-standard |
| Result/Either (thư viện) | Functional, type-safe | Cần thư viện | Enterprise FP codebase |

> **Cách đọc bảng này:** mỗi hàng là một "cách gói thông tin lỗi" — cột **Phù hợp khi** là lời khuyên trực tiếp. Hàng "String throw" và "Object throw" có nhược điểm rất nghiêm trọng (mất stack, không instanceof) — chỉ dùng cho script chơi, đừng mang vào production.

## 📊 Performance & Best Practices

Mục này chốt chuyện hiệu năng (tạo Error tốn microgiây vì capture stack) và danh sách best practices "giáo trình chuẩn".

**Performance**: Tạo Error object có overhead nhỏ (~microseconds) do cần capture stack trace. Trong **vòng lặp tight** (>100k), nên tránh tạo Error — dùng guard clause thay thế.

**Best practices**:
- Luôn **throw Error object** thay vì string/number — có stack trace để debug.
- Dùng **`instanceof`** để phân loại lỗi — robust hơn so với đọc chuỗi `message`.
- Tạo **custom Error subclass** cho business logic errors — thêm `code`, `field`, `status`.
- Luôn **log lỗi** trong `catch` — đừng swallow im lặng.
- **Re-throw** lỗi không biết cách xử lý — đừng bắt mọi thứ.
- Dùng **Error cause** (ES2022) để giữ chain lỗi: `new Error("wrapper", { cause: inner })`.
- Tránh **tạo Error trong vòng lặp** — dùng sentinel value thay thế nếu performance quan trọng.
- Map lỗi sang **HTTP status code** trong API layer — TypeError → 400, RangeError → 422.

## 🔗 Liên kết chéo

Mục này là "bản chỉ đường" sang các bài liên quan trong nhóm xử lý lỗi và hàm.

- Throw lỗi: `07_exceptional-handling/01_throw/` — cách dùng `throw` đúng chuẩn.
- Try/Catch/Finally: `07_exceptional-handling/02_try-catch-finally/` — thứ tự hoạt động, finally lồng.
- Tổng quan Exceptional Handling: `07_exceptional-handling/README.md` — khái niệm cốt lõi.
- Hàm và throw: `09_functions/01_parameters-and-arrow/` — throw lỗi trong hàm khi tham số sai.
- Strict mode: `09_functions/02_scope-closure-strict-mode/01_strict-mode/` — strict mode phát hiện lỗi sớm hơn.
- Arrow functions: `09_functions/01_parameters-and-arrow/03_arrow-functions/` — arrow function trong error handling context.
