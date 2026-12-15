# Implicit Type Coercion (Ép kiểu ngầm định) — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

**Implicit coercion** xảy ra khi **engine tự ép kiểu** mà bạn không gõ bất kỳ hàm chuyển đổi nào — như nhà hàng tự quyết định món thay bạn: đôi khi hợp khẩu vị, đôi khi ra món bạn không gọi. Nó được kích hoạt trong bốn bối cảnh chính, và mỗi bối cảnh có **luật coercion riêng** — nắm vững luật giúp bạn **đoán chính xác kết quả** của bất kỳ biểu thức JS nào.

### 4 bối cảnh kích hoạt implicit coercion

Mục này là "bản đồ 4 cửa ngõ" mà engine đi qua để tự ép kiểu — học đúng thứ tự từ 1 đến 4.

#### 1. Toán tử cộng `+` — có string → nối, không có → số học

> 📄 **Code ví dụ:** [`examples/01-1-toan-tu-cong-co-string-noi-khong.js`](examples/01-1-toan-tu-cong-co-string-noi-khong.js)

**Quy tắc:** `+` kiểm tra **operand bên trái trước** — nếu trái là string, concatenate; ngược lại, coerce cả hai sang number.

#### 2. Các toán tử số học `-`, `*`, `/`, `%` — LUÔN ép sang number

> 📄 **Code ví dụ:** [`examples/02-2-cac-toan-tu-so-hoc-luon-ep.js`](examples/02-2-cac-toan-tu-so-hoc-luon-ep.js)

#### 3. `==` (loose equality) — ép kiểu trước so sánh

> 📄 **Code ví dụ:** [`examples/03-3-loose-equality-ep-kieu-truoc-so-sanh.js`](examples/03-3-loose-equality-ep-kieu-truoc-so-sanh.js)

> ⚠️ `==` có **12 luật so sánh** trong ECMAScript spec — gần như không thể nhớ hết. Luật đơn giản nhất: **luôn dùng `===`** trừ khi chủ đích dùng `value == null` để bắt cả null và undefined.

#### 4. Ngữ cảnh điều kiện (`if`, `&&`, `||`, `!`) — quy về boolean

Mọi giá trị đều bị ** coerced thành boolean** trong các ngữ cảnh logic:

> 📄 **Code ví dụ:** [`examples/04-4-ngu-canh-ieu-kien-if-quy-ve.js`](examples/04-4-ngu-canh-ieu-kien-if-quy-ve.js)

### Bảng truthy/falsy (thuộc lòng để đọc coercion đúng)

| Nhóm | Giá trị | Ví dụ |
|------|---------|-------|
| **Falsy (đúng 8 giá trị)** | `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN` | `Boolean(false) === false` |
| **Truthy (mọi thứ còn lại)** | mọi số khác 0, mọi string khác rỗng, `[]`, `{}`, `function(){}`, `Symbol()`, `new Date()` | `Boolean([]) === true` |

> **Cách đọc bảng này:** chỉ cần thuộc hàng Falsy (đúng 8 giá trị) — hàng Truthy là "phần còn lại của thế giới", không cần nhớ từng giá trị. Khi nghi ngờ một giá trị là falsy hay truthy, tra lại hàng 1.

> **Mẹo nhớ 8 falsy:** "**F**alse, **Z**ero, **N**aN, **N**ull, **U**ndefined, **E**mpty string" → acronym **"FZNNUE"** → đọc trại trong đầu.

> 📄 **Code ví dụ:** [`examples/05-bang-truthy-falsy-thuoc-long-e-oc-coercion.js`](examples/05-bang-truthy-falsy-thuoc-long-e-oc-coercion.js)

> **Tóm gọn 1 câu:** Implicit coercion là "nhà hàng tự chế biến" — 4 cửa ngõ (`+`, toán tử số học, `==`, điều kiện) là nơi nó vào bếp, và bảng 8 falsy là thực đơn duy nhất cần thuộc.

## 📐 Cấu trúc nhóm

