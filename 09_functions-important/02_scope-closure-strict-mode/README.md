# Hàm — Phạm vi, Closure, Strict Mode — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Nhóm này đi sâu vào **vòng đời và phạm vi của hàm** — trả lời các câu hỏi: biến tồn tại ở đâu, hàm nhớ được gì, chương trình chạy theo thứ tự nào. Hãy hình dung như học "cuộc đời của một hàm": sinh ra (được gọi), sống ở đâu (scope), nhớ được gì (closure), và kết thúc thế nào (pop khỏi stack). Đây là phần **nền tảng quan trọng nhất** để hiểu các khái niệm nâng cao: `this`, event loop, module, hooks (React).

Cụ thể 5 thư mục con:

| Thư mục | Nội dung | File chính |
|---|---|---|
| `01_strict-mode/` | Chế độ nghiêm ngặt `"use strict"` — gắt gao hơn, an toàn hơn | `app.js` + `index.html` |
| `02_iife/` | IIFE — hàm được gọi ngay lập tức, mang tính "private" | `app.js` + `index.html` |
| `03_closure/` | Closure — hàm nhớ biến của phạm vi bên ngoài khi đã tạo | `app.js` + `index.html` |
| `04_non-blocking-io/` | Lý thuyết: cách JavaScript xử lý bất đồng bộ, không chặn luồng | README only |
| `05_function-stack/` | Call stack (ngăn xếp gọi hàm) và scope chain | `app.js` + `index.html` |

> **Cách đọc bảng này:** mỗi dòng là một thư mục con của nhóm; cột **Nội dung** cho biết thư mục đó dạy gì, cột **File chính** cho biết mở đâu để chạy thử. Đọc xong bảng là có bản đồ của cả nhóm.

**Mối quan hệ giữa các khái niệm**:
- **Strict mode** → enforce rules chặt chẽ hơn, prevent silent errors.
- **IIFE** → tạo private scope, precursor của ES modules.
- **Closure** → hàm "nhớ" scope ngoài, nền tảng của IIFE pattern.
- **Call stack** → cơ chế thực thi hàm, giải thích stack overflow.
- **Non-blocking I/O** → event loop, tại sao setTimeout không chặn main thread.

Hiểu closure và scope chain, bạn sẽ hiểu tại sao mảng/object bị "giữ tham chiếu", tại sao IIFE tồn tại, và vì sao cần `"use strict"`.

> **Tóm gọn 1 câu:** Nhóm này là "vòng đời của hàm": scope cho biết biến sống ở đâu, closure cho biết hàm nhớ gì, strict mode siết kỷ luật, stack kể chuyện ai đang chạy.

## 📐 Cấu trúc / Cú pháp

Mục này dẫn đường tới code mẫu của từng chủ đề — coi như mục lục: cần ôn phần nào thì mở đúng file ví dụ của phần đó.

### Strict Mode
> 📄 **Code ví dụ:** [`examples/01-strict-mode.js`](examples/01-strict-mode.js)

### IIFE (Immediately Invoked Function Expression)
> 📄 **Code ví dụ:** [`examples/02-iife-immediately-invoked-function-expression.js`](examples/02-iife-immediately-invoked-function-expression.js)

### Closure
> 📄 **Code ví dụ:** [`examples/03-closure.js`](examples/03-closure.js)

### Call Stack
> 📄 **Code ví dụ:** [`examples/04-call-stack.js`](examples/04-call-stack.js)

### Scope Chain
> 📄 **Code ví dụ:** [`examples/05-scope-chain.js`](examples/05-scope-chain.js)

> **Tóm gọn 1 câu:** Năm chủ đề khớp nhau như năm chương của một câu chuyện: hàm sống, nhớ, kỷ luật và kết thúc — mỗi file ví dụ là một chương.

## ✅ Điểm mạnh

Mục này tóm lại vì sao nhóm kiến thức này "đắt giá" — nó là nơi phỏng vấn hay hỏi và là nền của React hooks, module, async.

