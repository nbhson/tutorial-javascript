# Equality Comparisons — So Sánh Bằng Nhau

> **roadmap.sh:** `==` vs `===`, `Object.is`, SameValue, SameValueZero

## 🔑 Khái niệm cốt lõi

Mục này là "bản đồ tổng thể" của cả nhóm: JS có 3 cơ chế so sánh bằng, mỗi cái một tính cách. Đọc để định vị ba "nhân vật" trước khi đi sâu từng bài.

JavaScript có **3 cơ chế so sánh bằng** khác nhau, mỗi cái phù hợp cho ngữ cảnh riêng:

| Operator | Tên kỹ thuật | Hành vi |
|---|---|---|
| `==` | Abstract Comparison (Loose) | Ép kiểu (coercion) trước khi so sánh |
| `===` | Strict Equality | So sánh kiểu + giá trị, không ép kiểu |
| `Object.is(a, b)` | SameValue | Giống `===` nhưng xử lý đúng `NaN` và `-0` |

> **Cách đọc bảng này:** đây là "hồ sơ 3 nhân vật" — cột **Tên kỹ thuật** là tên trong sổ spec, cột **Hành vi** là tính cách. Đọc xong sẽ hiểu vì sao cùng so sánh mà mỗi em ra một kết quả.

**ES2016 (ES7)** thêm `Object.is()` để giải quyết 2 lỗi thiết kế của `===`:
1. `NaN === NaN` trả về `false` (mặc dù cùng giá trị)
2. `-0 === +0` trả về `true` (mặc dù khác dấu)

`Object.is(NaN, NaN)` → `true`, `Object.is(-0, +0)` → `false`.

> **Tóm gọn 1 câu:** Ba phép so sánh, ba mức "dễ dãi": `==` phiên dịch cho khớp, `===` soi kiểu, `Object.is` soi cả những trường hợp đặc biệt nhất.

## 📐 Bảng ép kiểu của `==` (Abstract Equality)

Mục này phơi bày "bản đồ cú lừa" của `==` — từng cặp kiểu gặp nhau sẽ bị ép theo hướng nào. Đọc để hết ngỡ ngàng khi `==` ra kết quả trái trực giác.

| Trường hợp | Kết quả |
|---|---|
| `null == undefined` | `true` |
| `null == null` | `true` |
| `undefined == undefined` | `true` |
| `NaN == anything` | `false` (kể cả chính nó) |
| `string == number` | Convert string sang number |
| `boolean == anything` | Convert boolean sang number (true→1, false→0) |
| `string == object` | Convert object thành primitive, rồi so sánh |
| `number == object` | Convert object thành primitive, rồi so sánh |

> **Cách đọc bảng này:** mỗi dòng là một "cuộc gặp" giữa hai kiểu — cột **Kết quả** cho biết `==` xử lý cuộc gặp đó ra sao. Ba dòng đầu là "ngoại lệ được ưu ái" (null/undefined coi như một cặp đôi cố định), các dòng sau là "luật phiên dịch" bắt buộc.

**Primitive conversion rule:** object → `valueOf()` → `toString()` → so sánh kết quả.

## ✅ Điểm mạnh

Mục này ghi nhận "sở trường" của từng phép so sánh — kể cả `==` cũng có chỗ đáng giá, đừng tuyệt đối hóa.

| Ưu điểm | Lý do |
|---|---|
| `===` tránh bug coercion | Không surprises từ `"" == false` → `true` |
| `Object.is` chính xác tuyệt đối | Xử lý đúng NaN, -0, +0 |
| `==` hữu ích cho null check | `x == null` kiểm tra cả null lẫn undefined |
| SameValueZero dùng trong Map/Set | `[NaN]` tồn tại trong Set, indexOf tìm NaN |

## ⚠️ Bẫy thường gặp

Mục này là "bộ sưu tập cú lừa kinh điển" — 5 kết quả so sánh khiến người mới giật mình, kèm code giải thích từng bước.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **`"" == false` là `true`** | Chuỗi rỗng ép về `0`, `false` ép về `0` → bằng nhau | Dùng `===` — `"" === false` là `false` |
| 2 | **`[] == ![]` là `true`** | `![]` = `false` → `0`; `[]` ép về `""` → `0` | Luôn dùng `===` để tránh coercion |
| 3 | **`NaN` không bằng chính nó** | `NaN === NaN` → `false` (duy nhất trong JS) | Dùng `Number.isNaN(x)` hoặc `Object.is(x, NaN)` |
| 4 | **`-0` và `+0`** | `-0 === 0` là `true` nhưng khác biệt trong `Object.is` | Dùng `Object.is(-0, 0)` khi cần phân biệt |
| 5 | **Object reference luôn khác** | `{} === {}` → `false` dù nội dung giống nhau | So sánh nội dung bằng `JSON.stringify` hoặc deep equal |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/01-bay-1-false-la-true.js) · [Bẫy 2](examples/02-bay-2-la-true.js) · [Bẫy 3](examples/03-bay-3-nan-khong-bang-chinh-no.js) · [Bẫy 4](examples/04-bay-4-0-va-0.js) · [Bẫy 5](examples/05-bay-5-object-reference-luon-khac.js)

