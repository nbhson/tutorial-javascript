# SameValueZero — Algorithm Cho Map/Set

## 🔑 Khái niệm cốt lõi

Mục này nói về SameValueZero — thuật toán "người hầu vô hình" đứng sau Map, Set và indexOf. Bạn không gọi nó trực tiếp, nhưng biết nó hoạt động thế nào thì sẽ hết bất ngờ với hành vi của Map/Set.

**SameValueZero** là thuật toán so sánh được JavaScript engine dùng nội bộ cho:
- `Map.prototype.set/get/delete`
- `Set.prototype.add.has.delete`
- `Array.prototype.indexOf`
- `Array.prototype.lastIndexOf`

Khác với SameValue (`Object.is`): **SameValueZero coi `-0 === +0` là `true`** (trỞ lại như `===`).

Ví von: nếu `===` và `Object.is` là hai "chuyển phát khác chuẩn gói hàng", thì SameValueZero là chuẩn gói mà kho (Map/Set) mặc định dùng — nhận cả "khách ma" NaN như một người, nhưng coi 0 âm dương là cùng một kiện hàng.

### Thuật toán SameValueZero (ECMA-262 §7.2.14)

Mục này là "sổ tay nội quy" của thuật toán — chú ý dòng có đánh dấu ←, đó chính là chỗ nó khác SameValue.

```
1. Nếu x cùng kiểu (Type) và y cùng kiểu (Type):
   a. Number:
      - x là NaN và y là NaN → true
      - x là +0 và y là -0, HOẶC x là -0 và y là +0 → true  ← KHÁC SameValue
      - x === y → true
      - otherwise → false
   b. Khác Number → same as SameValue
2. Nếu khác kiểu (type) → false
```

> **Tóm gọn 1 câu:** SameValueZero = "Object.is nhưng coi -0 và +0 là một" — và đây là quy tắc mặc định mà Map/Set/indexOf âm thầm áp dụng.

## 📐 So sánh 3 thuật toán

Mục này xếp cả ba thuật toán lên bàn cân — chỉ 2 hàng đầu tiên là chỗ chúng chia đường, còn lại ai cũng đồng ý với nhau.

| Trường hợp | SameValue (`===`) | SameValueZero | Object.is |
|---|---|---|---|
| `NaN` vs `NaN` | false | **true** | true |
| `-0` vs `+0` | **true** | **true** | false |
| `5` vs `5` | true | true | true |
| `"a"` vs `"a"` | true | true | true |
| `{}` vs `{}` | false | false | false |

> **Cách đọc bảng này:** đọc dọc từng cột để thuộc "tính cách" mỗi thuật toán — cột giữa (SameValueZero) là "hòa giải viên": nhận NaN như Object.is, nhưng trả -0/+0 về chung một phe như `===`.

## ✅ Điểm mạnh

Mục này kể "công lao thầm lặng" của SameValueZero — những việc nó làm cho bạn mà bạn không hề gọi tên.

| Ưu điểm | Ứng dụng thực tế |
|---|---|
| `indexOf(NaN)` tìm được NaN | Debug, validation arrays |
| Map/Set handle NaN key | Cache, lookup tables |
| `-0 === +0` trong collection | Tránh duplicate trong Set |
| Internal engine use | Không cần implement manual |

## ⚠️ Bẫy thường gặp

Mục này là "các tình huống bất ngờ" — khi hành vi SameValueZero của Map/Set/indexOf khác với trực giác của bạn.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|---|---|---|
| 1 | indexOf không tìm được NaN ([📄 `01-...nan.js`](examples/01-bay-1-indexof-khong-tim-uoc-nan.js)) | `indexOf` dùng SameValueZero, nên NaN không tìm được | Dùng `findIndex` + `Object.is` thay thế |
| 2 | Map key NaN hoạt động ([📄 `02-...ong.js`](examples/02-bay-2-map-key-nan-hoat-ong.js)) | Map nhận NaN làm key hợp lệ (SameValueZero coi NaN === NaN) | Không cần tránh — thoải mái dùng NaN làm key |
| 3 | Set chứa NaN multiple lần? ([📄 `03-...lan.js`](examples/03-bay-3-set-chua-nan-multiple-lan.js)) | Set chỉ giữ MỘT NaN dù add nhiều lần (SameValueZero dedup) | Hiểu rằng đây là hành vi đúng, không phải bug |
| 4 | -0 và +0 trong Set ([📄 `04-...set.js`](examples/04-bay-4-0-va-0-trong-set.js)) | `-0` và `+0` bị coi là giống nhau, Set hợp nhất lại | Chấp nhận hành vi mặc định của SameValueZero |