1. **Bóc tách đúng những khái niệm người phỏng vấn thường hỏi**: closure, IIFE, call stack, strict mode — nắm vững = tự tin interview.
2. **Lý thuyết (non-blocking I/O) kết hợp thực hành** (strict mode, IIFE, closure, function stack) — hiểu cả concept lẫn code.
3. **Mỗi thư mục con có ví dụ chạy ngay được** — `node app.js` hoặc mở `index.html` trên browser.
4. **Các ví dụ theo tình huống thật**: module "private" bằng IIFE, biến đếm bằng closure, `console.trace()` xem call stack.
5. **Có tài liệu tham khảo về quản lý bộ nhớ** (thất thoát bộ nhớ do closure) trong `03_closure` — kiến thức production-ready.
6. **Kết nối tốt với phần callbacks/async** — tạo cây kiến thức mạch lạc, không rời rạc.
7. **Strict mode phát hiện lỗi sớm** — prevent silent bugs như biến toàn cục vô ý, gán readonly.
8. **IIFE là tiền thân của ES modules** — hiểu IIFE = hiểu tại sao module system ra đời.
9. **Closure là nền tảng của React hooks** — `useState`, `useEffect` về bản chất là closure pattern.
10. **Call stack + scope chain** — hiểu tại sao code chạy theo thứ tự nào, biến tìm thấy ở đâu — debug skill quan trọng.

> **Tóm gọn 1 câu:** Nắm vòng đời hàm là nắm "họng" của JavaScript: từ đó this, event loop hay React hooks đều đọc vào là hiểu.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" chung của cả nhóm — đọc để biết bẫy nào thuộc về closure, IIFE hay strict mode.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|---|---|---|
| 1 | Closure giữ tham chiếu biến nên không được dọn | Memory leak nếu không kiểm soát | Thả tham chiếu khi không cần state nữa — [📄 `06-...che.js`](examples/06-bay-thuong-gap-han-che.js) |
| 2 | IIFE phải có dấu `;` trước đó | Dòng trước kết thúc bằng biểu thức (ASI bỏ qua `;`) dễ gây lỗi ghép hai câu lệnh | Luôn đặt `;` trước `(function...` — [📄 `07-...che.js`](examples/07-bay-thuong-gap-han-che.js) |
| 3 | Strict mode áp dụng cho toàn file hoặc toàn hàm | Khai báo giữa chừng không có tác dụng với phần trước | Đặt `"use strict"` ở đầu file/hàm — [📄 `08-...che.js`](examples/08-bay-thuong-gap-han-che.js) |
| 4 | `04_non-blocking-io` chỉ có lý thuyết | Không có file code để chạy thử | Tự tìm thêm demo event loop |
| 5 | Call stack có giới hạn độ sâu | Đệ quy không kiểm soát sẽ "tràn ngăn xếp" | Giới hạn depth, dùng vòng lặp thay đệ quy |
| 6 | Closure trong vòng lặp | Biến bị share across iterations nếu dùng `var` thay `let` | Dùng `let` trong loop — [📄 `09-...che.js`](examples/09-bay-thuong-gap-han-che.js) |
| 7 | IIFE không giải quyết hoàn toàn việc chia module lớn | Khó maintain khi module phình to | Hiện đại nên dùng ES modules (`import`/`export`) |
| 8 | Strict mode có thể "vỡ" code cũ | Viết theo kiểu "xả láng" sẽ gặp lỗi khi bật strict | Kiểm tra và sửa code trước khi bật strict |

> **Tóm gọn 1 câu:** Bẫy lớn nhất của cả nhóm là "giữ tham chiếu quá lâu": closure, IIFE hay biến var trong loop đều rơi vào họ hàng này — nhớ `let`, nhớ thả tham chiếu.

## 💡 Khi nào dùng

Mục này là thực đơn tình huống — đóng gói, ghi nhớ trạng thái, bật kỷ luật hay debug stack đều có một thư mục đảm nhiệm.

