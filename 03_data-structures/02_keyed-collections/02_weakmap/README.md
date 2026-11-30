# WeakMap — Dictionary Với Object Keys Yếu

> WeakMap: key là object, reference yếu -> GC có thể thu hồi. Không iterable.

## Khái niệm cốt lõi

Mục này giải thích khái niệm "weak" (yếu) — từ khóa định danh cả gia đình WeakMap/WeakSet: yếu ở tham chiếu, không phải yếu ở chức năng.

WeakMap lưu key-value với **weak reference** — nếu key không còn được tham chiếu elsewhere, GC có thể thu hồi cả entry.

> 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

Hãy hình dung: Map thường là "bộ nhớ ngoài" giữ chặt mọi key bạn từng set — kể cả khi phần còn lại của chương trình đã quên object đó. WeakMap thì ngược lại: nó chỉ "bám theo" object **khi object còn sống**. Bạn không phải tự viết hàm dọn cache — GC dọn hộ bạn.

> **Tóm gọn 1 câu:** WeakMap là "bảng dán giấy nhớ" — object biến mất thì giấy nhớ tự bong, không cần ai đi gỡ.

### Quy tắc key: PHẢI là object

Mục này giải thích vì sao WeakMap "kén key" — và vì sao đó không phải hạn chế mà là thiết kế có chủ đích.

> 📄 **Code ví dụ:** [`examples/02-quy-tac-key-phai-la-object.js`](examples/02-quy-tac-key-phai-la-object.js)

Lý do thiết kế: nếu cho phép key primitive, bạn phải so sánh theo giá trị — nhưng khi đó phải có cách liệt kê key để tìm giá trị, tức là phải giữ strong reference, phủ định luôn ý nghĩa "weak". Đó cũng là lý do WeakMap không có `keys()`, `size`, không iterate được.

### API WeakMap

Mục này là "toàn bộ tủ đồ" của WeakMap — ngắn đến bất ngờ: 4 method và hết, không có liệt kê, không có đếm.

| Method | Mô tả |
|---|---|
| `set(key, value)` | Thêm entry |
| `get(key)` | Đọc value |
| `has(key)` | Kiểm tra tồn tại |
| `delete(key)` | Xóa entry |
| Keys iteration | Không có |
| `.size` | Không có |

> **Cách đọc bảng này:** 4 dòng đầu là thứ bạn được làm, 2 dòng cuối là thứ bị *cố ý* rút bỏ (để đảm bảo không liệt kê được key) — vắng mặt ở đây là tính năng, không phải thiếu sót.

## Điểm mạnh

- Không gây memory leak — key được GC thu hồi tự động
- Perfect cho private metadata attachment
- Không enumerable — bên ngoài không nhìn thấy
- Tự động cleanup khi key không còn reference

## Bẫy thường gặp

Mục này là 5 bẫy — hai bẫy cuối (value giữ strong ref ngược, object literal inline làm key) là hai "cạm bẫy tinh vi" ít tài liệu nhắc đến.

- Không iterate được — không có keys()/values()/entries()
- Không có .size property
- Key phải object — primitive không được
- Entry bị GC khi key không còn referenced
- **Value có thể giữ strong ref ngược lại key**: `wm.set(obj, {parent: obj})` — nếu value (hoặc closure bắt nó) tham chiếu key, object vẫn sống. WeakMap chỉ làm key yếu, không làm value yếu.
- **Object literal inline làm key là bẫy kinh điển**: `wm.get({id: 1})` luôn undefined vì mỗi `{}` là object mới.

> 📄 **Code ví dụ:** [`examples/03-bay-thuong-gap.js`](examples/03-bay-thuong-gap.js)

## Khi nào dùng

Mục này là 4 "kèo vàng" của WeakMap — private data, DOM metadata, event registry, cache.

