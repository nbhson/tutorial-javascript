# Callbacks (Hàm gọi lại) — Thực hành chi tiết — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

**Callback** là một hàm được **truyền vào như đối số của hàm khác** và được hàm đó **gọi lại** từ bên trong. Ví von quen thuộc: bạn gửi xe đi sửa và để lại số điện thoại — "xong thì gọi lại cho tôi nhé". Callback cũng vậy: bạn đưa hàm vào và dặn "xong việc thì chạy hàm này giúp tôi". Ba tính chất để nhận diện (ghi rõ trong `1_call-back.js`):

1. Nó **là một hàm**.
2. Nó **là một đối số** khi gọi hàm khác.
3. Nó **được gọi lại** bên trong hàm nhận đối số.

Ví dụ gốc trong `1_call-back.js`:

> 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

Sáu file trong thư mục đi từ **hiểu callback** đến **tự tái tạo các phương thức mảng**:

| File | Phương thức tái tạo | Ý nghĩa |
|---|---|---|
| `1_call-back.js` | — | định nghĩa callback cơ bản |
| `2_foreach.js` | `forEach2` | chạy callback với từng phần tử (kết hợp `for...in` + `hasOwnProperty`) |
| `3_filter.js` | `filter2` | giữ phần tử khi callback trả `true` |
| `4_some.js` | `some2` | `true` nếu có ít nhất một phần tử thỏa điều kiện |
| `5_every.js` | `every2` | `true` nếu **tất cả** phần tử thỏa điều kiện |
| `6_map.js` | `map2` | biến đổi và trả về mảng mới |

> **Cách đọc bảng này:** mỗi dòng là một file trong thư mục; cột **Phương thức tái tạo** cho biết bạn sẽ tự viết lại hàm nào, cột **Ý nghĩa** tóm tắt hành vi của nó. Đọc từ trên xuống là đi từ định nghĩa cơ bản đến tự tay dựng đủ bộ phương thức mảng.

**Callback signature chuẩn** của array methods: `callback(currentValue, index, array)`.

> **Tóm gọn 1 câu:** Callback là "số điện thoại bạn để lại": đưa hàm của mình vào hàm khác để nó gọi lại khi đến lượt.

## 📐 Cấu trúc / Cú pháp

Mục này đi từ callback cơ bản đến tự viết lại `forEach2`/`filter2`/`map2` — đọc code theo thứ tự là thấy được cách các phương thức mảng "vận hành bên trong".

### Callback cơ bản
> 📄 **Code ví dụ:** [`examples/02-callback-co-ban.js`](examples/02-callback-co-ban.js)

### Tự viết forEach2
> 📄 **Code ví dụ:** [`examples/03-tu-viet-foreach2.js`](examples/03-tu-viet-foreach2.js)

### Tự viết filter2
> 📄 **Code ví dụ:** [`examples/04-tu-viet-filter2.js`](examples/04-tu-viet-filter2.js)

### Tự viết map2
> 📄 **Code ví dụ:** [`examples/05-tu-viet-map2.js`](examples/05-tu-viet-map2.js)

### Some vs Every
> 📄 **Code ví dụ:** [`examples/06-some-vs-every.js`](examples/06-some-vs-every.js)

> **Tóm gọn 1 câu:** Callback chuẩn nhận 3 đối số `(giá trị, index, mảng)` — tự viết lại `forEach2`/`filter2`/`map2` là cách hiểu sâu nhất về các phương thức này.

## ✅ Điểm mạnh

Mục này cho thấy cách học "tự tái tạo phương thức mảng" mang lại gì — đọc để hiểu vì sao bài tập này đáng làm bằng tay.

