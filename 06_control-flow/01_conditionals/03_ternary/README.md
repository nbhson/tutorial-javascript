# Toán tử ba ngôi (Ternary) — Thực hành chi tiết — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này nói về toán tử ba ngôi — "phiên bản mini" của `if...else` gói trong một dòng. Đọc để hiểu cú pháp 3 thành phần và vì sao nó luôn trả về một giá trị.

**Toán tử ba ngôi** (ternary operator / conditional operator) là cách **viết gọn của `if...else`** trong một biểu thức duy nhất, có đúng **3 thành phần**:

```
điều_kiện ? giá_trị_nếu_đúng : giá_trị_nếu_sai
```

Nó là một **expression** — nghĩa là luôn **trả về một giá trị** — nên thường được dùng để gán cho biến, làm đối số hàm, hoặc trả về từ hàm. Khác với `if...else` là statement (khối lệnh), ternary là expression (trả kết quả).

Ví von: `if...else` như con đường rẽ hai ngả có biển chỉ dẫn to; ternary như một ngã rẽ nhỏ ngay trong câu nói — "trời mưa thì mang ô, không thì khỏi" — ngắn, gọn, và phải *kết thúc bằng một món đồ* (một giá trị) chứ không phải một loạt hành động.

Ví dụ trong `app.js`:
> 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

Thay vì viết 5-7 dòng `if/else`:
> 📄 **Code ví dụ:** [`examples/02-khai-niem-cot-loi.js`](examples/02-khai-niem-cot-loi.js)

Ternary **rút gọn** thành 1 dòng, cùng ý nghĩa, cùng kết quả. Điều này đặc biệt hữu ích khi bạn cần **chọn một trong hai giá trị** để gán, trả về, hoặc truyền vào hàm.

**Nguyên lý hoạt động**: JavaScript engine đánh giá `điều_kiện` → nếu truthy thì trả về `giá_trị_nếu_đúng`, nếu falsy thì trả về `giá_trị_nếu_sai`. Cả hai nhánh đều được **đánh giá lazy** — chỉ nhánh được chọn mới thực thi.

> **Tóm gọn 1 câu:** Ternary là `if...else` gói trong một câu hỏi một đáp án — đúng thì lấy giá trị này, sai thì lấy giá trị kia.

## 📐 Cấu trúc / Cú pháp

Mục này mổ xẻ cú pháp chi tiết: dạng cơ bản, bảng viết tắt (lưu ý: bảng này thực chất là quy tắc viết tắt của arrow function), ternary lồng nhau và ternary lồng trong expression khác.

### Cú pháp cơ bản
> 📄 **Code ví dụ:** [`examples/03-cu-phap-co-ban.js`](examples/03-cu-phap-co-ban.js)

### Quy tắc viết tắt
| Trường hợp | Cú pháp | Ghi chú |
|---|---|---|
| Thân có `{}` | `(a, b) => { return a + b; }` | Cần `return` rõ ràng |
| Thân 1 biểu thức | `(a, b) => a + b` | Implicit return — tự động return |
| Trả về object | `(a, b) => ({ a, b })` | Bắt buộc bọc `()` — `{}` sẽ bị hiểu là phần thân hàm (function body) |
| Một tham số | `x => x * 2` | Có thể bỏ `()` |
| Không tham số | `() => 42` | Bắt buộc có `()` |

> **Cách đọc bảng này:** mỗi dòng là một dạng viết tắt của arrow function — cột **Cú pháp** là cách viết, cột **Ghi chú** là điều kiện áp dụng. Dòng "Trả về object" đáng chú ý nhất: thiếu cặp `()` bao ngoài là lỗi khó hiểu dành cho người mới.

### Ternary lồng nhau
> 📄 **Code ví dụ:** [`examples/04-ternary-long-nhau.js`](examples/04-ternary-long-nhau.js)

### Ternary trong expression khác
> 📄 **Code ví dụ:** [`examples/05-ternary-trong-expression-khac.js`](examples/05-ternary-trong-expression-khac.js)

> **Tóm gọn 1 câu:** Cú pháp ternary luôn 3 vế "hỏi ? rồi : không" — dùng ngắn thì ngọt, lồng sâu thì thành mì tôm chồng chéo khó gỡ.

## ✅ Điểm mạnh

Mục này kể 8 "sở trường" của ternary — từ tiết kiệm dòng code cho tới cực hợp với JSX/React.

1. **Rất gọn gàng**: chuyển 5-7 dòng `if/else` thành 1 dòng duy nhất — code sạch, dễ đọc khi logic đơn giản.
2. **Là expression** — linh hoạt: gán biến, trả về từ hàm, điền trực tiếp vào template literal, làm đối số hàm.
3. **Dùng được với mọi giá trị truthy/falsy** — điều kiện có thể là bất kỳ biểu thức nào trả về boolean hoặc giá trị coerces thành boolean.
4. **Dễ đọc khi mệnh đề đúng/sai là giá trị ngắn** — đặc biệt khi giá trị là string số, number, hoặc boolean.
5. **Thể hiện rõ ý đồ "chọn một trong hai"** — người đọc hiểu ngay đây là phép chọn đôi, không phải nhánh phức tạp.
6. **Perfect cho JSX/React** — inline conditional rendering: `{isActive ? <Active /> : <Inactive />}`.
7. **Zero overhead** — không có performance penalty so với `if/else`, compiler tối ưu tương đương.
8. **Functional programming friendly** — pure expression, không side-effect, dễ compose với các hàm khác.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "ghi chú từ hiện trường tai nạn" — 7 bẫy khi lạm dụng ternary, từ lồng quá sâu cho tới side-effect ẩn trong nhánh.

