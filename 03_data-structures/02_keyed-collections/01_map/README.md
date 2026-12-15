# Map — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

**`Map`** là cấu trúc dữ liệu **key-value** trong đó khóa có thể là **bất kỳ kiểu nào** — object, function, primitive, Symbol — không bị ép thành chuỗi như object thường. Ví von: object thường như tủ hồ sơ bắt mọi nhãn phải "viết bằng chữ", còn Map như tủ hồ sơ hiện đại — dán được cả "vật thật" (object) làm nhãn. Map giữ **thứ tự chèn** và có property `size` dễ lấy.

### So sánh Map vs Object thông thường

Mục này là "trận chung kết" Map vs Object — bảng dưới xếp 6 tiêu chí để bạn quyết định dùng cái nào.

| Đặc điểm | Object `{}` | `Map` |
|----------|------------|-------|
| Khóa | Chỉ string/Symbol | **Bất kỳ** (object, number, function...) |
| Thứ tự chèn | Không đảm bảo (trừ key number sorted) | **Giữ nguyên thứ tự chèn** |
| `size` | Phải đếm tay `Object.keys(obj).length` | `map.size` — built-in |
| Performace thêm/xóa key động | Tốt cho static structure | Tốt cho frequent add/remove |
| Iteration | `for...in`, `Object.keys()` | `for...of`, `map.forEach()` |
| Default prototype | Có (`Object.prototype`) | Không có prototype default |

> **Cách đọc bảng này:** hai hàng quyết định nhất là "Khóa" (Map nhận mọi kiểu key) và "`size`" (có sẵn, khỏi đếm tay); hàng Iteration cho thấy Map cũng duyệt tiện hơn — Object chỉ thắng ở tính quen thuộc và serialize JSON tự nhiên.

### Cú pháp cơ bản

Mục này là "khởi động máy": set/get/has/delete — 4 thao tác đếm được trên đầu ngón tay.

> 📄 **Code ví dụ:** [`examples/01-cu-phap-co-ban.js`](examples/01-cu-phap-co-ban.js)

### ⚠️ Bẫy: Map khóa object so sánh theo THAM CHIẾU

Mục này là bẫy số 1 của Map: hai object "trông giống nhau" không phải là "cùng một object" — Map tra key như security tra thẻ căn cước, không phải tra mặt mộc.

> 📄 **Code ví dụ:** [`examples/02-bay-map-khoa-object-so-sanh-theo-tham.js`](examples/02-bay-map-khoa-object-so-sanh-theo-tham.js)

### Iteration — 3 cách

> 📄 **Code ví dụ:** [`examples/03-iteration-3-cach.js`](examples/03-iteration-3-cach.js)

### Convert Map ↔ Object

Mục này là "cây cầu nối" hai thế giới: Map dùng được khi nào cần JSON, Object dùng được khi nào cần key object.

> 📄 **Code ví dụ:** [`examples/04-convert-map-object.js`](examples/04-convert-map-object.js)

> **Tóm gọn 1 câu:** Map = object mà key được "tự do định danh" — nhớ bẫy so sánh theo tham chiếu và biết đường chuyển Map ↔ Object khi cần serialize là đủ dùng.

## 📐 Cấu trúc nhóm

```
03_data-structures/02_keyed-collections/01_map/
├── README.md         ← bài này
└── app.js            ← demo Map usage
    └── index.html
```

## ✅ Điểm mạnh

Mục này liệt kê 5 lợi thế của Map so với object thường — từ key tự do cho tới O(1) lookup.

- Khóa là object/function được phép — không bị ép thành chuỗi.
- Giữ thứ tự chèn và `size` dễ lấy hơn object.
- O(1) lookup — nhanh hơn `for...in` duyệt object.
- Không có prototype default — an toàn khỏi prototype pollution.
- Iterable protocol — `for...of`, spread, destructuring work naturally.

> **Tóm gọn 1 câu:** Map mạnh nhất ở "key tự do + thứ tự chèn chắc chắn + size miễn phí" — ba thứ object thường không hứa được.

## ⚠️ Bẫy thường gặp

Mục này là 4 bẫy — bẫy số 1 (key so theo tham chiếu) chiếm phần lớn bug liên quan tới Map.

| # | Bẫy | Ví dụ | Cách tránh |
|---|-----|-------|-----------|
| 1 | **Khóa object so sánh theo reference** | `m.get({id:1})` sau `m.set({id:1}, v)` → undefined | Dùng cùng instance làm key |
| 2 | **Không JSON-serializable** | `JSON.stringify(new Map())` → `{}` | Dùng `Object.fromEntries(map)` |
| 3 | **Lạm dụng Map khi Object đủ** | Map overhead cao hơn object plain | Dùng Map chỉ khi cần object key hoặc size |
| 4 | **`forEach` không thể `break`** | Giống array forEach | Dùng `for...of` khi cần early exit |

> **Tóm gọn 1 câu:** Dùng Map cho key đặc biệt, đừng quên key là "thẻ căn cước" (reference) — và khi cần dừng giữa chừng thì chọn `for...of` thay forEach.

## 💡 Khi nào dùng

Mục này là "cây phân nhánh" giữa 4 cấu trúc keyed collection — đọc để biết Map nhường chỗ cho ai khi nào.

- Liên kết khóa–giá trị phức tạp, thứ tự quan trọng, cần `size` → `Map`.
- Cache metadata kèm object mà muốn GC xử lý → `WeakMap`.
- Cần danh sách phần tử không trùng → `Set`.
- Đánh dấu "đã xử lý" cho object → `WeakSet`.

## 🎯 Ví dụ minh họa

4 ví dụ đi từ basic usage tới request cache thật — ví dụ 2 (frequency counter) là pattern interview kinh điển.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Basic usage | Set/get/has/delete — thao tác cơ bản nhất của Map | [📄 `05-...sage.js`](examples/05-vi-du-1-basic-usage.js) |
| 2 | Frequency counter pattern | Đếm tần suất phần tử bằng Map — pattern interview kinh điển | [📄 `06-...tern.js`](examples/06-vi-du-2-frequency-counter-pattern.js) |
| 3 | Iterator with early exit | Duyệt Map bằng iterator và dừng sớm khi cần | [📄 `07-...exit.js`](examples/07-vi-du-3-iterator-with-early-exit.js) |
| 4 | Real-world use — request cache | Cache kết quả request bằng Map để tránh gọi lặp | [📄 `08-...ache.js`](examples/08-vi-du-4-real-world-use-request-cache.js) |

## 🔗 Liên kết chéo

- Xem thêm: `03_data-structures/02_keyed-collections/` — overview Map/Set/WeakMap/WeakSet
- Xem thêm: `03_data-structures/02_keyed-collections/02_weakmap/` — WeakMap counterpart
- Tài liệu: [MDN — Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)
