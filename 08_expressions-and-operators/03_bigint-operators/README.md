# Toán tử BigInt — Thực hành chi tiết — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này nói về BigInt — "con số không sợ tràn" của JavaScript khi số nguyên vượt xa giới hạn an toàn của Number. Đọc để hiểu BigInt là gì, viết thế nào, và khác biệt quan trọng nhất so với Number.

**BigInt** là kiểu số nguyên chính xác tuyệt đối trong JavaScript, khắc phục giới hạn của `Number` khi làm việc với các số nguyên rất lớn. Giới hạn an toàn của Number là `Number.MAX_SAFE_INTEGER = 2^53 - 1 = 9007199254740991` — mọi số nguyên lớn hơn con số này có thể bị **mất precision** (mất chữ số cuối).

Ví von: Number là chiếc xô có vạch chia tối đa 2^53 — đổ đầy hơn nữa thì nước tràn ra mất; BigInt là thùng phuy không đáy — chứa được số nguyên dài bao nhiêu cũng không rớt giọt nào.

Viết BigInt bằng cách **thêm hậu tố `n`**: `10n`, `9007199254740991n`, `BigInt("9007199254740993")`.

BigInt dùng các toán tử **giống hệt** Number: `+ - * / % **`. Tuy nhiên có một khác biệt quan trọng: **`10n / 3n` → `3n`** — phép chia BigInt **luôn trả về số nguyên** (phần thập phân bị cắt), không phải `3.333...`.

**Khi nào cần BigInt?**
- Xử lý ID lớn từ API/CSDL (Google Firebase IDs, Instagram IDs, blockchain addresses).
- Tính toán tài chính với số tiền lớn vượt `MAX_SAFE_INTEGER`.
- Mật mã học, hash, cryptographic operations.
- Bất kỳ tình huống nào yêu cầu **chính xác tuyệt đối** với số nguyên > 2^53.

File `app.js` trong thư mục demo các phép toán cơ bản với BigInt.

> **Tóm gọn 1 câu:** BigInt là "số nguyên không đáy" — thêm chữ `n` vào cuối là có chính xác tuyệt đối, đổi lại phép chia chỉ giữ phần nguyên và không trộn được với Number.

## 📐 Cấu trúc / Cú pháp

Mục này đi qua 4 thao tác nền: khai báo, phép toán, so sánh và chuyển đổi — mỗi thao tác một file code chạy thử được.

### Khai báo BigInt
> 📄 **Code ví dụ:** [`examples/01-khai-bao-bigint.js`](examples/01-khai-bao-bigint.js)

### Phép toán với BigInt
> 📄 **Code ví dụ:** [`examples/02-phep-toan-voi-bigint.js`](examples/02-phep-toan-voi-bigint.js)

### So sánh
> 📄 **Code ví dụ:** [`examples/03-so-sanh.js`](examples/03-so-sanh.js)

### Chuyển đổi
> 📄 **Code ví dụ:** [`examples/04-chuyen-oi.js`](examples/04-chuyen-oi.js)

> **Tóm gọn 1 câu:** Bốn kỹ năng gốc của BigInt: khai báo bằng hậu tố `n`, tính toán như Number, so sánh (lỏng được, nghiêm ngặt giữ kiểu), và chuyển đổi bằng `Number()`/`BigInt()`.

## ✅ Điểm mạnh

Mục này kể 10 "sở trường" của BigInt — từ precision tuyệt đối cho tới native ES2020 không cần thư viện.

1. **Chính xác tuyệt đối** với số nguyên cực lớn — không sợ mất chữ số cuối như Number.
   > 📄 **Code ví dụ:** [`examples/05-iem-manh.js`](examples/05-iem-manh.js)

2. **Dùng chung cú pháp toán tử với Number** → học nhanh, code tương tự.
3. **Tốt cho**: số ID ngân hàng, số serial, hash, tiền tệ kỹ thuật số, mật mã.
4. **Kết hợp được với hàm `BigInt(value)`** để chuyển đổi từ chuỗi/số.
5. **Không bao giờ trả về số thập phân trong phép `/`** — tránh sai số lẻ, phù hợp cho tính toán nguyên.
6. **An toàn hơn khi so sánh các số cực lớn** trong dữ liệu API.
7. **Hỗ trợ template literal** — `` `ID: ${bigId}` `` hoạt động bình thường.
8. **Native trong JavaScript** — không cần thư viện bên ngoài, supported từ ES2020.
9. **Works với arrays, objects, JSON (với custom replacer)** — linh hoạt trong data structures.
10. **Precision guarantee** — quan trọng cho financial applications, blockchain, cryptography.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "ghi chú từ hiện trường tai nạn" — 8 bẫy với BigInt: trộn với Number là TypeError, JSON không serialize, Math.* không hỗ trợ...

