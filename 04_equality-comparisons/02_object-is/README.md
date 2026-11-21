# Object.is() — SameValue Algorithm

## 🔑 Khái niệm cốt lõi

Mục này nói về `Object.is()` — "phiên bản nghiêm ngặt hơn" của `===`, chỉ khác đúng 2 trường hợp đặc biệt. Đọc để biết khi nào phép so sánh thông thường trượt bài và `Object.is` vào cuộc.

`Object.is(a, b)` (ES2015/ES6) thực hiện **SameValue** algorithm — giống `===` nhưng sửa 2 lỗi thiết kế:

1. **NaN** được coi là bằng chính nó (`NaN === NaN` → `false`, `Object.is(NaN, NaN)` → `true`)
2. **`-0` và `+0`** được phân biệt (`-0 === +0` → `true`, `Object.is(-0, +0)` → `false`)

Ví von: `===` là cửa hàng bán "số 0 chung chung" — 0 nào cũng là 0; `Object.is` là cửa hàng ghi chú kỹ — số 0 âm và dương là hai món hàng khác nhau, còn NaN thì hai "khách ma" trùng tên vẫn được nhận ra là một người.

### Thuật toán SameValue (ECMA-262 §7.2.13)

Mục này là "sổ tay nội quy" của `Object.is` — bạn sẽ thấy toàn bộ khác biệt nằm gọn trong phần xử lý Number.

```
1. Nếu a cùng kiểu (Type):
   a. Number:
      - both NaN → true
      - both +0 hoặc both -0 → true
      - same value → true
      - otherwise → false
   b. Khác Number cùng Type → same as ===
2. Nếu khác kiểu (type) → false
```

Tóm lại, toàn bộ khác biệt giữa `Object.is` và `===` nằm trong **2 dòng** xử lý Number: NaN và ±0. Mọi kiểu khác (string, boolean, null, undefined, object) hành xử y hệt `===`.

> **Tóm gọn 1 câu:** `Object.is` = `===` + hai bản vá: nhận ra NaN bằng chính nó, và tách riêng -0 với +0.

### Polyfill — tự viết Object.is() bằng ===

Mục này mổ xẻ câu hỏi phỏng vấn kinh điển: viết lại `Object.is` chỉ bằng `===` — vừa luyện tư duy, vừa là polyfill chính thức trong spec (ECMA-262 Annex B).

> 📄 **Code ví dụ:** [`examples/01-polyfill-tu-viet-object-is-bang.js`](examples/01-polyfill-tu-viet-object-is-bang.js)

Cả hai dòng "ma thuật" đều đáng hiểu kỹ:

- `x !== 0 || 1/x === 1/y` — khi `x === y` đã true, chỉ còn cần chặn trường hợp cả hai là 0 khác dấu. Nếu `x` là `+0` thì `1/x = Infinity`, `-0` thì `1/x = -Infinity` → so sánh hai kết quả này phân biệt được dấu.
- `x !== x && y !== y` — NaN là giá trị duy nhất không bằng chính nó, nên phép kiểm tra "không tự bằng chính mình" chính là NaN detector.

## 📐 Khác biệt `===` vs `Object.is`

Mục này đặt hai phép so sánh lên bàn cân từng trường hợp — đọc một lượt là thuộc lòng ranh giới giữa chúng.

| Trường hợp | `===` | `Object.is` | Ghi chú |
|---|---|---|---|
| `NaN === NaN` | false | **true** | Cùng giá trị special |
| `-0 === +0` | true | **false** | Khác dấu |
| `5 === 5` | true | true | Bình thường |
| `"a" === "a"` | true | true | Bình thường |
| `null === null` | true | true | Bình thường |
| `undefined === undefined` | true | true | Bình thường |
| `{} === {}` | false | false | Khác reference |
| `Object.is(NaN, NaN)` trong Map/Set | — | luôn true | Map/Set dùng SameValueZero (khác SameValue ở ±0!) |

> **Cách đọc bảng này:** chỉ cần soi 2 dòng **in đậm** — đó là toàn bộ chỗ hai phép so sánh chia đường. Các dòng "Bình thường" chứng minh chúng đồng hành ở mọi trường hợp còn lại. Dòng cuối cảnh báo thêm một "người thứ ba" (SameValueZero) sẽ gặp ở bài sau.

