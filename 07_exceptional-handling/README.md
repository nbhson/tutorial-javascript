# Xử lý ngoại lệ (Exceptional Handling) — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này là "bản đồ tổng thể" của xử lý lỗi: exception là gì, khi nào nó bị ném, và bộ ba công cụ nào giúp bạn kiểm soát. Đọc để có bức tranh lớn trước khi đi vào từng bài chi tiết.

**Xử lý ngoại lệ** (exception handling) là kỹ thuật **kiểm soát lỗi** để chương trình không "chết" giữa chừng khi có lỗi xảy ra. Trong JavaScript, khi một lỗi phát sinh (gọi hàm sai đối số, truy cập thuộc tính của `null`, parse JSON thất bại...), engine sẽ **ném ra một exception** — nếu không có gì bắt nó, chương trình dừng hẳn và in stack trace ra console (cảnh "màn hình đỏ" mà mọi lập trình viên đều gặp).

Ví von: lỗi chưa được bắt giống như quả bóng ném vào phòng khách không ai bắt — bay loạn xạ rồi đập vỡ đồ (crash app); exception handling là xếp sẵn người đứng ở các góc phòng để hứng bóng đúng chỗ.

JavaScript cung cấp bộ ba công cụ xử lý lỗi:

| Từ khóa | Vai trò | Hành vi |
|---|---|---|
| `throw` | Chủ động ném lỗi | Dừng luồng hiện tại, truyền thông tin lỗi ra ngoài |
| `try` | Khối thử nghiệm | Chạy code có thể gây lỗi |
| `catch` | Khối bắt lỗi | Chạy khi có lỗi được ném trong `try` |
| `finally` | Khối dọn dẹp | **Luôn chạy** dù có lỗi hay không, có `return` hay `throw` trong `try` |

> **Cách đọc bảng này:** đọc theo vai "vở kịch 4 nhân vật" — `throw` là người ném bóng, `try` là sân chơi có rủi ro, `catch` là người hứng bóng, `finally` là nhân viên dọn sân luôn có mặt sau cùng.

**Base error types** (`Error`, `TypeError`, `ReferenceError`, `SyntaxError`, `RangeError`, `URIError`) đều kế thừa từ `Error` và có 3 thuộc tính quan trọng: `name` (tên lỗi), `message` (mô tả), `stack` (dấu vết ngăn xếp gọi hàm).

Khi lỗi không được bắt, chương trình sẽ dừng và in stack trace — đúng cái cảnh "trang web đã dừng phản hồi" mà ai lập trình lâu ngày cũng từng gặp. Hiểu cơ chế này giúp bạn viết code **resilient** (kiên cường) — tiếp tục hoạt động ngay cả khi có lỗi.

> **Tóm gọn 1 câu:** Xử lý ngoại lệ là đặt người hứng bóng đúng chỗ: `throw` ném, `try` thử, `catch` hứng, `finally` dọn dẹp — bóng nào cũng có người rước thì app không sập.

## 📐 Cấu trúc / Cú pháp

Mục này điểm qua 4 dạng cú pháp trọng tâm của nhóm — mỗi dạng một file code, chi tiết đầy đủ nằm ở các bài con.

### `try...catch...finally`
> 📄 **Code ví dụ:** [`examples/01-try-catch-finally.js`](examples/01-try-catch-finally.js)

### `throw` — Ném lỗi chủ động
> 📄 **Code ví dụ:** [`examples/02-throw-nem-loi-chu-ong.js`](examples/02-throw-nem-loi-chu-ong.js)

### Error Objects
> 📄 **Code ví dụ:** [`examples/03-error-objects.js`](examples/03-error-objects.js)

### Catch không cần tham số (ES2019)
> 📄 **Code ví dụ:** [`examples/04-catch-khong-can-tham-so-es2019.js`](examples/04-catch-khong-can-tham-so-es2019.js)

## ✅ Điểm mạnh

Mục này kể 10 lợi ích khi xử lý lỗi bài bản — từ "app không chết oan" cho tới dễ viết unit test.

1. **Chương trình không chết oan**: lỗi được kiểm soát và thông báo thân thiện thay vì treo app.
2. **Tách biệt logic và xử lý lỗi**: code chính gọn gàng, phần xử lý lỗi gom vào `catch`.
3. **`finally` đảm bảo dọn dẹp** trong mọi trường hợp — kể cả khi có `return` hoặc `throw` trong `try`.
4. **Throw được mọi giá trị** → linh hoạt trong việc truyền thông tin lỗi tùy ngữ cảnh.
5. Error objects chuẩn giúp phân biệt loại lỗi bằng `instanceof`, `name` hoặc `message`.
6. **Catch không cần tham số** (ES2019) — gọn hơn khi chỉ cần `finally`.
7. **Stack trace** (`error.stack`) giúp debug nhanh — biết chính xác lỗi xảy ra ở file/dòng nào.
8. **Custom Error subclasses** — tạo lớp lỗi riêng cho business logic của dự án.
9. **Graceful degradation** — fallback sang dữ liệu mặc định khi API lỗi, thay vì crash.
10. **Testable** — dễ viết unit test kiểm tra các path lỗi (error paths).

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "ghi chú từ hiện trường tai nạn" — 6 bẫy kinh điển: throw string mất stack, lỗi async lọt lưới, nuốt lỗi im lặng...