1. **Cách học "tự viết lại map/filter"** giúp hiểu gốc rễ các phương thức mảng phổ biến — không chỉ dùng "thuộc lòng".
2. **Callback trong `forEach`/`map`/`filter` được gọi với 3 đối số** `(giá trị, index, mảng)` — các file tái tạo thể hiện rõ điều này.
3. **`hasOwnProperty` được dùng khéo léo** để lọc các key kế thừa từ prototype (tránh duyệt nhầm `forEach2` khi dùng `for...in`).
4. **`some2`/`every2` minh họa early exit** — dừng ngay khi đã đủ kết quả, tiết kiệm thời gian.
5. **Tách từng khái niệm ra 1 file** — dễ đọc, dễ test, dễ sửa từng phần.
6. **Nền tảng cho cách hiểu về event**, API callback, Promise ở các bài sau.
7. **Hiểu callback = hiểu functional programming** cơ bản — map/reduce/filter pattern.
8. **Real-world application** — event listener, AJAX success/fail, timeout, debounce/throttle.
9. **Callback as first-class citizen** — truyền hàm như dữ liệu, trả về hàm, lưu trong biến.
10. **Early exit pattern** (`some`/`every`) — optimization quan trọng cho large arrays.

> **Tóm gọn 1 câu:** Hiểu callback là hiểu "truyền hành vi như dữ liệu" — cánh cửa vào functional programming và cả hệ sinh thái event/async của JavaScript.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" của callback — đọc để biết chỗ nào dễ sảy chân, từ prototype đến callback hell.

1. **Khi tự viết phương thức bằng `for...in`**, phải dùng `hasOwnProperty` để **không duyệt cả thuộc tính prototype** — `this` của callback không đảm bảo (với arrow sẽ dùng `this` ngoài).
   > 📄 **Code ví dụ:** [`examples/07-bay-thuong-gap-han-che.js`](examples/07-bay-thuong-gap-han-che.js)

2. **`some` dừng ngay khi gặp phần tử thỏa mãn**; `every` dừng ngay khi gặp phần tử không thỏa — đừng nhầm ý nghĩa trả về.
   > 📄 **Code ví dụ:** [`examples/08-bay-thuong-gap-han-che.js`](examples/08-bay-thuong-gap-han-che.js)

3. **`map` luôn trả mảng cùng độ dài**; `filter` có thể trả mảng ngắn hơn.
   > 📄 **Code ví dụ:** [`examples/09-bay-thuong-gap-han-che.js`](examples/09-bay-thuong-gap-han-che.js)

4. **Callback không phải là hàm** → gọi sẽ lỗi `TypeError`; nên kiểm tra `typeof callback === "function"` (cách làm đúng trong `1_call-back.js`).
   > 📄 **Code ví dụ:** [`examples/10-bay-thuong-gap-han-che.js`](examples/10-bay-thuong-gap-han-che.js)

5. **Lạm dụng callback lồng sâu** sẽ rơi vào "callback hell" — gợi ý dùng Promise/async sau này.
   > 📄 **Code ví dụ:** [`examples/11-bay-thuong-gap-han-che.js`](examples/11-bay-thuong-gap-han-che.js)

6. **`for...in` trên array với ô trống** — chỉ lặp qua ô có giá trị thực.
   > 📄 **Code ví dụ:** [`examples/12-bay-thuong-gap-han-che.js`](examples/12-bay-thuong-gap-han-che.js)

7. **Callback receive wrong `this`** — nếu dùng function method thay arrow, `this` có thể không như mong đợi.
   > 📄 **Code ví dụ:** [`examples/13-bay-thuong-gap-han-che.js`](examples/13-bay-thuong-gap-han-che.js)

> **Tóm gọn 1 câu:** Hai bẫy lớn nhất: callback lồng sâu thành "callback hell", và `for...in` duyệt nhầm prototype — nhớ `hasOwnProperty` và biết lúc nên chuyển sang Promise.

## 💡 Khi nào dùng

Mục này là thực đơn tình huống thực tế — từ duyệt mảng đến event, timer và API async đều nằm trong danh sách dưới đây.