Chú ý dòng cuối: **Map/Set dùng SameValueZero**, không phải SameValue — SameValueZero coi `-0 === +0` (cùng entry), còn `Object.is` phân biệt. Đây là sự khác biệt tinh tế giữa 3 thuật toán, chi tiết đầy đủ ở `04_equality-comparisons/03_samevaluezero`.

### Nguồn gốc của -0 trong thực tế

Mục này chứng minh `-0` không phải lý thuyết suông — nó sinh ra tự nhiên từ những phép tính bạn viết hằng ngày.

`-0` không phải lý thuyết suông — nó sinh ra từ phép tính thông thường:

> 📄 **Code ví dụ:** [`examples/02-nguon-goc-cua-0-trong-thuc-te.js`](examples/02-nguon-goc-cua-0-trong-thuc-te.js)

## ✅ Điểm mạnh

Mục này kể "sở trường" của `Object.is` — đọc để biết nó được sinh ra để làm những việc gì.

| Ưu điểm | Ứng dụng |
|---|---|
| Correct NaN comparison | Map key, Set member, so sánh kết quả phép tính |
| Distinguish ±0 | Financial calculations, physics simulations |
| No type coercion | Safer than `==`, clearer intent than `===` |
| Pure function | Không side effect, pure comparison |

## ⚠️ Bẫy thường gặp

Mục này là "ghi chú từ hiện trường" — 4 bẫy khi dùng `Object.is`, từ hiệu năng cho tới kỳ vọng sai về Set/Map.

### Bẫy 1: Hiệu năng

> 📄 **Code ví dụ:** [`examples/03-bay-1-hieu-nang.js`](examples/03-bay-1-hieu-nang.js)

### Bẫy 2: Không so sánh được object cấu trúc

> 📄 **Code ví dụ:** [`examples/04-bay-2-khong-so-sanh-uoc-object-cau.js`](examples/04-bay-2-khong-so-sanh-uoc-object-cau.js)

### Bẫy 3: Không tự unwrap Promise

> 📄 **Code ví dụ:** [`examples/05-bay-3-khong-tu-unwrap-promise.js`](examples/05-bay-3-khong-tu-unwrap-promise.js)

### Bẫy 4: Kỳ vọng sai về Set/Map

> 📄 **Code ví dụ:** [`examples/06-bay-4-ky-vong-sai-ve-set-map.js`](examples/06-bay-4-ky-vong-sai-ve-set-map.js)

> **Tóm gọn 1 câu:** `Object.is` mạnh về so sánh giá trị đặc biệt (NaN, ±0) nhưng không phải "phép so sánh vạn năng" — object cấu trúc và Promise vẫn ngoài tầm với.

## 💡 Khi nào dùng

Mục này là "bảng chỉ dẫn" — liệt kê đúng những tình huống `Object.is` là lựa chọn sáng suốt, khỏi lạm dụng nó thay `===`.

| Tình huống | Lý do |
|---|---|
| Làm key cho `Map` với NaN | `map.set(NaN, x)` cần SameValue |
| React state comparison | `Object.is` là default memoization |
| Financial/numerical apps | Phân biệt -0/+0 quan trọng |
| Deep equality replacement | Partial replace cho object comparison |

> **Cách đọc bảng này:** mỗi dòng là một "chỉ định" — tình huống bên trái chính là lý do `Object.is` tồn tại. Nếu tình huống của bạn không nằm trong bảng, khả năng cao `===` là đủ.

## 🎯 Ví dụ minh họa

Mục này là "phòng triển lãm" — 4 ví dụ đời thực từ React, Map cho tới tính toán tài chính, cho thấy ±0 và NaN hiện diện ngay trong công việc hằng ngày.

### React dùng Object.is cho memoization

> 📄 **Code ví dụ:** [`examples/07-react-dung-object-is-cho-memoization.js`](examples/07-react-dung-object-is-cho-memoization.js)

Đây chính là lý do `Object.is` được nhắc trong tài liệu React: `useMemo`, `memo`, `useEffect` dependency so sánh bằng hàm `is` này. Hệ quả thực tế:

> 📄 **Code ví dụ:** [`examples/08-react-dung-object-is-cho-memoization.js`](examples/08-react-dung-object-is-cho-memoization.js)

### Map với NaN key