1. **Ném string/object thay vì Error object** — mất `stack` trace, khó debug.
   > 📄 **Code ví dụ:** [`examples/05-bay-thuong-gap-han-che.js`](examples/05-bay-thuong-gap-han-che.js)

2. **`try...catch` chỉ bắt lỗi đồng bộ** — lỗi trong callback, promise, `setTimeout` không bị bắt trực tiếp.
   > 📄 **Code ví dụ:** [`examples/06-bay-thuong-gap-han-che.js`](examples/06-bay-thuong-gap-han-che.js)

3. **`finally` có thể che lấp lỗi gốc** — nếu `finally` tự ném lỗi, lỗi đó sẽ override lỗi từ `try`.
   > 📄 **Code ví dụ:** [`examples/07-bay-thuong-gap-han-che.js`](examples/07-bay-thuong-gap-han-che.js)

4. **Lạm dụng `try...catch` để "nuốt" lỗi** — bỏ `console.error` trong `catch` khiến việc debug sau này cực kỳ khó.
   > 📄 **Code ví dụ:** [`examples/08-bay-thuong-gap-han-che.js`](examples/08-bay-thuong-gap-han-che.js)

5. **Overhead performance** — `try...catch` có chi phí nhỏ khi không có lỗi, nhưng đáng kể trong vòng lặp tight.
   > 📄 **Code ví dụ:** [`examples/09-bay-thuong-gap-han-che.js`](examples/09-bay-thuong-gap-han-che.js)

6. **Catch tất cả lỗi chung chung** — không phân biệt loại lỗi, khó xử lý đúng cách.
   > 📄 **Code ví dụ:** [`examples/10-bay-thuong-gap-han-che.js`](examples/10-bay-thuong-gap-han-che.js)

> **Tóm gọn 1 câu:** Bẫy xử lý lỗi đều xoay quanh hai chữ: "ném sai" (string thay Error) và "bắt sai" (bắt nhầm chỗ, nuốt lỗi im lặng).

## 💡 Khi nào dùng

Mục này là "8 tình huống nên trải mạng an toàn" — từ validate input, gọi API cho tới retry và transaction.

1. **Thẩm định dữ liệu đầu vào** — chia cho 0, nhập sai định dạng, JSON lỗi cú pháp.
2. **Gọi API / đọc file** — mạng không ổn định, cần bắt lỗi và thông báo graceful.
3. **Phân tích cú pháp** — `JSON.parse`, `eval` — dễ ném lỗi với input không hợp lệ.
4. **Code thư viện/helper** — `throw` lỗi rõ ràng cho người dùng hàm biết đã truyền sai tham số.
5. **Dọn dẹp tài nguyên bắt buộc** — đóng modal, xóa spinner, ngắt kết nối — đặt ở `finally`.
6. **Tầng giao diện** — catch lỗi từ deep call stack, hiển thị toast/message thân thiện.
7. **Transaction database** — rollback nếu có lỗi giữa chừng, commit nếu mọi thứ OK.
8. **Retry logic** — catch lỗi network, thử lại N lần trước khi báo failure.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập 10 bài" — gom ví dụ từ cả 3 bài con (throw, try/catch, error objects) cộng thêm pattern thực chiến như retry và JSON fallback.

### Ví dụ 1: `throw` cơ bản (file `app.js` trong `01_throw/`)
> 📄 **Code ví dụ:** [`examples/11-vi-du-1-throw-co-ban-file-app.js`](examples/11-vi-du-1-throw-co-ban-file-app.js)

### Ví dụ 2: `try...catch...finally` (file `app.js` trong `02_try-catch-finally/`)
> 📄 **Code ví dụ:** [`examples/12-vi-du-2-try-catch-finally-file-app.js`](examples/12-vi-du-2-try-catch-finally-file-app.js)

### Ví dụ 3: Finally lồng trong finally (file `app.js` trong `02_try-catch-finally/`)
> 📄 **Code ví dụ:** [`examples/13-vi-du-3-finally-long-trong-finally-file.js`](examples/13-vi-du-3-finally-long-trong-finally-file.js)

### Ví dụ 4: Error objects — phân biệt TypeError, SyntaxError, RangeError (file `app.js` trong `03_error-objects/`)
> 📄 **Code ví dụ:** [`examples/14-vi-du-4-error-objects-phan-biet-typeerror.js`](examples/14-vi-du-4-error-objects-phan-biet-typeerror.js)

### Ví dụ 5: Custom Error subclass
> 📄 **Code ví dụ:** [`examples/15-vi-du-5-custom-error-subclass.js`](examples/15-vi-du-5-custom-error-subclass.js)

