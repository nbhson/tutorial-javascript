# Hàm có sẵn (Built-in Functions) — Thực hành chi tiết — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

**Built-in functions** là **các hàm do JavaScript (hoặc môi trường chạy) cung cấp sẵn** — giống như căn hộ cho thuê đã đầy đủ nội thất: bạn chỉ việc dọn vào ở, không phải tự mua sắm đồ. Ta không phải tự viết mà chỉ cần gọi ra dùng. Trong file `app.js`, tác giả liệt kê một số hàm quen thuộc trong môi trường **trình duyệt**:

| Hàm | Công dụng | Browser | Node.js |
|---|---|---|---|
| `alert(message)` | Hiện hộp thoại thông báo | ✅ | ❌ |
| `confirm(question)` | Hỏi Có/Không, trả về `true`/`false` | ✅ | ❌ |
| `prompt(label)` | Ô nhập liệu, trả về chuỗi người dùng nhập | ✅ | ❌ |
| `console.log()` | In ra console (DevTools) | ✅ | ✅ |
| `setTimeout(fn, ms)` | Chạy hàm sau `ms` mili-giây | ✅ | ✅ |
| `clearTimeout(id)` | Hủy timeout đã đăng ký | ✅ | ✅ |
| `setInterval(fn, ms)` | Chạy hàm lặp lại đều đặn | ✅ | ✅ |
| `clearInterval(id)` | Hủy interval đã đăng ký | ✅ | ✅ |

> **Cách đọc bảng này:** mỗi dòng là một hàm có sẵn; cột **Công dụng** cho biết nó làm gì, hai cột cuối trả lời "hàm này chạy được ở đâu" — dấu ❌ nghĩa là gọi trong môi trường đó sẽ lỗi.

**Phân biệt với Built-in Objects**: nhóm này khác với **Built-in Object** (như `Math`, `JSON`, `Date`) — đó là "đối tượng có sẵn", còn đây là "hàm có sẵn" (functions mà bạn gọi trực tiếp, không cần `.method()`).

Trong `app.js`, tác giả chỉ demo các hàm tương tác trình duyệt ở trên; còn nhóm hàm chuyển kiểu/chuyển mã hay gặp khác như `parseInt`, `parseFloat`, `isNaN`, `isFinite`, `encodeURI`, `eval` cũng là built-in (riêng `eval` hiện khuyến cáo tránh vì chạy mã nguy hiểm).

**Cơ chế bên trong**: built-in functions được implement bởi JavaScript engine (V8, SpiderMonkey...) ở cấp độ native code — chạy nhanh hơn nhiều so với JavaScript code thuần. Chúng là cầu nối giữa JS runtime và môi trường (browser DOM, Node.js OS API).

> **Tóm gọn 1 câu:** Built-in functions là "đồ có sẵn trong nhà": gọi ra dùng ngay, chạy nhanh vì được viết ở cấp engine — chỉ cần biết hàm nào chạy được ở môi trường nào.

## 📐 Cấu trúc / Cú pháp

Mục này chia built-in functions thành 5 nhóm theo công dụng (dialog, console, timer, chuyển kiểu, eval) — đọc để biết mỗi nhóm giải quyết việc gì.

### Dialog functions (chỉ trong browser)
> 📄 **Code ví dụ:** [`examples/01-dialog-functions-chi-trong-browser.js`](examples/01-dialog-functions-chi-trong-browser.js)

### Console functions
> 📄 **Code ví dụ:** [`examples/02-console-functions.js`](examples/02-console-functions.js)

### Timer functions
> 📄 **Code ví dụ:** [`examples/03-timer-functions.js`](examples/03-timer-functions.js)

### Type conversion functions
> 📄 **Code ví dụ:** [`examples/04-type-conversion-functions.js`](examples/04-type-conversion-functions.js)

### Eval (TRÁNH DÙNG)
> 📄 **Code ví dụ:** [`examples/05-eval-tranh-dung.js`](examples/05-eval-tranh-dung.js)

> **Tóm gọn 1 câu:** Nhóm dialog hỏi người dùng, nhóm console in ra, nhóm timer hẹn giờ, nhóm parser chuyển kiểu — còn `eval` thì chỉ nên biết mặt, không nên dùng.

## ✅ Điểm mạnh

