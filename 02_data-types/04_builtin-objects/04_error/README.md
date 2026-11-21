# Built-in: Error (Xử lý lỗi) — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

**`Error`** là built-in object đại diện cho **runtime exception** — sự kiện xảy ra khi chương trình gặp điều kiện bất thường không thể tiếp tục thực thi bình thường. Ví von: lỗi runtime giống như đèn báo động trong tòa nhà — bấm nút (throw) là đèn kêu, có lối thoát hiểm (catch) thì an toàn ra ngoài, không có lối thoát thì cả tòa nhà dừng hoạt động. Ngoài `Error` base class, JS có **7 sub-class chuyên biệt** dành cho từng loại lỗi khác nhau.

### Cơ chế throw/catch nội tại

Mục này mô tả "hành trình của một lỗi" từ lúc sinh ra tới lúc được xử lý (hoặc làm app sập) — 4 bước dưới đây.

Khi engine gặp lỗi runtime:
1. **Tạo Error object** — allocate trên heap với `name`, `message`, `stack`.
2. **Unwind call stack** — pop các frame từ điểm lỗi lên đến try/catch block gần nhất.
3. **Transfer control to catch** — chạy handler với error object.
4. **Nếu không có catch** — propagate lên top-level → app crash (Node kill process, Browser show red).

> **Tóm gọn 1 câu:** Error là "đèn báo động" có kèm bản ghi (message, stack) — có catch thì xử lý êm ru, không catch thì cả app dừng máy.

### Tạo và ném lỗi

> 📄 **Code ví dụ:** [`examples/01-tao-va-nem-loi.js`](examples/01-tao-va-nem-loi.js)

### Thuộc tính cơ bản của Error object

Bảng dưới đây là "4 dòng thông tin in trên tem báo động" — đọc được 4 property này là debug được phần lớn lỗi runtime.

| Property | Type | Ý nghĩa |
|----------|------|---------|
| `name` | `string` | Tên loại lỗi: `"TypeError"`, `"RangeError"`, `"Error"`... |
| `message` | `string` | Thông điệp mô tả chi tiết lỗi |
| `stack` | `string` | Call stack trace — nơi lỗi xảy ra và gọi qua đâu |
| `cause` | `Error\|undefined` | (ES2022) lỗi gốc gây ra lỗi này |

> **Cách đọc bảng này:** `message` trả lời "lỗi gì", `stack` trả lời "lỗi ở đâu, đi qua đâu", `cause` trả lời "do lỗi nào sâu hơn gây ra" — debug nên đọc theo đúng thứ tự đó.

> 📄 **Code ví dụ:** [`examples/02-thuoc-tinh-co-ban-cua-error-object.js`](examples/02-thuoc-tinh-co-ban-cua-error-object.js)

## 📐 Cấu trúc nhóm

```
02_data-types/04_builtin-objects/04_error/
├── README.md         ← bài này
├── app.js            ← demo throw, catch, Error properties
└── index.html
```

## ✅ Điểm mạnh — Tại sao cần Error handling

Mục này lý giải vì sao xử lý lỗi là "bảo hiểm" bắt buộc của app: 7 lợi ích từ graceful degradation cho tới production logging.

| # | Điểm mạnh | Lý do |
|---|-----------|-------|
| 1 | **Kiểm soát flow lỗi** | App không "chết" khi gặp input xấu — graceful degradation |
| 2 | **Debug nhanh** | `e.stack` cho biết chính xác file:line gây lỗi |
| 3 | **Phân loại xử lý** | `instanceof TypeError` → xử lý khác `instanceof RangeError` |
| 4 | **Propagate lỗi qua nhiều tầng** | `throw` truyền data error từ deep call lên handler cấp cao |
| 5 | **Custom error types** | `class ValidationError extends Error` — domain-specific errors |
| 6 | **Async error chaining** | `.catch()` + `try/catch(try-catch)` kết nối sync-async |
| 7 | **Logging production** | `console.error(e.name, e.message, e.stack)` — report chính xác |

