# Generator — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này giải thích generator từ cơ chế engine đến khái niệm lazy evaluation — đọc để hiểu vì sao một hàm có thể "dừng giữa đường" rồi chạy tiếp.

Hãy hình dung hàm thường là một **tòa nhà đi thang cuộn**: lên từ tầng trệt đến nóc, xong là hạ cuốn, không dừng giữa chừng. Generator thì như **thang máy có nút dừng ở từng tầng**: chạy tới tầng nào có `yield` thì mở cửa nhả hàng cho bạn, rồi **đóng cửa, ghi nhớ đang đứng tầng mấy** — lần sau bấm `next()` nó lại chạy tiếp từ đúng tầng đó, mọi đồ đạc trong thang (biến cục bộ) còn nguyên vị trí.

**Generator** là một loại hàm đặc biệt trong JavaScript, khai báo bằng cú pháp `function*` (hoặc arrow function không được). Khác với hàm thông thường chạy từ đầu đến cuối rồi `return` một kết quả duy nhất, generator có khả năng **tạm dừng và tiếp tục** execution tại bất kỳ điểm nào bên trong thân hàm nhờ từ khóa `yield`.

Cơ chế hoạt động bên trong JavaScript engine (V8):

1. Khi bạn gọi `gen()`, engine **không thực thi thân hàm** — nó chỉ tạo và trả về một **generator iterator object** (là một object thỏa Iterator Protocol, có phương thức `next()`).
2. Lần gọi `next()` đầu tiên: engine bắt đầu chạy thân hàm từ đầu, thực hiện các câu lệnh cho đến khi gặp `yield <expr>` đầu tiên. Giá trị `<expr>` được nhả ra dưới dạng `{ value: <expr>, done: false }`, rồi engine **ghi lại toàn bộ stack frame** (biến cục bộ, vị trí dòng lệnh hiện tại) và tạm dừng.
3. Lần gọi `next()` tiếp theo: engine **khôi phục stack frame** đã lưu, tiếp tục chạy từ sau `yield` cho đến `yield` kế tiếp (hoặc `return` / hết hàm). Quá trình này lặp lại cho đến khi generator kết thúc (`done: true`).
4. Khi generator kết thúc, stack frame bị giải phóng và generator object có thể được garbage collected nếu không còn reference.

Nhờ cơ chế tạm dừng-này, generator có thể biểu diễn các **chuỗi vô hạn** (infinite sequences) mà không bao giờ làm đầy bộ nhớ — mỗi giá trị chỉ được tính khi consumer yêu cầu qua `next()`. Đây là kỹ thuật **lazy evaluation** kinh điển.

Trong repo này, `01_generators/app.js` minh họa hàm `idCreator()` — một generator tạo chuỗi số nguyên `0, 1, 2, 3, ...` vô hạn. Vòng lặp `while (true)` bên trong không bao giờ treo máy vì nó chỉ chạy từng bước khi `next()` được gọi.

> **Tóm gọn 1 câu:** Generator là hàm có "nút tạm dừng" `yield` — engine ghi nhớ vị trí và trạng thái giữa các lần `next()`, nhờ vậy sinh được chuỗi vô hạn mà không đầy bộ nhớ.

## 📐 Cấu trúc / Cú pháp

Mục này tổng hợp các dạng khai báo generator, bảng chi tiết cú pháp `yield`, và các pattern gọi phổ biến — đọc để có "bảng tra tay" khi viết generator.

### Các dạng khai báo generator

> 📄 **Code ví dụ:** [`examples/01-cac-dang-khai-bao-generator.js`](examples/01-cac-dang-khai-bao-generator.js)

### Cú pháp `yield` chi tiết

