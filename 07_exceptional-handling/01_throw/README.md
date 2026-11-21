# throw — Ném ngoại lệ (Thực hành chi tiết) — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này nói về `throw` — cách bạn chủ động "hét lớn" khi gặp tình huống sai. Đọc để hiểu throw hoạt động thế nào trong engine và vì sao nên luôn throw Error object.

`throw` là từ khóa dùng để **chủ động phát ra một lỗi** (throw an exception) khi gặp tình huống bất thường mà bạn muốn dừng luồng chạy lại. Khi gặp `throw`, chương trình lập tức **thoát khỏi luồng bình thường** và: nếu có `try...catch` bao quanh thì rơi vào `catch`, còn không thì dừng hẳn và in lỗi ra console.

Ví von: `throw` như nút báo đỏ trong xưởng sản xuất — dây chuyền dừng ngay lập tức, có đội xử lý (catch) thì họ vào việc, không có thì cả nhà máy ngừng hoạt động.

Điểm quan trọng nhất cần nhớ: **bạn có thể `throw` bất cứ giá trị nào** — không chỉ riêng lỗi. Tuy nhiên, thực tiễn tốt nhất là **luôn throw Error object** vì nó mang đầy đủ thông tin debug. Giống như gửi phiếu sự cố: gửi tờ giấy trắng (string) thì không ai biết xuất xứ, gửi đúng mẫu phiếu (Error object) thì có đầy đủ thời gian, địa điểm, dấu vết.

> 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

File `app.js` trong thư mục minh họa bằng hàm `div` — hàm này ném lỗi `"divide by zero"` khi mẫu số bằng `0`, sau đó bắt lỗi bằng `try...catch`.

**Cơ chế hoạt động bên trong engine**: khi `throw` được thực thi, JavaScript engine tạo một **exception object** (hoặc dùng giá trị bạn throw), sau đó **unwind call stack** — quay ngược lại qua các frame function cho đến khi tìm thấy `catch` handler phù hợp. Nếu không tìm thấy, chương trình terminate với unhandled exception. Hãy hình dung: quả bóng bị ném bay ngược lên từng tầng cầu thang (call stack), tầng nào giơ tay bắt (catch) thì dừng, không tầng nào bắt thì bóng bay ra ngoài trời và chương trình tắt ngóm.

> **Tóm gọn 1 câu:** `throw` là nút báo đỏ dừng ngay dây chuyền — và hãy luôn ném kèm "phiếu sự cố" Error object đầy đủ thông tin debug.

## 📐 Cấu trúc / Cú pháp

Mục này đi qua ba dạng cú pháp: throw đơn thuần, throw kết hợp try...catch, và tự tạo custom Error — mỗi dạng một file code chạy thử được.

### Cú pháp throw
> 📄 **Code ví dụ:** [`examples/02-cu-phap-throw.js`](examples/02-cu-phap-throw.js)

### Kết hợp với try...catch
> 📄 **Code ví dụ:** [`examples/03-ket-hop-voi-try-catch.js`](examples/03-ket-hop-voi-try-catch.js)

### Custom Error với constructor
> 📄 **Code ví dụ:** [`examples/04-custom-error-voi-constructor.js`](examples/04-custom-error-voi-constructor.js)

> **Tóm gọn 1 câu:** Cú pháp chỉ có một — `throw <giá trị>` — nhưng sức mạnh thật nằm ở việc throw `new Error(...)` và bắt bằng try...catch.

## ✅ Điểm mạnh

Mục này kể 10 "sở trường" của throw — từ fail-fast, stack trace tự động cho tới self-documenting API.

1. **Dừng sớm, fail-fast**: phát hiện dữ liệu sai thì báo ngay thay vì để lỗi lan xa khó truy vết — giúp debug nhanh hơn nhiều.
2. **Có thể truyền thông tin phong phú** qua Error object: `message` để đọc, `stack` để debug, `name` để giám sát, `code` tùy chỉnh.
3. **Kết hợp tự nhiên với `try...catch` và `finally`** — tạo thành cơ chế xử lý lỗi hoàn chỉnh.
4. **Không giới hạn kiểu throw** — linh hoạt khi cần giao tiếp giữa các phần hệ thống (mặc dù nên throw Error).
5. **Giúp viết helper an toàn**: người dùng hàm nhận được lỗi rõ ràng khi truyền sai tham số — self-documenting API.
6. **Là nền tảng xây dựng hệ thống lỗi nghiệp vụ** — tạo custom Error subclass cho từng loại lỗi business.
7. **Throw có thể dùng ở bất kỳ đâu** — trong hàm, trong callback, trong class constructor, trong module.
8. **Stack trace tự động** — `Error.stack` cho biết chính xác lỗi xảy ra ở file/dòng nào, cuộc gọi từ đâu đến.
9. **Rõ ràng ý đồ** — `throw` báo hiệu "điều này KHÔNG ĐƯỢC xảy ra" — khác với return giá trị lỗi ẩn.
10. **Compatible với mọi environment** — browser và Node.js đều hỗ trợ `throw` và Error objects.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "ghi chú từ hiện trường tai nạn" — 7 bẫy với throw: throw string mất stack trace, lỗi không ai bắt, code sau throw thành dead code...
1. **`throw "string"` / `throw {code}` bị mất thông tin**: không có `stack`, khó biết lỗi từ đâu ra — tránh trong code thật.
   > 📄 **Code ví dụ:** [`examples/05-bay-thuong-gap-han-che.js`](examples/05-bay-thuong-gap-han-che.js)

