# Array Basics — Methods Cơ Bản

> Tổng hợp 5 file demo: 1_mang.js, 2_foreach.js, 3_filter.js, 4_map.js, 5_reduce.js

## Khái niệm cốt lõi

JavaScript Array có **3 nhóm methods** quan trọng nhất — hãy hình dung như 3 bộ phận của một dây chuyền: nhóm *duyệt* đi qua từng phần tử, nhóm *biến đổi* tạo ra sản phẩm mới, nhóm *gom* thu về một kết quả cuối. Bảng dưới đây phân loại đầy đủ:

| Nhóm | Methods | Mục đích | Trả về |
|---|---|---|---|
| **Iterate** | forEach, for...of | Duyệt phần tử | undefined |
| **Transform** | map, filter, find, slice | Tạo array mới | Array mới |
| **Reduce** | reduce, reduceRight | Gom thành giá trị duy nhất | Any value |
| **Test** | some, every, includes | Kiểm tra điều kiện | boolean |
| **Search** | indexOf, findIndex, includes | Tìm kiếm | number/boolean |

> **Cách đọc bảng này:** cột "Trả về" là cột quan trọng nhất — nó quyết định method đó có thể nối tiếp (chain) được không: trả về undefined/một giá trị thì dừng, trả về array thì tiếp tục `.map()` tiếp.

### Phân biệt mutate vs non-mutate

Đây là ranh giới quan trọng nhất của array: method nào *sửa đĩa món đang dọn* (mutate), method nào *bưng ra đĩa mới* (non-mutate) — làm sai chỗ này là bug âm thầm.

| Mutate (đổi original) | Non-mutate (tạo mới) |
|---|---|
| push, pop, shift, unshift | concat, slice |
| sort, reverse | toSorted, toReversed |
| fill, splice | — |
| delete (sparse) | — |

> **Tóm gọn 1 câu:** Ghi nhớ hai trục của array methods: nhóm chức năng (duyệt/biến đổi/gom) và đĩa nào bị động đến (mutate hay tạo đĩa mới).

## Điểm mạnh

- Immutable pattern: map/filter/reduce tạo array mới, không mutate — "bưng ra đĩa mới" an toàn cho dữ liệu gốc
- Chainable: `[...].map(...).filter(...).reduce(...)` — như dây chuyền lắp ráp, mỗi trạm nhận hàng từ trạm trước
- Arrow function syntax gọn gàng
- Built-in optimized native code

## Bẫy thường gặp

Mục này là 4 chỗ "lệch một ký tự, sai cả kết quả" khi dùng array methods — đọc để nhận diện trước khi tự gặp bằng bug.

- forEach không return được giá trị (khác map)
- filter return boolean, không phải truthy/falsy check
- reduce không có initial value → dùng element đầu làm accumulator
- map callback nhận (value, index, array) — index thường bỏ qua

> **Tóm gọn 1 câu:** Bẫy array nằm ở "kỳ vọng sai về trả về": forEach không trả gì, reduce cần giá trị khởi đầu — hiểu cột "Trả về" ở bảng trên là giải quyết được 3/4 bẫy.

## Ví dụ từ 5 files

Mục này gom toàn bộ 5 file demo thành một điểm chạy thử duy nhất — nên chạy trước khi đọc tiếp các bài con.

> 📄 **Code ví dụ:** [`examples/01-vi-du-tu-5-files.js`](examples/01-vi-du-tu-5-files.js)

## Liên kết chéo

- Xem: `03_data-structures/02_keyed-collections` (Map/Set)
- Xem: `05_loops-and-iterations/01_loops` (for...of)
