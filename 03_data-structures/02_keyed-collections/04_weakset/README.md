# WeakSet — Set Của Object References Yếu

> WeakSet: chỉ chứa object, weak reference -> GC-friendly. Không iterable.

## Khái niệm cốt lõi

Mục này giới thiệu "anh em ruột" của WeakMap — cùng cơ chế weak reference nhưng chỉ "đánh dấu", không gắn dữ liệu.

> 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

WeakSet là "hộp kiểm" (marker box): bạn chỉ có thể hỏi **"object này có trong hộp không?"** (`has`), thêm vào (`add`), hoặc bỏ ra (`delete`) — không liệt kê, không đếm, không đọc nội dung. Khi object bị GC, nó tự rời khỏi hộp.

Cách hình dung dễ nhất: WeakSet = WeakMap mà value luôn là `true`:

> 📄 **Code ví dụ:** [`examples/02-khai-niem-cot-loi.js`](examples/02-khai-niem-cot-loi.js)

Vì vậy câu hỏi "khi nào dùng WeakSet thay vì WeakMap?" có câu trả lời đơn giản: **khi bạn không cần gắn dữ liệu, chỉ cần đánh dấu**.

### Khác Set

Mục này là "bảng so sánh anh em" giữa Set và WeakSet — 6 điểm khác biệt quyết định chọn ai.

| | Set | WeakSet |
|---|---|---|
| Value type | Any | Object only |
| Iterable | Yes | No |
| .size | Yes | No |
| add/delete/has | Yes | Yes |
| GC-friendly | No | Yes |
| Memory leak risk | Có (strong refs) | Không |

> **Cách đọc bảng này:** hàng quyết định nhất là "GC-friendly" và "Memory leak risk" — đó là lý do WeakSet tồn tại; các hàng còn lại là thứ bạn phải *hy sinh* để đổi lấy sự không rò rỉ.

## Điểm mạnh

- Không memory leak — object được GC thu hồi tự động
- Perfect để tracking visited objects không rò rỉ
- Ideal cho observer/cleanup patterns

> **Tóm gọn 1 câu:** WeakSet là "hộp kiểm tự làm sạch" — đánh dấu thoải mái, GC phụ trách dọn, bạn không phải gỡ tay.

## Bẫy thường gặp

Mục này là 5 giới hạn — đều xuất phát từ thiết kế "chỉ đánh dấu, không liệt kê".

- Không iterate được, không xem được contents
- Không lấy được size
- Chỉ có thể add/remove/check has
- Object cùng structure nhưng khác reference = 2 entries
- Không lưu được primitive (string, number) — TypeError, không phải silent fail

> 📄 **Code ví dụ:** [`examples/03-bay-thuong-gap.js`](examples/03-bay-thuong-gap.js)

## Khi nào dùng

Mục này là 4 "kèo" của WeakSet — cycle detection là quan trọng nhất, mọi ví dụ phía dưới đều quay về nó.

- Cycle detection trong graph traversal (recursive)
- Track visited DOM nodes tránh xử lý repeat
- Observer pattern metadata without leaking
- Cache với automatic cleanup

## Ví dụ 1: Cycle detection trong object graph

> 📄 **Code ví dụ:** [`examples/04-vi-du-1-cycle-detection-trong-object-graph.js`](examples/04-vi-du-1-cycle-detection-trong-object-graph.js)

Tại sao phải là WeakSet chứ không phải Set? Trong graph lớn (ví dụ đang traverse toàn bộ state tree), Set sẽ giữ strong reference tới **mọi node đã đi qua** trong suốt thời gian chạy hàm — làm nặng heap và ngược tinh thần "traverse" (bạn vô hiệu hóa GC trong lúc duyệt). WeakSet đánh dấu mà không giữ chặt.

Ứng dụng thực tế của pattern này: `JSON.stringify` bị throw khi gặp circular reference — bạn có thể dùng chính WeakSet trên để kiểm tra trước, hoặc viết hàm serialize an toàn:

> 📄 **Code ví dụ:** [`examples/05-vi-du-1-cycle-detection-trong-object-graph.js`](examples/05-vi-du-1-cycle-detection-trong-object-graph.js)