> **Cách đọc bảng này:** dòng 1–2 là lợi ích "hàng ngày", dòng 5–7 là "chuyên nghiệp hóa" (custom error, async, monitoring) — đọc theo cụm như vậy sẽ dễ nhớ.

> **Tóm gọn 1 câu:** Error handling là lối thoát hiểm của app: có nó thì gặp sự cố chỉ là "sự cố được ghi nhận", không có nó thì là "chết chùm".

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ hố đen" của error handling: 7 bẫy, nặng nhất là nuốt lỗi (`catch {}`) và quên bắt async error.

| # | Bẫy | Ví dụ | Cách tránh |
|---|-----|-------|-----------|
| 1 | **Quên `try/catch` → crash chương trình** | `JSON.parse("bad")` không bọc → uncaught exception | Bọc mọi thao tác rủi ro (parse, async API) |
| 2 | **`throw "string"` mất `message`/`stack`** | `e.stack` → undefined | Luôn `throw new Error(...)` để có đủ properties |
| 3 | **`catch {}` (rỗng) nuốt lỗi** | Bug bị ẩn, khó debug | Luôn log hoặc re-throw: `catch (e) { console.error(e); throw e; }` |
| 4 | **Sync try/catch không bắt được async error** | `asyncFn().catch(...)` cần `.catch()`, không dùng `try` | Dùng `.catch()` với Promise, `try/await` với async/await |
| 5 | **Nested try/catch chồng chéo** | Catch wrong layer, mask real error | Catch at appropriate level — let unhandled errors surface |
| 6 | **Custom error subclass bị mất stack** | `Object.create(Error.prototype)` không auto-set stack | Dùng `class CustomError extends Error` hoặc `Object.setPrototypeOf(e, CustomError.prototype)` |
| 7 | **`SyntaxError` bắt lúc parse, không lúc runtime** | `eval("return;")` → SyntaxError không bắt bằng try/catch bên trong cùng scope | Catch ở scope parser — thường là top-level module |

> **Cách đọc bảng này:** bẫy 3 (nuốt lỗi) là "tội phạm thầm lặng" nguy hiểm nhất — bug vẫn tồn tại nhưng không ai thấy; bẫy 4 là phân biệt sync/async bắt lỗi.

> 📄 **Code ví dụ:** [`examples/03-bay-thuong-gap-han-che.js`](examples/03-bay-thuong-gap-han-che.js)

> **Tóm gọn 1 câu:** Hai tội "tử hình" của error handling: nuốt lỗi trong `catch {}` rỗng, và dùng try/catch đồng bộ để bắt lỗi async — nhớ hai điều này là tránh được tai nạn lớn nhất.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này là "tình huống gọi báo động": 7 chỗ nên chủ động throw/catch thay vì để app tự sập.

1. **Validate input parameters** — ném `TypeError` nếu argument sai kiểu, `RangeError` nếu ra ngoài range.
2. **Wrap API calls** — `try { await fetch(...) } catch (e) { ... }` handle network failure.
3. **Parse risky JSON** — `JSON.parse()` ném `SyntaxError` nếu input bad.
4. **Class constructors** — validate và throw `Error` nếu config không hợp lệ.
5. **Middleware error handling** — Express/Next.js error middleware phân loại error type.
6. **Production logging** — log `e.stack` + `e.name` vào Sentry/Bugsnag/LogRocket.
7. **Fail-fast early** — throw sớm khi invariant vi phạm thay vì silent failure sau đó.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

6 ví dụ đi từ throw/catch cơ bản tới pattern production (error chaining, defensive programming, finally).

### Ví dụ 1: Error basics — throw và catch

> 📄 **Code ví dụ:** [`examples/04-vi-du-1-error-basics-throw-va-catch.js`](examples/04-vi-du-1-error-basics-throw-va-catch.js)

