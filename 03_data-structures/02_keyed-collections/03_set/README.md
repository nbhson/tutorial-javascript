# Set — Tập Hợp Giá Trị Duy Nhất

> Set: collection các giá trị duy nhất, không lặp. O(1) has(), tự động dedupe.

## Khái niệm cốt lõi

> 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

Set trả lời đúng một câu hỏi: **"giá trị này đã xuất hiện chưa?"** — với chi phí O(1) thay vì O(n) như `Array.includes()`. Ví von: Array.includes() như soát vé từng người một trong hàng dài, còn Set như máy quét vé ở cửa — quét một phát biết ngay có vé hay không. Với mảng vài nghìn phần tử được kiểm tra membership liên tục, Set có thể nhanh hơn hàng chục lần.

### SameValueZero comparison rules

Mục này là "luật nhận mặt" của Set — Set quyết định hai giá trị có "giống nhau" bằng thuật toán nào, và đó là lý do vài kết quả bất ngờ dưới đây.

- `NaN` trong Set: chỉ 1 lần (SameValueZero coi NaN bằng NaN)
- `-0` và `+0`: cùng 1 entry (SameValueZero: -0 === +0)
- Object: so sánh reference, không structural equality
- Primitive: so sánh value + type

> 📄 **Code ví dụ:** [`examples/02-samevaluezero-comparison-rules.js`](examples/02-samevaluezero-comparison-rules.js)

### Set API

Mục này là bảng công cụ đầy đủ của Set — 8 method, không có thừa một cái.

| Method | Trả về | Mô tả |
|---|---|---|
| `add(value)` | Set (chainable) | Thêm value |
| `delete(value)` | boolean | Xóa, return true nếu tồn tại |
| `has(value)` | boolean | Kiểm tra membership |
| `clear()` | — | Xóa tất cả |
| `size` | number | Số elements |
| `values()` | Iterator | Giá trị theo insertion order |
| `entries()` | Iterator | [value, value] pairs |
| `forEach(cb)` | — | Callback(value, value, set) |

> **Cách đọc bảng này:** cột "Trả về" cho biết method nào chain được (`add` trả về Set), cột Mô tả là chức năng — 4 method đầu là CRUD, 4 dòng sau là duyệt/đếm.

### Thứ tự lặp

Mục này khẳng định một điều đáng tin: Set duyệt theo **thứ tự chèn** (insertion order) — được đặc tả, không phải chi tiết cài đặt. Ví von: như hàng đợi mua vé — ai vào trước được phục vụ trước, người rời hàng rồi quay lại thì xếp cuối. Element bị xóa rồi thêm lại sẽ đứng cuối. Vì Set không có index, "thứ tự" là thứ tự duy nhất bạn có thể dựa vào.

> 📄 **Code ví dụ:** [`examples/03-thu-tu-lap.js`](examples/03-thu-tu-lap.js)

> **Tóm gọn 1 câu:** Set là "máy quét vé" cho câu hỏi "đã có chưa?" — O(1), luật nhận mặt là SameValueZero, và duyệt luôn theo thứ tự chèn.

## Điểm mạnh

Mục này đếm 5 lợi thế của Set — tự động loại trùng là "tính năng chủ lực" lớn nhất.

- Auto-deduplication — không cần manual filter
- O(1) has() lookup — nhanh hơn Array.indexOf O(n)
- Iteration theo insertion order
- Set operations: union, intersection, difference
- Memory efficient cho large unique datasets

> **Tóm gọn 1 câu:** Set = "hàng rào không cho trùng lặp" kèm máy quét O(1) — vừa dọn mảng vừa tra nhanh.

## Bẫy thường gặp

Mục này là 6 bẫy — trọng tâm là "object cùng structure vẫn là 2 phần tử" và Set không có index access.

- Object keys so sánh reference, không value
- Không sort được trực tiếp — cần `[...set].sort()`
- Set không có index access
- Thêm object cùng structure nhưng khác reference -> 2 entries
- `new Set(2)` — TypeError; constructor chỉ nhận iterable (dùng `new Set([2])`)
- Set không có method "lấy phần tử bất kỳ" — luôn phải spread ra array nếu cần index

> 📄 **Code ví dụ:** [`examples/04-bay-thuong-gap.js`](examples/04-bay-thuong-gap.js)