2. **Ném ngầm một giá trị không phải Error** khiến `catch(e)` khó nhận biết loại lỗi.
   > 📄 **Code ví dụ:** [`examples/06-bay-thuong-gap-han-che.js`](examples/06-bay-thuong-gap-han-che.js)

3. **`throw` luôn dừng hàm hiện tại** — code phía sau `throw` trong cùng khối không bao giờ chạy.
   > 📄 **Code ví dụ:** [`examples/07-bay-thuong-gap-han-che.js`](examples/07-bay-thuong-gap-han-che.js)

4. **Lỗi `throw` không được bắt** sẽ làm chương trình chết — luôn đi kèm `try...catch` ở tầng phù hợp.
   > 📄 **Code ví dụ:** [`examples/08-bay-thuong-gap-han-che.js`](examples/08-bay-thuong-gap-han-che.js)

5. **Throw trong constructor có thể phá hủy object** — object partially constructed sẽ leak memory.
6. **Throw từ getter/setter** có thể gây khó hiểu cho người dùng API.
7. **Nhiều throw trong cùng một hàm** — khó theo dõi flow, nên gom logic throw vào đầu hàm (guard clause).

> **Tóm gọn 1 câu:** Bẫy lớn nhất của throw là "ném sai đồ": ném string thì mất dấu vết, ném mà không ai bắt thì chương trình chết — luôn ném Error và luôn có người hứng.

## 💡 Khi nào dùng

Mục này là "7 tình huống nên vươn tay nhấn nút báo đỏ" — từ validate input cho tới invariant violation.

1. **Kiểm tra dữ liệu đầu vào**: chia cho 0, tham số thiếu, định dạng sai, giá trị ngoài phạm vi.
2. **Xác thực nghiệp vụ**: tài khoản không đủ tiền, sản phẩm hết hàng, quyền truy cập không đủ.
3. **Ném lỗi lập trình viên gọi sai API của hàm thư viện** — self-documenting, giúp developer nhanh chóng sửa lỗi.
4. **Khi cần đưa chương trình về trạng thái báo lỗi rõ ràng** thay vì lỗi mơ hồ (return `-1` hoặc `null`).
5. **Trong constructor** — nếu object không thể khởi tạo hợp lệ, throw lỗi thay vì tạo object half-baked.
6. **Trước khi xử lý dữ liệu không hợp lệ** — guard clause pattern: throw ngay khi phát hiện input sai.
7. **Khi trạng thái hệ thống bất hợp lệ** — invariant violation, state machine ở trạng thái không mong đợi.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập 10 bài" — từ chia cho 0 kinh điển tới rethrow, callback và Error Cause (ES2022).

### Ví dụ 1: Throw cơ bản — chia cho 0 (file `app.js`)
> 📄 **Code ví dụ:** [`examples/09-vi-du-1-throw-co-ban-chia-cho.js`](examples/09-vi-du-1-throw-co-ban-chia-cho.js)

### Ví dụ 2: Throw không có try/catch — program crashes
> 📄 **Code ví dụ:** [`examples/10-vi-du-2-throw-khong-co-try-catch.js`](examples/10-vi-du-2-throw-khong-co-try-catch.js)

### Ví dụ 3: Throw string vs Error object — so sánh thông tin
> 📄 **Code ví dụ:** [`examples/11-vi-du-3-throw-string-vs-error-object.js`](examples/11-vi-du-3-throw-string-vs-error-object.js)

### Ví dụ 4: Throw trong hàm validate
> 📄 **Code ví dụ:** [`examples/12-vi-du-4-throw-trong-ham-validate.js`](examples/12-vi-du-4-throw-trong-ham-validate.js)