1. **Không dùng để chạy nhiều câu lệnh** — ternary sinh ra để **trả về giá trị**, không phải để **thực thi hành động phức tạp**.
   > 📄 **Code ví dụ:** [`examples/06-bay-thuong-gap-han-che.js`](examples/06-bay-thuong-gap-han-che.js)

2. **Ternary lồng ternary rất khó đọc** — 3 nhánh trở lên nên chuyển sang `if...else`.
   > 📄 **Code ví dụ:** [`examples/07-bay-thuong-gap-han-che.js`](examples/07-bay-thuong-gap-han-che.js)

3. **Dễ nhầm do thiếu dấu ngoặc** khi kết hợp nhiều toán tử — đặt `()` rõ ràng nếu cần.
   > 📄 **Code ví dụ:** [`examples/08-bay-thuong-gap-han-che.js`](examples/08-bay-thuong-gap-han-che.js)

4. **Side-effect trong nhánh ternary** — gọi hàm có tác dụng phụ gây khó kiểm tra và bảo trì.
   > 📄 **Code ví dụ:** [`examples/09-bay-thuong-gap-han-che.js`](examples/09-bay-thuong-gap-han-che.js)

5. **Nếu cả hai nhánh cùng công việc khá dài** — ternary không còn "gọn" nữa mà chỉ là rối.
   > 📄 **Code ví dụ:** [`examples/10-bay-thuong-gap-han-che.js`](examples/10-bay-thuong-gap-han-che.js)

6. **Quên dấu `:` phân cách** — SyntaxError.
   > 📄 **Code ví dụ:** [`examples/11-bay-thuong-gap-han-che.js`](examples/11-bay-thuong-gap-han-che.js)

7. **Ternary trong object property** — cú pháp `{ key: condition ? a : b }` dễ nhầm với `{ condition ? a : b }` (sai cú pháp).

> **Tóm gọn 1 câu:** Ternary là dao gọt trái cây — tỉa đẹp những lựa chọn nhỏ hai nhánh, còn công việc chặt cây (nhiều nhánh, nhiều dòng) thì hãy cầm rìu `if/else`.

## 💡 Khi nào dùng

Mục này là "8 tình huống vàng" để ternary tỏa sáng — từ gán giá trị mặc định tới conditional rendering trong React.

1. **Gán giá trị mặc định theo điều kiện**: `let status = age >= 18 ? "người lớn" : "trẻ em";` — đơn giản, 1 dòng.
2. **Chọn văn bản/icon hiển thị theo trạng thái UI**: `const icon = isActive ? "✅" : "❌";` — inline trong render.
3. **Trả về giá trị khác nhau từ hàm một cách ngắn gọn**: `const label = count > 0 ? \`${count} items\` : "Empty";`
4. **Xây chuỗi động (template literal) có nhánh điều kiện**: `` `Hello ${name ? name : "Guest"}` ``.
5. **Sửa/thẩm định biến một dòng thay cho `if` dài**: `const safeValue = input ?? defaultValue;` (nullish coalescing, ES2020).
6. **JSX conditional rendering trong React**: `{isLoggedIn ? <Dashboard /> : <Login />}`.
7. **Chọn class CSS theo state**: `className={error ? "input-error" : "input-normal"}`.
8. **Hàm một biểu thức trả về**: `const abs = x => x < 0 ? -x : x;` — pure function, không branch verbose.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập 10 bài" — đi từ gán biến đơn giản tới ternary trong array method và nullish coalescing.

### Ví dụ 1: Cơ bản — gán biến (file `app.js`)
> 📄 **Code ví dụ:** [`examples/12-vi-du-1-co-ban-gan-bien-file.js`](examples/12-vi-du-1-co-ban-gan-bien-file.js)

### Ví dụ 2: Kiểm tra độ dài tên (file `3_toan-tu-3-ngoi.js`)
> 📄 **Code ví dụ:** [`examples/13-vi-du-2-kiem-tra-o-dai-ten.js`](examples/13-vi-du-2-kiem-tra-o-dai-ten.js)

### Ví dụ 3: Kiểm tra chẵn/lẻ
> 📄 **Code ví dụ:** [`examples/14-vi-du-3-kiem-tra-chan-le.js`](examples/14-vi-du-3-kiem-tra-chan-le.js)

### Ví dụ 4: Gán giá trị mặc định
> 📄 **Code ví dụ:** [`examples/15-vi-du-4-gan-gia-tri-mac-inh.js`](examples/15-vi-du-4-gan-gia-tri-mac-inh.js)