1. **Duyệt và biến đổi mảng**: `map` (đổi giá trị), `filter` (lọc), `forEach` (chạy tác động phụ).
2. **Kiểm tra sự tồn tại**: `some` (có bất kỳ), `every` (tất cả) — với early exit optimization.
3. **Xử lý sự kiện DOM**, hẹn giờ, gọi API thành công/thất bại — callback là cơ chế gốc.
4. **Truyền "hành vi" cho thư viện** (sort theo tiêu chí, validate theo rule) — dependency inversion.
5. **Async operations** — `fs.readFile(path, callback)`, `http.get(url, callback)`.
6. **Timer functions** — `setTimeout(fn, ms)`, `setInterval(fn, ms)` đều nhận callback.
7. **Higher-order components** trong React — nhận callback để trigger parent state update.
8. **Middleware pattern** — Express.js, Koa đều dựa trên callback chain.

> **Tóm gọn 1 câu:** Bất cứ khi nào bạn cần "giao việc và dặn gọi lại khi xong" — duyệt mảng, bắt sự kiện, gọi API — callback là cơ chế gốc.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này gồm 10 ví dụ xếp từ cơ bản đến nâng cao — đọc code theo thứ tự là thấy được lộ trình từ callback đơn giản đến pipeline pattern.

### Ví dụ 1: Callback cơ bản (file `1_call-back.js`)
> 📄 **Code ví dụ:** [`examples/14-vi-du-1-callback-co-ban-file-1.js`](examples/14-vi-du-1-callback-co-ban-file-1.js)

### Ví dụ 2: Tự viết forEach2 (file `2_foreach.js`)
> 📄 **Code ví dụ:** [`examples/15-vi-du-2-tu-viet-foreach2-file-2.js`](examples/15-vi-du-2-tu-viet-foreach2-file-2.js)

### Ví dụ 3: Tự viết filter2 (file `3_filter.js`)
> 📄 **Code ví dụ:** [`examples/16-vi-du-3-tu-viet-filter2-file-3.js`](examples/16-vi-du-3-tu-viet-filter2-file-3.js)

### Ví dụ 4: Tự viết some2 (file `4_some.js`)
> 📄 **Code ví dụ:** [`examples/17-vi-du-4-tu-viet-some2-file-4.js`](examples/17-vi-du-4-tu-viet-some2-file-4.js)

### Ví dụ 5: Tự viết every2 (file `5_every.js`)
> 📄 **Code ví dụ:** [`examples/18-vi-du-5-tu-viet-every2-file-5.js`](examples/18-vi-du-5-tu-viet-every2-file-5.js)

### Ví dụ 6: Tự viết map2 (file `6_map.js`)
> 📄 **Code ví dụ:** [`examples/19-vi-du-6-tu-viet-map2-file-6.js`](examples/19-vi-du-6-tu-viet-map2-file-6.js)

### Ví dụ 7: Callback với 3 arguments — value, index, array
> 📄 **Code ví dụ:** [`examples/20-vi-du-7-callback-voi-3-arguments-value.js`](examples/20-vi-du-7-callback-voi-3-arguments-value.js)

### Ví dụ 8: Callback pattern trong custom utility
> 📄 **Code ví dụ:** [`examples/21-vi-du-8-callback-pattern-trong-custom-utility.js`](examples/21-vi-du-8-callback-pattern-trong-custom-utility.js)

### Ví dụ 9: Early exit optimization — find first match
> 📄 **Code ví dụ:** [`examples/22-vi-du-9-early-exit-optimization-find-first.js`](examples/22-vi-du-9-early-exit-optimization-find-first.js)

### Ví dụ 10: Callback chaining — pipeline pattern
> 📄 **Code ví dụ:** [`examples/23-vi-du-10-callback-chaining-pipeline-pattern.js`](examples/23-vi-du-10-callback-chaining-pipeline-pattern.js)

> **Tóm gọn 1 câu:** Từ callback đơn lẻ đến chuỗi pipeline — mỗi ví dụ là một nấc thang giúp bạn đi từ "gọi lại" đến "dây chuyền gọi lại".

## 🔬 So sánh với alternatives