Mục này tóm lại vì sao nên tận dụng built-in functions — tiết kiệm thời gian và là nền tảng để hiểu async ở các bài sau.

1. **Tiết kiệm thời gian**: không phải tự dựng các chức năng hệ thống — dùng thẳng.
2. **`setTimeout`/`setInterval` giúp làm quen với bất đồng bộ** — nền tảng của JS event loop.
3. **`confirm`/`prompt` giúp tương tác người dùng** mà không cần xây UI phức tạp — prototype nhanh.
4. **Chạy demo trong trình duyệt** thấy kết quả ngay và trực quan — học qua quan sát.
5. **Liệt kê rõ từng hàm kèm tác vụ** — dễ học từng cái, tra cứu nhanh.
6. **`console.*` methods** — công cụ debug mạnh mẽ: `log`, `table`, `time`, `assert`, `trace`.
7. **Parser functions** (`parseInt`, `parseFloat`) — xử lý input từ form HTML rất phổ biến.
8. **URI functions** (`encodeURI`, `decodeURI`) — xử lý URL parameters, query strings.
9. **Native implementation** — chạy nhanh hơn JavaScript equivalent vì được implement ở C++ level.
10. **Cross-environment** (trừ dialog functions) — `console.log`, `setTimeout` hoạt động cả browser và Node.js.

> **Tóm gọn 1 câu:** Dùng built-in là "mượn bàn bếp của engine": nhanh, chuẩn, có sẵn — chỉ cần nhớ hàm nào thuộc môi trường nào.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" của built-in functions — đọc để biết hàm nào chỉ chạy trong browser, hàm nào chặn luồng, và `eval` nguy hiểm ra sao.

1. **`alert`, `confirm`, `prompt` chỉ chạy trong trình duyệt** — dùng trong Node.js sẽ lỗi (`ReferenceError: alert is not defined`).
   > 📄 **Code ví dụ:** [`examples/06-bay-thuong-gap-han-che.js`](examples/06-bay-thuong-gap-han-che.js)

2. **`alert`/`confirm` chặn luồng chạy** (blocking) — không nên lạm dụng trong sản phẩm thật.
   > 📄 **Code ví dụ:** [`examples/07-bay-thuong-gap-han-che.js`](examples/07-bay-thuong-gap-han-che.js)

3. **`setTimeout(fn, ms)` thời gian thực thi không chính xác tuyệt đối** — bị độ trễ, phụ thuộc event loop và load của browser.
   > 📄 **Code ví dụ:** [`examples/08-bay-thuong-gap-han-che.js`](examples/08-bay-thuong-gap-han-che.js)

4. **`eval` chạy mã động cực kỳ nguy hiểm** (code injection) và chậm — hạn chế tối đa.
   > 📄 **Code ví dụ:** [`examples/09-bay-thuong-gap-han-che.js`](examples/09-bay-thuong-gap-han-che.js)

5. **`isNaN("abc")` cũng trả `true`** do ép kiểu ngầm — nếu muốn kiểm tra chặt, dùng `Number.isNaN`.
   > 📄 **Code ví dụ:** [`examples/10-bay-thuong-gap-han-che.js`](examples/10-bay-thuong-gap-han-che.js)

6. **`parseInt` với radix** — không truyền radix có thể parse nhầm số octal trong older browsers.
   > 📄 **Code ví dụ:** [`examples/11-bay-thuong-gap-han-che.js`](examples/11-bay-thuong-gap-han-che.js)

7. **`clearTimeout`/`clearInterval` cần lưu ID** — không clear được nếu không giữ reference.
   > 📄 **Code ví dụ:** [`examples/12-bay-thuong-gap-han-che.js`](examples/12-bay-thuong-gap-han-che.js)

8. **Callback trong setTimeout bị mất `this`** — dùng arrow function hoặc `.bind()`.
   > 📄 **Code ví dụ:** [`examples/13-bay-thuong-gap-han-che.js`](examples/13-bay-thuong-gap-han-che.js)

> **Tóm gọn 1 câu:** Bẫy phổ biến nhất là "hàm nào chạy ở đâu" và "thời gian hẹn không chính xác tuyệt đối" — kiểm tra môi trường và đừng tin setTimeout(fn, 0) chạy ngay.

## 💡 Khi nào dùng

