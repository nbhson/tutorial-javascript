# Iterator và Generator — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu cặp bài trương Iterator + Generator — đọc để phân biệt hai tầng trừu tượng và hiểu "lười biếng" (lazy) là một đức tính, không phải tính nhác.

Hãy hình dung xử lý dữ liệu theo hai cách: **cách chăm chỉ** — nấu sẵn cả nồi lẩu rồi mới mời ăn (tính sẵn toàn bộ vào array), và **cách lười thông minh** — khách muốn miếng nào, múc miếng đó (lazy). Iterator và Generator chính là "thìa múc" của cách lười: không nấu nồi nào cho đến khi có người gọi `next()`.

Trong JavaScript, **Iterator** và **Generator** là hai cơ chế nền tảng cho phép duyệt dữ liệu một cách **lazy (lười biếng)** — tức là giá trị chỉ được tính toán khi thực sự cần, chứ không phải tính sẵn cả tập hợp. Đây là kỹ thuật giúp JavaScript xử lý được các chuỗi vô hạn mà không bao giờ làm đầy bộ nhớ.

**Iterator** (bậc thấp) là một object thỏa mãn **Iterator Protocol**: phải có phương thức `next()` trả về object `{ value, done }`. `value` là phần tử hiện tại, `done` là boolean cho biết đã hết phần tử hay chưa. Bất kỳ object nào có property `Symbol.iterator` (ký hiệu biểu tượng của ngôn ngữ) trả về một iterator thì được gọi là **Iterable** — và từ đó có thể dùng được trong `for...of`, spread `...`, `Array.from()`, destructuring, v.v.

**Generator** (bậc cao) là một hàm đặc biệt khai báo bằng `function*` hoặc `async function*`. Khi gọi generator, nó **không chạy ngay thân hàm** — mà trả về một iterator object đặc biệt. Mỗi lần gọi `next()` trên iterator đó, code bên trong chạy đến câu lệnh `yield` tiếp theo, nhả ra giá trị rồi **dừng lại và ghi nhớ vị trí**. Lần `next()` sau tiếp tục từ đúng điểm dừng. Cơ chế này cho phép tạo các chuỗi vô hạn, pipeline xử lý dữ liệu tuần tự, hay state machine đơn giản.

Mối quan hệ then chốt: generator **tự động cung cấp** iterator chuẩn, nên bạn hầu như không bao giờ cần tự viết object iterator thủ công nữa. Nhưng hiểu rõ iterator protocol vẫn quan trọng khi bạn muốn custom một class có khả năng `for...of`.

> **Tóm gọn 1 câu:** Iterator là hợp đồng duyệt cấp thấp, generator là cách "ký hợp đồng" nhanh nhất — hiểu protocol để custom, dùng generator để khỏi tay chân.

Trong repo này:
- `01_generators/app.js` — ví dụ generator `idCreator()` tạo chuỗi số nguyên vô hạn.
- `02_iterators/app.js` — ví dụ object tự định nghĩa `[Symbol.iterator]()` dùng generator shorthand.

## 📐 Cấu trúc / Cú pháp

Mục này có hai bảng tra nhanh: thành phần của Iterator Protocol và thành phần của Generator Syntax — đọc như "từ điển" khi viết code.

### Iterator Protocol (thuật ngữ chuẩn ECMAScript)

> 📄 **Code ví dụ:** [`examples/01-iterator-protocol-thuat-ngu-chuan-ecmascript.js`](examples/01-iterator-protocol-thuat-ngu-chuan-ecmascript.js)

| Thành phần | Mô tả |
|---|---|
| `Symbol.iterator` | Key đặc biệt để object trở thành iterable |
| `iterator.next()` | Trả về `{ value, done }` — gọi lặp lại cho mỗi phần tử |
| `done: false` | Vẫn còn phần tử, `value` có ý nghĩa |
| `done: true` | Đã hết phần tử; `value` thường là `undefined` |
| Return value của `[Symbol.iterator]` | Phải là một iterator object (có `next()`) |

> **Cách đọc bảng này:** bảng này là "hợp đồng" 5 điều khoản — object của bạn cam kết đủ 5 dòng là được coi là iterable, thiếu dòng nào là `for...of` từ chối ký.

### Generator Syntax

> 📄 **Code ví dụ:** [`examples/02-generator-syntax.js`](examples/02-generator-syntax.js)

| Thành phần | Mô tả |
|---|---|
| `function*` | Khai báo generator function |
| `yield <expr>` | Nhả `<expr>`, dừng tại đó |
| `yield* <iterable>` | Delegate sang iterable khác (flattening) |
| `return <expr>` | Kết thúc generator với giá trị cuối |
| `gen.next(value)` | Tiếp tục chạy, gửi `value` vào trong generator |
| `async function*` | Generator bất đồng bộ, kết hợp `await` + `yield` |