| Cú pháp | Ý nghĩa | Trả về từ `next()` |
|---|---|---|
| `yield expr` | Nhả `expr`, tạm dừng | `{ value: expr, done: false }` |
| `yield` (không expr) | Nhả `undefined`, tạm dừng | `{ value: undefined, done: false }` |
| `yield* iterable` | Delegate sang iterable khác | Trả về từng value của iterable |
| `return expr` | Kết thúc generator | `{ value: expr, done: true }` |
| `throw err` | Ném lỗi vào generator | Lỗi nổi lên từ `next()` |

> **Cách đọc bảng này:** tra theo cột cú pháp khi viết, nhìn cột "Trả về từ next()" khi debug — nhớ nguyên tắc chung: `done: false` là còn "giao hàng tiếp", `done: true` là kết thúc hẳn.

### Gọi generator — các pattern phổ biến

> 📄 **Code ví dụ:** [`examples/02-goi-generator-cac-pattern-pho-bien.js`](examples/02-goi-generator-cac-pattern-pho-bien.js)

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này tổng hợp 10 lợi ích của generator — đọc để thấy nó giải được những bài toán nào mà array thường "xịt".

1. **Lazy evaluation** — tính toán chỉ khi cần, lý tưởng cho chuỗi vô hạn và dữ liệu lớn. Giống mở vòi nước lấy từng ly chứ không chảy đầy cả hồ rồi mới uống.
2. **Giữ trạng thái tự động** — biến cục bộ và vị trí dòng lệnh được bảo tồn giữa các lần `next()`, không cần closure thủ công.
3. **Code tuần tự, dễ đọc** — logic viết giống vòng lặp thường, không phải callback/promise lồng nhau.
4. **Tương thích mọi cú pháp iterable** — `for...of`, spread, `Array.from`, destructuring đều dùng được.
5. **Nền tảng async streaming** — `async function*` + `for await...of` để đọc stream bất đồng bộ.
6. **Tạo state machine sạch** — mỗi `yield` là một state, input nhận qua `next(data)`.
7. **Duyệt cấu trúc phức tạp** — tree traversal, graph traversal viết gọn hơn nhiều so với iterative stack.
8. **Pipeline functional** — kết hợp với map/filter tạo dây chuyền xử lý không sinh mảng trung gian.
9. **Không cần thư viện** — built-in language feature, zero dependency.
10. **Resource-friendly** — generator object bị GC tự động khi hết reference, không cần dispose thủ công.

> **Tóm gọn 1 câu:** Generator là "vòi nước bản lề": giá trị nào cần thì mở, xong thì khép — bộ nhớ nhẹ và code vẫn đọc như vòng lặp thường.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" của generator — 8 bẫy, trong đó "gọi gen() không chạy code" và "duệt một lần" là hai bẫy gặp ngay ngày đầu.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Gọi `gen()` không chạy code** | Gọi `gen()` chỉ tạo iterator, thân hàm chưa chạy; phải `next()` mới chạy và nhả `yield` đầu tiên | Luôn gọi `g.next()` hoặc duyệt bằng `for...of` để thân hàm thực thi |
| 2 | **Generator chỉ duyệt một chiều, một lần** | Sau khi duyệt hết, generator đã `done` — duyệt lần hai trả về mảng rỗng | Muốn dùng lại thì tạo generator mới bằng `gen()` |
| 3 | **Không thể "quay ngược" (no seek/back)** | Generator chỉ tiến tới; không cách nào lấy lại giá trị đã nhả trước đó | Cần random-access thì dùng array; generator chỉ hợp cho streaming |
| 4 | **`yield` ngoài `function*` là SyntaxError** | Viết `yield` trong arrow function/hàm thường gây lỗi cú pháp | Khai báo generator bằng `function*`; arrow function không thể là generator |
| 5 | **`yield*` cần iterable, không phải value vô hướng** | `yield* 42` ném `TypeError: 42 is not iterable` | Value đơn lẻ dùng `yield`; iterable (mảng, string, generator) dùng `yield*` |
| 6 | **Quên `return` khi generator xong việc** | Lần `next()` cuối trả `{ value: undefined, done: true }` — giá trị kết thúc không rõ ràng | Thêm `return value` tường minh để giá trị cuối rõ ràng |
| 7 | **Gửi dữ liệu vào generator qua `next()`** | `next()` đầu tiên luôn trả `value: undefined`; dữ liệu chỉ vào qua lần gọi sau | Pattern `const x = yield ...`: chạy thân hàm bằng `next()` trước, rồi `next(value)` |
| 8 | **Infinite loop nếu không break** | Duyệt generator `while(true)` không điều kiện dừng — chương trình treo | Luôn đặt điều kiện dừng và `break` khi đủ dữ liệu |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/03-bay-1-goi-gen-khong-chay-code.js) · [Bẫy 2](examples/04-bay-2-generator-chi-duyet-mot-chieu-mot.js) · [Bẫy 3](examples/05-bay-3-khong-the-quay-nguoc-no-seek.js) · [Bẫy 4](examples/06-bay-4-yield-ngoai-function-la-syntaxerror.js) · [Bẫy 5](examples/07-bay-5-yield-can-iterable-khong-phai-value.js) · [Bẫy 6](examples/08-bay-6-quen-return-khi-generator-xong-viec.js) · [Bẫy 7](examples/09-bay-7-gui-du-lieu-vao-generator-qua.js) · [Bẫy 8](examples/10-bay-8-infinite-loop-neu-khong-break.js)