Mục này là thực đơn tình huống — từ thông báo người dùng, hẹn giờ đến parse input và debug console.

1. **Gửi thông báo/tương tác đơn giản** với người dùng — bản demo, prototype, admin panel.
2. **Hẹn giờ chạy tác vụ một lần** (`setTimeout`) — delay action, animation timing, debounce.
3. **Chạy tác vụ định kỳ** (`setInterval`) — polling data, countdown timer, game loop.
4. **Parse số từ chuỗi input**: `parseInt`, `parseFloat` — xử lý form input, URL params.
5. **Kiểm tra số hữu hạn/an toàn** với `isFinite`, `Number.isNaN` (bản chặt).
6. **Mã hóa URL** khi truyền tham số: `encodeURI`, `encodeURIComponent`.
7. **Debug với console** — `console.log`, `console.table`, `console.time` cho performance profiling.
8. **Inline JS trong HTML** — `href="javascript:void(0)"` dùng `void` để tránh navigate.

> **Tóm gọn 1 câu:** Hầu như mọi thao tác "hệ thống" cơ bản — báo cho người dùng, hẹn giờ, parse số, encode URL — đều đã có hàm có sẵn chờ bạn gọi.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này gồm 10 ví dụ xếp từ cơ bản đến nâng cao — đọc code theo thứ tự là thấy được lộ trình từ dialog đến debounce và Promise wrapper.

### Ví dụ 1: Dialog functions (file `app.js`)
> 📄 **Code ví dụ:** [`examples/14-vi-du-1-dialog-functions-file-app-js.js`](examples/14-vi-du-1-dialog-functions-file-app-js.js)

### Ví dụ 2: setTimeout và clearTimeout
> 📄 **Code ví dụ:** [`examples/15-vi-du-2-settimeout-va-cleartimeout.js`](examples/15-vi-du-2-settimeout-va-cleartimeout.js)

### Ví dụ 3: setInterval và clearInterval
> 📄 **Code ví dụ:** [`examples/16-vi-du-3-setinterval-va-clearinterval.js`](examples/16-vi-du-3-setinterval-va-clearinterval.js)

### Ví dụ 4: Parse functions — xử lý input form
> 📄 **Code ví dụ:** [`examples/17-vi-du-4-parse-functions-xu-ly-input.js`](examples/17-vi-du-4-parse-functions-xu-ly-input.js)

### Ví dụ 5: NaN and Finite checks
> 📄 **Code ví dụ:** [`examples/18-vi-du-5-nan-and-finite-checks.js`](examples/18-vi-du-5-nan-and-finite-checks.js)

### Ví dụ 6: URI encoding
> 📄 **Code ví dụ:** [`examples/19-vi-du-6-uri-encoding.js`](examples/19-vi-du-6-uri-encoding.js)

### Ví dụ 7: Console methods — debug tools
> 📄 **Code ví dụ:** [`examples/20-vi-du-7-console-methods-debug-tools.js`](examples/20-vi-du-7-console-methods-debug-tools.js)

### Ví dụ 8: setTimeout với arrow function giữ this
> 📄 **Code ví dụ:** [`examples/21-vi-du-8-settimeout-voi-arrow-function-giu.js`](examples/21-vi-du-8-settimeout-voi-arrow-function-giu.js)

### Ví dụ 9: Debounce pattern với setTimeout
> 📄 **Code ví dụ:** [`examples/22-vi-du-9-debounce-pattern-voi-settimeout.js`](examples/22-vi-du-9-debounce-pattern-voi-settimeout.js)

### Ví dụ 10: Promise-based wrapper cho setTimeout
> 📄 **Code ví dụ:** [`examples/23-vi-du-10-promise-based-wrapper-cho-settimeout.js`](examples/23-vi-du-10-promise-based-wrapper-cho-settimeout.js)

> **Tóm gọn 1 câu:** Từ `alert` đầu tiên đến Promise wrapper cuối — mỗi ví dụ là một nấc thang đưa bạn từ "gọi hàm có sẵn" đến "bọc hàm có sẵn theo cách hiện đại".

## 🔬 So sánh với alternatives

Mục này đặt các hàm hẹn giờ cạnh phương án thay thế — đọc để chọn đúng công cụ timing cho từng loại tác vụ.