> **Cách đọc bảng này:** đọc cột Mô tả theo cặp — `yield` là "nhả rồi dừng", `return` là "nhả rồi kết thúc hẳn", `next(value)` là "vừa nhả vừa nhận" — ba động từ này phủ toàn bộ generator.

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này tổng hợp 10 lợi ích — đọc để thấy iterator/generator giải được bài nào mà array "xịt".

1. **Tiết kiệm bộ nhớ cực lớn** — dữ liệu sinh ra theo demand, không lưu cả tập hợp vào RAM. Phù hợp với chuỗi vô hạn (Fibonacci vô tận, stream file lớn). Tưởng như mở vòi lấy từng ly thay vì chảy đầy cả hồ rồi mới uống.
2. **Code tuần tự, dễ đọc** — `function*` + `yield` diễn tả logic tuần tự giống như viết vòng lặp thường, thay vì callback lồng nhau hay promise chaining rối rắm.
3. **Tương thích ngôn ngữ** — iterable chạy được ngay với `for...of`, spread `[...it]`, `Array.from()`, destructuring `const [a,b] = it`.
4. **Giữ trạng thái ngầm** — generator "nhớ" vị trí dừng và mọi biến cục bộ giữa các lần `next()`, không cần dùng closure thủ công.
5. **Hỗ trợ async streaming** — `async function*` kết hợp `for await...of` để đọc stream dữ liệu (HTTP, file, WebSocket) từng khối.
6. **Viết pipeline functional** — map/filter/reduce trên dữ liệu lazy vô hạn mà không sinh mảng trung gian.
7. **Tạo state machine đơn giản** — mỗi `yield` là một trạng thái; nhận input qua `next(data)` để chuyển trạng thái.
8. **Tree traversal dễ dàng** — duyệt cây (DOM, AST, file system) theo thứ tự trước/sau/vượt qua bằng generator đệ quy.
9. **Tách biệt producer-consumer** — một bên `yield`, một bên `next()` — mô hình publish/subscribe đơn giản.
10. **Không cần thư viện bên ngoài** — built-in của ngôn ngữ, không phụ thuộc jQuery/Lodash.

> **Tóm gọn 1 câu:** Iterator/generator là "thìa múc lười thông minh": RAM nhẹ, code tuần tự dễ đọc, và không cần thư viện nào cả.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" — 7 bẫy, trong đó "duyệt một lần" là bản chất thiết kế chứ không phải lỗi.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Quên gọi `next()` đầu tiên** | Gọi `gen()` thân hàm chưa chạy — phải `next()` đầu tiên mới bắt đầu | Luôn gọi `g.next()` lần đầu (hoặc `for...of`) để chạy thân hàm |
| 2 | **Iterator dùng một lần — không duyệt lại được** | Duyệt hết là iterator `done` — lần hai trả về rỗng | Lấy iterator mới bằng gọi `arr[Symbol.iterator]()` lần nữa |
| 3 | **Generator không thể quay ngược (backward)** | Generator chỉ tiến tới — không cách nào quay lại giá trị đã nhả | Cần quay lại thì dùng array; generator chỉ hợp cho luồng một chiều |
| 4 | **`yield` chỉ hợp lệ trong `function*`** | Viết `yield` trong arrow function gây SyntaxError | Khai báo generator bằng `function*` hoặc function expression |
| 5 | **`yield*` cần iterable, không phải iterator thô** | `yield* 42` ném `TypeError: 42 is not iterable` | Truyền iterable (array, string, object iterable) vào `yield*` |
| 6 | **Gửi giá trị vào generator qua `next(data)`** | `next()` đầu luôn trả `value: undefined` — dữ liệu chỉ vào từ lần sau | Pattern `const x = yield ...`: gửi giá trị bằng `next(value)` ở lần gọi kế |
| 7 | **Infinite loop nếu không check `done`** | `for...of` trên generator vô hạn (`while(true)`) chạy mãi không dừng | Đặt điều kiện dừng và `break` chủ động khi đủ dữ liệu |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/03-bay-1-quen-goi-next-au-tien.js) · [Bẫy 2](examples/04-bay-2-iterator-dung-mot-lan-khong-duyet.js) · [Bẫy 3](examples/05-bay-3-generator-khong-the-quay-nguoc-backward.js) · [Bẫy 4](examples/06-bay-4-yield-chi-hop-le-trong-function.js) · [Bẫy 5](examples/07-bay-5-yield-can-iterable-khong-phai-iterator.js) · [Bẫy 6](examples/08-bay-6-gui-gia-tri-vao-generator-qua.js) · [Bẫy 7](examples/09-bay-7-infinite-loop-neu-khong-check-done.js)

