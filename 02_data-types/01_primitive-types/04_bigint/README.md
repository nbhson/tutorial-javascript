# BigInt — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu BigInt — "người khổng lồ" cho những con số vượt quá giới hạn của number. Đọc để hiểu khi nào number hết sức và BigInt vào cuộc.

**BigInt** là kiểu primitive dành cho **số nguyên lớn hơn** `Number.MAX_SAFE_INTEGER` (= `9007199254740991`, tức 2⁵³ − 1). Number thông thường mất độ chính xác khi vượt giới hạn an toàn — giống như cái cân chỉ đo chính xác đến 9 triệu tấn: vượt mốc ấy, kim chỉ "xấp xỉ" chứ không còn từng đơn vị.

> 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

BigInt giải quyết điều này bằng cách biểu diễn số nguyên **không giới hạn độ lớn** — chỉ bị giới hạn bởi bộ nhớ máy.

### Tạo BigInt

Mục con này cho biết cách tạo giá trị BigInt — từ hậu tố `n` đến hàm chuyển đổi.

> 📄 **Code ví dụ:** [`examples/02-tao-bigint.js`](examples/02-tao-bigint.js)

### Toán tử với BigInt

Mục con này cho biết BigInt dùng toán tử thế nào — nhớ quy tắc vàng: không trộn BigInt với Number.

> 📄 **Code ví dụ:** [`examples/03-toan-tu-voi-bigint.js`](examples/03-toan-tu-voi-bigint.js)

> **Tóm gọn 1 câu:** BigInt là "số nguyên không trần" — chính xác tuyệt đối bất kể độ lớn, viết kèm hậu tố `n`, và tuyệt đối không trộn với Number trong cùng một phép tính.

## ✅ Điểm mạnh — Tại sao nên dùng bigint

Mục này nêu lợi thế của BigInt — đọc để biết khi nào nó là lựa chọn bắt buộc.

| # | Điểm mạnh | Lý do |
|---|-----------|-------|
| 1 | **Số nguyên chính xác tuyệt đối** | Không giới hạn 2⁵³ — phù hợp ID, hash, crypto |
| 2 | **Đọc rất rõ nhờ hậu tố `n`** | `9007199254740993n` — phân biệt ngay với number |
| 3 | **Phù hợp ID, timestamp nano, tiền tệ** | Sai số precision là "tử hình" trong financial/crypto |
| 4 | **`BigInt()` chuyển đổi an toàn** | `BigInt("9007199254740993")` — string → bigint không mất độ chính xác |
| 5 | **Dùng chung với hash/crypto APIs** | Web Crypto API trả BigInt, match native |

> **Cách đọc bảng này:** mỗi dòng là một lợi thế; dòng 1 là "lý do tồn tại" của BigInt — cột "Lý do" cho biết từng lợi thế áp dụng vào lĩnh vực nào.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là bản đồ mìn của BigInt — bẫy 1 (trộn BigInt với Number) là lỗi gặp ngay trong phép tính đầu tiên nếu không biết quy tắc.

| # | Bẫy | Ví dụ | Cách tránh |
|---|-----|-------|-----------|
| 1 | **KHÔNG trộn BigInt với Number** | `1n + 1` → `TypeError: Cannot mix BigInt and other types` | Chuyển cùng kiểu trước khi toán tử: `Number(1n) + 1` hoặc `1n + BigInt(1)` |
| 2 | **`1n == 1` true, `1n === 1` false** | Loose equality ép kiểu, strict thì không | Dùng `Object.is(1n, BigInt(1))` hoặc chuyển cùng kiểu |
| 3 | **Không dùng được `Math.*`** | `Math.max(1n, 2n)` → TypeError | Dùng `reduce` với manual compare, hoặc ` > ` operator |
| 4 | **`JSON.stringify(BigInt(1))` lỗi** | `TypeError: Do not know how to serialize a BigInt` | Chuyển về string trước: `JSON.stringify({ id: big.toString() })` |
| 5 | **Phép chia lấy phần nguyên** | `5n / 2n` → `2n` (không phải 2.5) | Hiểu rõ bigint division behavior — không có float |
| 6 | **Không so sánh được với `<`/`>` mixed type** | `1n < 2` → TypeError | Chuyển cùng kiểu trước khi so sánh |
| 7 | **`typeof 1n === "bigint"`** | Khác `typeof 1 === "number"` | Dùng `typeof` để phân biệt |

> **Cách đọc bảng này:** bảng có 4 cột — "Bẫy" nêu vấn đề, "Ví dụ" là hiện trường, "Cách tránh" là đơn thuốc; bẫy 1–2 và 6 đều chung một bài học: luôn cùng kiểu trước khi tính hay so sánh.

> **Tóm gọn 1 câu:** BigInt chỉ chơi cùng "hội bigint" — trộn với number là TypeError ngay, JSON cũng chối từ, nên luôn chuyển về string trước khi serialize.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này gom các tình huống BigInt là "bắt buộc" — đọc để nhận ra khi nào number không còn đủ sức.