> **Tóm gọn 1 câu:** Generator là "chiếc thang máy một chiều": gọi `gen()` chưa chạy gì, đi hết một lượt là hết — muốn lại từ đầu phải xin thang mới.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này liệt kê 8 tình huống phát huy tối đa generator — hầu hết xoay quanh hai chữ: "vô hạn" và "lười hóa".

1. **ID tự tăng vô hạn** — `function* uid() { let i = 0; while (true) yield ++i; }` thay vì pre-generate mảng.
2. **Stream file lớn** — đọc từng chunk, xử lý rồi discard, không load cả file vào RAM.
3. **API phân trang** — `async function* pages() { while (next) { yield await fetch(next); next = resp.next; } }`
4. **Finite State Machine** — game AI, workflow approval, mỗi bước yield state rồi nhận trigger.
5. **Tree traversal** — duyệt DOM/AST/cấu trúc cây theo pre-order/in-order/post-order.
6. **Data pipeline** — `pipe(map, filter, take)(source)` mà không tạo mảng trung gian.
7. **Virtual scroller** — chỉ render N items được yêu cầu, không tải hết danh sách.
8. **Event stream** — lắng nghe DOM events và stream chúng qua generator.

> **Tóm gọn 1 câu:** Cái gì "không biết bao giờ hết" — ID, stream, phân trang, event — thì generator là câu trả lời tự nhiên nhất.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 8 ví dụ — từ chuỗi ID vô hạn kinh điển đến async generator đọc API phân trang.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Generator cơ bản — chuỗi ID vô hạn (file `app.js`) | Chuỗi số nguyên vô hạn, trạng thái giữ nguyên giữa các lần `next()` | [📄 `11-...id.js`](examples/11-vi-du-1-generator-co-ban-chuoi-id.js) |
| 2 | Fibonacci vô hạn | Dãy Fibonacci sinh vô hạn bằng cách hoán đổi trạng thái | [📄 `12-...han.js`](examples/12-vi-du-2-fibonacci-vo-han.js) |
| 3 | Filter generator (pipeline lazy) | Lọc qua generator — pipeline lazy, không sinh mảng trung gian | [📄 `13-...lazy.js`](examples/13-vi-du-3-filter-generator-pipeline-lazy.js) |
| 4 | Duyệt cây DOM đệ quy | Duyệt cây DOM theo pre-order bằng `yield*` đệ quy | [📄 `14-...quy.js`](examples/14-vi-du-4-duyet-cay-dom-e-quy.js) |
| 5 | Generator nhận dữ liệu từ caller | Hai chiều giao tiếp: `yield` hỏi, `next(value)` trả lời | [📄 `15-...caller.js`](examples/15-vi-du-5-generator-nhan-du-lieu-tu.js) |
| 6 | Chunk array thành khối | Chia mảng thành các khối cỡ cố định một cách lazy | [📄 `16-...khoi.js`](examples/16-vi-du-6-chunk-array-thanh-khoi.js) |
| 7 | Async generator đọc API phân trang | `async function*` + `for await...of` stream API phân trang | [📄 `17-...phan.js`](examples/17-vi-du-7-async-generator-oc-api-phan.js) |
| 8 | Repeat generator (lặp lại N lần) | Nhả lại một giá trị đúng N lần | [📄 `18-...n.js`](examples/18-vi-du-8-repeat-generator-lap-lai-n.js) |

