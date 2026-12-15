# Strict Mode (Chế độ nghiêm ngặt) — Thực hành chi tiết — [Level: Intermediate]

## 🔑 Kh khái niệm cốt lõi

Strict mode xuất hiện từ **ES5 (ECMAScript 2009)** với mục đích giúp JavaScript "chặt tay" hơn: **báo lỗi** thay vì âm thầm bỏ qua những tình huống nguy hiểm, từ đó code an toàn và dễ bảo trì hơn. Hãy hình dung như chế độ cảnh báo khẩn trên ô tô: lỗi nhỏ cũng kêu ngay, thay vì để bạn chạy tiếp rồi mới phát hiện hỏng hóc.

Bật bằng cách đặt chuỗi **`"use strict";`** ở một trong ba vị trí:
1. **Đầu file** (`app.js`) — áp dụng cho toàn file.
2. **Ngay sau thẻ mở `<script>`** — áp dụng cho cả script đó.
3. **Đầu thân hàm** — chỉ áp dụng trong hàm (local scope).

**Quan trọng**: chuỗi khai báo phải nằm **trước mọi câu lệnh/nhận xét định nghĩa** — nếu phía trước đã có code, nó không có tác dụng.

**Strict mode cấm / báo lỗi khi:**

| Hành động | Ví dụ | Hành vi |
|---|---|---|
| Gán biến chưa khai báo | `x = 100;` | `TypeError: assignment to undeclared variable` |
| `delete` biến, hàm, prototype | `delete women;` | `TypeError` |
| Gán lại thuộc tính `writable: false` | property đóng băng | `TypeError` |
| Gán số octal dạng `010` | `let octal = 010;` | `SyntaxError` |
| Dùng từ khóa nhạy cảm làm tên biến | `let public = 100;` | `SyntaxError` |
| Hàm có hai tham số trùng tên | `function sum(a, a) {}` | `SyntaxError` |
| Khai báo hàm trong block rồi gọi ngoài | `if (true) { function sum(){} } sum();` | `TypeError` (trong strict) |
| `this` không có đối tượng gọi | `function test(){ console.log(this) } test()` | `undefined` (thay vì window) |

> **Cách đọc bảng này:** mỗi dòng là một hành vi mà strict mode sẽ chặn; cột **Ví dụ** cho thấy code nào vi phạm, cột **Hành vi** cho biết lỗi gì sẽ ném ra. Đọc cột giữa lên trước là nhanh nhất để hình dung.

**Nguyên nhân cốt lõi**: strict mode **ngăn các lỗi ngầm** (silent errors) của bản thân JS ở thời kỳ đầu — như tự tạo biến global từ một phép gán "lỡ tay", không cho xóa, và **tránh tạo nhiều biến global** (tiết kiệm bộ nhớ).

File `app.js` trong thư mục demo `this` trong strict mode — `test()` in `undefined` thay vì `window/global`.

> **Tóm gọn 1 câu:** Strict mode là "chế độ nghiêm khắc của JS": bật một dòng `"use strict";` là mọi lỗi âm thầm biến thành lỗi được báo ngay.

## 📐 Cấu trúc / Cú pháp

Mục này cho biết bật strict mode ở đâu và những hành vi nào sẽ bị chặn — đọc để đặt `"use strict";` đúng chỗ ngay từ đầu file.

### Bật strict mode
> 📄 **Code ví dụ:** [`examples/01-bat-strict-mode.js`](examples/01-bat-strict-mode.js)

### Các hành vi bị cấm
> 📄 **Code ví dụ:** [`examples/02-cac-hanh-vi-bi-cam.js`](examples/02-cac-hanh-vi-bi-cam.js)

### Thay đổi `this` behavior
> 📄 **Code ví dụ:** [`examples/03-thay-oi-this-behavior.js`](examples/03-thay-oi-this-behavior.js)

### Functions trong block scope
> 📄 **Code ví dụ:** [`examples/04-functions-trong-block-scope.js`](examples/04-functions-trong-block-scope.js)

> **Tóm gọn 1 câu:** Ba vị trí bật (đầu file, đầu script, đầu hàm) — và vị trí quyết định phạm vi "chặt tay" của nó.