```
02_data-types/03_type-casting-and-coercion/03_implicit/
├── README.md         ← bài này
└── app.js            ← demo implicit coercion
    └── index.html
```

## ✅ Điểm mạnh — Tại sao nên hiểu implicit coercion

Mục này bênh vực coercion một chút: hiểu đúng luật thì nó không xấu — thậm chí giúp code ngắn và đọc được code người khác.

| # | Điểm mạnh | Lý do |
|---|-----------|-------|
| 1 | **Viết ngắn gọn** | `if (username)` thay chuỗi kiểm tra dài lê thê |
| 2 | **Tận dụng truthy/falsy** | Kiểm tra nhanh "có giá trị hay không" — rất phổ biến trong codebase |
| 3 | **Coercion số học tiện** | Xử lý string-form data tiện lợi khi format known |
| 4 | **Đọc code đời thực** | Hiểu được vô số code viết theo pattern truthy/falsy |
| 5 | **Debug nhanh** | Nhận ra tại sao `if (arr)` luôn chạy với mảng rỗng |

> **Cách đọc bảng này:** 5 dòng đều là lợi ích *khi bạn hiểu luật* — nếu chưa thuộc bảng falsy thì quay lại mục trên trước khi đọc.

> **Tóm gọn 1 câu:** Hiểu coercion không phải để dùng tràn lan, mà để viết ngắn có chủ đích và đọc được code của người khác.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "phòng trưng bày tai nạn": 5 biểu thức cho kết quả khiến người mới té ghế — hãy đoán trước khi xem đáp án.

| # | Bẫy | Ví dụ | Cách tránh |
|---|-----|-------|-----------|
| 1 | **Kết quả dễ gây sốc** | `[] + []` → `""`, `{} + []` → `0` — hiểu rõ quy tắc coerce | Kiểm chứng trong console trước khi tin |
| 2 | **`0 == false`, `"" == 0` đều true** | Loophole trong `==` — nhiều người không đoán được | Dùng `===` trừ khi chủ đích |
| 3 | **`NaN` không bằng chính nó** | `NaN == NaN` → false — unique property | Dùng `Number.isNaN()` |
| 4 | **`if ([])` luôn chạy** | Mảng rỗng là truthy — hiểu sai `if (arr)` | Dùng `arr.length > 0` thay |
| 5 | **Coercion trong production gây bug** | "5" + 3 = "53" — unintended concat | Explicit conversion `Number("5") + 3` |

> **Cách đọc bảng này:** bẫy 1 và 4 là "khó tin nhất" — mảng rỗng và object rỗng đều truthy; thử từng ví dụ trong console sẽ nhớ lâu hơn đọc lý thuyết.

> **Tóm gọn 1 câu:** Cái bẫy lớn của implicit coercion là "mọi thứ rỗng không phải đều falsy" — mảng rỗng, object rỗng vẫn là truthy.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này đếm 5 "kèo" mà dùng coercion một cách có chủ đích là đúng đắn — không phải lúc nào implicit cũng xấu.

1. **Điều kiện nhanh theo độ "có dữ liệu"** — `if (data && data.length > 0)`.
2. **Default value dựa trên truthy** — `const name = user.name \|\| "Khách"`.
3. **Cố tình so sánh có chủ đích** — `== null` để bắt cả `null` lẫn `undefined` (thủ thuật hay).
4. **Logic muốn "number hoặc string đều OK"** — `if (value)` nhận cả hai.
5. **Short-circuit evaluation** — `const result = condition && expensiveFunction()` — avoid calling if condition falsy.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

