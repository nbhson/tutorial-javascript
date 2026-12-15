# Arrays — Mảng Trong JavaScript

> Arrays là cấu trúc dữ liệu phổ biến nhất: danh sách có thứ tự, truy cập bằng số nguyên index.

## 🔑 Khái niệm cốt lõi

Array trong JavaScript là **dynamic, sparse, ordered collection** — có thể chứa bất kỳ type nào, grow/shrink tự động. Ví von: array như một chiếc kệ sách thông minh — thêm dọc ngang được (dynamic), kệ nào trống cũng không sao (sparse), và sách luôn xếp theo vị trí quy ước (ordered).

> 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

### Array vs Arguments vs NodeList

Mục này giải thích tại sao có những thứ "trông như mảng" nhưng không phải mảng — và cách nhận biết chúng.

| | Array | Arguments | NodeList |
|---|---|---|---|
| Type | Array | Object (array-like) | HTMLCollection |
| Methods | map/filter/reduce | Chỉ length/concat | Chỉ forEach (modern) |
| Spread | [...arr] | [...args] | [...nodes] |
| length | property | property | property |
| Index access | arr[0] | arguments[0] | nodes[0] |

> **Cách đọc bảng này:** xem hàng "Methods" trước — đó là ranh giới quyết định: chỉ Array thật sự mới có map/filter/reduce; 2 cột còn lại phải chuyển thành Array (spread `[...x]`) trước khi dùng full API.

### Array vs TypedArray

Mục này so mảng "đa dụng" với mảng "chuyên dụng cho số": khác nhau ở bộ nhớ và mục đích dùng.

| | Array | TypedArray |
|---|---|---|
| Element type | Any | Fixed numeric type |
| Memory | Flexible | Contiguous, efficient |
| Use case | General purpose | Binary data, WebGL |
| Overhead | Higher | Lower (~8x less) |

> **Tóm gọn 1 câu:** Array là "kệ sách thông minh" đa dụng — Arguments/NodeList chỉ là "giả mảng" (array-like), còn TypedArray là kệ chuyên dụng cho số nhị phân.

## ✅ Điểm mạnh

Mục này điểm 6 siêu năng lực của Array — từ rich API cho tới khả năng chain.

- **Rich API:** 30+ built-in methods (map, filter, reduce, sort, find...)
- **Dynamic:** push/pop/unshift/shift tự động điều chỉnh length
- **Sparse:** index không liên tục vẫn hoạt động (hole = undefined)
- **Iterable:** for...of, spread, destructuring đều hoạt động
- **Memory:** contiguous block (native optimization)
- **Chainable:** `[...].map(...).filter(...).reduce(...)`

> **Tóm gọn 1 câu:** Array mạnh ở API phong phú + khả năng nối chuỗi (chain) — hai thứ này tạo nên phong cách "functional pipeline" của code JS hiện đại.

## ⚠️ Bẫy thường gặp

Mục này là 5 bẫy kinh điển, mỗi bẫy có file demo kèm theo — bẫy 1 và 3 hay gặp nhất khi mới học.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|---|---|---|
| 1 | Mutating method trả về mới | slice/concat/map trả về mảng MỚI, mảng gốc không đổi | Dùng giá trị trả về, đừng giả định mảng gốc bị thay đổi ([demo](examples/02-bay-1-mutating-method-tra-ve-moi.js)) |
| 2 | splice trả về phần tử bị xóa | splice trả về mảng các phần tử ĐÃ XÓA, không phải mảng còn lại | Gán kết quả vào biến nếu cần các phần tử bị xóa ([demo](examples/03-bay-2-splice-tra-ve-phan-tu-bi.js)) |
| 3 | forEach không thể break | break/return trong forEach không dừng vòng lặp | Dùng for...of, hoặc findIndex/some/every khi cần dừng sớm ([demo](examples/04-bay-3-foreach-khong-the-break.js)) |
| 4 | Sparse array với delete | delete tạo "hole" (undefined), length không giảm | Dùng splice hoặc filter để xóa phần tử thật ([demo](examples/05-bay-4-sparse-array-voi-delete.js)) |
| 5 | map create holes | map bỏ qua hole của sparse array, tạo hole trong kết quả | Tránh sparse array; dùng fill/Array.from để khởi tạo đủ ([demo](examples/06-bay-5-map-create-holes.js)) |

## 💡 Khi nào dùng Array

Mục này là "tờ khai nhân khẩu" của Array: 5 tình huống nó là lựa chọn đúng đắn.

- Danh sách có thứ tự, truy cập index
- Dữ liệu dạng table/grid
- Cần transform pipeline (map → filter → reduce)
- Stack/queue operations (push/pop/unshift/shift)
- Dữ liệu small-to-medium (< 10K items)

> **Tóm gọn 1 câu:** Array là lựa chọn mặc định cho danh sách có thứ tự — chỉ nhường ghế cho Map/Set khi cần key phức tạp hoặc membership test O(1).

## 🎯 Ví dụ

3 ví dụ là 3 "kèo thực chiến" của Array: transform pipeline, stack/queue, và flat map.

| # | Ví dụ | Nội dung | Code |
|---|---|---|---|
| 1 | Transform pipeline | Chain map → filter → reduce để biến đổi dữ liệu qua nhiều bước | [📄 `07-...line.js`](examples/07-transform-pipeline.js) |
| 2 | Stack/Queue pattern | Mô phỏng stack (push/pop) và queue (push/shift) bằng array | [📄 `08-...tern.js`](examples/08-stack-queue-pattern.js) |
| 3 | Flat map | Làm phẳng mảng lồng nhau bằng map kết hợp flat | [📄 `09-...map.js`](examples/09-flat-map.js) |

## 🔬 Performance

Mục này là bảng đối trọng giữa Array, Map, Set — dùng để quyết định "có nên đổi cấu trúc không" khi dữ liệu lớn.

| Operation | Array | Map | Set |
|---|---|---|---|
| Insert at end | O(1) amortized | O(1) | O(1) |
| Lookup by index/key | O(1) | O(1) | O(1) |
| Lookup by value | O(n) | O(n)* | O(n) |
| Delete by key/index | O(n) | O(1) | O(1) |
| Memory overhead | Low | ~2x | ~1.5x |
| Iteration speed | Fast | Medium | Fast |

> **Cách đọc bảng này:** đọc theo hàng thao tác bạn quan tâm — hàng "Lookup by value" và "Delete by key/index" là hai chỗ Array thua Map/Set rõ nhất; cột Memory cho biết cái giá phải trả khi đổi sang Map/Set.

*Map lookup is O(1) average with hash table.

## 📊 Best Practices

Mục này gom 6 quy tắc "sử dụng array không lỗi" — như bản kiểm tra an toàn trước khi bay.

1. **Default:** dùng Array cho danh sách có thứ tự
2. **Avoid sparse arrays:** dùng `undefined` thay `delete`
3. **Prefer immutable ops:** `slice`, `concat`, spread thay vì mutate
4. **Use findIndex** thay forEach khi cần break
5. **Clone trước mutate:** `[...arr].sort()` thay vì `arr.sort()`
6. **TypedArray** cho binary/large numeric data

## 🔗 Liên kết chéo
- Xem: `03_data-structures/01_arrays/01_array-basics` (methods chi tiết)
- Xem: `05_loops-and-iterations/01_loops` (for...of với array)
- Xem: `03_data-structures/02_keyed-collections` (Map/Set alternatives)
