# Destructuring & Rest

## 🔑 Khái niệm

Mục này giới thiệu hai kỹ thuật "mở gói dữ liệu" của ES6: destructuring và rest. Đọc nó để bớt những dòng gán biến dài dòng lặp đi lặp lại.

### Destructuring (Giải cấu trúc)
Rút giá trị từ array/object thành biến riêng — ví von: như **mở thùng hàng và chia đồ vào từng ngăn tủ** theo đúng nhãn, thay vì xé thùng rồi tự bê từng món một.
> 📄 **Code ví dụ:** [`examples/01-destructuring-giai-cau-truc.js`](examples/01-destructuring-giai-cau-truc.js)

### Rest (Thu thập phần còn lại)
`...rest` gom phần còn lại thành array — ví von: như **cái túi hứng đồ dư** sau khi đã chia phần cho từng người.
> 📄 **Code ví dụ:** [`examples/02-rest-thu-thap-phan-con-lai.js`](examples/02-rest-thu-thap-phan-con-lai.js)

> **Tóm gọn 1 câu:** Destructuring là "mở thùng chia đồ theo nhãn", rest là "túi hứng phần dư" — cả hai giúp gán biến gọn gàng trong một dòng.

## ✅ Điểm mạnh

Mục này tóm ưu điểm của destructuring qua từng ví dụ cú pháp ngắn.

| Ưu điểm | Ví dụ |
|---|---|
| Gán nhiều biến 1 dòng | `const [x, y] = point;` |
| Swap biến | `[a, b] = [b, a];` |
| Nested extraction | `const { profile: { bio } } = data;` |
| Default values | `const { role = "user" } = data;` |
| Skip elements | `const [first, , third] = arr;` |

> **Cách đọc bảng này:** mỗi dòng là một "tuyệt chiêu" với cú pháp mẫu ngay cột **Ví dụ** — đọc cú pháp là hiểu, muốn chạy thử thì copy sang console.

## ⚠️ Bẫy thường gặp

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Statement context cần parens** | `{ a } = obj;` đứng một mình gây SyntaxError vì `{` được hiểu là block | Bọc trong parens: `({ a } = obj);` khi gán ở statement context |
| 2 | **Rest phải cuối cùng** | `const [first, ...rest, last]` hay `{ a, ...rest, b }` gây SyntaxError | Đặt `...rest` ở vị trí cuối cùng trong pattern |
| 3 | **Undefined vs missing** | Default values chỉ kích hoạt khi missing hoặc `undefined` — `null` giữ nguyên | Nhớ rằng `null ≠ undefined`; dùng `??` nếu muốn bắt cả null |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/03-bay-1-statement-context-can-parens.js) · [Bẫy 2](examples/04-bau-2-rest-phai-cuoi-cung.js) · [Bẫy 3](examples/05-bay-3-undefined-vs-missing.js)

## 💡 Khi nào dùng

Mục này gợi ý các tình huống destructuring hay gặp: React props, API response, function params.

- React props extraction: `const { title, body } = props`
- API response handling: `const { data, meta } = response`
- Function param grouping
- Swap, rotate array elements
- Extract nested config

## 🎯 Ví dụ

Mục này dẫn tới ví dụ tổng hợp chạy được.

> 📄 **Code ví dụ:** [`examples/06-vi-du.js`](examples/06-vi-du.js)

## 🔗 Liên kết chéo
- Xem: `20_modern-javascript/02_destructuring-spread-rest/02_spread`
- Xem: `03_data-structures/01_arrays`