- Private data cho class instances (trước #private của ES2022)
- Cache metadata attach to DOM nodes
- Event handler registry (avoid leaks)
- Weak reference caching

## Ví dụ 1: Private field simulation (trước ES2022 #private)

> 📄 **Code ví dụ:** [`examples/04-vi-du-1-private-field-simulation-truoc-es2022.js`](examples/04-vi-du-1-private-field-simulation-truoc-es2022.js)

Ngày nay bạn nên dùng `#balance` (ES2022 private field) — nhưng WeakMap vẫn có ưu điểm riêng: **có thể truy cập từ ngoài class** (ví dụ trong hàm helper/debug) mà `#field` thì không.

## Ví dụ 2: DOM node metadata — tự GC khi node remove

> 📄 **Code ví dụ:** [`examples/05-vi-du-2-dom-node-metadata-tu-gc.js`](examples/05-vi-du-2-dom-node-metadata-tu-gc.js)

Đây là use case quan trọng nhất trong frontend: bạn gắn trạng thái vào từng DOM node mà không cần quan tâm node bị remove lúc nào. Nếu thay WeakMap bằng Map hoặc gắn trực tiếp property lên node, app SPA chạy lâu ngày sẽ rò rỉ bộ nhớ.

⚠️ Lưu ý tinh tế: nếu bạn giữ listener trên node nhưng node vẫn nằm trong DOM, node vẫn sống — điều đó bình thường. WeakMap chỉ giúp khi node đã bị remove khỏi DOM.

## Ví dụ 3: Event handler registry — tránh rò rỉ qua listener

> 📄 **Code ví dụ:** [`examples/06-vi-du-3-event-handler-registry-tranh-ro.js`](examples/06-vi-du-3-event-handler-registry-tranh-ro.js)

Nếu `handlers` là Map thường, mỗi listener đã unbind vẫn nằm trong Map mãi. WeakMap cho phép pattern "bind/unbind đối xứng" mà không cần tự quản lý vòng đời.

## Ví dụ 4: Cache theo object — memoize không rò rỉ

> 📄 **Code ví dụ:** [`examples/07-vi-du-4-cache-theo-object-memoize-khong.js`](examples/07-vi-du-4-cache-theo-object-memoize-khong.js)

So sánh trực tiếp Map vs WeakMap cho cache:

| | Map làm cache | WeakMap làm cache |
|---|---|---|
| Cache hit giữa các lần gọi | Có | Có (nếu key còn sống) |
| Bộ nhớ khi key hết dùng | Tăng vô hạn (cần LRU/TTL thủ công) | Tự co lại theo GC |
| Phù hợp | Cache theo string key (URL, id) | Cache theo object sống cùng app |

> **Tóm gọn 1 câu:** WeakMap là "cache biết tự dọn dẹp" — dùng khi key là object có vòng đời riêng; còn cache theo string key thì vẫn phải dùng Map.

## Ví dụ 5: Khi nào KHÔNG nên dùng WeakMap

Mục này là "mặt trái": biết WeakMap không làm được gì cũng quan trọng như biết nó làm được gì.

> 📄 **Code ví dụ:** [`examples/08-vi-du-5-khi-nao-khong-nen-dung.js`](examples/08-vi-du-5-khi-nao-khong-nen-dung.js)

## V8 Engine — Cách WeakMap được xử lý bên trong

Mục này mô tả chính xác cách V8 Engine quản lý weak reference trong WeakMap — từ lúc khởi tạo đến khi GC thu hồi.

### Vòng đời WeakMap trong V8

```
┌─────────────────────────────────────────────────────────┐
│  V8 Engine (Chrome / Node.js)                           │
│                                                         │
│  1. Khởi tạo WeakMap                                    │
│     ┌─────────────────────────────────────────────────┐  │
│     │ new WeakMap() → tạo internal map structure      │  │
│     │ → không allocate strong refs cho keys           │  │
│     └─────────────────────────────────────────────────┘  │
│                                                         │
│  2. Set object làm key                                  │
│     ┌─────────────────────────────────────────────────┐  │
│     │ wm.set(obj, data) → lưu entry                   │  │
│     │ → key được đánh dấu là "weak"                   │  │
│     │ → V8 KHÔNG tăng reference count cho key         │  │
│     └─────────────────────────────────────────────────┘  │
│                                                         │
│  3. Object còn được tham chiếu                          │
│     ┌─────────────────────────────────────────────────┐  │
│     │ obj vẫn được dùng → reference count > 0         │  │
│     │ → GC không thu hồi                              │  │
│     │ wm.get(obj) → trả về data                       │  │
│     └─────────────────────────────────────────────────┘  │
│                                                         │
│  4. Object mất tham chiếu                               │
│     ┌─────────────────────────────────────────────────┐  │
│     │ obj = null → reference count = 0                │  │
│     │ → V8 phát hiện trong Mark phase                 │  │
│     │ → obj bị đánh dấu "unreachable"                 │  │
│     └─────────────────────────────────────────────────┘  │
│                                                         │
│  5. Garbage Collection thu hồi                          │
│     ┌─────────────────────────────────────────────────┐  │
│     │ Sweep phase → thu hồi obj                       │  │
│     │ → entry trong WeakMap tự bị xóa                 │  │
│     │ → wm.get(obj) → undefined                       │  │
│     └─────────────────────────────────────────────────┘  │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Reference Count — Cơ chế tracking của V8

Mục này nhấn mạnh cơ chế **reference counting** — cách V8 đếm số tham chiếu đến object và quyết định thu hồi.

#### Cách V8 đếm reference

```
┌─────────────────────────────────────────────────────────┐
│  V8 Engine — Reference Counting                         │
│                                                         │
│  ┌────────────────────────────────────────────────────┐ │
│  │  Object: { id: 1 }                                 │ │
│  │                                                    │ │
│  │  Reference Count = 2                               │ │
│  │  ├─ Biến obj trỏ đến object                        │ │
│  │  ├─ WeakMap entry trỏ đến object (weak ref)       │ │
│  │                                                    │ │
│  │  → WeakMap KHÔNG đếm vào reference count           │ │
│  │  → Chỉ strong ref mới tăng count                   │ │
│  └────────────────────────────────────────────────────┘ │
│                                                         │
│  ┌────────────────────────────────────────────────────┐ │
│  │  Khi obj = null:                                   │ │
│  │                                                    │ │
│  │  Reference Count = 0                               │ │
│  │  → Không còn strong ref nào                        │ │
│  │  → GC thu hồi object                               │ │
│  │  → Entry WeakMap tự xóa                            │ │
│  └────────────────────────────────────────────────────┘ │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

#### So sánh Strong vs Weak trong Reference Counting

| Trường hợp | Reference Count | GC thu hồi? | Entry WeakMap? |
|------------|----------------|-------------|----------------|
| `obj = {id:1}` + `wm.set(obj, data)` | Count = 1 (obj giữ strong ref) | ❌ Không | ✅ Entry tồn tại |
| `obj = null` | Count = 0 | ✅ Có | ❌ Entry tự xóa |
| `obj = {id:1}` + `wm.set(obj, data)` + `obj = null` | Count = 0 | ✅ Có | ❌ Entry tự xóa |
| `wm.set(obj, {parent: obj})` | Count = 2 (obj + value giữ strong ref) | ❌ Không | ✅ Entry tồn tại |

> **Tóm gọn 1 câu:** V8 chỉ đếm **strong reference** — WeakMap không tăng reference count cho key. Khi count = 0 → GC thu hồi → entry tự xóa.

### Tại sao V8 chỉ cho phép object làm key?

| Lý do | Giải thích |
|-------|-----------|
| **GC tracking** | V8 chỉ có thể theo dõi reference của object — primitive (string, number) không có reference tracking |
| **Mark & Sweep** | V8 duyệt từ root → đánh dấu reachable object. Object key trong WeakMap được đánh dấu "weak" → không giữ strong ref |
| **Privacy** | Object key → chỉ người có obj mới access được. Primitive key → ai cũng có thể đoán key, phá vỡ privacy |
| **No iteration** | WeakMap không cho iterate → nếu key là primitive, việc không cho iterate sẽ vô nghĩa |

### V8 Internal Implementation

```js
// Khi bạn tạo WeakMap, V8 làm gì bên trong:

const wm = new WeakMap();  // V8 tạo internal map structure
                           // → không allocate strong refs cho keys

const obj = { id: 1 };
wm.set(obj, 'secret');     // V8 lưu entry với weak reference
                           // → key được đánh dấu là "weak"
                           // → V8 không tăng reference count cho key

// Khi obj còn được dùng:
console.log(wm.get(obj));  // 'secret' → entry vẫn tồn tại

// Khi obj bị bỏ tham chiếu:
obj = null;                // Không còn ai tham chiếu

// → V8 trong Mark phase phát hiện obj unreachable
// → Sweep phase thu hồi obj
// → Entry trong WeakMap tự bị xóa
console.log(wm.get(obj));  // undefined
```

### Điểm khác biệt giữa Map và WeakMap trong V8

| Tính năng | Map trong V8 | WeakMap trong V8 |
|-----------|-------------|-----------------|
| Key reference | Strong ref → GC không thu hồi | Weak ref → GC thu hồi khi key unreachable |
| Memory lifecycle | Entry tồn tại cho đến khi `delete()` | Entry tự xóa khi key bị GC |
| Internal structure | Dictionary lookup → fixed offset | Weak pointer → GC-friendly |
| Iteration | ✅ `forEach()`, `keys()` | ❌ Không iterate |
| Performance | Fast (hidden class + inline cache) | Slightly slower (weak pointer lookup) |

> **Tóm gọn 1 câu:** V8 quản lý WeakMap bằng weak pointer — khi object key mất reference trong Mark phase, GC tự thu hồi cả entry trong WeakMap mà không cần bạn gọi `delete()`.

## Ghi chú: WeakRef & FinalizationRegistry

Mục này giới thiệu hai "người họ hàng" của WeakMap trong gia đình weak reference — đọc để biết tồn tại, không cần dùng ngay.

WeakMap là một thành viên trong "họ weak reference" của JS. Hai thành viên còn lại — `WeakRef` và `FinalizationRegistry` (ES2021) — được trình bày trong overview của nhóm này (`03_data-structures/02_keyed-collections/README.md`) và trong mirror js-info (`js-info/vi/14_misc/weakref-finalizationregistry/`). Tóm tắt: WeakMap gắn dữ liệu vào object; WeakRef giữ tham chiếu yếu để "nhìn xem object còn sống không"; FinalizationRegistry nhận callback khi object bị GC. Với công việc hằng ngày, WeakMap chiếm ~95% nhu cầu.

## Checklist tự kiểm tra

- [ ] Giải thích được vì sao WeakMap key chỉ được là object
- [ ] Biết WeakMap không iterate được và không có .size — và vì sao (thiết kế, không phải thiếu sót)
- [ ] Chỉ ra được memory leak khi dùng Map cho DOM node metadata
- [ ] Hiểu value vẫn có thể giữ strong ref ngược lại key
- [ ] Biết khi nào dùng `#private field` thay vì WeakMap

## Liên kết chéo

- Xem: `03_data-structures/02_keyed-collections/01_map` (Map strong refs)
- Xem: `03_data-structures/02_keyed-collections/04_weakset` (WeakSet)
- Xem: `17_memory-management/01_memory-lifecycle-gc` (GC principles)
- Xem: `14_classes/` (private field `#` — giải pháp hiện đại cho private data)
- Tài liệu: [MDN — WeakMap](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap)