### Ví dụ 6: Retry logic với try/catch
> 📄 **Code ví dụ:** [`examples/16-vi-du-6-retry-logic-voi-try-catch.js`](examples/16-vi-du-6-retry-logic-voi-try-catch.js)

### Ví dụ 7: Finally đảm bảo cleanup
> 📄 **Code ví dụ:** [`examples/17-vi-du-7-finally-am-bao-cleanup.js`](examples/17-vi-du-7-finally-am-bao-cleanup.js)

### Ví dụ 8: JSON.parse với fallback
> 📄 **Code ví dụ:** [`examples/18-vi-du-8-json-parse-voi-fallback.js`](examples/18-vi-du-8-json-parse-voi-fallback.js)

### Ví dụ 9: Error handling trong callback (phải dùng try/catch bên trong)
> 📄 **Code ví dụ:** [`examples/19-vi-du-9-error-handling-trong-callback-phai.js`](examples/19-vi-du-9-error-handling-trong-callback-phai.js)

### Ví dụ 10: Không bắt lỗi async trong try đồng bộ
> 📄 **Code ví dụ:** [`examples/20-vi-du-10-khong-bat-loi-async-trong.js`](examples/20-vi-du-10-khong-bat-loi-async-trong.js)

## 🔬 So sánh với alternatives

| Phương án | Ưu điểm | Nhược điểm | Phù hợp khi |
|---|---|---|---|
| `try...catch` | Bắt lỗi runtime, cấu trúc rõ ràng | Chỉ bắt lỗi đồng bộ trong khối | Lỗi có thể dự đoán, cần fallback |
| `throw` + kiểm tra return value | Không cần try/catch, code phẳng | Phải kiểm tra mọi return, dễ bỏ sót | API đơn giản, lỗi hiếm |
| Promise `.catch()` | Xử lý async error, chainable | Chỉ áp dụng cho promise-based code | Async operations, fetch, DB queries |
| `async/await` + try/catch | Code đồng bộ hóa, dễ đọc | Tương tự try/catch về mặt error handling | Modern async code |
| Guard clauses | Phòng lỗi từ đầu, không cần catch | Không bắt được mọi lỗi runtime | Input validation, early exit |
| Result/Either pattern (thư viện) | Functional, explicit về success/failure | Cần thư viện, học curve | Codebase functional, enterprise |

> **Cách đọc bảng này:** mỗi hàng là một "trường phái" phòng hộ — cột **Phù hợp khi** là câu trả lời nhanh nhất. Quy tắc chọn chung: sync → try/catch, async → await + try/catch hoặc `.catch()`, validation đầu vào → guard clause.

## 📊 Performance & Best Practices

Mục này chốt chuyện hiệu năng và tổng hợp "quy tắc 3 không" — danh sách ngắn nhưng đáng nhớ thuộc lòng.

**Performance**: `try...catch` có **overhead nhỏ** ngay cả khi không có lỗi (engine phải setup exception handling frame). Trong vòng lặp tight (>100k iter), nên dùng **guard clause** thay thế.

**Best practices**:
- Luôn `throw new Error(...)` thay vì `throw "string"` — có `stack` trace để debug.
- Log lỗi trong `catch` — đừng swallow (nuốt) lỗi im lặng.
- Dùng `instanceof` để phân biệt loại lỗi và xử lý phù hợp.
- Luôn có `finally` khi cần dọn dẹp tài nguyên (connection, timer, lock).
- Re-throw lỗi không biết cách xử lý — đừng cố bắt mọi thứ.
- Dùng custom Error subclass cho business logic errors.
- Tránh nested try/catch quá sâu — để lỗi nổi lên tầng xử lý cao nhất.

**Quy tắc "3 không"**:
1. Không swallow lỗi (bỏ `console.error`).
2. Không nested try/catch quá 2 cấp.
3. Không catch lỗi async trong synchronous try.

## 🔗 Liên kết chéo

Mục này là "bản chỉ đường" vào ba bài con và các chủ đề liên quan.

- Throw lỗi: `07_exceptional-handling/01_throw/` — cách dùng `throw` đúng chuẩn với Error object (`app.js`).
- Try/catch/finally: `07_exceptional-handling/02_try-catch-finally/` — thứ tự hoạt động, finally lồng (`app.js`).
- Error objects: `07_exceptional-handling/03_error-objects/` — phân biệt TypeError, SyntaxError, RangeError (`app.js`).
- Kết hợp với Functions: `09_functions/01_parameters-and-arrow/` — throw lỗi trong hàm khi tham số sai.
- Kết hợp với Arrow: `09_functions/01_parameters-and-arrow/03_arrow-functions/` — arrow function trong try/catch.
- Non-blocking I/O: `09_functions/02_scope-closure-strict-mode/04_non-blocking-io/` — lỗi async không bị bắt bởi synchronous try/catch.
