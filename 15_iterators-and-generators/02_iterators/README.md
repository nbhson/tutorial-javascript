# Iterator (Symbol.iterator) — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này giải thích Iterator Protocol — "hợp đồng" chuẩn mà mọi thứ duyệt được trong JS đều ký — đọc để hiểu vì sao `for...of` chạy được với đủ loại dữ liệu, và làm sao cho object của bạn cũng "cắm" được vào.

Hãy hình dung iterator như một **người dẫn tour một chiều**: mỗi lần bạn hỏi "tiếp theo có gì?" (`next()`), anh ta trả lời "đây, và chưa hết đường" (`{ value, done: false }`) hoặc "hết đường rồi" (`done: true`). Một khi tour kết thúc, người dẫn này không quay lại điểm xuất phát — muốn đi lại thì phải thuê người dẫn mới.

**Iterator** là một object interface chuẩn trong JavaScript, được định nghĩa bởi **Iterator Protocol** (ECMAScript specification). Theo protocol này, một object được coi là **iterator** khi nó có phương thức `next()` trả về object `{ value, done }`:

- `value`: phần tử hiện tại đang duyệt (hoặc `undefined` nếu đã hết).
- `done`: boolean — `false` nghĩa là còn phần tử, `true` nghĩa là đã duyệt hết.

Một object **iterable** (khả năng lặp) là object có property `Symbol.iterator` — một Symbol built-in của ngôn ngữ — trả về một iterator object. Khi object là iterable, nó có thể dùng được trong `for...of`, spread `...`, `Array.from()`, destructuring assignment, `yield*`, v.v.

JavaScript có nhiều kiểu built-in iterable sẵn:
- `Array`, `String`, `Map`, `Set`, `arguments`, `NodeList`, `DOMTokenList`

Tuy nhiên, bạn hoàn toàn có thể làm cho **class/object tùy chỉnh** trở thành iterable bằng cách thêm `Symbol.iterator` — đây là sức mạnh thực sự của Iterator Protocol.

Iterator là **một chiều** (one-pass): sau khi `done === true`, iterator không thể quay lại đầu. Muốn duyệt lại phải gọi lại `Symbol.iterator()` để nhận iterator mới. Đây là thiết kế có chủ đích — iterator đại diện cho một "con trỏ" đang di chuyển, không phải bản sao dữ liệu.

Trong ví dụ `02_iterators/app.js`, một object thường được biến thành iterable bằng cách định nghĩa generator shorthand `*[Symbol.iterator]() { yield 1; yield 2; yield 3; }`. Sau đó vừa dùng được với `for...of`, vừa có thể gọi tay `it.next()` để kiểm soát từng bước.

**Phân biệt nhanh ba khái niệm:**
- **Iterator** = object có `next()` (mức thấp, có thể viết tay).
- **Iterable** = object có `Symbol.iterator` (dùng được trong `for...of`).
- **Generator** = `function*` dùng `yield`; gọi generator là có ngay một iterator mà không cần viết `next()` thủ công.

> **Tóm gọn 1 câu:** Iterable là "tòa nhà có quầy phát thăm", iterator là "người dẫn tour cầm thăm", generator là cách thuê người dẫn nhanh nhất mà không phải tự viết.

## 📐 Cấu trúc / Cú pháp

Mục này đi qua ba tầng: protocol gốc, protocol iterable, và "cửa tắt" bằng generator — rồi chốt bằng bảng so sánh Iterator vs Iterable.

### Iterator Protocol — chuẩn ECMAScript

> 📄 **Code ví dụ:** [`examples/01-iterator-protocol-chuan-ecmascript.js`](examples/01-iterator-protocol-chuan-ecmascript.js)

### Iterable Protocol — để dùng trong `for...of`

> 📄 **Code ví dụ:** [`examples/02-iterable-protocol-e-dung-trong-for-of.js`](examples/02-iterable-protocol-e-dung-trong-for-of.js)

### Generator shorthand (loophole tiện lợi)

> 📄 **Code ví dụ:** [`examples/03-generator-shorthand-loophole-tien-loi.js`](examples/03-generator-shorthand-loophole-tien-loi.js)

### Bảng so sánh Iterator vs Iterable

| Thuộc tính | Iterator | Iterable |
|---|---|---|
| Có `next()` | ✅ Bắt buộc | ❌ Không cần |
| Có `Symbol.iterator` | ❌ Không cần | ✅ Bắt buộc |
| Dùng trong `for...of` | ❌ Không trực tiếp | ✅ Có |
| Trả về từ `Symbol.iterator` | — | ✅ Phải là Iterator |
| Ví dụ | `array[Symbol.iterator]()` | `array`, `string`, `map` |

> **Cách đọc bảng này:** hai hàng đầu là "chữ ký" của mỗi loại (cái này bắt buộc, cái kia không cần) — nhớ hàng cuối: iterable là thứ bạn cầm trong tay, iterator là thứ iterable phát ra khi được hỏi.

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này tổng hợp 10 lợi ích của iterable protocol — đọc để thấy "cắm vào" được bao nhiêu cú pháp có sẵn của JS.

