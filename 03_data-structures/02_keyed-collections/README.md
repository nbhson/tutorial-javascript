# Keyed Collections — Map, Set, WeakMap, WeakSet

> Bộ 4 cấu trúc key-value/unique-value trong JS: Map, WeakMap, Set, WeakSet

## Khái niệm cốt lõi

Mục này là "bản đồ giới thiệu cả gia đình": bảng dưới so 4 cấu trúc theo 5 tiêu chí — nhìn một bảng là biết cả bộ tứ.

| Collection | Key Type | Duplicate | Weak refs | Iterate | Size |
|---|---|---|---|---|---|
| **Map** | Any | Unique keys | No | keys/values/entries | .size |
| **WeakMap** | Object only | Unique keys | Yes (GC-friendly) | No | No .size |
| **Set** | Any | Unique values | No | values/entries | .size |
| **WeakSet** | Object only | Unique values | Yes (GC-friendly) | No | No .size |

> **Cách đọc bảng này:** đọc theo cặp hàng: Map/WeakMap là cặp "key → value", Set/WeakSet là cặp "giá trị duy nhất"; trong mỗi cặp, hàng có "Weak" = hy sinh iterate/size để đổi lấy GC tự dọn.

Bộ tứ này chia làm 2 cặp: **Map/WeakMap** (key → value) và **Set/WeakSet** (giá trị duy nhất). Tiền tố "Weak" nghĩa là *không giữ chặt* key/value — khi không còn ai tham chiếu nữa, garbage collector (GC) tự dọn entry. Đổi lại, Weak không iterate được và không có `.size`.

> **Tóm gọn 1 câu:** Chọn trong bộ tứ bằng 2 câu hỏi: cần "key → value" hay "tập duy nhất", và có muốn GC tự dọn (weak) hay cần duyệt/đếm (strong).

### Map vs Object — Sự khác biệt quan trọng

Mục này là "trận đấu riêng" giữa Map và Object — trận đấu hay gặp nhất trong thực chiến.

| | Object | Map |
|---|---|---|
| Key type | String/Symbol only | Any (object, number, etc.) |
| Order | insertion (ES2015+) | insertion guaranteed |
| Size | Manual (.length not avail) | .size property |
| Performance | O(1) avg | O(1) avg (optimized) |
| Iteration | Object.keys/entries | for...of directly |
| Enumerable | Yes (affects for..in) | No (invisible to for..in) |
| Default keys | inherits from Object.prototype | None |

> **Cách đọc bảng này:** 2 hàng quyết định là "Key type" và "Enumerable" — Map nhận key bất kỳ và "vô hình" với `for..in`; các hàng còn lại cho thấy Object vẫn hợp lệ khi cấu trúc tĩnh.

Chi tiết về thứ tự key đáng nhớ: với **Object**, các key dạng số nguyên (integer-like) được sắp xếp tăng dần trước, sau đó mới đến key string theo thứ tự chèn. Với **Map**, mọi key (kể cả số) đều giữ đúng thứ tự chèn. Nếu code của bạn phụ thuộc thứ tự lặp, Map an toàn hơn.

> 📄 **Code ví dụ:** [`examples/01-map-vs-object-su-khac-biet-quan-trong.js`](examples/01-map-vs-object-su-khac-biet-quan-trong.js)

### So sánh thuật toán so sánh key

Mục này đi sâu "luật nhận mặt" của key — vì sao Map/Set nhận diện key khác object thường.

- **Object**: key bị ép thành string, so sánh string.
- **Map/Set**: dùng **SameValueZero** — gần giống `===` nhưng `NaN` bằng `NaN` và `-0` trùng `+0`. Chi tiết thuật toán xem `04_equality-comparisons/03_samevaluezero`.

## Điểm mạnh

Mục này là "bảng thành tích" của cả bộ tứ — mỗi cấu trúc một dòng sức mạnh riêng.

- Map: any key type, fast get/set, size tracking
- Set: O(1) membership test, auto-dedup
- WeakMap/WeakSet: no memory leaks, attach metadata safely
- All preserve insertion order

> **Tóm gọn 1 câu:** Bộ tứ keyed collection giải quyết trọn vẹn bài toán "key/giá trị đặc biệt" — mạnh ở tra cứu O(1) và thứ tự chèn, yếu ở serialize JSON.

## Bẫy thường gặp

Mục này là 5 bẫy chung của cả bộ tứ — bẫy cuối (lạm dụng Map khi Object đủ) là bẫy "tư duy" chứ không phải bẫy cú pháp.

- Map key object reference, không structural equality
- Set.add returns the Set (chainable)
- WeakMap keys cannot be iterated — chỉ qua known references
- Set so sánh NaN bằng SameValue (NaN === NaN trong Set context — 2 lần add NaN chỉ ra 1 entry)
- Dùng Map khi Object đủ → thừa overhead; dùng Object khi key cần là object → bug âm thầm

## Memory leak kinh điển — lý do WeakMap tồn tại

Mục này là "vở kịch một màn" giải thích vì sao WeakMap ra đời: xem demo, rồi kiểm chứng bằng DevTools.

