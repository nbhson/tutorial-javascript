# try / catch / finally — Thực hành chi tiết — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này nói về bộ ba `try...catch...finally` — "mạng an toàn" bắt lỗi để chương trình không sập. Đọc để hiểu vai trò từng khối và thứ tự thực thi của chúng.

`try...catch...finally` là cấu trúc **bắt và xử lý lỗi** trong JavaScript. Cơ chế hoạt động như sau:

- **`try`** — khối code có thể gây lỗi, JavaScript "thử" chạy nó.
- **`catch`** — chỉ chạy khi có lỗi được ném trong `try`; nhận tham số là giá trị bị ném (thường là Error object).
- **`finally`** — **luôn luôn chạy**, bất kể thành công hay thất bại, kể cả khi có `return` hoặc `throw` trong `try`/`catch`.

Ví von: `try` là màn xiếc — nghệ sĩ (code) biểu diễn với nguy cơ ngã; `catch` là tấm đệm đặt sẵn bên dưới — ngã thì rơi lên đệm, show tiếp tục; `finally` là người tắt đèn rạp — dù show thành công hay có ai ngã, cuối cùng đèn vẫn phải tắt (dọn dẹp là nghĩa vụ bắt buộc).

> 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

**Hai quy tắc cốt lõi** được minh họa trong `app.js`:

1. **`finally` luôn chạy** — kể cả khi `try` ném lỗi và `catch` xử lý xong.
2. **`finally` lồng nhau** — cấp trong chạy trước, rồi lỗi mới được cấp ngoài bắt.

Ví dụ trong `app.js`:
> 📄 **Code ví dụ:** [`examples/02-khai-niem-cot-loi.js`](examples/02-khai-niem-cot-loi.js)

**Thứ tự thực thi** chi tiết:
1. Chạy code trong `try`.
2. Nếu có lỗi → nhảy ngay đến `catch` (bỏ qua phần còn lại của `try`).
3. Sau `catch` (hoặc sau `try` nếu không lỗi) → chạy `finally`.
4. Nếu `catch` có `return`/`throw` → `finally` vẫn chạy trước khi thoát hàm.
5. Nếu `finally` có `return`/`throw` → nó **override** kết quả từ `try`/`catch`.

> **Tóm gọn 1 câu:** `try` là màn xiếc, `catch` là tấm đệm bắt ngã, `finally` là người tắt đèn — luôn hiện diện dù show ra sao.

## 📐 Cấu trúc / Cú pháp

Mục này đi qua các biến thể cú pháp: cơ bản, không cần catch (ES2019), catch không tham số, return lồng nhau và nested try/catch — mỗi mục một file code.

### Cú pháp cơ bản
> 📄 **Code ví dụ:** [`examples/03-cu-phap-co-ban.js`](examples/03-cu-phap-co-ban.js)

### Cú pháp không có catch (ES2019+)
> 📄 **Code ví dụ:** [`examples/04-cu-phap-khong-co-catch-es2019.js`](examples/04-cu-phap-khong-co-catch-es2019.js)
ES2019 cho phép `try...finally` mà không cần `catch` — hữu ích khi chỉ cần dọn dẹp.

### Catch không tham số (ES2019)
> 📄 **Code ví dụ:** [`examples/05-catch-khong-tham-so-es2019.js`](examples/05-catch-khong-tham-so-es2019.js)

### Return trong try/catch/finally — thứ tự ưu tiên
> 📄 **Code ví dụ:** [`examples/06-return-trong-try-catch-finally-thu-tu-uu.js`](examples/06-return-trong-try-catch-finally-thu-tu-uu.js)

### Nested try/catch
> 📄 **Code ví dụ:** [`examples/07-nested-try-catch.js`](examples/07-nested-try-catch.js)

> **Tóm gọn 1 câu:** Cú pháp try/catch có nhiều biến thể tiện dụng từ ES2019 — nhưng xương sống vẫn là: thử, hứng lỗi, và dọn dẹp bằng finally.

## ✅ Điểm mạnh

Mục này kể 10 "sở trường" của try/catch/finally — từ dọn tài nguyên chắc chắn cho tới hỗ trợ async/await.

1. **An toàn tuyệt đối cho tài nguyên**: dọn dẹp bằng `finally` không bao giờ bị bỏ sót — connection, timer, lock đều được giải phóng.
2. **Riêng `catch` có thể bỏ tham số** (ES2019) khi chỉ cần `finally` để xử lý hậu kỳ — code gọn hơn.
3. **Nhiều khối `try...catch` lồng nhau** giúp xử lý lỗi theo từng tầng trách nhiệm — mỗi tầng catch lỗi của riêng mình.
4. **Lỗi được bắt đúng chỗ** — chương trình tiếp tục chạy phần còn lại thay vì dừng hẳn.
5. **Phân tách rõ ba giai đoạn**: chạy thử / xử lý lỗi / dọn dẹp — code có cấu trúc, dễ đọc.
6. **`finally` override bởi return trong finally** — cơ chế đảm bảo cleanup luôn xảy ra trước khi hàm kết thúc.
7. **Catch error object có `stack` trace** — debug dễ dàng, biết chính xác lỗi từ đâu đến.
8. **Kết hợp được với async** — `async/await` + `try/catch` cho code bất đồng bộ sạch sẽ.
9. **Có thể re-throw** — bắt lỗi, xử lý một phần, rồi ném lại cho tầng cao hơn.
10. **ES2022 Error cause** — `new Error("msg", { cause: innerError })` giữ lại chain lỗi.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "ghi chú từ hiện trường tai nạn" — 6 bẫy với try/catch: lỗi async lọt lưới, finally che lỗi gốc, swallow lỗi im lặng...