1. **Chuẩn chung của ngôn ngữ** — iterable "cắm" được vào mọi cú pháp duyệt có sẵn của JS (`for...of`, spread, `Array.from`, destructuring).
2. **Tách biệt cấu trúc dữ liệu khỏi cách duyệt** — bạn định nghĩa logic `next()`, code dùng chỉ cần `for...of`. Không ghép nối.
3. **Lazy evaluation** — chỉ sinh giá trị tiếp theo khi được yêu cầu, tiết kiệm bộ nhớ đáng kể.
4. **Hỗ trợ cấu trúc tùy chỉnh** — linked list, tree, graph, Range, stream đều có thể trở thành iterable.
5. **Kiểm soát từng bước** — gọi tay `next()` để dừng/giữa chừng/kiểm tra trạng thái mà không cần vòng lặp liền mạch.
6. **Tích hợp với generator** — `yield*` delegate sang iterable khác, pipeline data smooth.
7. **Tương thích TypeScript** — type `Iterable<T>` và `Iterator<T>` có sẵn trong lib.dom và ES libs.
8. **Foundation cho ecosystem** — nhiều thư viện (RxJS, D3, Lodash fp) đều dựa trên iterable protocol.
9. **No runtime overhead** — pure JS native, không cần polyfill trong browser hiện đại.
10. **Debug-friendly** — có thể inspect iterator state (value, done) tại mọi thời điểm qua Console.

> **Tóm gọn 1 câu:** Thêm `Symbol.iterator` là object của bạn "cắm" được vào mọi cú pháp duyệt của JS — một hợp đồng, mọi cửa đều mở.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" của iterator — bẫy số 1 (dùng một lần) là bản chất của thiết kế, không phải lỗi, nhưng đánh lừa rất nhiều người.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Iterator "dùng một lần" — phải lấy lại** | Duyệt hết là iterator `done` — lần duyệt thứ hai trả về rỗng | Gọi `arr[Symbol.iterator]()` lần nữa để lấy iterator mới |
| 2 | **Thiếu `Symbol.iterator` → "not iterable"** | `for...of` trên object thường ném `TypeError: obj is not iterable` | Thêm method generator `*[Symbol.iterator]()` để object thành iterable |
| 3 | **Gọi `next()` sau khi `done` vẫn hợp lệ (không lỗi nhưng vô nghĩa)** | `next()` sau `done` vẫn trả `{ value: undefined, done: true }` — không lỗi, không giá trị | Kiểm tra `done === true` trước khi dùng `value` |
| 4 | **Nhầm Iterator vs Iterable** | Iterator có `next()`, iterable có `Symbol.iterator` — nhầm là `for...of` không chạy | Iterable "phát ra" iterator khi được hỏi; chỉ iterable dùng trực tiếp trong `for...of` |
| 5 | **NodeList không phải Array — không có `map/filter`** | `nodes.map(...)` ném `TypeError: nodes.map is not a function` | Chuyển sang array trước: `[...nodes]` hoặc `Array.from(nodes)` |
| 6 | **HTMLCollection (live) vs NodeList (static) — khác nhau khi DOM đổi** | Thêm element thì `getElementsByTagName` (live) thay đổi, còn `querySelectorAll` (static) không | Chọn theo ý đồ: live đi theo DOM, static là ảnh chụp tại thời điểm gọi |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/04-bay-1-iterator-dung-mot-lan-phai-lay.js) · [Bẫy 2](examples/05-bay-2-thieu-symbol-iterator-not-iterable.js) · [Bẫy 3](examples/06-bay-3-goi-next-sau-khi-done-van.js) · [Bẫy 4](examples/07-bay-4-nham-iterator-vs-iterable.js) · [Bẫy 5](examples/08-bay-5-nodelist-khong-phai-array-khong-co.js) · [Bẫy 6](examples/09-bay-6-htmlcollection-live-vs-nodelist-static-khac.js)

> **Tóm gọn 1 câu:** Iterator là "người dẫn tour một chiều" — hết tour phải thuê lại, thiếu `Symbol.iterator` là không mời được ai, và NodeList ≠ Array nên không có map/filter.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này liệt kê các tình huống đáng "ký hợp đồng" iterable cho object của bạn — đa số xoay quanh câu chữ "duyệt được".

1. **Class tùy chỉnh cần `for...of`** — linked list, tree, Range, Queue đều có thể iterable.
2. **Chuỗi giá trị theo quy tắc** — bộ đếm, bảng cửu chương, dãy số, sinh ngẫu nhiên có giới hạn.
3. **Chuyển đổi dữ liệu** — từ `NodeList`/`arguments`/`String` sang array để dùng `map`/`filter`.
4. **Điều khiển từng bước duyệt** — pause/resume, skip, tìm kiếm có điều kiện giữa chừng.
5. **Custom pagination** — iterator sinh trang dữ liệu theo yêu cầu từ API.
6. **State machine visualization** — iterator sinh từng bước trạng thái của automata.
7. **Large dataset sampling** — iterator tạo mẫu ngẫu nhiên từ tập dữ liệu khổng lồ.
8. **DOM traversal abstraction** — bọc DOM API thành iterable cho code downstream sạch hơn.