> **Tóm gọn 1 câu:** Bẫy xuất phát từ chỗ engine "tự quyết" thuật toán — biết Map/Set/indexOf dùng SameValueZero là đoán được hành vi của chúng.

## 💡 Khi nào dùng

Mục này là "bảng liễu giải" — bạn không gọi SameValueZero trực tiếp, nhưng bảng này chỉ ra công cụ nào đang dùng nó và thay vào đó nên dùng gì.

| Tình huống | Giải pháp |
|---|---|
| Tìm NaN trong array | `findIndex(x => Object.is(x, NaN))` |
| Check existence in Map/Set | `.has(key)` — internal SameValue/SameValueZero |
| Duplicate removal | `new Set(arr)` — tự handle SameValueZero |
| Precise numeric comparison | `Object.is(a, b)` |

## 🎯 Ví dụ minh họa

Mục này là "phòng tập" — 3 ví dụ thực chiến về tìm NaN, Map đa dạng key, và Set dedup, chạy thử ngay được.

| # | Ví dụ | Nội dung | Code |
|---|---|---|---|
| 1 | Tìm NaN trong array (pattern thường gặp) | Pattern tìm NaN trong array bằng `findIndex` + `Object.is` | [📄 `05-...gap.js`](examples/05-tim-nan-trong-array-pattern-thuong-gap.js) |
| 2 | Map với nhiều loại key | Map dùng nhiều loại key khác nhau (kể cả NaN, ±0) | [📄 `06-...key.js`](examples/06-map-voi-nhieu-loai-key.js) |
| 3 | Set deduplication với đối tượng | Set loại trùng lặp với đối tượng theo SameValueZero | [📄 `07-...uong.js`](examples/07-set-deduplication-voi-oi-tuong.js) |

## 🔬 Performance

Mục này đo "tốc độ thi" của các thao tác liên quan tới SameValue/SameValueZero — đọc để biết cái giá của việc so sánh chính xác.

| Operation | Time Complexity | Notes |
|---|---|---|
| Map.set/get | O(1) avg | Hash-based, SameValue comparison |
| Set.add/has | O(1) avg | Hash-based, SameValueZero comparison |
| indexOf | O(n) | Linear scan, SameValueZero |
| findIndex(Object.is) | O(n) | Linear scan, SameValue |

> **Cách đọc bảng này:** cột **Time Complexity** là "giá vé" — O(1) nghĩa là chộp ngay bất kể kho lớn cỡ nào, O(n) nghĩa là phải lục từng món. Chú ý Map/Set được hash-based nên nhanh, còn indexOf/findIndex phải quét tuyến tính.

## 📊 Best Practices

Mục này là "quy tắc sống" — 5 thói quen tốt khi làm việc với so sánh đặc biệt (NaN, ±0) và collections.

1. **Array search:** dùng `findIndex` + `Object.is` thay `indexOf` cho NaN
2. **Map keys:** thoải mái dùng NaN, -0, +0 — engine handle đúng
3. **Set dedup:** `-0` và `+0` tự hợp nhất (SameValueZero)
4. **Object comparison:** `===` chỉ so sánh reference, cần deep equal library
5. **Hot path:** dùng `===` thay `Object.is` khi không cần NaN/±0 precision

## 🔗 Liên kết chéo

Mục này là "bản chỉ đường" sang hai bài còn lại của bộ ba so sánh.

- Xem thêm: `04_equality-comparisons/01_loose-strict` (== vs ===)
- Xem thêm: `04_equality-comparisons/02_object-is` (SameValue)
- Xem thêm: `03_data-structures/02_keyed-collections` (Map/Set internals)