## ✅ Điểm mạnh

Mục này tóm lại vì sao strict mode đáng bật mặc định — bắt lỗi sớm, rõ `this`, và là chuẩn của mọi code hiện đại.

1. **Bắt lỗi từ sớm**: tên biến sai chính tả trong phép gán sẽ lỗi ngay thay vì âm thầm tạo biến global mới — prevent hard-to-find bugs.
2. **Ngăn dùng biến global không định trước** → sử dụng bộ nhớ hiệu quả và tránh xung đột tên giữa các script.
3. **Cấm các cú pháp không an toàn** (octal, duplicate params, with statement) → chuẩn hóa code, dễ maintain.
4. **`this` rõ ràng hơn**: hàm thường gọi trực tiếp có `this === undefined`, không ngầm trỏ `window` — prevent accidental global access.
5. **Được toàn bộ mô-đun ES6**, class, và đa số framework tự bật mặc định — học strict mode = học chuẩn hiện đại.
6. **Dễ áp dụng**: chỉ cần một dòng `"use strict";` ở đầu — không cần config phức tạp.
7. **Detects silent failures** — nhiều lỗi từng bị bỏ qua giờ throw exception, giúp developer sửa sớm.
8. **Prevents eval misuse** — `eval` trong strict mode không thể tạo variables trong outer scope.
9. **Better garbage collection** — không tạo biến global vô ý = less memory leak risk.
10. **Self-documenting** — code strict mode thể hiện intent rõ ràng, developer nghiêm túc về quality.

> **Tóm gọn 1 câu:** Strict mode như "người gác cổng miễn phí": chỉ tốn một dòng code, đổi lại mọi lỗi ẩn được đập vào mặt sớm.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" của strict mode — đọc để biết vì sao đặt sai vị trí là nó "vô hình", và code cũ bật strict có thể vỡ.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|---|---|---|
| 1 | Chỉ có tác dụng từ vị trí khai báo trở đi | Đặt `"use strict";` sau code thì phần trước không bị kiểm soát | Đặt ở đầu file/script/hàm, trước mọi câu lệnh — [📄 `05-...che.js`](examples/05-bay-thuong-gap-han-che.js) |
| 2 | `"use strict"` là **chuỗi**, không phải câu lệnh thông thường | Đặt không đúng chỗ sẽ bị bỏ qua im lặng | Kiểm tra kỹ vị trí chuỗi khai báo — [📄 `06-...che.js`](examples/06-bay-thuong-gap-han-che.js) |
| 3 | Kết hợp với code cũ (kiểu "xả láng") có thể vỡ | Code cũ vô tình vi phạm quy tắc → lỗi khi bật | Bật dần từng file, fix errors rồi mới deploy — [📄 `07-...che.js`](examples/07-bay-thuong-gap-han-che.js) |
| 4 | Object frozen / `writable: false` | Strict mode `throw` (chứ không bỏ qua im lặng) | Đừng bất ngờ khi thấy lỗi; kiểm tra trước khi gán — [📄 `08-...che.js`](examples/08-bay-thuong-gap-han-che.js) |
| 5 | Không khắc phục mọi lỗi lập trình | Chỉ phát hiện sớm một lớp lỗi nhất định | Logic error vẫn cần test |
| 6 | Strict mode trong hàm không ảnh hưởng outer scope | Có thể gây inconsistent behavior | Đặt nhất quán ở đầu file |
| 7 | Class body mặc định strict | Không cần `"use strict";` trong class | Vẫn nên đặt ở đầu file cho clarity |
| 8 | Module script mặc định strict | `<script type="module">` auto strict — IIFE/inline script thì không | Nhớ bật thủ công cho IIFE/inline script |

> **Tóm gọn 1 câu:** Bẫy lớn nhất là "vị trí": `"use strict";` chỉ kiểm soát từ chỗ nó đứng trở đi — đặt sai chỗ là cả phía trước "tự do" như chưa bật.

## 💡 Khi nào dùng

Mục này là thực đơn tình huống — từ file mới, thư viện cho đến migration code cũ đều có chỗ của strict mode.

