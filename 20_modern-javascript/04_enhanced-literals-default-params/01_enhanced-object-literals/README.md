# Enhanced Object Literals

## Khái niệm

Mục này nói về 3 "đường tắt" ES2015 cho object literal — đọc xong bạn sẽ viết object gọn hơn mà không mất gì.

ES2015 (ES6) thêm 3 tính năng object literal:

1. **Shorthand properties**: `{ x }` thay vì `{ x: x }`
2. **Shorthand methods**: `{ foo() {} }` thay vì `{ foo: function() {} }`
3. **Computed property names**: `{ [expr]: value }`

Hãy hình dung như viết tên tắt: khi biến đã mang đúng tên bạn cần, việc gõ lại `{ x: x }` giống như viết hai lần cùng một chữ ký — shorthand cho phép bạn ký một lần là đủ. Còn computed property names thì như dán nhãn theo kết quả tính toán: tên key không được viết sẵn mà "sinh ra" từ một biểu thức lúc chạy.

> **Tóm gọn 1 câu:** Enhanced object literals là ba đường tắt giúp object literal ngắn gọn hơn: bỏ lặp tên, viết method gọn, và đặt key động từ biểu thức.

## Điểm mạnh

Mục này điểm lại những gì bạn "được" khi dùng các cú pháp trên — không chỉ gọn chữ mà còn đúng ngữ nghĩa.

- Code ngắn gọn, dễ đọc
- Method shorthand có `prototype` đúng, `super` accessible
- Computed key tạo dynamic property name
- Super trong method shorthand hoạt động đúng

Điểm cần lưu ý nhất: method shorthand **không phải** đường tắt vô hại — nó tạo ra một loại hàm khác (`super` hoạt động, còn regular function property thì không). Ví von: shorthand method là "nhân viên chính thức" có đầy đủ quyền lợi, còn `{ foo: function() {} }` chỉ là "khách vãng lai" không được hưởng quyền `super`.

> **Tóm gọn 1 câu:** Shorthand không chỉ gọn — method shorthand còn đúng chuẩn `prototype` và `super`, thứ mà regular function property không có.

## Bẫy thường gặp

Ba bẫy dưới đây đều là "hệ quả" của việc shortcut hoạt động khác hàm thường. Đọc để tránh ngạc nhiên lúc runtime.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Shorthand method không hoist** | Method shorthand không được hoist — gọi trước khi định nghĩa gây lỗi | Định nghĩa method trước khi gọi, như function expression |
| 2 | **Super trong regular function property** | `super` chỉ sống trong method shorthand — dùng trong regular function property không hoạt động | Dùng method shorthand `{ foo() {} }` khi cần `super` |
| 3 | **Computed key eval mỗi lần** | Key từ biểu thức được tính lại mỗi lần tạo object, không cache | Tính trước biểu thức đắt đỏ vào biến rồi dùng lại |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/01-bay-1-shorthand-method-khong-hoist.js) · [Bẫy 2](examples/02-bay-2-super-trong-regular-function-property.js) · [Bẫy 3](examples/03-bay-3-computed-key-eval-moi-lan.js)

> **Tóm gọn 1 câu:** Shorthand method không hoist, `super` chỉ sống trong method shorthand, computed key tính lại mỗi lần — ba điều cần nhớ trước khi dùng đường tắt.

## Khi nào dùng

Mục này là "la bàn": những tình huống dưới đây là lúc các cú pháp trên tiết kiệm thời gian rõ nhất.

- Object literal nhanh (API response mapper)
- Class-like factory function
- Dynamic config object
- Redux action creators

## Ví dụ

> 📄 **Code ví dụ:** [`examples/04-vi-du.js`](examples/04-vi-du.js)

> **Tóm gọn 1 câu:** Cần tạo object nhanh, gọn, có key động — đó là lúc enhanced object literals tỏa sáng.

## Liên kết chéo

- Xem: `20_modern-javascript/04_enhanced-literals-default-params/02_default-params`
- Xem: `02_data-types/02_objects-and-prototype`