1. **Bọc code riêng tư, tránh xung đột biến toàn cục** → IIFE (trong code legacy không có module).
2. **Tạo biến "nhớ" trạng thái giữa các lần gọi** (counter, memoized function, hooks) → closure.
3. **Bật `"use strict"` cho script/module mới** — thói quen tốt mặc định, prevent silent bugs.
4. **Hiệu thứ tự chạy và độ sâu của lời gọi hàm** khi debug stack trace → call stack.
5. **Nắm bắt bản chất bất đồng bộ của JS** khi làm việc với timer, fetch, event → event loop.
6. **Tạo private state trong object** — closure + IIFE pattern (trước class/private fields).
7. **Memoization/caching** — closure giữ cache giữa các lần gọi hàm.
8. **Module pattern** — IIFE trả về object public API, giữ internals private.

> **Tóm gọn 1 câu:** Mỗi nhu cầu về "phạm vi và vòng đời" đều có đúng một công cụ trong nhóm này — chọn theo câu hỏi bạn cần trả lời.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này gồm 10 ví dụ xếp từ cơ bản đến nâng cao — đọc code theo thứ tự là ôn lại toàn bộ nhóm bằng thực hành.

| # | Ví dụ | Nội dung | Code |
|---|---|---|---|
| 1 | Closure — biến đếm nhớ trạng thái | Closure giữ biến đếm giữa các lần gọi (`app.js` trong `03_closure/`) | [📄 `10-...trang.js`](examples/10-vi-du-1-closure-bien-em-nho-trang.js) |
| 2 | IIFE — module private | IIFE tạo private scope, tránh xung đột biến toàn cục (`app.js` trong `02_iife/`) | [📄 `11-...app.js`](examples/11-vi-du-2-iife-module-private-file-app.js) |
| 3 | Strict mode — this behavior | `this` trong hàm thông thường vs strict mode (`app.js` trong `01_strict-mode/`) | [📄 `12-...file.js`](examples/12-vi-du-3-strict-mode-this-behavior-file.js) |
| 4 | Call stack trace | Xem thứ tự lời gọi hàm bằng `console.trace()` (`app.js` trong `05_function-stack/`) | [📄 `13-...app.js`](examples/13-vi-du-4-call-stack-trace-file-app.js) |
| 5 | Non-blocking I/O — setTimeout concept | setTimeout không chặn main thread — event loop concept (`04_non-blocking-io/` README) | [📄 `14-...out.js`](examples/14-vi-du-5-non-blocking-i-o-settimeout.js) |
| 6 | Closure factory — createLogger | Hàm factory trả về hàm nhớ prefix qua closure | [📄 `15-...gger.js`](examples/15-vi-du-6-closure-factory-createlogger.js) |
| 7 | Closure memory leak pattern | Closure giữ tham chiếu quá lâu gây memory leak | [📄 `16-...tern.js`](examples/16-vi-du-7-closure-memory-leak-pattern.js) |
| 8 | IIFE với tham số — module factory | IIFE nhận tham số, trả về object public API | [📄 `17-...dule.js`](examples/17-vi-du-8-iife-voi-tham-so-module.js) |
| 9 | Scope chain — biến tìm từ trong ra ngoài | Biến được tìm dần từ scope trong ra ngoài | [📄 `18-...tu.js`](examples/18-vi-du-9-scope-chain-bien-tim-tu.js) |
| 10 | Strict mode — các hành vi bị cấm | Những hành vi "xả láng" bị strict mode cấm | [📄 `19-...vi.js`](examples/19-vi-du-10-strict-mode-cac-hanh-vi.js) |

> **Tóm gọn 1 câu:** 10 ví dụ là 10 trạm dừng trên bản đồ năm thư mục — đi hết là nắm trọn vòng đời của hàm.

## 🔬 So sánh với alternatives

Mục này đặt cách cổ điển cạnh cách hiện đại cho từng vấn đề — đọc để biết "cách xưa" giải quyết cái gì và "cách nay" thay thế ra sao.