1. **Khởi đầu mọi file script/mô-đun mới** — thói quen tốt mặc định, prevent silent bugs ngay từ đầu.
2. **Sửa bug "biến toàn cục mọc tùy tiện"** trong code cũ — bật strict để find và fix tất cả implicit globals.
3. **Viết thư viện** — ép người dùng khai báo đúng, prevent side effects từ library code.
4. **Học tập để hiểu chính xác hành vi của JS** (đặc biệt về `this`, gán, delete) — strict mode làm rõ behavior.
5. **Trước khi convert sang ES modules** — strict mode là prerequisite cho module system.
6. **Code review checklist** — enforce strict mode trong project-wide linting rule.
7. **Migration from non-strict** — từng bước bật strict, fix errors, rồi deploy.
8. **Performance-critical code** — strict mode giúp engine optimize tốt hơn (V8 có strict mode fast path).

> **Tóm gọn 1 câu:** Mặc định bật ở mọi file mới, bật dần khi migrate code cũ — strict mode không tốn gì mà lại được engine ưu tiên tối ưu.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này gồm 10 ví dụ xếp từ cơ bản đến nâng cao — đọc code theo thứ tự là thấy được strict mode "gắt" ở chỗ nào.

| # | Ví dụ | Nội dung | Code |
|---|---|---|---|
| 1 | Strict mode basic — `this` behavior (file `app.js`) | `this` trong hàm thường gọi là `undefined` thay vì `window` | [📄 `09-...vior.js`](examples/09-vi-du-1-strict-mode-basic-this-behavior.js) |
| 2 | So sánh strict vs non-strict `this` | Đặt cạnh nhau để thấy `this` khác nhau giữa hai chế độ | [📄 `10-...non.js`](examples/10-vi-du-2-so-sanh-strict-vs-non.js) |
| 3 | Các hành vi bị cấm trong strict mode | Danh sách cú pháp/hành vi bị chặn kèm lỗi | [📄 `11-...cam.js`](examples/11-vi-du-3-cac-hanh-vi-bi-cam.js) |
| 4 | eval trong strict mode — scoped differently | `eval` không tạo biến vào outer scope | [📄 `12-...oped.js`](examples/12-vi-du-4-eval-trong-strict-mode-scoped.js) |
| 5 | Strict mode với object property assignment | Gán vào property `writable: false` sẽ throw | [📄 `13-...erty.js`](examples/13-vi-du-5-strict-mode-voi-object-property.js) |
| 6 | Strict mode detect typo in variable name | Gán nhầm tên biến → lỗi ngay thay vì tạo global | [📄 `14-...o-in.js`](examples/14-vi-du-6-strict-mode-detect-typo-in.js) |
| 7 | Strict mode trong function vs global | Phạm vi strict chỉ áp dụng từ nơi khai báo | [📄 `15-...n-vs.js`](examples/15-vi-du-7-strict-mode-trong-function-vs.js) |
| 8 | Strict mode với JSON and parse | Parse JSON trong bối cảnh strict mode | [📄 `16-...and.js`](examples/16-vi-du-8-strict-mode-voi-json-and.js) |
| 9 | Strict mode và prototype manipulation | `delete`/sửa prototype bị chặn trong strict | [📄 `17-...tion.js`](examples/17-vi-du-9-strict-mode-va-prototype-manipulation.js) |
| 10 | Strict mode — comprehensive test | Bài test tổng hợp quét hết các quy tắc strict | [📄 `18-...test.js`](examples/18-vi-du-10-strict-mode-comprehensive-test.js) |

> **Tóm gọn 1 câu:** Từ `this` đến eval và prototype — 10 ví dụ quét hết "danh sách cấm" của strict mode.

## 🔬 So sánh với alternatives

Mục này đặt strict mode cạnh non-strict theo từng hành vi — đọc để thấy "sự khác biệt khi bật" cụ thể là gì.