### Ví dụ 2: Throw custom Error subclass

> 📄 **Code ví dụ:** [`examples/05-vi-du-2-throw-custom-error-subclass.js`](examples/05-vi-du-2-throw-custom-error-subclass.js)

### Ví dụ 3: Async error handling — Promise và Async/Await

> 📄 **Code ví dụ:** [`examples/06-vi-du-3-async-error-handling-promise-va.js`](examples/06-vi-du-3-async-error-handling-promise-va.js)

### Ví dụ 4: Error chaining — cause property (ES2022)

> 📄 **Code ví dụ:** [`examples/07-vi-du-4-error-chaining-cause-property-es2022.js`](examples/07-vi-du-4-error-chaining-cause-property-es2022.js)

### Ví dụ 5: Defensive programming — validate before act

> 📄 **Code ví dụ:** [`examples/08-vi-du-5-defensive-programming-validate-before-act.js`](examples/08-vi-du-5-defensive-programming-validate-before-act.js)

### Ví dụ 6: Finally — luôn chạy, bất kể error

> 📄 **Code ví dụ:** [`examples/09-vi-du-6-finally-luon-chay-bat-ke.js`](examples/09-vi-du-6-finally-luon-chay-bat-ke.js)

## 🔬 So sánh với alternatives

Mục này cho thấy "xử lý lỗi" không chỉ có try/catch: 5 phương án từ custom subclass tới Result type của Rust/Haskell.

| Phương án | Ưu điểm | Nhược điểm | Phù hợp khi |
|-----------|---------|------------|-------------|
| **Native Error** | Built-in, stack trace, fast | Limited customization | General purpose errors |
| **Custom subclass** | Domain-specific properties | More boilerplate | Enterprise, library |
| **Result type** (fp) | Return value vs exception | Different paradigm | Rust/Haskell style |
| **Try-pattern functions** | No exceptions, explicit error field | Verbose, no stack trace | Hot-path performance |
| **Promise rejection** | Async-first design | Harder to trace | Async pipeline |

> **Cách đọc bảng này:** 3 dòng đầu là lựa chọn phổ biến, 2 dòng sau là các mô hình chuyên biệt — mặc định dùng Native Error + subclass khi cần chi tiết.

> **Tóm gọn 1 câu:** Native Error + subclass tùy biến là cặp bài tròng; những mô hình khác chỉ gọi khi có lý do đặc thù (hot-path, async-first).

## 📊 Performance & Best Practices

Mục này là 7 quy tắc "làm error handling như đội sản xuất thật" — log đủ, throw cụ thể, test cả error path.

- **Ghi log `e.stack`** trong production — debug lỗi runtime chính xác hơn `console.error(e.message)`.
- **Không swallow errors** — `catch {}` là anti-pattern; log + re-throw nếu không xử lý được.
- **Throw specific error types** — `TypeError` cho kiểu sai, `RangeError` cho giá trị ngoài range.
- **Avoid creating large error objects** trong hot loop — stack trace allocation tốn kém.
- **Use `cause` option** (ES2022) cho error chaining — giữ inner exception information.
- **Global handlers for uncaught errors** — `window.onerror`, `process.on('uncaughtException')` cho crash recovery.
- **Test error paths** — unit test cả happy path và error path để đảm bảo recover graceful.

## 🔗 Liên kết chéo

- Xem thêm: `07_exceptional-handling/01_throw/` — throw mechanism detail
- Xem thêm: `07_exceptional-handling/02_try-catch-finally/` — try/catch/finally structure
- Xem thêm: `07_exceptional-handling/03_error-objects/` — error object deep dive
- Xem thêm: `12_asynchronous-javascript/02_callbacks-promises/03_promise-concept/` — async error handling
- Tài liệu: [MDN — Error](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error), [javascript.info/try-catch](https://javascript.info/try-catch)