> **Tóm gọn 1 câu:** Iterator là "thìa một chiều": dùng xong là hết, quên check `done` là vòm trời vô hạn nuốt luôn vòng lặp của bạn.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này liệt kê 8 tình huống — hầu hết xoay quanh hai chữ: "vô hạn" và "lười hóa".

1. **Tạo ID tự tăng vô hạn** — thay vì pre-generate mảng, dùng generator `function* uid() { let i = 0; while (true) yield ++i; }`.
2. **Xử lý stream dữ liệu lớn** — đọc từng dòng file, từng trang API, không tải toàn bộ vào RAM.
3. **Duyệt cấu trúc tùy chỉnh** — linked list, tree, graph — thêm `Symbol.iterator` để dùng `for...of`.
4. **Finite-state machine** — game logic, workflow approval,mỗi bước yield một state rồi nhận trigger.
5. **Data pipeline lazy** — `pipe(map, filter, take)(sourceGenerator)` — không tạo mảng trung gian.
6. **Paginated API consumer** — `async function* pages(url) { let next = url; while (next) { const r = await fetch(next); yield r.data; next = r.nextPage; } }`
7. **Tạo observable đơn giản** — kết hợp `yield*` với event listener để stream sự kiện DOM.
8. **Virtual scrolling / infinite scroll** — chỉ render N items tại thời điểm yêu cầu.

> **Tóm gọn 1 câu:** Cái gì "không biết bao giờ hết" — ID, stream, phân trang, event — thì iterator/generator là câu trả lời tự nhiên nhất.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 8 ví dụ — từ Fibonacci vô hạn đến finite state machine và async generator.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Generator tạo chuỗi Fibonacci vô hạn | Dãy Fibonacci vô hạn qua `while(true)` + `yield` | [📄 `10-...vo.js`](examples/10-vi-du-1-generator-tao-chuoi-fibonacci-vo.js) |
| 2 | Object tự định nghĩa Iterator (không dùng generator) | Object iterable — duyệt dải số bằng `for...of` và spread | [📄 `11-...iterator.js`](examples/11-vi-du-2-object-tu-inh-nghia-iterator.js) |
| 3 | Generator với `yield*` delegate | `yield*` delegate sang string và array | [📄 `12-...delegate.js`](examples/12-vi-du-3-generator-voi-yield-delegate.js) |
| 4 | Gửi dữ liệu vào generator (hai chiều) | Hội thoại hai chiều: `yield` hỏi, `next(value)` trả lời | [📄 `13-...generator.js`](examples/13-vi-du-4-gui-du-lieu-vao-generator.js) |
| 5 | Async generator — đọc dữ liệu phân trang | `async function*` + `for await...of` đọc API phân trang | [📄 `14-...du-lieu.js`](examples/14-vi-du-5-async-generator-oc-du-lieu.js) |
| 6 | Duyệt cây DOM bằng generator đệ quy | Duyệt cây DOM pre-order bằng `yield*` đệ quy | [📄 `15-...generator.js`](examples/15-vi-du-6-duyet-cay-dom-bang-generator.js) |
| 7 | Finite State Machine với generator | FSM đèn giao thông — mỗi `yield` là một state | [📄 `16-...generator.js`](examples/16-vi-du-7-finite-state-machine-voi-generator.js) |
| 8 | Chunk dữ liệu (chia mảng thành khối) | Chia mảng thành các khối cỡ cố định | [📄 `17-...mang.js`](examples/17-vi-du-8-chunk-du-lieu-chia-mang.js) |

## 🔬 So sánh với alternatives

| Cách tiếp cận | Ưu điểm | Nhược điểm | Khi nào chọn |
|---|---|---|---|
| **Array + push** | Đơn giản, quen thuộc | Tốn RAM, phải tính trước kích thước | Dữ liệu nhỏ, đã biết giới hạn |
| **Iterator thủ công** | Kiểm soát từng bước, linh hoạt | Viết nhiều boilerplate, dễ lỗi `done` | Cần custom traversal (tree, graph) |
| **Generator (`function*`)** | Code gọn, lazy, giữ state tự động | Một chiều, không random-access | Hầu hết trường hợp lazy evaluation |
| **Async generator** | Streaming bất đồng bộ | Cần `for await...of`, khó debug | API phân trang, file stream |
| **RxJS Observable** | Powerful operators (map/switchMap) | Thư viện nặng, learning curve | App phức tạp cần reactive pipeline |
| **Promise chain** | Async rõ ràng | Callback hell khi nhiều bước | Chỉ 1-2 bước async đơn giản |

> **Cách đọc bảng này:** bảng xếp theo "mức lười hóa" tăng dần — Array là chăm chỉ nhất (nấu cả nồi), Generator là cân bằng, RxJS là chuyên gia reactive; cột cuối giúp chọn theo bài toán.