> 📄 **Code ví dụ:** [`examples/02-memory-leak-kinh-ien-ly-do-weakmap-ton.js`](examples/02-memory-leak-kinh-ien-ly-do-weakmap-ton.js)

Cách kiểm chứng: mở DevTools → tab Memory → chụp heap snapshot trước/sau khi remove node. Với Map bạn sẽ thấy array của node còn trong heap; với WeakMap thì không.

## Khi nào dùng

Mục này là "phân vai nhanh" của cả bộ tứ — mỗi dòng một vai, không đụng hàng.

- Map: cache, counter, config with object keys
- Set: dedup array, membership testing
- WeakMap: private data, DOM node metadata
- WeakSet: track visited objects (cycle detection)

## Ví dụ

> 📄 **Code ví dụ:** [`examples/03-vi-du.js`](examples/03-vi-du.js)

### ES2024 — Set có sẵn các phép toán tập hợp

Mục này công bố "nâng cấp lớn" của Set năm 2024: các phép toán tập hợp giờ là method built-in — khỏi viết tay.

Từ 2024, Set có method built-in (Chrome 122+, Firefox 127+, Safari 17+), không cần spread/filter nữa:

> 📄 **Code ví dụ:** [`examples/04-es2024-set-co-san-cac-phep-toan-tap.js`](examples/04-es2024-set-co-san-cac-phep-toan-tap.js)

## WeakRef & FinalizationRegistry — phần mở rộng của "weak" family

Mục này giới thiệu 2 API "họ hàng xa" của weak reference — đọc để biết tồn tại và cảnh giác, không vội dùng.

WeakMap/WeakSet không phải thứ duy nhất làm việc với weak reference. ES2021 bổ sung thêm 2 API cùng "họ" (xem chi tiết: `js-info/vi/14_misc/weakref-finalizationregistry/` trong mirror javascript.info):

> 📄 **Code ví dụ:** [`examples/05-weakref-finalizationregistry-phan-mo-rong-cua-weak-family.js`](examples/05-weakref-finalizationregistry-phan-mo-rong-cua-weak-family.js)

⚠️ **Cảnh báo quan trọng** khi dùng:

- GC timing không đoán được — callback có thể chạy rất muộn hoặc **không bao giờ chạy**. Không dùng cho logic nghiệp vụ (giải phóng DB connection, file handle...) mà phải cleanup thủ công.
- Lý do chính đáng để dùng WeakRef: cache lớn có thể tự tái tạo (memoize kết quả tính nặng, image cache), nơi việc mất cache chỉ tốn hiệu năng chứ không sai logic.
- FinalizationRegistry chủ yếu dùng cho **cleanup phụ** như xóa cache entry ngoại vi, log thống kê — không phải cơ chế dọn tài nguyên chính.

Với 99% nhu cầu gắn dữ liệu vào object/DOM node, **WeakMap là lựa chọn đúng** — đừng vội dùng WeakRef.

## Chọn cấu trúc nào? Cây quyết định

Mục này là "sơ đồ chỉ đường" — đi từ câu hỏi trên cùng xuống, mỗi nhánh là một đáp án.

```
Cần ánh xạ key → value?
├── Key là string/symbol, cấu trúc tĩnh        → Object
└── Key động, object, cần thứ tự/size          → Map
    └── Key là object, KHÔNG muốn giữ node sống → WeakMap

Cần tập giá trị duy nhất?
├── Cần đếm/duyệt/serialize                    → Set
└── Chỉ cần "đã xử lý object chưa", tránh leak → WeakSet
```

## Trường hợp nào dùng Map KHI Object đủ

Rất nhiều người đặt `new Map()` cho mọi thứ — đây là sự thận trọng thái quá. Dùng Object khi:

- Key luôn là string hoặc Symbol
- Cấu trúc cố định (không thêm/bớt key động theo logic)
- Cần serialize qua `JSON.stringify` (Object serialize thành JSON tự nhiên, Map thì không)
- Key không cần thứ tự lặp đặc biệt (hoặc bạn không duyệt theo thứ tự)

Dùng Map khi thật sự cần: key là object, size động, duyệt theo thứ tự chèn.

## Bài trong nhóm

Mục này là "mục lục" của 4 bài con — mỗi bài đi sâu một cấu trúc.

- `01_map/` — Map chi tiết (so sánh với Object, iteration, cache pattern)
- `02_weakmap/` — WeakMap chi tiết (private data, metadata, memory leak)
- `03_set/` — Set chi tiết (dedup, SameValueZero, set algebra, BFS)
- `04_weakset/` — WeakSet chi tiết (cycle detection, tracking không rò rỉ)

## Liên kết chéo

- Xem: `04_equality-comparisons/03_samevaluezero` (Map key algorithm)
- Xem: `17_memory-management/01_memory-lifecycle-gc` (GC principles)
- Xem: `04_equality-comparisons/02_object-is` (SameValue — nền của SameValueZero)
- js-info (mirror tiếng Việt): `js-info/vi/05_data-types/` — chương map-set, weakmap-weakset