| Khái niệm | Cách tiếp cận cổ điển | Cách hiện đại |
|---|---|---|
| Private scope | IIFE module pattern | ES modules (`import`/`export`) |
| State persistence | Closure + counter | Class với private field (`#count`) |
| Global prevention | `"use strict"` + IIFE | ES modules (module scope mặc định) |
| Async handling | Callbacks + setTimeout | Promise + `async/await` |
| Call tracking | `console.trace()` | Browser DevTools Sources panel |

> **Cách đọc bảng này:** mỗi dòng là một vấn đề; cột **Cách tiếp cận cổ điển** cho biết giải pháp truyền thống, cột **Cách hiện đại** cho biết nên dùng gì trong code mới. Dòng nào hai cột gần giống nhau thì "cũ" vẫn dùng tốt.

## 📊 Performance & Best Practices

Mục này nói về chi phí bộ nhớ và thói quen viết tốt — đọc để dùng các khái niệm phạm vi mà không tốn tài nguyên thừa.

**Performance**:
- Closure có overhead nhỏ do tạo thêm scope chain — negligible trong 99% cases.
- IIFE không có overhead đặc biệt — chỉ là function call thông thường.
- Call stack depth giới hạn ~10k-15k frames trong V8 — recursive functions >10k sẽ overflow.
- Strict mode có overhead rất nhỏ (~1-5%) — chấp nhận được cho safety gain.

**Best practices**:
- **Luôn bật `"use strict"`** trong file mới — prevent silent bugs, enforce better coding.
- **Dùng IIFE** chỉ khi cần private scope trong legacy code — hiện đại dùng ES modules.
- **Hiểu closure để tránh memory leak** — null reference khi không cần state nữa.
- **Dùng `let` thay `var` trong loop** + setTimeout — tránh closure share variable bug.
- **Giới hạn recursive depth** — dùng iterative hoặc tail recursion khi depth > 1000.
- **Dùng `console.trace()`** khi debug stack overflow hoặc call order issues.
- **ES modules thay thế IIFE** — cleaner syntax, tree-shaking support, static analysis.
- **Private class fields** (`#count`) thay closure cho encapsulation — modern, performant.
- **Avoid deep nesting** — max 2-3 cấp scope chain để maintainability.
- **Test closure behavior** — đảm bảo variable không bị shared across instances unintended.

**Quy tắc "3 nên — 3 không"**:
- ✅ Nên bật `"use strict"` trong mọi file mới.
- ✅ Nên hiểu closure để debug memory leaks.
- ✅ Nên dùng `let` trong loop + async callback.
- ❌ Không nên giữ closure reference lâu không cần — memory leak risk.
- ❌ Không nên nest IIFE quá sâu — khó đọc, khó debug.
- ❌ Không nên dùng IIFE thay ES modules trong code mới.

> **Tóm gọn 1 câu:** Bật strict, dùng `let`, hiểu closure và thả tham chiếu kịp thời — bốn thói quen này giúp bạn "sống khỏe" với phạm vi của JavaScript.

## 🔗 Liên kết chéo

- Strict mode chi tiết: `09_functions/02_scope-closure-strict-mode/01_strict-mode/` — rules, cấm behaviors.
- IIFE chi tiết: `09_functions/02_scope-closure-strict-mode/02_iife/` — private scope, module pattern.
- Closure chi tiết: `09_functions/02_scope-closure-strict-mode/03_closure/` — capture variables, memory leak.
- Non-blocking I/O: `09_functions/02_scope-closure-strict-mode/04_non-blocking-io/` — event loop concept.
- Call stack: `09_functions/02_scope-closure-strict-mode/05_function-stack/` — execution context, scope chain.
- Arrow functions: `09_functions/01_parameters-and-arrow/03_arrow-functions/` — lexical this trong closure.
- Callbacks: `09_functions/01_parameters-and-arrow/01_callbacks/` — callback trong closure context.
- Recursion: `09_functions/01_parameters-and-arrow/04_recursion/` — call stack overflow in recursion.
- Arguments object: `09_functions/01_parameters-and-arrow/05_arguments-object/` — arguments trong nested scope.
- Exceptional handling: `07_exceptional-handling/02_try-catch-finally/` — error trong call stack.