1. **Không trộn lẫn BigInt với Number** trong cùng phép toán: `10n + 1` → `TypeError`. Phải chuyển đổi qua lại bằng `Number(n)` / `BigInt(x)`.
   > 📄 **Code ví dụ:** [`examples/06-bay-thuong-gap-han-che.js`](examples/06-bay-thuong-gap-han-che.js)

2. **Phép `/` trên BigInt cắt phần thập phân** — cần tự xử lý nếu muốn số thập phân.
   > 📄 **Code ví dụ:** [`examples/07-bay-thuong-gap-han-che.js`](examples/07-bay-thuong-gap-han-che.js)

3. **Một số thư viện/hàm không hỗ trợ BigInt**: `Math.*`, `toFixed()`, `parseFloat()`, `parseInt()`.
   > 📄 **Code ví dụ:** [`examples/08-bay-thuong-gap-han-che.js`](examples/08-bay-thuong-gap-han-che.js)

4. **`JSON.stringify(BigInt)` không hỗ trợ trực tiếp** — phải chuyển thành chuỗi trước.
   > 📄 **Code ví dụ:** [`examples/09-bay-thuong-gap-han-che.js`](examples/09-bay-thuong-gap-han-che.js)

5. **Vẫn có giới hạn bộ nhớ** khi số quá khổng lồ — BigInt lưu trữ động, số càng lớn càng tốn bộ nhớ.
6. **Performance chậm hơn Number** — BigInt operations không được hardware accelerate như Number.
7. **`typeof 10n === "bigint"`** — khác với Number, phải check riêng.
8. **BigInt không có NaN, Infinity, -0** — chỉ có số nguyên.

> **Tóm gọn 1 câu:** Bẫy lớn nhất của BigInt là "cửa khẩu quốc tế": BigInt và Number không tự trộn được — chuyển đổi rõ ràng trước mỗi phép tính là an toàn tuyệt đối.

## 💡 Khi nào dùng

Mục này là "6 tình huống cần con số không đáy" — từ ID lớn của API, tài chính, cho tới mật mã học.

1. **Xử lý ID lớn vượt quá 2^53** từ API/CSDL (Firebase, Instagram, Shopify IDs).
2. **Các phép toán chính xác trong tài chính**, blockchain, tiền tệ kỹ thuật số — không chấp nhận sai số.
3. **Tính toán số học có độ chính xác cao** — hệ số, phép đếm lớn, combinatorics.
4. **Khi so sánh hoặc lưu trữ các con số cực lớn** không muốn mất precision.
5. **Mật mã học** — RSA, elliptic curve đều cần số nguyên siêu lớn.
6. **Checksum, hash computation** — MD5, SHA đều thao tác trên bit của số lớn.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập 10 bài" — từ phép toán cơ bản, vượt giới hạn 2^53, cho tới giai thừa lớn, JSON serializer và demo precision.

### Ví dụ 1: Cơ bản — các phép toán (file `app.js`)
> 📄 **Code ví dụ:** [`examples/10-vi-du-1-co-ban-cac-phep-toan.js`](examples/10-vi-du-1-co-ban-cac-phep-toan.js)

### Ví dụ 2: Số lớn hơn giới hạn an toàn của Number
> 📄 **Code ví dụ:** [`examples/11-vi-du-2-so-lon-hon-gioi-han.js`](examples/11-vi-du-2-so-lon-hon-gioi-han.js)

### Ví dụ 3: So sánh BigInt với Number
> 📄 **Code ví dụ:** [`examples/12-vi-du-3-so-sanh-bigint-voi-number.js`](examples/12-vi-du-3-so-sanh-bigint-voi-number.js)

### Ví dụ 4: Chuyển đổi giữa BigInt và Number
> 📄 **Code ví dụ:** [`examples/13-vi-du-4-chuyen-oi-giua-bigint-va.js`](examples/13-vi-du-4-chuyen-oi-giua-bigint-va.js)

### Ví dụ 5: BigInt trong function — tính giai thừa lớn
> 📄 **Code ví dụ:** [`examples/14-vi-du-5-bigint-trong-function-tinh-giai.js`](examples/14-vi-du-5-bigint-trong-function-tinh-giai.js)

