# Data Structures — Cấu Trúc Dữ Liệu Trong JavaScript

> **roadmap.sh:** Arrays, Keyed Collections (Map/WeakMap/Set/WeakSet), Typed Arrays, JSON

## 🔑 Khái niệm cốt lõi

Mục này là "bản đồ tổng thể" của nhóm cấu trúc dữ liệu: 4 nhóm, mỗi nhóm sinh ra để giải một bài toán khác nhau. Đọc để biết có gì trong khu vực này trước khi đi vào từng bài chi tiết.

JavaScript có 4 nhóm cấu trúc dữ liệu chính, mỗi nhóm giải quyết bài toán khác nhau:

| Nhóm | Cấu trúc | Mục đích |
|---|---|---|
| **Array** | Array | Danh sách có thứ tự, truy cập index |
| **Keyed Collection** | Map, Set, WeakMap, WeakSet | Key-value với any key type, unique values |
| **Typed Array** | ArrayBuffer, Uint8Array, DataView | Binary data, xử lý byte-level |
| **Structured Data** | JSON | Serialization/deserialization |

> **Cách đọc bảng này:** mỗi dòng là một "cái tủ" chứa đồ khác nhau — Array là tủ có ngăn đánh số, Keyed Collection là tủ có nhãn dán (key), Typed Array là hộp đựng đồ thô (binary), JSON là thùng đóng gói để vận chuyển. Cột **Mục đích** chính là nhãn trên từng cái tủ.

> **Tóm gọn 1 câu:** Data structures của JS là 4 loại "tủ đựng đồ" — chọn đúng tủ theo thứ bạn cần cất: thứ tự, nhãn key, byte thô, hay text vận chuyển được.

### Array vs Map — Sự khác biệt quan trọng

Mục này đối chiếu trực diện hai "đối thủ" hay bị nhầm lẫn nhất — đọc để biết khi nào Array đủ dùng, khi nào phải nhường chỗ cho Map.

| Tiêu chí | Array | Map |
|---|---|---|
| Key type | Number (index) | Any (string, object, symbol) |
| Order | Giữ thứ tự insertion | Giữ thứ tự insertion |
| Size | .length (property) | .size (property) |
| Iteration | for...of, forEach | for...of, forEach |
| Performance lookup | O(1) by index | O(1) average by key |
| Memory overhead | Thấp | Cao hơn (~2x) |

> **Cách đọc bảng này:** đọc theo từng hàng — mỗi hàng là một tiêu chí "thi tài". Hàng quan trọng nhất là **Key type**: Map nhận key là bất cứ thứ gì (kể cả object), Array chỉ chấp nhận số thứ tự. Còn **Memory overhead** là cái giá Map phải trả cho sự linh hoạt đó.

## 📐 Khi nào dùng cấu trúc nào

Mục này là "bảng tra nhanh" — tình huống của bạn ở cột trái, cấu trúc nên dùng ở cột giữa. Đọc khi đang phân vân giữa Array/Map/Set/WeakMap/JSON.

| Tình huống | Cấu trúc | Lý do |
|---|---|---|
| Danh sách có thứ tự, index truy cập | Array | Native, optimized |
| Lookup theo key phức tạp (object) | Map | Any key type |
| Unique values collection | Set | O(1) has(), auto-dedup |
| Cache với object key, thin memory | WeakMap | GC-friendly |
| Metadata attach to DOM nodes | WeakMap | Không leak memory |
| Binary data (image, audio) | TypedArray | Efficient memory layout |
| Exchange data giữa systems | JSON | Universal format |

> **Cách đọc bảng này:** đọc từ trái sang phải — **Tình huống** là câu hỏi, **Cấu trúc** là câu trả lời, **Lý do** là giải thích ngắn. Tìm hàng khớp với việc bạn đang làm là xong.

## ✅ Điểm mạnh

Mục này tóm tắt "sở trường" của từng cấu trúc — đọc để biết mỗi em giỏi gì, khỏi ép voi leo cây.

| Cấu trúc | Ưu điểm chính |
|---|---|
| Array | Fast index access, rich API (map/filter/reduce) |
| Map | Any key type, preserves insertion order, O(1) get/set |
| Set | Fast membership test, automatic deduplication |
| WeakMap | Keys are weakly referenced — no memory leaks |
| TypedArray | Binary data manipulation, WebGL, crypto |
| JSON | Human-readable, universal, language-agnostic |

