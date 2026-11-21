# Tagged Templates

## Khái niệm

Mục này giải thích tagged template — template literal có "người giám sát" đứng trước. Đọc nó để hiểu nền tảng của styled-components và các SQL builder an toàn.

Tagged template là function gọi tự động khi template literal có prefix. Ví von: template string thường là **tự điền đơn vào mẫu in**, còn tagged template là **gửi đơn qua nhân viên kiểm duyệt** — nhân viên (function tag) nhận được từng mẩu văn bản và từng giá trị bạn điền, rồi mới quyết định in ra sao.

> 📄 **Code ví dụ:** [`examples/01-khai-niem.js`](examples/01-khai-niem.js)

Signature: `function tag(strings, ...values)`
- `strings`: mảng text parts
- `...values`: các expression đã evaluate

> **Tóm gọn 1 câu:** Tagged template = function đứng "gác" trước template literal: nhận văn bản gốc + giá trị đã điền, rồi tự quyết định kết quả cuối cùng.

## Điểm mạnh

Mục này tóm lý do tagged template hữu ích: tạo DSL, tự động escape, tự tùy chỉnh format.

- Tạo **DSL**: SQL, i18n, CSS-in-JS
- Escape tự động (tránh injection)
- Custom formatting/validation

## Bẫy thường gặp

Mục này nhắc ba chỗ dễ sảy chân: thứ tự định nghĩa, cách chia mảng `strings`, và ý nghĩa của `strings.raw`.

- Phải định nghĩa function tag trước
- Index 0 là text trước `${}` đầu, index cuối là text sau `${}` cuối
- `strings.raw` giữ escape sequences nguyên bản

## Khi nào dùng

Mục này gợi ý các ứng dụng thực chiến: SQL builder, CSS-in-JS, i18n.

- SQL query builder an toàn
- CSS-in-JS (styled-components)
- i18n translation với placeholder

## Ví dụ

Mục này gồm hai ví dụ thực chiến: SQL builder an toàn và i18n.

### SQL builder
> 📄 **Code ví dụ:** [`examples/02-sql-builder.js`](examples/02-sql-builder.js)

### i18n
> 📄 **Code ví dụ:** [`examples/03-i18n.js`](examples/03-i18n.js)

## Liên kết chéo

- Xem: `20_modern-javascript/01_template-literals/01_template-string`
