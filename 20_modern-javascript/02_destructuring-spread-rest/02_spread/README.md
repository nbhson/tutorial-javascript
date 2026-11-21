# Spread Syntax (...)

## 🔑 Khái niệm

Mục này nói về "phép bung" `...` — đọc xong bạn sẽ biết cách trải một array/object thành các phần tử rời để clone, gộp, hay truyền vào hàm.

Vậy "mở rộng" là gì? Hãy hình dung spread như trải bài trên tay: bạn đang cầm một xấp bài (array), phóng `...` là trải chúng thành từng quân rời ra bàn. Spread `...` **mở rộng** iterable (array, string) hoặc enumerable properties (object) thành các phần tử riêng lẻ.

| Ngữ cảnh | Cú pháp | Ví dụ |
|---|---|---|
| Array | `[...arr]` | Clone array |
| Object | `{...obj}` | Merge object |
| Function call | `fn(...args)` | Pass array as args |
| Destructuring | `[...rest]` | Collect remaining items |

> **Cách đọc bảng này:** mỗi dòng là một "bối cảnh sống" của spread — từ clone, gộp object đến truyền tham số; đọc cột Cú pháp trước để nhớ hình dạng, cột Ví dụ cho biết nó dùng để làm gì.

> **Tóm gọn 1 câu:** Spread `...` là "trải bài ra" — biến một gói (array/object) thành các phần tử rời để dùng ở chỗ khác.

## ✅ Điểm mạnh

Mục này tổng hợp những việc spread làm nhanh nhất — đọc để biết khi nào nên mượn "chiếc trải bài" này ra dùng.

| Ưu điểm | Ví dụ |
|---|---|
| Clone nông nhanh gọn | `const clone = [...original];` |
| Merge/overwrite props | `{...defaults, ...override}` |
| Spread vào function args | `Math.max(...nums)` |
| Combine arrays ngắn | `[0, ...a, ...b, 5]` |

> **Cách đọc bảng này:** mỗi dòng là một việc trước đây phải viết vòng vo (loop, `concat`, `Object.assign`) giờ gói gọn trong một cú pháp; so sánh cột Ưu điểm với Ví dụ để thấy "trước dài — sau ngắn".

> **Tóm gọn 1 câu:** Spread biến các thao tác nhàm chán (clone, merge, truyền tham số) thành một dòng ngắn gọn.

## ⚠️ Bẫy thường gặp

Ba cái bẫy dưới đây đều cùng bản chất: spread chỉ "trải lớp ngoài cùng", không đụng vào bên trong. Đọc để tránh mất dữ liệu oan.

### Bẫy 1: Shallow copy only

Giống như photo copy trang bìa cuốn sổ — bạn có bản mới của bìa, nhưng các trang trong vẫn là chung một cuốn. Copy nông nghĩa là object lồng bên trong vẫn được tham chiếu chung.

> 📄 **Code ví dụ:** [`examples/01-bay-1-shallow-copy-only.js`](examples/01-bay-1-shallow-copy-only.js)

### Bẫy 2: Object spread không merge đệ quy

Tương tự: gộp hai hồ sơ bằng spread chỉ gộp "tờ bìa" — mục lục lồng bên trong của hồ sau đè mất hồ trước, không gộp sâu từng mục.

> 📄 **Code ví dụ:** [`examples/02-bay-2-object-spread-khong-merge-e-quy.js`](examples/02-bay-2-object-spread-khong-merge-e-quy.js)

### Bẫy 3: Spread string thành chars

Trải một string là trải từng ký tự một — đôi khi bạn muốn vậy, đôi khi thì không.

> 📄 **Code ví dụ:** [`examples/03-bay-3-spread-string-thanh-chars.js`](examples/03-bay-3-spread-string-thanh-chars.js)

> **Tóm gọn 1 câu:** Spread chỉ làm việc ở "lớp mặt" — copy nông, merge không đệ quy, string bung thành chars.

## 💡 Khi nào dùng

Mục này là "la bàn" chọn việc: nếu bạn đang làm một trong các việc dưới đây thì spread là đúng người đúng việc.

- Immutable update (Redux pattern)
- Merge config objects
- Pass array elements làm function arguments
- Concatenate arrays ngắn gọn

## 🎯 Ví dụ

> 📄 **Code ví dụ:** [`examples/04-vi-du.js`](examples/04-vi-du.js)

> **Tóm gọn 1 câu:** Muốn clone nông, merge config, hay bung array thành tham số hàm — đó là lúc spread tỏa sáng.

## 🔗 Liên kết chéo
- Xem: `20_modern-javascript/02_destructuring-spread-rest/01_destructuring-rest`
- Xem: `09_functions/01_parameters-and-arrow/06_function-parameters`
