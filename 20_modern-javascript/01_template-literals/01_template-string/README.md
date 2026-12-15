# Template String (Template Literals)

## 🔑 Khái niệm

Mục này giới thiệu template literal — cách viết string "hiện đại" của ES6. Đọc nó để biết vì sao nên bỏ quên dấu `+` nối chuỗi.

Template literal dùng **backtick** `` `...` `` thay single/double quotes. Ra mắt ES2015 (ES6). Ví von: nếu nối chuỗi bằng `+` như **dán từng mẩu giấy vụn lại với nhau** (dễ lệch chỗ trống, rối mắt), thì template literal như **tờ giấy in sẵn khung trống** — bạn chỉ việc điền chữ vào chỗ `${...}`.

2 tính năng chính:
1. **Interpolation**: `` `Hello ${name}` `` — nhúng expression bất kỳ
2. **Multi-line**: xuống dòng thực tế trong string, không cần `\n`

**String.raw**: giữ nguyên escape sequences — `` String.raw`C:\Users\name` `` → `"C:\Users\name"`

> **Tóm gọn 1 câu:** Template literal là "khung điền sẵn" cho chuỗi: backtick bao quanh, `${...}` là chỗ điền, xuống dòng thoải mái mà không cần `+`.

## ✅ Điểm mạnh

Mục này tóm ưu điểm của template string so với nối chuỗi truyền thống.

| Ưu điểm | Mô tả |
|---|---|
| Multi-line tự nhiên | Giữ nguyên cấu trúc HTML/CSS/SQL |
| Expression inline | `` `${a + b * 2}` `` evaluate trực tiếp |
| Không cần `+` nối | Giảm lỗi `" + " ` và space thừa |
| String.raw | Giữ nguyên backslash cho paths |
| Readable format | Code trông như output cuối cùng |

> **Cách đọc bảng này:** mỗi dòng là một ưu điểm; đọc cột **Mô tả** để thấy chúng quy về một ý: template string giúp code "giống cái bạn muốn in ra" — ít lỗi nối chuỗi, dễ đọc.

## ⚠️ Bẫy thường gặp

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Backtick trong template** | Backtick không escape bên trong template gây SyntaxError | Escape bằng `` \` `` hoặc dùng String.fromCharCode(96) |
| 2 | **Nested template priority** | Template lồng nhau — `${}` bên trong được evaluate trước, dễ nhầm thứ tự | Tách logic lồng nhau thành biến riêng thay vì lồng `${...}` sâu |
| 3 | **Tagged template performance** | Tagged template chậm hơn plain literal ~10x — đáng ngại trong tight loop | Tránh dùng tagged template trong hot path / vòng lặp lớn |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/01-bay-1-backtick-trong-template.js) · [Bẫy 2](examples/02-bay-2-nested-template-priority.js) · [Bẫy 3](examples/03-bay-3-tagged-template-performance.js)

## 💡 Khi nào dùng

Mục này gợi ý các tình huống template string tỏa sáng: template HTML/CSS/SQL, log phức tạp, i18n.

- HTML/CSS/SQL template string (giữ cấu trúc)
- Log message format phức tạp
- Internationalization (i18n) string builder
- DSL qua tagged template

## 🎯 Ví dụ

Mục này dẫn tới ví dụ tổng hợp chạy được.

> 📄 **Code ví dụ:** [`examples/04-vi-du.js`](examples/04-vi-du.js)

## 🔗 Liên kết chéo
- Xem: `20_modern-javascript/01_template-literals/02_tagged-templates`
- Xem: `02_data-types/01_primitive-types/01_string`