| Đặc điểm | Strict Mode | Non-Strict Mode |
|---|---|---|
| `this` trong function | `undefined` | `window`/`global` |
| Implicit globals | ❌ TypeError | ✅ Silent creation |
| Octal literals | ❌ SyntaxError | ⚠️ Behavior varies |
| Duplicate params | ❌ SyntaxError | ⚠️ Last wins |
| `with` statement | ❌ SyntaxError | ✅ Allowed |
| `delete` variable | ❌ TypeError | ✅ Allowed (no-op) |
| `eval` scope | ❌ Local to eval | ✅ Outer scope |
| Engine optimization | ✅ Better | ⚠️ Slower path |
| Modern compatibility | ✅ Required | ❌ Deprecated |

> **Cách đọc bảng này:** mỗi dòng là một hành vi so sánh hai chế độ; dấu ❌ nghĩa là bị chặn kèm lỗi, ✅ là được phép, ⚠️ là "chạy được nhưng tùy trường hợp". Dòng cuối cho thấy non-strict đang bị "hạ cánh dần".

## 📊 Performance & Best Practices

Mục này nói về tốc độ và thói quen viết tốt — đọc để bật strict mode đúng cách trong code mới lẫn code cũ.

**Performance**:
- Strict mode giúp engine **tối ưu tốt hơn** — V8 có "fast path" cho strict code, skip một số runtime checks.
- Overhead thực tế: **strict mode nhanh hơn hoặc bằng** non-strict trong hầu hết cases — không có performance penalty.
- Module scripts (`<script type="module">`) mặc định strict — không cần `"use strict";` thêm.
- Class body mặc định strict — function/method trong class luôn strict.

**Best practices**:
- **Luôn thêm `"use strict";`** ở đầu mọi file JS mới — habit không tốn effort, prevents hàng tá bug.
- **Kiểm tra linter config** — ESLint `strict: "error"` enforce strict mode project-wide.
- **Migrate legacy code** — từng file bật strict, fix errors, rồi commit — không bật cùng lúc toàn bộ.
- **Document strict-dependent behavior** — comment tại sao một số pattern bị cấm trong strict.
- **Dùng class thay IIFE** — class body auto-strict, cleaner syntax, modern replacement.
- **Avoid `eval`** — strict mode restricts eval scope, nhưng best là không dùng eval.
- **Test với `typeof` guard** — `if (typeof useStrict !== "undefined")` để conditional strict.
- **Combine với ESLint** — rules như `no-unused-vars`, `no-implied-eval`, `strict` enforce strict compliance.
- **Module auto-strict** — nếu dùng ES modules, không cần `"use strict";` nhưng vẫn nên có cho clarity.
- **Node.js ESM auto-strict** — `.mjs` files auto strict, `.cjs` cần explicit `"use strict";`.

**Quy tắc "3 nên — 3 không"**:
- ✅ Nên thêm `"use strict";` ở đầu mọi file mới.
- ✅ Nên dùng ESLint `strict: "error"` enforce project-wide.
- ✅ Nên test strict mode behavior trước khi deploy legacy code.
- ❌ Không nên đặt `"use strict";` sau code — không có tác dụng cho phần trước.
- ❌ Không nên dựa vào non-strict mode — deprecated, future browsers may remove support.
- ❌ Không nên mixed strict/non-strict in same file — inconsistent behavior.

> **Tóm gọn 1 câu:** Strict mode vừa an toàn vừa nhanh — một dòng `"use strict";` ở đầu file là "bảo hiểm" rẻ nhất bạn có thể mua cho code JS.

## 🔗 Liên kết chéo

- Tổng quan Scope & Closure: `09_functions/02_scope-closure-strict-mode/README.md` — overview of all subtopics.
- IIFE: `09_functions/02_scope-closure-strict-mode/02_iife/` — IIFE trong strict vs non-strict context.
- Closure: `09_functions/02_scope-closure-strict-mode/03_closure/` — closure behavior in strict mode.
- Call stack: `09_functions/02_scope-closure-strict-mode/05_function-stack/` — strict mode effect on stack traces.
- Arrow functions: `09_functions/01_parameters-and-arrow/03_arrow-functions/` — arrow this in strict mode.
- Arguments object: `09_functions/01_parameters-and-arrow/05_arguments-object/` — arguments coupling in strict mode.
- Functions overview: `09_functions/README.md` — where strict mode fits in the learning path.
- Exceptional handling: `07_exceptional-handling/01_throw/` — strict mode makes throw more predictable.