> **Tóm gọn 1 câu:** Bất cứ khi nào bạn viết tay vòng lặp để "đi qua" một cấu trúc — hãy cân nhắc gói nó thành iterable cho `for...of` dùng luôn.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 8 ví dụ — từ object tự định nghĩa iterator đến linked list và utility skip-take.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Object tự định nghĩa Iterator (file `app.js`) | Generator shorthand `*[Symbol.iterator]()` cho `for...of` và `next()` tay | [📄 `10-...iterator.js`](examples/10-vi-du-1-object-tu-inh-nghia-iterator.js) |
| 2 | Range class — số từ start đến end | Class iterable duyệt dải số từ start đến end | [📄 `11-...start.js`](examples/11-vi-du-2-range-class-so-tu-start.js) |
| 3 | Fibonacci iterable | Duyệt 10 số Fibonacci đầu tiên qua `for...of` | [📄 `12-...iterable.js`](examples/12-vi-du-3-fibonacci-iterable.js) |
| 4 | Duyệt đối tượng (object entries iterable) | `Object.entries` — duyệt cặp key-value bằng `for...of` | [📄 `13-...entries.js`](examples/13-vi-du-4-duyet-oi-tuong-object-entries.js) |
| 5 | String iterable — duyệt ký tự | Duyệt từng ký tự, spread string thành array | [📄 `14-...tu.js`](examples/14-vi-du-5-string-iterable-duyet-ky-tu.js) |
| 6 | Linked List iterable | LinkedList tùy chỉnh trở thành iterable | [📄 `15-...iterable.js`](examples/15-vi-du-6-linked-list-iterable.js) |
| 7 | Custom Map iterable (pairs) | `Map` — duyệt cặp `[key, value]` và chuyển sang object | [📄 `16-...pairs.js`](examples/16-vi-du-7-custom-map-iterable-pairs.js) |
| 8 | Skip-take utility (lấy N phần tử, bỏ M phần tử) | Generator bỏ M phần tử đầu, lấy N phần tử kế tiếp | [📄 `17-...n.js`](examples/17-vi-du-8-skip-take-utility-lay-n.js) |

## 🔬 So sánh với alternatives

| Cách tiếp cận | Ưu điểm | Nhược điểm | Khi nào chọn |
|---|---|---|---|
| **Array truyền thống** | Đơn giản, quen thuộc | Tốn RAM, phải biết trước kích thước | Dữ liệu nhỏ, fixed |
| **Iterator thủ công** | Kiểm soát 100%, không cần generator | Nhiều boilerplate, dễ lỗi `done` | Custom traversal phức tạp |
| **Generator `[Symbol.iterator]()`** | Code gọn, lazy, chuẩn | Một chiều, không seek | Hầu hết trường hợp tùy chỉnh |
| **Array methods (map/filter)** | Chức năng phong phú | Tạo array mới mỗi lần | Dữ liệu nhỏ, cần chaining |
| **RxJS Observable** | Operators phong phú, async | Thư viện nặng | Reactive app phức tạp |

> **Cách đọc bảng này:** đi từ hàng "Generator `[Symbol.iterator]()`" — đó là lựa chọn mặc định cho hầu hết trường hợp; các hàng khác chỉ thắng trong bối cảnh đặc thù ghi ở cột cuối.

## 📊 Performance & Best Practices

Mục này là "tắc kíp" dùng iterator hiệu quả và không rơi vào bẫy hiệu năng.

- **Iterator overhead**: mỗi `next()` call có chi phí function invocation ~microsecond, chấp nhận được.
- **Prefer generator shorthand** `*[Symbol.iterator]()` hơn viết tay object `next()` — code sạch hơn, ít lỗi hơn.
- **Cache iterator khi dùng nhiều lần** — đừng gọi `obj[Symbol.iterator]()` trong vòng lặp (mỗi lần tạo iterator mới).
- **Always handle `done: true`** — khi gọi `next()` thủ công, kiểm tra trước khi dùng `value`.
- **Memory**: iterator object bị GC khi hết reference — không cần dispose thủ công.
- **For large collections**: prefer streaming/iterator thay vì `Array.from()` toàn bộ nếu chỉ duyệt một lần.
- **Browser support**: IE không hỗ trợ `Symbol.iterator` — cần polyfill hoặc transpile.
- **TypeScript**: dùng `Iterable<T>` và `Iterator<T>` types để type-safe.

> **Tóm gọn 1 câu:** Viết iterator tay thì luôn check `done`; muốn code sạch thì dùng generator shorthand — và đừng gọi `Symbol.iterator()` trong vòng lặp.

## 🔗 Liên kết chéo

- Xem thêm: `15_iterators-and-generators/01_generators/` — Generator và cơ chế `yield`.
- Xem thêm: `16_modules/03_modules/` — ESM module exports là iterable.
- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/7_node-property/` — `childNodes` là NodeList (iterable).
- Xem thêm: `17_memory-management/` — iterator object và garbage collection behavior.
- Xem thêm: `18_dom-apis/03_events/` — event stream có thể biến thành iterable.