### Ví dụ 5: Trong template literal
> 📄 **Code ví dụ:** [`examples/16-vi-du-5-trong-template-literal.js`](examples/16-vi-du-5-trong-template-literal.js)

### Ví dụ 6: Hàm một biểu thức với ternary
> 📄 **Code ví dụ:** [`examples/17-vi-du-6-ham-mot-bieu-thuc-voi.js`](examples/17-vi-du-6-ham-mot-bieu-thuc-voi.js)

### Ví dụ 7: Ternary với object return (cần `()`)
> 📄 **Code ví dụ:** [`examples/18-vi-du-7-ternary-voi-object-return-can.js`](examples/18-vi-du-7-ternary-voi-object-return-can.js)

### Ví dụ 8: Ternary trong array method
> 📄 **Code ví dụ:** [`examples/19-vi-du-8-ternary-trong-array-method.js`](examples/19-vi-du-8-ternary-trong-array-method.js)

### Ví dụ 9: Safe navigation với ternary
> 📄 **Code ví dụ:** [`examples/20-vi-du-9-safe-navigation-voi-ternary.js`](examples/20-vi-du-9-safe-navigation-voi-ternary.js)

### Ví dụ 10: Nullish coalescing (ES2020) — thay thế ternary cho default value
> 📄 **Code ví dụ:** [`examples/21-vi-du-10-nullish-coalescing-es2020-thay-the.js`](examples/21-vi-du-10-nullish-coalescing-es2020-thay-the.js)

## 🔬 So sánh với alternatives

| Phương án | Ưu điểm | Nhược điểm | Nên dùng khi |
|---|---|---|---|
| Ternary `? :` | 1 dòng, expression | Chỉ 2 nhánh, khó đọc khi lồng | Gán biến điều kiện ngắn |
| `if...else` | Linh hoạt, mọi điều kiện | Dài dòng hơn | Điều kiện phức tạp, >2 nhánh |
| Nullish coalescing `??` | Ngắn hơn ternary cho default | Chỉ xét null/undefined | Gán giá trị mặc định khi null/undefined |
| Logical OR `||` | Ngắn, tự nhiên | Coerce falsy values (0, "", false) | Default value, không phân biệt 0/""/false |
| Object lookup | O(1), clean khi nhiều case | Không phù hợp điều kiện phức tạp |Mapping giá trị cố định → hành vi |

> **Cách đọc bảng này:** mỗi hàng là một "ứng viên thi tài" cho vai trò rẽ nhánh — cột **Nên dùng khi** là lời khuyên trực tiếp nhất. Ternary chỉ thắng ở những "trận" ngắn hai nhánh; điều kiện phức tạp thì nhường `if...else`.

## 📊 Performance & Best Practices

Mục này chốt hai câu hỏi: ternary có chậm hơn `if/else` không (không), và viết thế nào để ternary không biến thành "mã khó đọc".

**Performance**: Ternary không có overhead so với `if/else` — compiler tối ưu tương đương. Ưu tiên readability hơn micro-optimization.

**Quy tắc coding**:
- Dùng ternary khi **cả hai nhánh đều là expression ngắn** (1 giá trị, 1 hàm call đơn).
- Chuyển sang `if/else` khi **nhánh có nhiều câu lệnh** hoặc **logic phức tạp**.
- Giới hạn **ternary lồng tối đa 2 cấp** — quá nhiều = khó đọc.
- Luôn **bọc object trong `()`** khi implicit return: `() => ({ key: value })`.
- Tránh **side-effect trong nhánh** — ternary nên pure (không gây tác dụng phụ).
- Dùng `??` (nullish coalescing) thay ternary cho **mặc định null/undefined** — ngắn gọn hơn.

**Khi nào KHÔNG dùng ternary**:
- Khi nhánh đúng/sai là khối lệnh nhiều dòng.
- Khi cần >2 nhánh (chuyển sang if/else or switch).
- Khi có side-effect quan trọng (log, network call, DB write) — dùng if/else rõ ràng hơn.

## 🔗 Liên kết chéo

Mục này là "bản chỉ đường" sang các bài liên quan — tổng quan conditionals, arrow functions, toán tử logic và callbacks.

- Tổng quan Conditionals: `06_control-flow/README.md` — khái niệm, so sánh if/switch/ternary.
- Thực hành if/switch/ternary: `06_control-flow/01_conditionals/5_condition/3_toan-tu-3-ngoi.js` — file ternary cơ bản.
- Arrow functions (implicit return): `09_functions/01_parameters-and-arrow/03_arrow-functions/` — cách viết gọn của arrow kết hợp ternary.
- Toán tử logic: `08_expressions-and-operators/01_operators/5_toan-tu-logical.js` — `&&` `||` `!` kết hợp với ternary.
- Nullish coalescing: `08_expressions-and-operators/01_operators/` — ES2020 operator `??` thay thế ternary cho default.
- Callbacks: `09_functions/01_parameters-and-arrow/01_callbacks/` — ternary thường dùng trong callback return.