| Phương án | Ưu điểm | Nhược điểm | Phù hợp khi |
|---|---|---|---|
| `setTimeout` | Native, đơn giản | Blocking dialog, approximate timing | Simple delay |
| `setInterval` | Lặp lại tự động | Cần clear thủ công, drift over time | Periodic tasks |
| `requestAnimationFrame` | Sync với screen refresh | Chỉ 60fps max, browser only | Animations |
| Web Workers | Background thread | Complex communication | CPU-heavy tasks |
| `async/await` + Promise | Clean syntax | Requires Promise wrapper | Modern async code |
| `setImmediate` (Node) | Chạy ngay sau event loop | Node.js only | Node-specific timing |

> **Cách đọc bảng này:** mỗi dòng là một cách hẹn giờ/chạy trễ; cột **Ưu điểm / Nhược điểm** cân nhắc giúp bạn, cột **Phù hợp khi** trả lời trực tiếp "dùng dòng này lúc nào". Dòng `requestAnimationFrame` đáng chú ý nếu bạn làm animation.

## 📊 Performance & Best Practices

Mục này nói về độ chính xác của timer và thói quen viết tốt — đọc để tránh tự bẫy với `setTimeout`, `setInterval` và `eval`.

**Performance**:
- `setTimeout(fn, 0)` KHÔNG chạy ngay — mindestens chờ đến lần event loop tiếp theo (~4ms+).
- `setInterval` có **drift** — khoảng cách thực tế giữa các lần chạy có thể lớn hơn ms quy định nếu main thread bận.
- Dùng `requestAnimationFrame` thay `setInterval` cho animation — sync với monitor refresh rate (60fps).
- `console.log` trong vòng lặp tight có thể làm chậm đáng kể — dùng `console.time` thay thế cho benchmark.

**Best practices**:
- **Luôn lưu timer ID** để có thể `clearTimeout`/`clearInterval` khi không cần.
- **Dùng arrow function** trong setTimeout để giữ `this` context.
- **Tránh `setInterval` cho animation** — dùng `requestAnimationFrame` thay thế.
- **Tránh `alert`/`confirm`/`prompt`** trong production — dùng custom modal/toast.
- **Tránh `eval()` hoàn toàn** — security risk, performance penalty.
- **Dùng `Number.isNaN`** thay `isNaN` — không ép kiểu, chính xác hơn.
- **Luôn truyền radix** cho `parseInt`: `parseInt(str, 10)`.
- **Dùng `encodeURIComponent`** cho query values, `encodeURI` cho toàn bộ URL.
- **Dọn dẹp timer** khi component unmount (React) hoặc page unload — tránh memory leak.
- ** debounce/throttle** cho input events — giảm frequency của handler calls.

**Quy tắc "3 nên — 3 không"**:
- ✅ Nên dùng arrow function trong setTimeout để giữ `this`.
- ✅ Nên lưu timer ID và clear khi không cần.
- ✅ Nên dùng `Number.isNaN` thay `isNaN`.
- ❌ Không nên dùng `alert`/`confirm`/`prompt` trong production.
- ❌ Không nên dùng `eval()` — security risk.
- ❌ Không nên dùng `setInterval` cho animation — dùng `requestAnimationFrame`.

> **Tóm gọn 1 câu:** Nhớ ba điều là an toàn: luôn clear timer khi không dùng, dùng arrow function để giữ `this`, và tuyệt đối tránh `eval` cùng `alert` trong production.

## 🔗 Liên kết chéo

- Tổng quan Functions: `09_functions/README.md` — khái niệm hàm, first-class citizens.
- Callbacks: `09_functions/01_parameters-and-arrow/01_callbacks/` — callback pattern foundation.
- Arrow functions: `09_functions/01_parameters-and-arrow/03_arrow-functions/` — arrow trong setTimeout.
- Recursion: `09_functions/01_parameters-and-arrow/04_recursion/` — recursive setTimeout pattern.
- Non-blocking I/O: `09_functions/02_scope-closure-strict-mode/04_non-blocking-io/` — async concept behind timers.
- Operators: `08_expressions-and-operators/01_operators/` — toán tử trong built-in function args.
- Expressions: `08_expressions-and-operators/06_string-operators/` — string ops với prompt/confirm results.
- Control flow: `06_control-flow/01_conditionals/5_condition/1_if.js` — if/else với confirm result.