## 📊 Performance & Best Practices

Mục này là "tắc kíp" dùng iterator/generator hiệu quả.

- **Generator overhead nhỏ**: mỗi `yield` có chi phí context switch, nhưng thường nhỏ hơn nhiều so với lợi ích lazy evaluation.
- **Không dùng generator cho hot path siêu tốc**: nếu cần performance cực cao (game loop, WebGL), prefer array pre-allocation hoặc typed arrays.
- **Always handle `done`**: khi gọi `next()` thủ công, luôn check `done === true` trước khi truy cập `.value`.
- **Dùng `for...of` thay vì `while` + `next()`** — ngắn gọn hơn, ít lỗi hơn.
- **Memory**: generator object tự gc khi hết reference — không cần `close()` thủ công trong JS thuần.
- **Avoid deep nesting**: generator đệ quy sâu có thể gây stack overflow; cân nhắc dùng iterative approach cho cây rất sâu.
- **Browser support**: IE không hỗ trợ generator — cần transpile (Babel) nếu target legacy.

> **Tóm gọn 1 câu:** Dùng `for...of` thay `while` + `next()`, luôn check `done`, và tránh generator cho hot path — ba dòng này là cả nghệ thuật dùng generator an toàn.

## 🔗 Liên kết chéo

- Xem thêm: `15_iterators-and-generators/01_generators/` — ví dụ `idCreator()` cơ bản.
- Xem thêm: `15_iterators-and-generators/02_iterators/` — tự định nghĩa `Symbol.iterator`.
- Xem thêm: `16_modules/` — ESM module system, có `import`/`export` tĩnh liên quan đến module loading.
- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/7_node-property/` — duyệt DOM tree có thể áp dụng generator.
- Xem thêm: `17_memory-management/` — generator object bị GC như thế nào khi không còn reference.

## 🆕 ES2025 — Iterator Helpers (Baseline 2025)

Mục này giới thiệu bộ method lazy mới trên Iterator — đọc để thấy protocol giờ "đủ đồ nghề" như array methods mà vẫn giữ tinh thần lazy.

ES2025 chuẩn hóa các method functional **lazy** trên `Iterator.prototype` — không cần spread ra mảng trung gian, hoạt động an toàn với chuỗi vô hạn. Đã đạt **Baseline Newly available** (31/03/2025): Chrome 122+, Firefox 131+, Safari 18.4+, Node 22+.

### Bảng method

| Method | Chức năng | Lazy |
|---|---|---|
| `map(fn)` | Transform từng giá trị | ✅ |
| `filter(fn)` | Giữ giá trị thỏa điều kiện | ✅ |
| `take(n)` | Lấy tối đa n giá trị rồi đóng | ✅ |
| `drop(n)` | Bỏ qua n giá trị đầu | ✅ |
| `flatMap(fn)` | Transform + flatten 1 cấp | ✅ |
| `reduce(fn, init)` | Gộp về 1 giá trị | eager |
| `toArray()` | Thu thập thành mảng | eager |
| `forEach(fn)` | Duyệt hết | eager |
| `some(fn)` / `every(fn)` | Kiểm tra tồn tại / toàn bộ | dừng sớm |
| `find(fn)` | Tìm giá trị đầu tiên thỏa | dừng khi thấy |
| `Iterator.from(iterable)` | Bọc iterable thành Iterator object | ✅ |

> **Cách đọc bảng này:** so cột Lazy — các method có dấu ✅ chỉ tính khi được kéo tiếp, còn `reduce`/`toArray`/`forEach` là "bóp cò" buộc generator chạy hết; dùng đúng loại là giữ được ưu thế lazy.

### Ví dụ minh họa

> 📄 **Code ví dụ:** [`examples/18-vi-du-minh-hoa.js`](examples/18-vi-du-minh-hoa.js)

### So sánh với Array methods

> 📄 **Code ví dụ:** [`examples/19-so-sanh-voi-array-methods.js`](examples/19-so-sanh-voi-array-methods.js)

### Bẫy

> 📄 **Code ví dụ:** [`examples/20-bay.js`](examples/20-bay.js)

> 📖 MDN: [Iterator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator) · [map()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/map) · [filter()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/filter) · [take()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/take) · [drop()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/drop) · [flatMap()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/flatMap) · [reduce()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/reduce) · [toArray()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/toArray)
>
> Tổng hợp đầy đủ ES2025: `22_es2025-features/README.md`

> **Tóm gọn 1 câu:** Iterator Helpers 2025 đem map/filter/take lên thẳng Iterator — như trang bị cho "thìa múc" một bộ dao kéo riêng, vẫn lười như thường.