| # | Bẫy | Hiện tượng | Cách tránh |
|---|---|---|---|
| 1 | Chỉ bắt được lỗi đồng bộ trong `try` | Lỗi bên trong callback, `setTimeout`, promise không bị bắt trực tiếp | Dùng `.catch()` cho promise hoặc `try/catch` bên trong `async` function — [📄 `08-...che.js`](examples/08-bay-thuong-gap-han-che.js) |
| 2 | `finally` tự ném lỗi | Lỗi mới che lỗi gốc của `try`, khó debug vì mất stack trace ban đầu | Không throw trong `finally` — [📄 `09-...che.js`](examples/09-bay-thuong-gap-han-che.js) |
| 3 | `return` trong `try` không ngăn `finally` chạy | Giá trị return của `try` vẫn được giữ, trừ khi `finally` có return riêng | Hiểu rõ thứ tự ưu tiên; tránh return trong `finally` — [📄 `10-...che.js`](examples/10-bay-thuong-gap-han-che.js) |
| 4 | Quá nhiều `try...catch` lồng nhau | Code khó theo dõi, luồng lỗi rối rắm | Để lỗi "nổi lên" tầng xử lý cao nhất, tối đa 2 cấp — [📄 `11-...che.js`](examples/11-bay-thuong-gap-han-che.js) |
| 5 | Swallow lỗi im lặng | `catch` không log không re-throw khiến bug khó phát hiện trong production | Luôn log lỗi hoặc re-throw — [📄 `12-...che.js`](examples/12-bay-thuong-gap-han-che.js) |
| 6 | Catch quá rộng | Bắt mọi lỗi chung chung thay vì phân biệt loại | Dùng `instanceof` để phân loại lỗi — [📄 `13-...che.js`](examples/13-bay-thuong-gap-han-che.js) |

> **Tóm gọn 1 câu:** Đừng tin mạng an toàn bắt được mọi thứ — lỗi async, lỗi trong callback, và lỗi bị finally che lấp đều lọt ngoài tầm; bắt có chọn lọc và luôn log.

## 💡 Khi nào dùng

Mục này là "8 tình huống nên trải mạng an toàn" — từ gọi API, quản lý transaction cho tới parse JSON rủi ro.

1. **Gọi API, đọc file, thao tác localStorage** — dễ lỗi mạng/lỗi dữ liệu, cần fallback an toàn.
2. **Đóng tài nguyên bắt buộc** — xóa loading spinner, đóng modal, xóa timers, ngắt kết nối DB — đặt ở `finally`.
3. **Xử lý JSON chưa chắc hợp lệ** — `JSON.parse` dễ ném `SyntaxError` với input xấu.
4. **Chuyển lỗi hệ thống thành thông báo thân thiện** với người dùng — catch và hiển thị toast.
5. **Retry logic** — catch lỗi network, thử lại N lần trước khi báo failure.
6. **Transaction/database** — commit nếu OK, rollback nếu có lỗi, always close connection in finally.
7. **File I/O trong Node.js** — đọc/ghi file có thể fail, cần catch và cleanup handle.
8. **Eval/Function constructor** — parse code động dễ throw SyntaxError.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập 10 bài" — từ demo cơ bản tới các pattern đời thực: JSON fallback, DB transaction, retry với backoff.