## 🔬 So sánh với alternatives

| Cách tiếp cận | Ưu điểm | Nhược điểm | Phù hợp khi |
|---|---|---|---|
| **Array push rồi duyệt** | Đơn giản, quen thuộc | Tốn RAM, phải biết trước độ lớn | Dữ liệu nhỏ, cố định |
| **Generator** | Lazy, memory-efficient, code gọn | Một chiều, không random-access | Chuỗi dài/vô hạn, streaming |
| **Async generator** | Streaming bất đồng bộ | Cần `for await...of` | API phân trang, file read |
| **RxJS Observable** | Operators phong phú | Thư viện nặng, learning curve | Reactive pipeline phức tạp |
| **Callback/Promise chain** | Familiar pattern | Callback hell khi nhiều bước | Async đơn giản, 1-2 bước |

> **Cách đọc bảng này:** so hàng Generator với hàng Array push là đủ thấy trade-off cốt lõi: đổi RAM lấy "một chiều"; các hàng còn lại là lựa chọn khi cần async hoặc reactive.

## 📊 Performance & Best Practices

Mục này là "tắc kíp" dùng generator hiệu quả: khi nào overhead chấp nhận được, khi nào nên tránh.

- **Overhead nhỏ**: mỗi `yield` có chi phí context switch ~nanosecond, chấp nhận được cho hầu hết use case.
- **Hot path**: tránh generator trong vòng lặp siêu dày (game loop, WebGL) — dùng pre-allocated array hoặc typed array thay thế.
- **Always check `done`**: khi gọi `next()` thủ công, kiểm tra `done === true` để tránh `undefined.value`.
- **Prefer `for...of`** thay vì `while(true) + next()` — ngắn gọn, ít lỗi hơn.
- **GC friendly**: generator object tự động bị thu hồi khi không còn reference — không cần close thủ công.
- **Deep recursion caveat**: generator đệ quy sâu có thể gây stack overflow trong một số engine — cân nhắc iterative approach.
- **Browser compatibility**: IE không support generator — cần Babel transpile nếu target legacy browsers.
- **Memory tip**: generator giữ reference đến scope closure — đừng tạo generator bao quanh dữ liệu lớn nếu không cần.

> **Tóm gọn 1 câu:** Generator mạnh vì "lười" — nhưng đừng mang nó vào vòng lặp siêu tốc, và luôn check `done` khi gọi `next()` tay.

## 🔗 Liên kết chéo

- Xem thêm: `15_iterators-and-generators/02_iterators/` — Iterator Protocol và `Symbol.iterator`.
- Xem thêm: `16_modules/` — ESM modules, `import`/`export` tĩnh, có liên quan đến module loading.
- Xem thêm: `17_memory-management/01_memory-lifecycle-gc/` — generator object bị GC khi không còn reference.
- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/7_node-property/` — duyệt DOM tree có thể áp dụng generator.
- Xem thêm: `18_dom-apis/03_events/` — event stream có thể pipe qua async generator.
