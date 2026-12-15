# ES2025 Features — Tính Năng Mới Trong ECMAScript 2025 — [Level: Intermediate]

> **ES2025 (ECMAScript 2025)** — edition thứ 16 của chuẩn ECMAScript, được Đại hội Ecma thứ 129 phê duyệt ngày **25/06/2025**. Bản cập nhật tập trung vào **developer ergonomics**: iterator helpers, Set methods, Promise utilities, và RegExp improvements.

## 🔑 Khái niệm cốt lõi

Signpost: mục này là "thực đơn" của ES2025 — liệt kê tính năng nào chính thức kèm link proposal để bạn tra sâu.

ES2025 final hóa các tính năng Stage 4 sau:

| Tính năng | Proposal | Mô tả |
|---|---|---|
| **Iterator Helpers** | [proposal-iterator-helpers](https://github.com/tc39/proposal-iterator-helpers) | `map/filter/take/drop...` trên `Iterator.prototype` |
| **Set Methods** | [proposal-set-methods](https://github.com/tc39/proposal-set-methods) | `union/intersection/difference...` trên `Set.prototype` |
| **`Promise.try()`** | [proposal-promise-try](https://github.com/tc39/proposal-promise-try) | Execute function như promise, bắt cả lỗi sync |
| **`Promise.withResolvers()`** | Stage 4 | Tạo promise với resolve/reject tách riêng |
| **`RegExp.escape()`** | [proposal-regex-escaping](https://github.com/tc39/proposal-regex-escaping) | Escape chuỗi an toàn cho regex pattern |
| **Import Attributes** | Stage 4 | `import ... with { type: "json" }` |
| **JSON Modules** | Stage 4 | Import file JSON như module |
| **RegExp Duplicate Named Groups** | Stage 4 | Trùng tên group trong các alternative |
| **`Float16Array`** | Stage 4 | TypedArray 16-bit floating point |

> **Cách đọc bảng này:** mỗi dòng là 1 tính năng; cột "Proposal" trỏ về repo TC39 (nơi đề xuất được thảo luận), cột "Mô tả" tóm tắt tính năng làm gì. Tính năng ghi "Stage 4" nghĩa là đã chính thức.

> **Phân biệt phiên bản:** Một số tính năng hay bị nhầm với ES2025 thực ra thuộc **ES2023/ES2024** — ví dụ `Object.groupBy`/`Map.groupBy`, `Array.prototype.toSorted/toReversed/toSpliced/with` (ES2023), `Promise.withResolvers`, RegExp `v` flag, ArrayBuffer transfer (ES2024). **Temporal API** hiện ở Stage 3 và dự kiến hoàn thiện cho **ES2027** (không phải ES2026). **JSON.parse source text access** đã ship sớm trong trình duyệt nhưng thuộc **ES2026**.

> **Tóm gọn 1 câu:** ES2025 mang iterator helpers, Set methods, Promise.try và RegExp.escape — nhưng đừng nhầm mấy tính năng ES2023/ES2024 sang.

## 📐 Browser Support (tham khảo Baseline 2025)

| Tính năng | Chrome | Firefox | Safari | Node.js |
|---|---|---|---|---|
| Iterator Helpers | 122+ | 131+ | 18.4+ | 22+ |
| Set Methods | 122+ | 127+ | 17+ | 22+ |
| Promise.try / withResolvers | 122+ | 128+ | 17.5+ | 22+ |
| RegExp.escape | 123+ | 127+ | 17.4+ | 22+ |
| Import Attributes / JSON Modules | 123+ | 123+ | 17.2+ | 22+ |
| ArrayBuffer transfer | 114+ | 127+ | 17+ | 18+ |
| Float16Array | 135+ | 129+ | 18.2+ | 22+ |
| Object/Map.groupBy (ES2024) | 117+ | 119+ | 17.4+ | 21+ |
| toSorted/toReversed/toSpliced (ES2023) | 110+ | 115+ | 16.4+ | 20+ |

> **Cách đọc bảng này:** số trong ô là version tối thiểu bắt đầu hỗ trợ (VD "122+" = Chrome từ bản 122 trở lên). Cột nào mới có số thấp/cao tùy trình duyệt — nhìn dòng của tính năng bạn cần dùng là được.

> Nguồn: [MDN Baseline](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator), [web.dev Baseline blog](https://web.dev/blog/baseline-iterator-helpers). Luôn kiểm tra [caniuse.com](https://caniuse.com) trước khi dùng production.

> **Tóm gọn 1 câu:** Tính năng ES2025 đã có trên trình duyệt hiện đại, nhưng hãy check caniuse trước khi dùng thật.

## 1️⃣ Iterator Helpers — pipeline lazy trên iterator

Signpost: mục này dạy cách dùng map/filter trên iterator mà không tốn bộ nhớ — quan trọng khi xử lý dữ liệu lớn hoặc vô hạn.

**Vấn đề trước đây:** `map/filter/reduce` chỉ có trên Array. Với iterator/generator (đặc biệt là chuỗi vô hạn), phải dùng vòng lặp thủ công hoặc thư viện (itertools, lodash), hoặc spread ra mảng trung gian tốn bộ nhớ. Iterator là "vòi nước chảy từng giọt" — bạn lấy từng giá trị một, không phải hứng cả hồ vào xô.

**Giải pháp ES2025:** các method functional trực tiếp trên `Iterator.prototype`, hoạt động **lazy** — một thao tác mỗi phần tử, không tạo mảng trung gian. "Lazy" ở đây nghĩa là: chỉ làm đúng lúc cần, không làm trước.

**Browser support:** Chrome 122+, Firefox 131+, Safari 18.4+, Node 22+ — [Baseline 2025](https://web.dev/blog/baseline-iterator-helpers).

### Danh sách method

| Method | Chức năng | Lazy? |
|---|---|---|
| `Iterator.prototype.map(fn)` | Transform từng giá trị | ✅ |
| `Iterator.prototype.filter(fn)` | Lọc giá trị truthy | ✅ |
| `Iterator.prototype.take(n)` | Lấy tối đa n giá trị rồi đóng iterator | ✅ |
| `Iterator.prototype.drop(n)` | Bỏ qua n giá trị đầu | ✅ |
| `Iterator.prototype.flatMap(fn)` | Transform + flatten một cấp | ✅ |
| `Iterator.prototype.reduce(fn, init)` | Gộp về một giá trị | ❌ (eager) |
| `Iterator.prototype.toArray()` | Thu thập thành mảng | ❌ (eager) |
| `Iterator.prototype.forEach(fn)` | Duyệt hết, không trả về | ❌ |
| `Iterator.prototype.some(fn)` | Có ít nhất 1 giá trị thỏa? | Dừng sớm |
| `Iterator.prototype.every(fn)` | Tất cả thỏa? | Dừng khi sai |
| `Iterator.prototype.find(fn)` | Tìm giá trị đầu tiên thỏa | Dừng khi thấy |
| `Iterator.from(iterable)` | Bọc iterable/iterator thành Iterator object | ✅ |

> **Cách đọc bảng này:** cột "Lazy?" cho biết method có xử lý từng phần tử một (✅, tiết kiệm bộ nhớ) hay phải chạy hết mới có kết quả (❌). Dòng "Dừng sớm" nghĩa là gặp kết quả là ngừng ngay, không đọc tiếp.

> **Tóm gọn 1 câu:** Iterator helpers cho phép map/filter/take... trên iterator theo kiểu lazy — xử lý dữ liệu lớn không cần mảng trung gian.

### Ví dụ 1: Pipeline lazy với chuỗi vô hạn

> 📄 **Code ví dụ:** [`examples/01-vi-du-1-pipeline-lazy-voi-chuoi-vo.js`](examples/01-vi-du-1-pipeline-lazy-voi-chuoi-vo.js)

### Ví dụ 2: `drop`, `flatMap`, `reduce`

> 📄 **Code ví dụ:** [`examples/02-vi-du-2-drop-flatmap-reduce.js`](examples/02-vi-du-2-drop-flatmap-reduce.js)

### Ví dụ 3: `some` / `every` / `find` — dừng sớm, không tiêu thụ hết

> 📄 **Code ví dụ:** [`examples/03-vi-du-3-some-every-find-dung-som.js`](examples/03-vi-du-3-some-every-find-dung-som.js)

### Ví dụ 4: Xử lý file/log lớn từng dòng (lazy)

> 📄 **Code ví dụ:** [`examples/04-vi-du-4-xu-ly-file-log-lon.js`](examples/04-vi-du-4-xu-ly-file-log-lon.js)

> 📖 MDN: [Iterator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator) · [Iterator.prototype.map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/map) · [take()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/take)

### Bẫy thường gặp với Iterator Helpers

> 📄 **Code ví dụ:** [`examples/05-bay-thuong-gap-voi-iterator-helpers.js`](examples/05-bay-thuong-gap-voi-iterator-helpers.js)

## 2️⃣ Set Methods — phép toán tập hợp chuẩn toán học

Signpost: mục này thay việc viết tay các phép toán tập hợp — giờ Set đã có sẵn method chuẩn như trong sách toán.

**Vấn đề trước đây:** muốn union/intersection phải viết tay bằng `[...set].filter(...)` hoặc dùng Lodash. Set là cấu trúc "túi không chứa phần tử trùng" — mỗi giá trị chỉ xuất hiện 1 lần.

**Giải pháp:** 7 method mới trên `Set.prototype`.

**Browser support:** Chrome 122+, Firefox 127+, Safari 17+, Node 22+ — [Baseline 2024](https://web.dev/blog/set-methods).

| Method | Trả về | Tương đương toán học |
|---|---|---|
| `union(other)` | Set các phần tử thuộc A hoặc B | A ∪ B |
| `intersection(other)` | Set thuộc cả A và B | A ∩ B |
| `difference(other)` | Set thuộc A nhưng không thuộc B | A \ B |
| `symmetricDifference(other)` | Set thuộc A hoặc B nhưng không cả hai | A △ B |
| `isSubsetOf(other)` | boolean — A ⊆ B? | ⊆ |
| `isSupersetOf(other)` | boolean — A ⊇ B? | ⊇ |
| `isDisjointFrom(other)` | boolean — A ∩ B = ∅? | rời nhau |

> **Cách đọc bảng này:** coi A là set bạn gọi method, B là set truyền vào. 4 method đầu trả về set mới; 3 dòng cuối trả về `true/false` (câu hỏi có/không).

> 📄 **Code ví dụ:** [`examples/06-2-set-methods-phep-toan-tap-hop-chuan.js`](examples/06-2-set-methods-phep-toan-tap-hop-chuan.js)

> 📖 MDN: [Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set) · [union()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/union) · [intersection()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/intersection) · [difference()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/difference)

> **Tóm gọn 1 câu:** 7 method Set mới thay toàn bộ code viết tay union/intersection — đọc tên là hiểu nghĩa.

## 3️⃣ Promise.try() và Promise.withResolvers()

Signpost: 2 method này xử lý 2 "khổ sở" kinh điển của Promise — lỗi đồng bộ lọt lưới, và resolve nằm ngoài executor.

### Promise.try() — chuẩn hóa function thành promise

**Vấn đề:** function có thể throw lỗi **sync** hoặc trả promise — code xử lý không thống nhất. Promise giống "phiếu đặt hàng": bạn nhận phiếu trước, lấy hàng sau. Phiếu này chỉ bắt được lỗi không đồng bộ; lỗi đồng bộ (throw ngay) thì rơi ra ngoài. `Promise.try()` gói mọi thứ vào phiếu luôn.

> 📄 **Code ví dụ:** [`examples/07-promise-try-chuan-hoa-function-thanh-promise.js`](examples/07-promise-try-chuan-hoa-function-thanh-promise.js)

> 📄 **Code ví dụ:** [`examples/08-promise-try-chuan-hoa-function-thanh-promise.js`](examples/08-promise-try-chuan-hoa-function-thanh-promise.js)

**Browser support:** Chrome 122+, Firefox 128+, Safari 17.5+, Node 22+.
> 📖 MDN: [Promise.try()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/try)

> **Tóm gọn 1 câu:** `Promise.try()` gói function nào cũng thành promise — bắt được cả lỗi throw đồng bộ.

### Promise.withResolvers() — resolve/reject tách riêng

**Vấn đề:** `new Promise(executor)` phải resolve/reject **bên trong executor**, không lấy được ra ngoài (cho event listener, timeout pattern...). Executor là cái hàm bạn truyền vào `new Promise(...)` — nó chạy ngay và mất quyền điều khiển.

> 📄 **Code ví dụ:** [`examples/09-promise-withresolvers-resolve-reject-tach-rieng.js`](examples/09-promise-withresolvers-resolve-reject-tach-rieng.js)

> 📄 **Code ví dụ:** [`examples/10-promise-withresolvers-resolve-reject-tach-rieng.js`](examples/10-promise-withresolvers-resolve-reject-tach-rieng.js)

**Use case kinh điển — flaky retry với external trigger:**

> 📄 **Code ví dụ:** [`examples/11-promise-withresolvers-resolve-reject-tach-rieng.js`](examples/11-promise-withresolvers-resolve-reject-tach-rieng.js)

**Browser support:** Chrome 119+, Firefox 121+, Safari 17.4+, Node 22+ (ES2024).
> 📖 MDN: [Promise.withResolvers()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/withResolvers)

> **Tóm gọn 1 câu:** `withResolvers()` đưa resolve/reject ra ngoài để bạn gọi ở bất cứ đâu — hợp với event/timeout.

## 4️⃣ Object.groupBy() và Map.groupBy()

Signpost: mục này dạy cách nhóm mảng theo key chỉ trong 1 dòng — thay cho reduce dài dòng.

**Vấn đề:** nhóm (group) mảng theo key — phải viết reduce dài dòng. Giống phân loại hồ sơ vào từng ngăn kéo theo nhãn.

**Browser support:** Chrome 117+, Firefox 119+, Safari 17.4+, Node 21+ (ES2024 — hay nhầm là ES2025).

> 📄 **Code ví dụ:** [`examples/12-4-object-groupby-va-map-groupby.js`](examples/12-4-object-groupby-va-map-groupby.js)

> 📄 **Code ví dụ:** [`examples/13-4-object-groupby-va-map-groupby.js`](examples/13-4-object-groupby-va-map-groupby.js)

**Khi nào dùng cái nào:**

| Tiêu chí | Object.groupBy | Map.groupBy |
|---|---|---|
| Kiểu key | String/Symbol (coerced) | Bất kỳ giá trị nào |
| Key số nguyên `1` | Chuyển thành `"1"` | Giữ nguyên `1` |
| Key object | Không (String coercion) | ✅ So theo reference |
| Destructuring | ❌ (prototype pollution risk) | ✅ An toàn |

> **Cách đọc bảng này:** đọc ngang để so 2 method theo từng tiêu chí. Điểm khác lớn nhất: Object ép key về chuỗi, Map giữ nguyên key mọi kiểu.

> 📖 MDN: [Object.groupBy()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/groupBy) · [Map.groupBy()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/groupBy)

> **Tóm gọn 1 câu:** Key là chuỗi thì dùng Object.groupBy, key cần giữ nguyên kiểu (số, object) thì dùng Map.groupBy.

## 5️⃣ RegExp.escape()

Signpost: mục này dạy cách đưa chuỗi người dùng nhập vào regex mà không vỡ pattern — quan trọng cho bảo mật.

**Vấn đề:** nhúng chuỗi user-input vào regex → ký tự đặc biệt (`. * + ? ^ $ { } ( ) | [ ] \`) phá vỡ pattern, hoặc tệ hơn là tạo ReDoS/ injection. Ký tự đặc biệt trong regex như phím tắt — nếu người dùng gõ "phím tắt" vào dữ liệu, regex hiểu sai ý bạn. Escape là "gói" ký tự đó lại để nó thành ký tự thường.

> 📄 **Code ví dụ:** [`examples/14-5-regexp-escape.js`](examples/14-5-regexp-escape.js)

> 📄 **Code ví dụ:** [`examples/15-5-regexp-escape.js`](examples/15-5-regexp-escape.js)

**Use case thực tế — tìm chính xác chuỗi người dùng nhập:**

> 📄 **Code ví dụ:** [`examples/16-5-regexp-escape.js`](examples/16-5-regexp-escape.js)

**Browser support:** Chrome 123+, Firefox 127+, Safari 17.4+ — [Baseline 2025](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/escape).

> 📖 MDN: [RegExp.escape()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/escape)

> **Tóm gọn 1 câu:** Chuỗi user-input trước khi đưa vào regex phải qua `RegExp.escape()` để không vỡ pattern.

## 6️⃣ ArrayBuffer Transfer (Transferable ArrayBuffer) — ES2024

Signpost: mục này dạy cách "chuyển tay" dữ liệu lớn giữa các thread mà không phải copy — nhanh gấp nhiều lần.

Chuyển quyền sở hữu buffer mà **không copy dữ liệu** — O(1) thay vì O(n). ArrayBuffer là vùng nhớ chứa dữ liệu nhị phân (ảnh, âm thanh...). "Chuyển quyền sở hữu" như bàn giao chìa khóa nhà: người cũ không còn truy cập được, nhưng đồ đạc không phải bốc đi chỗ khác.

> 📄 **Code ví dụ:** [`examples/17-6-arraybuffer-transfer-transferable-arraybuffer-es2024.js`](examples/17-6-arraybuffer-transfer-transferable-arraybuffer-es2024.js)

**Use case:** Web Worker — chuyển dữ liệu binary lớn giữa threads không tốn chi phí serialize:

> 📄 **Code ví dụ:** [`examples/18-6-arraybuffer-transfer-transferable-arraybuffer-es2024.js`](examples/18-6-arraybuffer-transfer-transferable-arraybuffer-es2024.js)

**Browser support:** Chrome 114+, Firefox 127+, Safari 17+, Node 18+.
> 📖 MDN: [ArrayBuffer.prototype.transfer()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer/transfer)

> **Tóm gọn 1 câu:** `transfer()` chuyển buffer 0-copy — nhanh, nhưng người cũ mất quyền dùng luôn.

## 7️⃣ Float16Array

Signpost: mục này nói về kiểu dữ liệu "tiết kiệm bộ nhớ" cho AI/GPU — dùng khi chấp nhận sai số nhỏ.

TypedArray lưu số thực **16-bit** (half precision) — giảm 50% bộ nhớ so với Float32Array, phù hợp AI/ML, GPU, WebGL/WebGPU nơi độ chính xác thấp chấp nhận được. Hiểu nôm na: Float32 là thước kẻ chia li ti, Float16 là thước chia thô — đo nhanh, rẻ, nhưng kém chính xác.

> 📄 **Code ví dụ:** [`examples/19-7-float16array.js`](examples/19-7-float16array.js)

**Browser support:** Chrome 135+, Firefox 129+, Safari 18.2+, Node 22+.
> 📖 MDN: [Float16Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float16Array) · [Math.f16round()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/f16round)

> **Tóm gọn 1 câu:** Float16Array tiết kiệm nửa bộ nhớ cho AI/GPU, đổi lại chấp nhận sai số lớn hơn.

## 8️⃣ JSON.parse source text access (ES2026 — ship sớm)

Signpost: mục này fix lỗi kinh điển mất chính xác khi parse số lớn từ JSON.

Cho phép giữ nguyên **văn bản gốc** của số khi parse JSON — fix lỗi mất precision khi làm việc với ID/ timestamp lớn (VD: `12345678901234567890` → mất chính xác khi thành Number). Tính năng này đã có mặt trong các trình duyệt từ trước nhưng chính thức thuộc **ES2026**, không phải ES2025.

> 📄 **Code ví dụ:** [`examples/20-8-json-parse-source-text-access-es2026-ship.js`](examples/20-8-json-parse-source-text-access-es2026-ship.js)

**Browser support:** Chrome 114+, Firefox 128+, Safari 17.4+.
> 📖 MDN: [JSON.parse()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse) (tham khảo reviver với source)

> **Tóm gọn 1 câu:** ID/số lớn trong JSON cần giữ nguyên text gốc — đã dùng được, chính thức từ ES2026.

## 9️⃣ Import Attributes & JSON Modules

Signpost: mục này dạy cách import file JSON như một module — cú pháp mới `with` thay cho `assert`.

Import file JSON (hoặc loại khác) như module với **attribute bắt buộc** để rõ kiểu — tránh nhầm binary/ parser khác nhau. Attribute giống ghi nhãn kiện hàng: "kiện này là JSON, đọc đúng cách".

> 📄 **Code ví dụ:** [`examples/21-9-import-attributes-json-modules.js`](examples/21-9-import-attributes-json-modules.js)

> 📄 **Code ví dụ:** [`examples/22-9-import-attributes-json-modules.html`](examples/22-9-import-attributes-json-modules.html)

**Lưu ý:** cú pháp cũ `assert { type: "json" }` (Stage 3) **đã bị thay** bằng `with` — `assert` sẽ bị loại bỏ dần. Nếu code cũ dùng `assert`, migrate sang `with`.

**Browser support:** Chrome 123+, Firefox 123+, Safari 17.2+, Node 22+ (`with` keyword).
> 📖 MDN: [Import attributes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import/with) · [JSON modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules#importing_modules_with_import_attributes)

> **Tóm gọn 1 câu:** Import JSON dùng `with { type: "json" }` — cú pháp `assert` cũ sắp bị bỏ, nên migrate.

## 🔟 Relative indexing — toSorted / toReversed / toSpliced / with (ES2023)

Signpost: mục này về bộ method "bản sao" của sort/reverse/splice — không làm hỏng mảng gốc.

Các method **copy-on-write** — trả mảng mới, không mutate mảng gốc. Đây là "immutable flavor" của sort/reverse/splice. Mutate là sửa trực tiếp đồ cũ; copy-on-write là chụp bản photocopy rồi sửa trên bản copy — bản gốc còn nguyên.

> 📄 **Code ví dụ:** [`examples/23-relative-indexing-tosorted-toreversed-tospliced-with-es2023.js`](examples/23-relative-indexing-tosorted-toreversed-tospliced-with-es2023.js)

**Browser support:** Chrome 110+, Firefox 115+, Safari 16.4+, Node 20+.
> 📖 MDN: [Array.prototype.toSorted](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toSorted) · [toReversed](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toReversed) · [toSpliced](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toSpliced) · [with](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/with)

> **Tóm gọn 1 câu:** `toSorted/toReversed/toSpliced/with` trả mảng mới — an toàn cho mảng gốc, hợp với React/redux.

## ⚠️ Bẫy thường gặp với ES2025

Signpost: 4 bẫy dưới đây khiến nhiều người viết code sai dù hiểu tính năng — đọc kỹ trước khi dùng production.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Tính năng nhầm phiên bản** | `Object.groupBy`/`Map.groupBy` và `Promise.withResolvers` là ES2024, Temporal là ES2027 — dễ gán nhầm "hộ chiếu" phiên bản | Ghi nhớ: Iterator Helpers, Set Methods, `Promise.try`, `RegExp.escape` mới là ES2025 thật |
| 2 | **Quên kiểm tra feature detection** | Dùng thẳng method mới trên trình duyệt cũ → lỗi runtime khi chạy | Feature-detect trước (`typeof X !== 'undefined'`), kèm fallback hoặc polyfill |
| 3 | **Object.groupBy key coercion** | Key number bị ép thành string — `Object.keys(byId)` cho ra `['1', '2']` | Dùng `Map.groupBy` khi cần giữ nguyên key gốc (number, object) |
| 4 | **Iterator helper one-shot** | Iterator đã tiêu thụ không dùng lại được — lần `toArray()` thứ hai trả về `[]` | Mỗi pipeline chỉ consume một lần; cần lặp lại thì tạo iterator mới từ đầu |

> 📄 **Xem code từng bẫy:** [Bẫy 2](examples/24-bay-2-quen-kiem-tra-feature-detection.js) · [Bẫy 3](examples/25-bay-3-object-groupby-key-coercion.js) · [Bẫy 4](examples/26-bay-4-iterator-helper-one-shot.js)

## 📊 Polyfill / Compatibility

Signpost: trình duyệt cũ chưa hỗ trợ? Polyfill là "bộ đồ lót vá" — thêm method còn thiếu vào prototype.

> 📄 **Code ví dụ:** [`examples/27-polyfill-compatibility.js`](examples/27-polyfill-compatibility.js)

## 🔗 Liên kết chéo

Signpost: các thư mục liên quan trong cùng repo — đọc để có nền tảng trước khi quay lại ES2025.

- Xem thêm: `15_iterators-and-generators/` — iterator/generator nền tảng cho Iterator Helpers
- Xem thêm: `03_data-structures/` — Array, Map, Set chi tiết
- Xem thêm: `12_asynchronous-javascript/` — Promise cơ bản
- Xem thêm: `02_data-types/04_builtin-objects/03_regexp/` — RegExp API tổng hợp
- Xem thêm: `20_modern-javascript/` — tổng hợp ES6+ features
- Xem thêm: `03_data-structures/04_json` — JSON module import attributes
- Tài liệu: [ES2025 spec](https://tc39.es/ecma262/2025/), [TC39 finished proposals](https://github.com/tc39/proposals/blob/main/finished-proposals.md), [caniuse.com](https://caniuse.com)

> **Tóm gọn 1 câu:** Nền tảng iterator/Promise/Set ở các thư mục trước — nắm chắc rồi mới dùng ES2025 hiệu quả.