Mục này đặt callback cạnh các phương án xử lý async hiện đại hơn — đọc để biết callback đứng ở đâu và nên "lên cấp" lúc nào.

| Phương án | Ưu điểm | Nhược điểm | Phù hợp khi |
|---|---|---|---|
| Callback | Đơn giản, native JS | Callback hell khi nested sâu | Simple async, event handlers |
| Promise | Chainable, error handling | Learning curve, boilerplate | Complex async flows |
| `async/await` | Code đồng bộ-like | Same as Promise underneath | Modern async code (recommended) |
| Observable | Streaming, multiple values |RxJS heavy, overkill for simple cases | Real-time data, complex streams |
| Event emitter | Decoupled, pub/sub | Manual management | Complex event systems |

> **Cách đọc bảng này:** mỗi dòng là một cách xử lý async/event; cột **Ưu điểm / Nhược điểm** cân nhắc giúp bạn, cột **Phù hợp khi** trả lời trực tiếp "dùng dòng này lúc nào". Dòng callback là điểm khởi đầu, các dòng dưới là bước "lên cấp" khi code phức tạp.

## 📊 Performance & Best Practices

Mục này nói về tốc độ và thói quen viết tốt — đọc để dùng callback không bẫy performance và không tự đào "callback hell".

**Performance**:
- Callback invocation có overhead nhỏ (~10-20% so với inline code) — acceptable trong 99% cases.
- `some`/`every` early exit — quan trọng cho large arrays, tránh unnecessary iterations.
- Tự viết `forEach2`/`map2` chậm hơn native ~2-3x do prototype chain lookup — chỉ để học, không dùng production.

**Best practices**:
- **Luôn check `typeof callback === "function"`** trước khi gọi — prevent TypeError.
- **Dùng arrow function cho callback ngắn** — giữ `this` từ outer scope.
- **Early exit trong `some`/`every`** — tiết kiệm iterations khi đã có kết quả.
- **Avoid callback hell** — refactor thành Promise/async-await khi >3 levels.
- **Named callback** thay anonymous khi callback phức tạp — dễ debug, test.
- **Error-first callback pattern** (Node.js convention): `callback(error, result)`.
- **Don't mutate input array** trong callback — dùng `map` thay `forEach` + push.
- **Cache callback reference** nếu gọi nhiều lần — avoid re-creation overhead.

**Quy tắc "3 nên — 3 không"**:
- ✅ Nên dùng `typeof fn === "function"` guard.
- ✅ Nên dùng early exit trong `some`/`every`.
- ✅ Nên dùng named callback cho complex logic.
- ❌ Không nên nested callback >3 levels.
- ❌ Không nên mutate array trong callback.
- ❌ Không nên tạo callback mới trong vòng lặp tight.

> **Tóm gọn 1 câu:** Callback đúng chuẩn là callback "có kiểm soát": check typeof trước khi gọi, early exit khi đủ kết quả, và chuyển sang Promise trước khi lồng quá 3 tầng.

## 🔗 Liên kết chéo

- Tổng quan Functions: `09_functions/README.md` — khái niệm hàm, first-class citizens.
- Arrow functions: `09_functions/01_parameters-and-arrow/03_arrow-functions/` — arrow trong callback.
- Builtin functions: `09_functions/01_parameters-and-arrow/02_builtin-functions/` — setTimeout, setInterval.
- Recursion: `09_functions/01_parameters-and-arrow/04_recursion/` — recursive callback pattern.
- Arguments object: `09_functions/01_parameters-and-arrow/05_arguments-object/` — arguments trong callback.
- Scope & Closure: `09_functions/02_scope-closure-strict-mode/03_closure/` — closure trong callback.
- Non-blocking I/O: `09_functions/02_scope-closure-strict-mode/04_non-blocking-io/` — callback trong async context.
- Loops: `05_loops-and-iterations/01_loops/` — loop kết hợp callback.
- Operators: `08_expressions-and-operators/01_operators/5_toan-tu-logical.js` — logical operators trong callback condition.