## Ví dụ 2: DOM node tracking — auto cleanup

> 📄 **Code ví dụ:** [`examples/06-vi-du-2-dom-node-tracking-auto-cleanup.js`](examples/06-vi-du-2-dom-node-tracking-auto-cleanup.js)

Use case điển hình: một thư viện widget đánh dấu "element này tôi đã init rồi" để không init hai lần. Với Set thường, các element bị remove khỏi DOM vẫn bị giữ trong Set mãi → leak. WeakSet: element remove + không còn biến nào tham chiếu → tự sạch.

## Ví dụ 3: Guard "chỉ xử lý mỗi object một lần"

> 📄 **Code ví dụ:** [`examples/07-vi-du-3-guard-chi-xu-ly-moi.js`](examples/07-vi-du-3-guard-chi-xu-ly-moi.js)

Đây là cách nhiều thư viện lightweight (lazy-load, intersection helper) chống double-init mà không cần ghi attribute lên element (`data-initialized="true"` cũng được, nhưng WeakMap/WeakSet "sạch" hơn — không bẩn DOM markup).

## WeakSet vs WeakMap vs Set — chọn nhanh

Mục này là "bảng phân vai cuối bài" — 4 tình huống, 4 người được gọi tên.

| Tình huống | Chọn |
|---|---|
| Đánh dấu object "đã xử lý", không cần dữ liệu kèm | **WeakSet** |
| Đánh dấu + gắn dữ liệu (metadata) | **WeakMap** |
| Cần liệt kê/đếm mọi phần tử đánh dấu | Set/Map (chấp nhận quản lý cleanup tay) |
| Đánh dấu giá trị primitive | Set (primitive không thể là weak key) |

> **Cách đọc bảng này:** đọc theo "câu hỏi 2 lớp": lớp 1 — có cần liệt kê/đếm không? có thì Set/Map; lớp 2 — có cần gắn dữ liệu kèm không? có thì WeakMap, không thì WeakSet.

## Ghi chú: WeakRef & FinalizationRegistry

Mục này giới thiệu phần còn lại của "gia đình weak reference" — đọc để biết ranh giới, tránh lạm dụng.

WeakSet thuộc "họ weak reference" cùng WeakMap, WeakRef và FinalizationRegistry. Cặp WeakRef/FinalizationRegistry (ES2021) cho phép giữ tham chiếu yếu tự do hơn và nhận callback khi object bị GC — trình bày chi tiết trong overview nhóm (`03_data-structures/02_keyed-collections/README.md`) và mirror js-info (`js-info/vi/14_misc/weakref-finalizationregistry/`). Nguyên tắc chung của cả họ: **weak reference là tối ưu bộ nhớ, không phải công cụ cleanup logic** — đừng dựa vào GC để đóng connection hay xóa file.

## Ví dụ 4: Khi nào WeakSet là lựa chọn SAI

Hiểu giới hạn giúp bạn không cố "xoay" WeakSet làm việc nó không thiết kế để làm:

> 📄 **Code ví dụ:** [`examples/08-vi-du-4-khi-nao-weakset-la-lua.js`](examples/08-vi-du-4-khi-nao-weakset-la-lua.js)

Một cách nhớ nhanh: **Set là "danh sách" (bạn sở hữu), WeakSet là "bảng theo dõi" (object tự quản lý sự sống còn của chính nó)**.

## Checklist tự kiểm tra

- [ ] Biết WeakSet chỉ chứa object, không chứa primitive
- [ ] Hiểu WeakSet ≈ WeakMap với value luôn là true — chọn theo nhu cầu có/không cần dữ liệu kèm
- [ ] Viết được cycle detection bằng WeakSet
- [ ] Dùng được WeakSet làm guard chống double-init
- [ ] Biết WeakSet không iterate/đếm được — và vì sao đó là thiết kế có chủ đích

## Liên kết chéo

- Xem: `03_data-structures/02_keyed-collections/02_weakmap` (WeakMap)
- Xem: `17_memory-management/01_memory-lifecycle-gc` (GC principles)
- Xem: `03_data-structures/02_keyed-collections/03_set` (Set comparison)
- Tài liệu: [MDN — WeakSet](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakSet)