> 📄 **Code ví dụ:** [`examples/09-map-voi-nan-key.js`](examples/09-map-voi-nan-key.js)

### Phân biệt -0 và +0 trong tính toán

> 📄 **Code ví dụ:** [`examples/10-phan-biet-0-va-0-trong-tinh-toan.js`](examples/10-phan-biet-0-va-0-trong-tinh-toan.js)

Ứng dụng thực tế của việc phân biệt ±0: định dạng số tài chính (hiển thị `-$0.00` cho khoản nợ bằng 0), phát hiện hướng di chuyển (vận tốc -0 nghĩa là đang giảm tốc), vẽ biểu đồ (góc quay -0° và 0° khác chiều animation).

### Kiểm tra -0/NaN một cách tường minh

> 📄 **Code ví dụ:** [`examples/11-kiem-tra-0-nan-mot-cach-tuong-minh.js`](examples/11-kiem-tra-0-nan-mot-cach-tuong-minh.js)

## 🔬 So sánh các thuật toán so sánh

Mục này xếp hàng cả "đội quân" phép so sánh của JS lên một bàn — từ `==` tới thư viện deep-equal — để bạn nhìn toàn cảnh trước khi chọn.

| Method | NaN | ±0 | Objects | Performance |
|---|---|---|---|---|
| `==` | false | true | ép kiểu rồi ref | fastest + coercion |
| `===` | ✗ false | ✗ true (trùng) | ref | fastest |
| `Object.is` (SameValue) | ✓ true | ✓ false (phân biệt) | ref | ~2x slower |
| SameValueZero (Map/Set/includes) | ✓ true | ✗ true (trùng) | ref | fast |
| `lodash.isEqual` | ✓ | ✓ | deep | ~100x slower |
| JSON.stringify | ✓ | ✗ | structural | slow + order-dependent |

> **Cách đọc bảng này:** mỗi cột giữa là một "môn thi" (NaN có bằng nhau không? ±0 có phân biệt không?), cột **Performance** là thời gian về đích. Chọn method theo hàng khớp nhu cầu của bạn — không có hàng nào thắng tuyệt đối.

Bảng tóm tắt cả 3 thuật toán của spec:

| | NaN vs NaN | +0 vs -0 | Nơi dùng |
|---|---|---|---|
| IsLooselyEqual (`==`) | false | true | đã deprecated về mặt thực hành |
| IsStrictlyEqual (`===`) | false | true | default |
| SameValue (`Object.is`) | true | false | hiếm, React |
| SameValueZero (Map/Set/`includes`) | true | true | Map, Set, `Array.prototype.includes` |

> **Cách đọc bảng này:** bảng này gọn hơn — so sánh từng cặp cột NaN / ±0 để thấy 4 thuật toán "lệch nhau" đúng ở 2 ô này mà thôi.

> **Tóm gọn 1 câu:** Toàn bộ rối rắm của so sánh bằng trong JS quy về 2 ô nhỏ: NaN có tự bằng không, và -0 có khác +0 không — mỗi thuật toán một cách trả lời.

## 📊 Best Practices

Mục này là "quy tắc sống" — 7 thói quen giúp bạn chọn đúng phép so sánh ngay từ đầu.

1. **Default:** dùng `===` cho 99% trường hợp
2. **Map/Set keys:** `Object.is` hoặc mặc định (Map/Set tự dùng SameValue)
3. **React hooks:** `Object.is` đã được React dùng nội bộ
4. **Financial code:** `Object.is` cho precise zero handling
5. **Structural comparison:** dùng thư viện (lodash, deep-equal)
6. **Kiểm tra NaN:** ưu tiên `Number.isNaN()` — đọc rõ ý đồ hơn `Object.is(x, NaN)`
7. **Đừng dùng Object.is thay `===` "cho chắc"**: chậm hơn và ngữ cảnh ±0 hiếm khi quan trọng

## 🔗 Liên kết chéo

Mục này là "bản chỉ đường" sang các bài liên quan về so sánh và collections.

- Xem thêm: `04_equality-comparisons/01_loose-strict` (== vs ===)
- Xem thêm: `04_equality-comparisons/03_samevaluezero` (SameValueZero)
- Xem thêm: `03_data-structures/02_keyed-collections` (Map/Set internals)
- Tài liệu: [MDN — Object.is](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/is)
