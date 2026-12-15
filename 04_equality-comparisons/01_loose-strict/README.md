# Loose vs Strict Equality (`==` vs `===`)

## 🔑 Khái niệm cốt lõi

Mục này nói về hai phép so sánh `==` và `===` — "cặp song sinh" mà tính cách khác nhau một trời một vực. Đọc để hiểu vì sao thế giới JS khuyên bạn mặc định dùng `===`.

**Loose equality (`==`)** thực hiện **abstract comparison** — JavaScript tự động ép kiểu (coercion) hai vế về cùng kiểu trước khi so sánh giá trị. Hãy hình dung: `==` như phiên dịch viên nhiệt tình — thấy hai người nói "khác tiếng" là tự động dịch cho khớp, đôi khi dịch sai ý.

**Strict equality (`===`)** so sánh **cả kiểu lẫn giá trị** — không ép kiểu, hai vế phải cùng type mới có thể bằng nhau. Giống như người soi hộ chiếu: khác quốc tịch là dừng lại ngay, không phiên dịch gì cả.

### Thuật toán Abstract Equality (ECMA-262 §11.9.3)

Mục này phơi bày "sổ tay nội quy" mà `==` phải tuân theo — nhìn qua là hiểu vì sao `==` đầy bất ngờ khó lường.

```
1. Nếu khác kiểu (type) → false (trừ null/undefined)
2. Nếu cùng Type Number:
   - NaN → false
   - SameValue → true
   - Một trong hai là 0 → true
3. Nếu cùng Type String → so sánh sequence ký tự
4. Nếu cùng Type Boolean → convert sang Number (true→1, false→0)
5. Nếu one là Number, one là String → convert String sang Number
6. Nếu one là Number, one là Boolean → convert Boolean sang Number
7. Nếu one là String, one là Number, one là Boolean → tất cả convert sang Number
8. Nếu one là Primitive, one là Object → convert Object sang Primitive, rồi so sánh lại
9. Nếu cả hai là Object → so sánh REFERENCE (cùng object in memory)
```

> **Tóm gọn 1 câu:** `==` phiên dịch cho khớp bằng mọi giá, `===` soi hộ chiếu từng kiểu — muốn code đoán được thì mặc định dùng `===`.

## 📐 Quy tắc ép kiểu quan trọng

Mục này dissect 3 "tuyến đường" ép kiểu hay gặp nhất của `==` — hiểu được ba cái này là hiểu được 80% cú lừa của loose equality.

### Boolean → Number
> 📄 **Code ví dụ:** [`examples/01-boolean-number.js`](examples/01-boolean-number.js)

### String → Number
> 📄 **Code ví dụ:** [`examples/02-string-number.js`](examples/02-string-number.js)

### Object → Primitive
> 📄 **Code ví dụ:** [`examples/03-object-primitive.js`](examples/03-object-primitive.js)

## ✅ Điểm mạnh

Mục này công bằng ghi nhận vài chỗ `==` vẫn có ích — dù 95% thời gian `===` vẫn là lựa chọn đúng đắn.

| `==` | `===` |
|---|---|
| Ngắn gọn null-check: `x == null` | An toàn, không surprises |
| `"" == false` đôi khi tiện | Predictable behavior |
| Tương thích code cũ | Best practice hiện đại |

## ⚠️ Bẫy thường gặp

Mục này là "bộ sưu tập cú lừa" của `==` — 5 bẫy kinh điển khiến kết quả so sánh trái ngược trực giác, kèm code chạy thử ngay được.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|---|---|---|
| 1 | Empty string vs false ([📄 `04-...alse.js`](examples/04-bay-1-empty-string-vs-false.js)) | `"" == false` trả về `true` vì `""` ép về `0`, `false` ép về `0` | Dùng `===`, hoặc kiểm tra rõ ràng `x === ""` |
| 2 | Số vs chuỗi số ([📄 `05-...i-so.js`](examples/05-bay-2-so-vs-chuoi-so.js)) | `"1" == 1` trả về `true` vì chuỗi được ép sang số | Dùng `===` để so sánh cả kiểu lẫn giá trị |
| 3 | Null vs Undefined ([📄 `06-...ined.js`](examples/06-bay-3-null-vs-undefined.js)) | `null == undefined` trả về `true` — quy ước ngoại lệ duy nhất của `==` | Nếu cần phân biệt, dùng `=== null` / `=== undefined` riêng |
| 4 | Array rỗng ([📄 `07-...rong.js`](examples/07-bay-4-array-rong.js)) | `[] == false` và `[] == 0` đều trả về `true` vì `[]` ép về `""` rồi về `0` | Dùng `===`, hoặc kiểm tra `arr.length === 0` |
| 5 | Space trong string số ([📄 `08-...g-so.js`](examples/08-bay-5-space-trong-string-so.js)) | `" 1 " == 1` trả về `true` vì ép kiểu tự trim khoảng trắng | Dùng `===`, hoặc `trim()` rõ ràng trước khi so sánh |