## ⚠️ Bẫy thường gặp

Mục này là "ghi chú từ hiện trường tai nạn" — 4 bẫy kinh điển mà người mới hay dính, kèm code ví dụ để bạn nhìn thấy lỗi ngay mà không phải tự va.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Array không phải Map** | Dùng array làm "từ điển" key→value, lookup O(n) và mất thứ tự key | Dùng `Map` khi cần key bất kỳ, tra cứu nhanh |
| 2 | **Map vs Object key type** | Object chỉ nhận string/symbol key; Map nhận mọi type | Chọn `Map` khi key là object/number, `Object` khi key là string |
| 3 | **WeakMap key phải là object** | `new WeakMap().set("key", 1)` → `TypeError` | Chỉ dùng object/symbol làm key cho WeakMap |
| 4 | **JSON không serialize được** | `JSON.stringify(fn)` mất function, `undefined`, circular → lỗi | Kiểm tra dữ liệu trước khi stringify, dùng replacer |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/01-bay-1-array-khong-phai-map.js) · [Bẫy 2](examples/02-bay-2-map-vs-object-key-type.js) · [Bẫy 3](examples/03-bay-3-weakmap-key-phai-la-object.js) · [Bẫy 4](examples/04-bay-4-json-khong-serialize-uoc.js)

> **Tóm gọn 1 câu:** 4 bẫy này đều chung cội nguồn: dùng cấu trúc này với cách nghĩ của cấu trúc kia — nhớ đúng "loại tủ" thì khỏi dính bẫy.

## 💡 Khi nào dùng

Mục này đi sâu từng cấu trúc một — mỗi em có mục "khi cần" riêng, đọc lướt để chọn đúng anh hùng cho từng nhiệm vụ.

### Array — khi cần:
- Danh sách có thứ tự, truy cập bằng index
- Dữ liệu dạng list/table
- Cần các methods: map, filter, reduce, sort

### Map — khi cần:
- Key là object/symbol (không phải string/number)
- Cần preserve insertion order + frequent get/set
- Counter/tally với object key
- Memoization cache

### Set — khi cần:
- Loại bỏ duplicate values
- Kiểm tra membership nhanh (O(1))
- Intersection/union/difference giữa collections

### WeakMap — khi cần:
- Attach metadata vào object mà không gây memory leak
- Private fields simulation
- Cache với object key, cho phép GC thu hồi

### TypedArray — khi cần:
- Xử lý binary data (ảnh, audio, websockets)
- Giao tiếp với WebGL/WebGPU
- Cryptographic operations
- Memory-efficient numeric arrays

### JSON — khi cần:
- Send/receive data qua network (API)
- Store configuration
- Log/debug data representation
- Exchange giữa languages

## 🎯 Ví dụ minh họa

Mục này là "phòng tập thực chiến" — mỗi cấu trúc một ví dụ demo, mở file code kèm theo để chạy và tự tay sửa.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Array — basic operations | Các thao tác cơ bản với mảng | [📄 `05-...operations.js`](examples/05-array-basic-operations.js) |
| 2 | Map — với object keys | Map dùng object làm key | [📄 `06-...keys.js`](examples/06-map-voi-object-keys.js) |
| 3 | Set — deduplication | Loại bỏ phần tử trùng | [📄 `07-...deduplication.js`](examples/07-set-deduplication.js) |
| 4 | TypedArray — binary ops | Xử lý dữ liệu nhị phân | [📄 `08-...binary-ops.js`](examples/08-typedarray-binary-ops.js) |
| 5 | JSON — serialization | Stringify/parse và edge cases | [📄 `09-...serialization.js`](examples/09-json-serialization.js) |

## 🔬 Performance Comparison

Mục này đo "tốc độ thi" của các cấu trúc qua từng thao tác — đọc để biết đâu nhanh, đâu tốn bộ nhớ, tránh chọn theo cảm tính.