| # | Ví dụ | Nội dung | Code |
|---|---|---|---|
| 1 | Try/Catch/Finally cơ bản (file `app.js`) | Demo bộ ba try/catch/finally: chạy thử, bắt lỗi, dọn dẹp | [📄 `14-...ban.js`](examples/14-vi-du-1-try-catch-finally-co-ban.js) |
| 2 | Finally lồng trong Finally (file `app.js`) | Finally lồng nhiều cấp — cấp trong chạy trước, lỗi mới lên cấp ngoài | [📄 `15-...file.js`](examples/15-vi-du-2-finally-long-trong-finally-file.js) |
| 3 | Return trong try, finally vẫn chạy | `return` trong `try` không chặn `finally` — cleanup vẫn xảy ra | [📄 `16-...van.js`](examples/16-vi-du-3-return-trong-try-finally-van.js) |
| 4 | Finally có return — override try/catch return | `return` trong `finally` ghi đè kết quả từ `try`/`catch` | [📄 `17-...try.js`](examples/17-vi-du-4-finally-co-return-override-try.js) |
| 5 | JSON.parse với fallback | Parse JSON rủi ro với giá trị fallback an toàn khi lỗi | [📄 `18-...back.js`](examples/18-vi-du-5-json-parse-voi-fallback.js) |
| 6 | Database transaction pattern | Commit nếu OK, rollback nếu lỗi, đóng connection trong `finally` | [📄 `19-...tern.js`](examples/19-vi-du-6-database-transaction-pattern.js) |
| 7 | Retry với exponential backoff | Thử lại N lần với thời gian chờ tăng dần khi lỗi mạng | [📄 `20-...back.js`](examples/20-vi-du-7-retry-voi-exponential-backoff.js) |
| 8 | ES2019 — catch không tham số | Dùng `catch { }` không cần error object khi chỉ cần xử lý hậu kỳ | [📄 `21-...so.js`](examples/21-vi-du-8-es2019-catch-khong-tham-so.js) |
| 9 | Multiple catch tiers — phân loại lỗi | Nhiều khối catch theo tầng, phân loại lỗi bằng `instanceof` | [📄 `22-...ai.js`](examples/22-vi-du-9-multiple-catch-tiers-phan-loai.js) |
| 10 | finally luôn chạy dù có return sớm | `finally` vẫn chạy kể cả khi có return sớm trong `try` | [📄 `23-...co.js`](examples/23-vi-du-10-finally-luon-chay-du-co.js) |

## 🔬 So sánh với alternatives

| Phương án | Ưu điểm | Nhược điểm | Phù hợp khi |
|---|---|---|---|
| `try...catch...finally` | Cấu trúc rõ, luôn cleanup | Chỉ bắt sync error | Lỗi có thể dự đoán, cần fallback |
| `if` guard + return | Đơn giản, không overhead | Dễ bỏ sót check | Validation đơn giản |
| Promise `.catch()` | Async-friendly, chainable | Chỉ cho promise | Async code, fetch, DB |
| `async/await` + try/catch | Code đồng bộ-like | Tương tự try/catch | Modern async |
| Result type (thư viện) | Type-safe, explicit | Cần thư viện | Enterprise, FP |

> **Cách đọc bảng này:** mỗi hàng là một "cách phòng hộ" — cột **Phù hợp khi** là lời khuyên nhanh. Nhìn tổng thể: sync code dùng try/catch, async dùng await + try/catch hoặc `.catch()`, còn validation đơn giản thì if guard là đủ.

## 📊 Performance & Best Practices

Mục này chốt chuyện hiệu năng (try/catch có overhead nhỏ) và tóm tắt quy tắc "3 nên — 3 không" để đối chiếu nhanh.

**Performance**: `try...catch` có overhead nhỏ (~10-20%) ngay cả khi không có lỗi — engine phải setup exception handling frame. Trong **vòng lặp tight** (>100k iter), dùng **guard clause** thay thế.

**Best practices**:
- Luôn log lỗi trong `catch` — đừng swallow im lặng.
- Dùng `instanceof` để phân biệt loại lỗi.
- **Re-throw** lỗi không biết xử lý — đừng bắt mọi thứ.
- Dùng `finally` cho **dọn dẹp bắt buộc** (close connection, release lock, clear timer).
- Giới hạn **nested try/catch** — tối đa 2 cấp.
- Dùng **ES2019 `catch` không parameter** khi không cần error object.
- Dùng **Error cause** (ES2022) để giữ chain lỗi: `new Error("wrapper", { cause: inner })`.
- Tránh **throw trong finally** — sẽ che lấp lỗi gốc.

**Quy tắc "3 nên — 3 không"**:
- ✅ Nên log lỗi trong catch.
- ✅ Nên có finally khi cần cleanup.
- ✅ Nên phân loại lỗi bằng instanceof.
- ❌ Không swallow lỗi im lặng.
- ❌ Không nest quá 2 cấp.
- ❌ Không throw trong finally.

## 🔗 Liên kết chéo

Mục này là "bản chỉ đường" sang các bài liên quan trong nhóm xử lý lỗi và hàm.

- Throw lỗi: `07_exceptional-handling/01_throw/` — cách dùng `throw` đúng chuẩn.
- Error objects: `07_exceptional-handling/03_error-objects/` — TypeError, SyntaxError, RangeError.
- Tổng quan Exceptional Handling: `07_exceptional-handling/README.md` — khái niệm cốt lõi.
- Hàm và throw: `09_functions/01_parameters-and-arrow/` — throw lỗi trong hàm.
- Non-blocking I/O: `09_functions/02_scope-closure-strict-mode/04_non-blocking-io/` — lỗi async không bị bắt bởi synchronous try/catch.
- Arrow functions: `09_functions/01_parameters-and-arrow/03_arrow-functions/` — arrow trong try/catch context.