> **Tóm gọn 1 câu:** Bẫy Set xoay quanh "nhận mặt theo reference" và "không có index" — object giống nhau vẫn tính 2 phần tử, muốn lấy phần tử phải spread ra array.

## Khi nào dùng

Mục này là 5 tình huống Set tỏa sáng — dedup, BFS, membership test, tag system, set algebra.

- Deduplicate array nhanh gọn
- Track visited nodes (graph traversal BFS/DFS)
- Membership testing O(1)
- Unique tag/collection system
- Implement set algebra (union/intersection/diff)

## Ví dụ

> 📄 **Code ví dụ:** [`examples/05-vi-du.js`](examples/05-vi-du.js)

## Ví dụ 2: So sánh hiệu năng has() — Set vs Array

Mục này chứng minh bằng số liệu vì sao nên "chuyển hàng" sang Set khi kiểm tra membership nhiều lần.

> 📄 **Code ví dụ:** [`examples/06-vi-du-2-so-sanh-hieu-nang-has.js`](examples/06-vi-du-2-so-sanh-hieu-nang-has.js)

Quy tắc thực chiến: nếu membership test nằm trong vòng lặp (kể cả nested loop nhỏ), chuyển sang Set. `includes()` chỉ phù hợp test một lần trên mảng nhỏ.

## Ví dụ 3: Set algebra — ES2024 built-in methods

Từ 2024, các phép toán tập hợp có sẵn (Chrome 122+, Firefox 127+, Safari 17+ — Baseline 2024), thay cho pattern spread/filter:

> 📄 **Code ví dụ:** [`examples/07-vi-du-3-set-algebra-es2024-built-in.js`](examples/07-vi-du-3-set-algebra-es2024-built-in.js)

Lợi ích so với spread/filter: gọn hơn, ý đồ rõ ràng hơn, và các method nhận bất kỳ iterable nào chứ không chỉ Set.

## Ví dụ 4: Real-world use cases

> 📄 **Code ví dụ:** [`examples/08-vi-du-4-real-world-use-cases.js`](examples/08-vi-du-4-real-world-use-cases.js)

## Ví dụ 5: Chuyển đổi Set ↔ các cấu trúc khác

> 📄 **Code ví dụ:** [`examples/09-vi-du-5-chuyen-oi-set-cac-cau.js`](examples/09-vi-du-5-chuyen-oi-set-cac-cau.js)

## Set vs Array — khi nào cái nào?

| Nhu cầu | Chọn |
|---|---|
| Danh sách có thứ tự, truy cập theo index | Array |
| Kiểm tra tồn tại lặp lại nhiều lần | Set |
| Loại bỏ trùng lặp | Set (1 dòng) |
| Cần `.map`, `.filter`, `.reduce` trực tiếp | Array (Set phải spread trước) |
| Đếm số phần tử duy nhất | Set `.size` |
| Stack/queue, thứ tự xử lý | Array (`push`/`shift`) |

> **Cách đọc bảng này:** bảng 2 cột "Nhu cầu → Chọn" — quét cột trái tìm đúng nhu cầu của bạn, cột phải là đáp án; quy luật chung: cần thứ tự/index thì Array, cần duy nhất/tra nhanh thì Set.

## Checklist tự kiểm tra

Mục này là "phiếu chấm điểm" cho chính bạn — tick đủ 5 ô là nắm vững bài Set.

- [ ] Biết Set so sánh bằng SameValueZero (NaN bằng NaN, -0 trùng +0)
- [ ] Hiểu object trong Set so sánh theo reference
- [ ] Viết được dedupe array 1 dòng và dedupe object theo key
- [ ] Biết các method set algebra của ES2024 (union, intersection, difference...)
- [ ] Biết khi nào has() của Set nhanh hơn hẳn includes() của Array

## Liên kết chéo

- Xem: `03_data-structures/02_keyed-collections/01_map` (Map key uniqueness)
- Xem: `04_equality-comparisons/03_samevaluezero` (SameValueZero algorithm)
- Xem: `03_data-structures/02_keyed-collections/04_weakset` (WeakSet)
- Xem: `03_data-structures/02_keyed-collections/02_weakmap` (họ weak collection)
- Tài liệu: [MDN — Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set)