> **Tóm gọn 1 câu:** Mỗi bẫy đều xuất phát từ ép kiểu ngầm — `==` tự đổi tiền hộ cho bạn, và tỉ giá thì không phải lúc nào cũng đúng.

## 💡 Khi nào dùng

Mục này là "bảng chỉ dẫn dược lý" — tình huống nào dùng `==`, tình huống nào dùng `===`, đọc một phát khỏi lăn tăn.

| Tình huống | Dùng | Ví dụ |
|---|---|---|
| Kiểm tra null/undefined | `== null` | `if (user == null) return;` |
| So sánh giá trị thuần túy | `===` | `if (status === "done")` |
| Config validation | `===` | `if (mode === 0)` |
| Falsy check tổng quát | `!x` hoặc `== null` | tùy ngữ cảnh |

> **Cách đọc bảng này:** cột **Dùng** là toa thuốc, cột **Ví dụ** là mẫu kê đơn — tìm đúng hàng "bệnh" của bạn là lấy được phép so sánh phù hợp. Dòng duy nhất công nhận `==` là null-check, vì `== null` gộp được cả hai dạng "rỗng".

## 🎯 Ví dụ minh họa

Mục này là "phòng tập" với 3 pattern thực chiến — null-check, type-safe comparison, và phân biệt falsy với nullish.

| # | Ví dụ | Nội dung | Code |
|---|---|---|---|
| 1 | Null/undefined check | Dùng `x == null` để bắt cả `null` lẫn `undefined` trong một điều kiện | [📄 `09-...heck.js`](examples/09-pattern-null-undefined-check.js) |
| 2 | Type-safe comparison | Chuẩn hóa kiểu trước rồi so sánh bằng `===` để tránh ép kiểu ngầm | [📄 `10-...rison.js`](examples/10-pattern-type-safe-comparison.js) |
| 3 | Falsy vs nullish | Phân biệt falsy (`0`, `""`, `NaN`) với nullish (`null`/`undefined`) bằng `??` | [📄 `11-...lish.js`](examples/11-pattern-falsy-vs-nullish.js) |

## 🔬 So sánh performance

Mục này trả lời câu hỏi hay bị lẫn: "chọn `===` có phải vì nó nhanh hơn?" — Spoiler: không hẳn.

| Test | `==` | `===` | Gap |
|---|---|---|---|
| number vs number | ~0.02µs | ~0.01µs | === 2x nhanh hơn |
| string vs string | ~0.05µs | ~0.03µs | === nhanh hơn |
| object vs object | ~0.01µs | ~0.01µs | ngang nhau |
| mixed types | ~0.1µs | ~0.01µs | === nhanh hơn 10x |

> **Cách đọc bảng này:** cột **Gap** là kết quả "cuộc đua", nhưng đừng vội mua — đơn vị là microgiây, khác biệt chưa đủ chạm tới cảm nhận của người dùng. Đọc để biết `===` không hề chậm hơn, thế là đủ.

**Kết luận:** Difference không đáng kể trong thực tế. Chọn `===` vì **correctness > micro-optimization**.

> **Tóm gọn 1 câu:** Chọn `===` vì nó đoán được, không phải vì nó nhanh — tính đúng đắn luôn đánh bại optimize từng microgiây.

## 🔗 Liên kết chéo

Mục này là "bản chỉ đường" sang các thuật toán so sánh còn lại của bộ ba.

- Xem thêm: `04_equality-comparisons/02_object-is` (SameValue)
- Xem thêm: `04_equality-comparisons/03_samevaluezero` (SameValueZero)
- Xem thêm: `02_data-types/03_type-casting` (Explicit/Implicit casting)