6 ví dụ được thiết kế như "câu đố tăng dần độ khó" — chạy từng file trong console, đoán trước khi xem kết quả.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | `+` operator — concat vs arithmetic | Operator `+` nối string hay cộng số tùy operand | [📄 `06-...etic.js`](examples/06-vi-du-1-operator-concat-vs-arithmetic.js) |
| 2 | `==` vs `===` — sự khác biệt lớn nhất | So sánh loose ép kiểu trước, strict thì không | [📄 `07-...lon.js`](examples/07-vi-du-2-vs-su-khac-biet-lon.js) |
| 3 | Truthy/Falsy trong thực tế | Áp dụng bảng truthy/falsy vào code thực tế | [📄 `08-...te.js`](examples/08-vi-du-3-truthy-falsy-trong-thuc-te.js) |
| 4 | Bẫy kinh điển — kết quả không đoán trước | Những expression cho kết quả gây sốc cho người mới | [📄 `09-...qua.js`](examples/09-vi-du-4-bay-kinh-ien-ket-qua.js) |
| 5 | Ứng dụng thực tế — default value pattern | Dùng coercion có chủ đích cho default value | [📄 `10-...ult.js`](examples/10-vi-du-5-ung-dung-thuc-te-default.js) |
| 6 | Coercion trong điều kiện — pattern phổ biến | Pattern `if (value)` phổ biến trong codebase | [📄 `11-...tern.js`](examples/11-vi-du-6-coercion-trong-ieu-kien-pattern.js) |

## 🔬 So sánh với alternatives

Mục này đặt implicit coercion lên bàn cân với 3 lựa chọn khác để bạn quyết định "dùng kiểu nào cho dự án của mình".

| Phương án | Ưu điểm | Nhược điểm |
|-----------|---------|------------|
| **Implicit coercion** | Code ngắn, tự nhiên | Dễ gây bug, khó đọc, khó debug |
| **Explicit conversion** | Dự đoán được, self-documenting | Verbose hơn |
| **TypeScript strict mode** | Compile-time, no runtime surprise | Build step, config |
| **Runtime type guards** | Precise control | Boilerplate code |

> **Cách đọc bảng này:** mỗi dòng là một "triết lý code" — implicit thiên về ngắn, explicit thiên về rõ, TS strict thiên về an toàn; chọn theo quy mô dự án và số người cùng làm.

> **Tóm gọn 1 câu:** Implicit cho đoạn code nhỏ quen thuộc, explicit cho phần quan trọng, TypeScript khi cần máy gác cửa thay con người.

## 📊 Performance & Best Practices

Mục này là "bộ quy tắc sống còn" 8 điều — đủ để implicit coercion không bao giờ cắn bạn trong production.

- **Production: dùng `===` thay `==`** — trừ khi chủ đích dùng `value == null` để bắt cả null và undefined.
- **Dùng `??` thay `||` khi muốn default chỉ cho nullish** — giữ giá trị 0, "", false hợp lệ.
- **Kiểm tra `if (arr.length > 0)` thay `if (arr)`** — tránh bẫy mảng rỗng là truthy.
- **Kiểm tra `if (obj.key !== undefined && obj.key !== null)`** thay `if (obj.key)` — tránh 0, "", false bị typefalsy.
- **Debug coercion issue** — mở DevTools Console, chạy từng expression, đọc kết quả thực tế.
- **Tránh relies vào coercion trong logic quan trọng** — dùng explicit chuyển đổi để rõ intent.
- **ESLint `eqeqeq`** — enforce `===` instead of `==`.
- **ESLint `no-coercion`** (cần plugin) — warn khi implicit coercion detected.

## 🔗 Liên kết chéo

- Xem thêm: `02_data-types/03_type-casting-and-coercion/01_conversion-vs-coercion/` — phân biệt explicit vs implicit
- Xem thêm: `02_data-types/03_type-casting-and-coercion/02_explicit/` — explicit conversion functions
- Xem thêm: `02_data-types/01_primitive-types/06_null-undefined-boolean/` — truthy/falsy 8 values
- Xem thêm: `04_equality-comparisons/` — `==` vs `===` vs `Object.is`
- Tài liệu: [MDN — Type coercion](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators), [javascript.info/type-conversions](https://javascript.info/type-conversions), [Dmitry Soshnikov — ECMAScript Coercion](http://dmitrysoshnikov.com/ecmascript/chapter-2/abstract-operations/)