| Operation | Array | Map | Set | Object |
|---|---|---|---|---|
| Insert at end | O(1) | O(1) | O(1) | O(1) |
| Lookup by index/key | O(1) | O(1) | O(1) | O(1) |
| Lookup by value | O(n) | O(n)* | O(n) | O(n) |
| Delete by key | O(n) | O(1) | O(1) | O(1) |
| Memory overhead | Low | ~2x | ~1.5x | Low |

*Map lookup O(1) average with hash table, worst case O(n) with collisions.

> **Cách đọc bảng này:** mỗi ô là độ phức tạp — **O(1)** là "chộp ngay" bất kể dữ liệu to cỡ nào, **O(n)** là "phải lục từ đầu tới cuối". Hàng đáng chú ý nhất là **Delete by key**: Map/Set xóa O(1) còn Array phải dời cả dãy. Chú thích * ở dưới giải thích thêm cho Map.

> **Tóm gọn 1 câu:** Performance là điểm thắng của Map/Set khi xóa và tra theo key; Array giữ ngôi khi cần index và ít tốn RAM.

## 📊 Best Practices

Mục này là "quy tắc sống" — 6 thói quen tốt giúp bạn dùng cấu trúc dữ liệu đúng chuẩn ngay từ đầu, không phải sửa về sau.

1. **Default:** dùng Array cho danh sách có thứ tự
2. **Object key:** dùng Map thay Object cho frequent get/set
3. **Dedup:** dùng Set, không filter/splice thủ công
4. **Private data:** dùng WeakMap, không property trực tiếp
5. **Binary:** dùng TypedArray, không ArrayBuffer raw
6. **API exchange:** JSON.stringify + JSON.parse, handle edges

## 🔗 Liên kết chéo

Mục này là "bản chỉ đường" vào từng bài chi tiết — mỗi cấu trúc một chuyên mục riêng đang chờ bạn.

- Xem thêm: `03_data-structures/01_arrays` (Array chi tiết)
- Xem thêm: `03_data-structures/02_keyed-collections` (Map/Set/WeakMap/WeakSet)
- Xem thêm: `03_data-structures/03_typed-arrays` (Binary data)
- Xem thêm: `03_data-structures/04_json` (Serialization)

## 🆕 ES2025+ — Grouping & Set Methods

Mục này giới thiệu "tân binh" của JS hiện đại: nhóm dữ liệu một dòng với `groupBy()`, và các phép toán tập hợp native của Set — thay thế mấy vòng lặp thủ công ngày xưa.

### Object.groupBy() / Map.groupBy() — nhóm dữ liệu một dòng

**Browser support:** Chrome 117+, Firefox 119+, Safari 17.4+, Node 21+ (ES2024).

> 📄 **Code ví dụ:** [`examples/10-object-groupby-map-groupby-nhom-du-lieu-mot.js`](examples/10-object-groupby-map-groupby-nhom-du-lieu-mot.js)

> 📖 MDN: [Object.groupBy()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/groupBy) · [Map.groupBy()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/groupBy)

### Set Methods — phép toán tập hợp native

**Browser support:** Chrome 122+, Firefox 127+, Safari 17+, Node 22+ (Baseline 2024).

> 📄 **Code ví dụ:** [`examples/11-set-methods-phep-toan-tap-hop-native.js`](examples/11-set-methods-phep-toan-tap-hop-native.js)

| Method | Trả về | Dùng khi |
|---|---|---|
| `union()` | Set mới | Gộp 2 tập, loại trùng |
| `intersection()` | Set mới | Tìm phần chung |
| `difference()` | Set mới | Loại phần thuộc set khác |
| `symmetricDifference()` | Set mới | Phần tử chỉ thuộc 1 trong 2 tập |
| `isSubsetOf()` / `isSupersetOf()` | boolean | Kiểm tra quan hệ bao hàm |
| `isDisjointFrom()` | boolean | Kiểm tra 2 tập không giao nhau |

> **Cách đọc bảng này:** đây là "menu toán tập hợp" — tên method nói lên phép toán (union = hợp, intersection = giao, difference = hiệu...). Cột **Dùng khi** chính là ví dụ đời thường của phép toán đó, đọc là hiểu ngay nên dùng cái nào.

> 📖 MDN: [Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set) · [union()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/union) · [intersection()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/intersection) · [difference()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/difference)
>
> Tổng hợp đầy đủ: `22_es2025-features/README.md`