1. **ID từ database vượt `Number.MAX_SAFE_INTEGER`** — MongoDB ObjectId, Facebook userID, Google API IDs.
2. **Timestamp ở granularity nano/micro giây** — hệ thống distributed cần unique ID chính xác.
3. **Tính toán mật mã (hash, số nguyên lớn)** — RSA, ECC, blockchain — BigInt là bắt buộc.
4. **Mô phỏng tiền tệ giá trị lớn** — khi số vượt quá độ chính xác của float, dùng bigint + fix decimal places.
5. **Scientific computing với số nguyên lớn** — factorial, combination, permutation calculations.
6. **Crypto key generation** — Web Crypto API trả BigInt cho modular exponentiation.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là phòng tập 6 ví dụ: từ giới hạn của Number đến sinh số ngẫu nhiên lớn — làm tuần tự để thấy BigInt "tỏa sáng" ở đâu.

### Ví dụ 1: Giới hạn an toàn của Number vs BigInt

> 📄 **Code ví dụ:** [`examples/04-vi-du-1-gioi-han-an-toan-cua.js`](examples/04-vi-du-1-gioi-han-an-toan-cua.js)

### Ví dụ 2: Toán tử BigInt — quy tắc quan trọng

> 📄 **Code ví dụ:** [`examples/05-vi-du-2-toan-tu-bigint-quy-tac.js`](examples/05-vi-du-2-toan-tu-bigint-quy-tac.js)

### Ví dụ 3: So sánh `==` vs `===` với BigInt

> 📄 **Code ví dụ:** [`examples/06-vi-du-3-so-sanh-vs-voi-bigint.js`](examples/06-vi-du-3-so-sanh-vs-voi-bigint.js)

### Ví dụ 4: BigInt với JSON — bẫy serialize

> 📄 **Code ví dụ:** [`examples/07-vi-du-4-bigint-voi-json-bay-serialize.js`](examples/07-vi-du-4-bigint-voi-json-bay-serialize.js)

### Ví dụ 5: Tính giai thừa lớn — nơi BigInt tỏa sáng

> 📄 **Code ví dụ:** [`examples/08-vi-du-5-tinh-giai-thua-lon-noi.js`](examples/08-vi-du-5-tinh-giai-thua-lon-noi.js)

### Ví dụ 6: Ứng dụng thực tế — sinh số ngẫu nhiên lớn

> 📄 **Code ví dụ:** [`examples/09-vi-du-6-ung-dung-thuc-te-sinh.js`](examples/09-vi-du-6-ung-dung-thuc-te-sinh.js)

## 🔬 So sánh với alternatives

Mục này đặt BigInt cạnh các phương án xử lý số lớn — đọc để chọn đúng công cụ cho từng bài toán.

| Phương án | Ưu điểm | Nhược điểm | Phù hợp khi |
|-----------|---------|------------|-------------|
| **BigInt (native)** | Built-in, chính xác tuyệt đối cho integer | Không hoạt động với Math.*, không JSON serialize được | ID lớn, crypto, scientific integer math |
| **Number (IEEE-754)** | Fast, mọi operator support | Precision loss > 2⁵³ | Daily calculations, non-integer math |
| **decimal.js** | Arbitrary precision decimal (không chỉ integer) | Extra dependency | Financial calculations với decimal places |
| **bigint + string** | Serialize được qua JSON | Phải convert roundtrip | Storage/transmission |
| **Immutable.js BigNumber** | Rich API, immutable | Heavy dependency | Redux/complex state với large numbers |

> **Cách đọc bảng này:** cột "Phù hợp khi" bên phải là "lời khuyên tóm tắt" — đọc nó trước; quy tắc nhanh: số nguyên lớn → BigInt, số thập phân chính xác → decimal.js, còn lại → Number.

## 📊 Performance & Best Practices

Mục này gom thói quen tốt khi dùng BigInt — nhớ rằng nó chậm hơn number, dùng đúng lúc mới xứng đáng.

- **Chỉ dùng BigInt khi thực sự cần** — number fast hơn bigint (~2-3x) vì CPU native support.
- **Không trộn bigint và number** — luôn convert cùng kiểu trước khi toán tử.
- **Dùng `.toString()` trước `JSON.stringify`** — bigint không serialize được trực tiếp.
- **Dùng `BigInt()` constructor thay `new BigInt()`** — `new BigInt()` throw TypeError.
- **Phép chia bigint lấy phần nguyên** — `5n / 2n === 2n`, không phải `2.5n`.
- **Dùng `crypto.getRandomValues`** thay `Math.random` cho cryptographic BigInt random.
- **Factorial/big number calculators** — BigInt cho phép tính chính xác mà number không làm được.

> **Tóm gọn 1 câu:** Dùng BigInt chỉ khi số vượt 2⁵³, luôn cùng kiểu trước khi tính, và `.toString()` trước khi JSON — ba quy tắc giúp "người khổng lồ" làm việc an toàn.

## 🔗 Liên kết chéo

Mục này chỉ đường sang các bài liên quan — đọc khi muốn đào sâu chuyển đổi, so sánh, hay toán tử.

- Xem thêm: `02_data-types/01_primitive-types/` — overview primitive types
- Xem thêm: `02_data-types/01_primitive-types/02_number/` — number giới hạn và NaN
- Xem thêm: `02_data-types/03_type-casting-and-coercion/02_explicit/` — BigInt() explicit conversion
- Xem thêm: `04_equality-comparisons/` — `==` vs `===` với bigint
- Xem thêm: `08_expressions-and-operators/03_bigint-operators/` — bigint operators chi tiết
- Tài liệu: [MDN — BigInt](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt)