### Ví dụ 5: Throw với custom error code
> 📄 **Code ví dụ:** [`examples/13-vi-du-5-throw-voi-custom-error-code.js`](examples/13-vi-du-5-throw-voi-custom-error-code.js)

### Ví dụ 6: Guard clause — throw sớm trước khi xử lý
> 📄 **Code ví dụ:** [`examples/14-vi-du-6-guard-clause-throw-som-truoc.js`](examples/14-vi-du-6-guard-clause-throw-som-truoc.js)

### Ví dụ 7: Throw trong class constructor
> 📄 **Code ví dụ:** [`examples/15-vi-du-7-throw-trong-class-constructor.js`](examples/15-vi-du-7-throw-trong-class-constructor.js)

### Ví dụ 8: Rethrow — bắt lỗi rồi ném lại
> 📄 **Code ví dụ:** [`examples/16-vi-du-8-rethrow-bat-loi-roi-nem.js`](examples/16-vi-du-8-rethrow-bat-loi-roi-nem.js)

### Ví dụ 9: Throw trong callback (phải try/catch trong callback)
> 📄 **Code ví dụ:** [`examples/17-vi-du-9-throw-trong-callback-phai-try.js`](examples/17-vi-du-9-throw-trong-callback-phai-try.js)

### Ví dụ 10: Throw + Error Cause (ES2022)
> 📄 **Code ví dụ:** [`examples/18-vi-du-10-throw-error-cause-es2022.js`](examples/18-vi-du-10-throw-error-cause-es2022.js)

## 🔬 So sánh với alternatives

| Phương án | Ưu điểm | Nhược điểm | Phù hợp khi |
|---|---|---|---|
| `throw` + `try/catch` | Clear intent, stack trace | Phá vỡ flow nếu không catch | Lỗi quan trọng, cần xử lý đặc biệt |
| Return sentinel value (`null`, `-1`) | Không phá flow, đơn giản |caller phải check every return | API đơn giản, lỗi hiếm |
| Return `{ success, data, error }` | Functional, explicit |Verbose, mỗi nơi phải destruct | Modern APIs, functional style |
| Callback error-first (`(err, data)`) | Node.js convention | Callback hell nếu nested | Legacy Node.js code |
| Promise `.catch()` | Chainable, async-friendly | Chỉ cho async code | Promise-based workflows |
| Result type (thư viện) | Type-safe, explicit | Requires library | Enterprise, FP codebase |

> **Cách đọc bảng này:** mỗi hàng là một "trường phái" báo lỗi — cột **Phù hợp khi** là lời khuyên nhanh nhất. Xu hướng hiện đại nghiêng về hàng 3 (return `{ success, data, error }`) cho code thường, còn `throw` dành cho lỗi thật sự bất thường.

## 📊 Performance & Best Practices

Mục này chốt chuyện hiệu năng (throw có overhead, nhưng 99% trường hợp không đáng lo) và danh sách best practices "giáo trình chuẩn".

**Performance**: `throw` có overhead nhỏ khi không có lỗi (engine setup exception frame), nhưng đáng kể nếu throw trong vòng lặp tight. Trong 99% trường hợp, overhead này không đáng lo.

**Best practices**:
- Luôn `throw new Error(...)` — không throw string/number/object thông thường.
- Dùng `instanceof` để phân loại lỗi trong `catch`.
- Thêm `code` tùy chỉnh vào Error để dễ xử lý programmatic.
- Dùng **guard clause** — throw sớm, đừng để logic chạy với input sai.
- **Re-throw** lỗi không biết cách xử lý — đừng swallow.
- **Log lỗi** trong `catch` — im lặng nuốt lỗi (swallow) là nguyên nhân số 1 của production bugs.
- Giới hạn **nested try/catch** — tối đa 2 cấp, quá sâu thì refactor.

## 🔗 Liên kết chéo

Mục này là "bản chỉ đường" sang các bài còn lại của nhóm xử lý lỗi và chủ đề liên quan.

- Tổng quan Exceptional Handling: `07_exceptional-handling/README.md` — khái niệm cốt lõi, các loại lỗi chuẩn.
- Try/Catch/Finally: `07_exceptional-handling/02_try-catch-finally/` — thứ tự hoạt động, finally lồng.
- Error Objects: `07_exceptional-handling/03_error-objects/` — TypeError, SyntaxError, RangeError chi tiết.
- Hàm và throw: `09_functions/01_parameters-and-arrow/` — throw lỗi trong hàm khi tham số sai.
- Strict mode: `09_functions/02_scope-closure-strict-mode/01_strict-mode/` — strict mode phát hiện lỗi sớm hơn.