> **Tóm gọn 1 câu:** 5 bẫy này đều chung gốc: ép kiểu ngầm và so sánh theo reference — dùng `===` là hóa giải gần hết.

## 💡 Khi nào dùng

Mục này là "bảng chỉ dẫn dược lý" — tình huống của bạn ở cột trái, phép so sánh nên dùng ở cột giữa.

| Tình huống | Toán tử | Lý do |
|---|---|---|
| So sánh giá trị thuần túy | `===` | Tránh coercion bất ngờ |
| Kiểm tra null/undefined | `== null` | Đúng cho cả null VÀ undefined |
| Key trong Map/Set | `Object.is` | NaN là key hợp lệ |
| Array.indexOf | internal SameValueZero | Tìm NaN trong mảng |
| Config/default values | `??` thay `||` | Giữ nguyên 0, "", false |

> **Cách đọc bảng này:** cột **Toán tử** là "toa thuốc" cho từng tình huống — chú ý dòng cuối: đôi khi giải pháp không phải phép so sánh mà là toán tử `??` hợp lý hơn.

## 🎯 Ví dụ minh họa

Mục này là "phòng tập" — 4 ví dụ đi từ null-check quen thuộc tới việc phân biệt -0/+0, mỗi ví dụ một file code chạy thử ngay.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Null check thông dụng | `== null` bắt cả null lẫn undefined | [📄 `06-1-...dung.js`](examples/06-1-null-check-thong-dung.js) |
| 2 | So sánh Object chính xác | Phân biệt reference vs nội dung | [📄 `07-2-...xac.js`](examples/07-2-so-sanh-object-chinh-xac.js) |
| 3 | SameValueZero trong Array | `indexOf` tìm được `NaN` | [📄 `08-3-...array.js`](examples/08-3-samevaluezero-trong-array.js) |
| 4 | Phân biệt -0 và +0 | `Object.is` nhận ra dấu 0 | [📄 `09-4-...0.js`](examples/09-4-phan-biet-0-va-0.js) |

## 🔬 So sánh

Mục này là "bảng thành tích" tổng hợp cả 3 phép so sánh qua 5 tiêu chí — nhìn một phát nắm toàn bộ khác biệt.

| Tiêu chí | `==` | `===` | `Object.is` |
|---|---|---|---|
| Ép kiểu | Có | Không | Không |
| NaN === NaN | false | false | **true** |
| -0 === +0 | true | true | **false** |
| undefined == null | **true** | false | false |
| performance | Nhanh nhất | Nhanh | Chậm hơn ~2x |

> **Cách đọc bảng này:** mỗi hàng là một "môn thi", ô **in đậm** là điểm khác biệt nổi bật của cột đó. Hai hàng NaN và ±0 chính là "linh hồn" của cả bài — nhớ 2 hàng này là nhớ được khi nào cần `Object.is`.

## 📊 Performance

Mục này trả lời câu hỏi "có nên chọn phép so sánh vì tốc độ?" — câu trả lời ngắn gọn là không.

- `===` nhanh hơn `Object.is` ~2 lần (không có overhead function call)
- `==` nhanh nhất nhưng không đáng kể so với logic business
- **Không optimize premature** — chọn đúng operator quan trọng hơn speed

## 🔗 Liên kết chéo

Mục này là "bản chỉ đường" sang các bài liên quan — từ scope, kiểu dữ liệu cho tới Map/Set và optional chaining.

- Xem thêm: `01_variables/03_scopes` (typeof trong scope)
- Xem thêm: `02_data-types/01_primitive-types` (kiểu dữ liệu so sánh)
- Xem thêm: `03_data-structures/02_keyed-collections` (Map/Set dùng SameValueZero)
- Xem thêm: `20_modern-javascript/03_optional-chaining-nullish/02_nullish-coalescing` (?? vs ||)
