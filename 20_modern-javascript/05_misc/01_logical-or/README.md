# Logical OR / AND Short-Circuit

## Khái niệm

Mục này nói về hành vi "return sớm" của `&&` và `||` — đọc xong bạn sẽ hiểu vì sao chúng không chỉ trả `true`/`false` mà còn được dùng làm default value, conditional render.

`&&` và `||` trong JS không chỉ trả boolean -- chúng **trả về operand thực tế** (short-circuit evaluation):

| Operator | Logic | Return |
|---|---|---|
| `a && b` | Nếu `a` falsy --> `a`, còn lại --> `b` | Operand cuối cùng |
| `a || b` | Nếu `a` truthy --> `a`, còn lại --> `b` | Operand đầu tiên truthy |
| `a ?? b` | Nếu `a` null/undefined --> `b`, còn lại --> `a` | Operand first non-nullish |

> **Cách đọc bảng này:** mỗi dòng là một toán tử, cột Logic cho biết "khi nào dừng" (short-circuit ở vế nào), cột Return cho biết kết quả cuối là operand nào — đối chiếu từng dòng với ví dụ phía dưới sẽ nhớ nhanh hơn.

Falsy values: `false`, `0`, `""`, `null`, `undefined`, `NaN`

Hãy hình dung short-circuit như cầu nối một chiều có cửa dừng: `||` thấy vế trái "có giá trị" là mở cửa trả ngay, không thèm nhìn vế phải; `&&` thì ngược lại — vế trái "không có gì" là đóng cửa trả luôn. Ai đến trước bị "tạm giữ" hay "trả về" chính là kết quả.

> **Tóm gọn 1 câu:** `&&`/`||` không trả boolean mà trả "operand thắng cuộc", và dừng đánh giá ngay khi biết kết quả (short-circuit).

## Điểm mạnh

Mục này điểm lại những pattern thực tế mà short-circuit làm được — đọc để thấy tại sao nó được dùng khắp codebase.

- Gọn điều kiện trong 1 dòng
- Default value pattern: `const val = input || "default"`
- Conditional render: `isLoggedIn && <Dashboard />`

Ba pattern trên thực chất là một ý: "kiểm tra bên trái trước, quyết định có đụng đến bên phải hay không" — như người gác cổng nhìn thẻ trước khi mở cửa.

> **Tóm gọn 1 câu:** Short-circuit cho bạn default value, conditional render, guard clause — tất cả trong một dòng không cần `if`.

## Bẫy thường gặp

Ba bẫy dưới đây đều đến từ việc quên `&&`/`||` "coi cái gì là falsy" và thứ tự ưu tiên. Đọc để không bị output bất ngờ.

### Bẫy 1: || coi 0, "", false là falsy

`||` không phân biệt "không có gì" với "có nhưng rỗng" — số `0` hay chuỗi `""` cũng bị coi là không đáng tin và bị thay thế. Ví von: nhân viên dễ dãi, thấy quà nào hơi khiêm tốn là lập tức đổi quà khác.

> 📄 **Code ví dụ:** [`examples/01-bay-1-coi-0-false-la-falsy.js`](examples/01-bay-1-coi-0-false-la-falsy.js)

### Bẫy 2: && không short-circuit nếu vế trái truthy

`&&` chỉ dừng khi vế trái falsy — vế trái truthy thì vế phải **luôn được tính**, kể cả khi bạn tưởng nó "an toàn". Hãy hình dung người gác cổng thấy thẻ hợp lệ là mở cửa để vế phải bước vào, dù bạn có muốn hay không.

> 📄 **Code ví dụ:** [`examples/02-bay-2-khong-short-circuit-neu-ve-trai.js`](examples/02-bay-2-khong-short-circuit-neu-ve-trai.js)

### Bẫy 3: Precedence && > ||

`&&` có độ ưu tiên cao hơn `||` — trộn cả hai mà không có ngoặc là như trộn phép cộng trừ nhân chia không ngoặc: kết quả ra theo quy tắc ưu tiên, không theo thứ tự bạn đọc.

> 📄 **Code ví dụ:** [`examples/03-bay-3-precedence.js`](examples/03-bay-3-precedence.js)

> **Tóm gọn 1 câu:** `||` nuốt cả `0`/`""`/`false`, `&&` chỉ dừng khi vế trái falsy, và `&&` ưu tiên hơn `||` — ba bẫy kinh điển của short-circuit.

## Khi nào dùng

Mục này là "la bàn": những tình huống dưới đây là lúc short-circuit đúng chỗ nhất.

- Default parameter (tương đương `??` với nullable)
- Conditional rendering (React, JSX)
- Guard clause early return
- Falsy check tổng quát

Lưu ý nhỏ: khi `0` hay `""` là giá trị hợp lệ, hãy nhường chỗ cho `??` — nó chỉ thay thế khi thật sự `null`/`undefined`.

## Ví dụ

> 📄 **Code ví dụ:** [`examples/04-vi-du.js`](examples/04-vi-du.js)

> **Tóm gọn 1 câu:** Cần điều kiện 1 dòng, default value, hay render có điều kiện — short-circuit là cây dao đa năng, miễn là biết chỗ nào `0`/`""` phải né.

## Liên kết chéo

- Xem: `20_modern-javascript/03_optional-chaining-nullish/02_nullish-coalescing`
- Xem: `08_expressions-and-operators/01_operators`