### Ví dụ 6: BigInt array — xử lý danh sách ID lớn
> 📄 **Code ví dụ:** [`examples/15-vi-du-6-bigint-array-xu-ly-danh.js`](examples/15-vi-du-6-bigint-array-xu-ly-danh.js)

### Ví dụ 7: BigInt trong JSON (với custom serializer)
> 📄 **Code ví dụ:** [`examples/16-vi-du-7-bigint-trong-json-voi-custom.js`](examples/16-vi-du-7-bigint-trong-json-voi-custom.js)

### Ví dụ 8: BigInt và toán tử logical
> 📄 **Code ví dụ:** [`examples/17-vi-du-8-bigint-va-toan-tu-logical.js`](examples/17-vi-du-8-bigint-va-toan-tu-logical.js)

### Ví dụ 9: Tính tổng mảng BigInt
> 📄 **Code ví dụ:** [`examples/18-vi-du-9-tinh-tong-mang-bigint.js`](examples/18-vi-du-9-tinh-tong-mang-bigint.js)

### Ví dụ 10: BigInt vs Number precision demonstration
> 📄 **Code ví dụ:** [`examples/19-vi-du-10-bigint-vs-number-precision-demonstration.js`](examples/19-vi-du-10-bigint-vs-number-precision-demonstration.js)

## 🔬 So sánh với alternatives

| Phương án | Ưu điểm | Nhược điểm | Phù hợp khi |
|---|---|---|---|
| **BigInt** | Chính xác tuyệt đối, native JS | Không trộn với Number, chậm hơn | Số > 2^53, finance, crypto |
| **Number** | Nhanh, toán tử đầy đủ, library support | Mất precision > 2^53-1 | Số thông thường, performance-critical |
| **String** | Không mất precision, easy serialize | Khó tính toán, phải parse | ID display, JSON transport |
| **Library (Big.js, bignumber.js)** | Floating point, currency, API rich | Extra dependency, bundle size | Financial apps cần decimal precision |
| **Decimal.js** | Exact decimal representation | Extra dependency | Currency, exact decimal math |

> **Cách đọc bảng này:** mỗi hàng là một ứng viên cho vai trò "số lớn" — cột **Phù hợp khi** là lời khuyên nhanh. Quy tắc chọn: số nguyên > 2^53 → BigInt, cần số thập phân chính xác (tiền tệ) → Decimal.js/Big.js, chỉ hiển thị ID → String là đủ.

## 📊 Performance & Best Practices

Mục này chốt chuyện tốc độ (BigInt chậm hơn Number 10-100x) và quy tắc coding — đặc biệt phần "khi nào KHÔNG dùng BigInt" đáng đọc kỹ.

**Performance**: BigInt **chậm hơn Number** ~10-100x tùy operation — không được hardware accelerate. Tránh dùng trong **vòng lặp tight** hoặc **performance-critical path**.

**Quy tắc coding**:
- **Chỉ dùng BigInt khi cần precision > 2^53** — đừng dùng tràn lan.
- **Luôn cùng kiểu khi tính toán** — convert trước khi mixed operation.
- **Convert to String cho JSON** — `JSON.stringify` không support BigInt native.
- **Dùng `BigInt(string)` thay `BigInt(number)`** — number > MAX_SAFE_INTEGER đã mất precision trước khi convert.
- **Avoid `Math.*` với BigInt** — không supported, dùng custom function.
- **Cache BigInt results** — nếu tính nhiều lần, lưu vào variable thay vì tính lại.

**Khi nào KHÔNG dùng BigInt**:
- Số nằm trong range `[-2^53, 2^53]` → dùng Number.
- Cần floating point precision → dùng Decimal.js / bignumber.js.
- Performance-critical loop → dùng Number + round carefully.
- Display only (ID, reference) → String đủ, không cần tính toán.

## 🔗 Liên kết chéo

Mục này là "bản chỉ đường" sang các nhóm toán tử khác và chủ đề liên quan.

- Tổng quan Operators: `08_expressions-and-operators/README.md` — all operator groups overview.
- Arithmetic operators: `08_expressions-and-operators/01_operators/1_toan-tu-so-hoc.js` — basic arithmetic.
- Bitwise: `08_expressions-and-operators/02_bitwise/app.js` — bitwise không hỗ trợ BigInt.
- Unary: `08_expressions-and-operators/05_unary/app.js` — `typeof 10n` → `"bigint"`.
- Functions: `09_functions/01_parameters-and-arrow/04_recursion/app.js` — đệ quy với BigInt.
- Arrow functions: `09_functions/01_parameters-and-arrow/03_arrow-functions/` — arrow với BigInt return.
