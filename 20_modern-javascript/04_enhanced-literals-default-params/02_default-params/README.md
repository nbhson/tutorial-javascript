# Default Parameters

## Khái niệm

Mục này nói về cách cho tham số hàm một "giá trị dự phòng" ngay tại chỗ khai báo — đọc xong bạn sẽ không cần viết các dòng check `undefined` thủ công nữa.

ES2015 (ES6) cho phép gán giá trị mặc định cho function parameters:
> 📄 **Code ví dụ:** [`examples/01-khai-niem.js`](examples/01-khai-niem.js)

Nếu argument là `undefined` (hoặc không truyền) --> dùng default. Nếu là `null` --> dùng `null`.

Hãy hình dung default parameter như chỗ để đồ dự phòng trong tủ: nếu bạn quên mang đồ (không truyền / truyền `undefined`), tủ tự cung cho bạn bộ dự phòng; nhưng nếu bạn chủ động mang `null` thì tủ vẫn tôn trọng — coi như bạn *có ý* mang một vật "trống".

> **Tóm gọn 1 câu:** Default parameter chỉ "ra tay" khi bạn bỏ trống hoặc truyền `undefined` — truyền `null` thì JS vẫn coi `null` là giá trị bạn chọn.

## Điểm mạnh

Mục này điểm lại những gì default parameter thay thế được — đọc để thấy nó bớt bao nhiêu "thủ công" so với cách cũ.

- Giảm boilerplate `if (x === undefined) x = default`
- Hỗ trợ expression: `function foo(x = computeDefault())`
- Hỗ trợ destructuring default: `function bar({ role = "user" } = {})`

Điểm thú vị: default không giới hạn ở giá trị cố định — nó có thể là một biểu thức tính lúc gọi hàm, giống như món quà được gói ngay lúc bạn tới nhận chứ không gói sẵn từ trước.

> **Tóm gọn 1 câu:** Default parameter xóa sạch dòng check `undefined`, đồng thời cho phép mặc định là biểu thức hoặc kết hợp với destructuring.

## Bẫy thường gặp

Ba bẫy dưới đây đều quanh câu hỏi "khi nào default được dùng". Đọc để không nhầm `null` với "không có gì".

### Bẫy 1: null KHÔNG trigger default

Đây là bẫy số một: JS phân biệt rất rõ "bạn quên mang" (`undefined`) và "bạn mang hụt" (`null`) — chỉ trường hợp đầu mới được tủ dự phòng chu cấp. Ai từng viết code chờ `null` kích hoạt default đều đã trượt chân ở đây ít nhất một lần.

> 📄 **Code ví dụ:** [`examples/02-bay-1-null-khong-trigger-default.js`](examples/02-bay-1-null-khong-trigger-default.js)

### Bẫy 2: Default eval mỗi lần

Mặc định là biểu thức thì biểu thức được tính **mỗi lần gọi hàm**, không cache — giống như đầu bếp nấu nước sốt mới cho từng phần ăn, không dùng lại phần cũ.

> 📄 **Code ví dụ:** [`examples/03-bay-2-default-eval-moi-lan.js`](examples/03-bay-2-default-eval-moi-lan.js)

### Bẫy 3: Rest parameter không có default

Rest parameter `...args` gom "phần còn lại" nên không thể có giá trị dự phòng — như chiếc túi hứng đồ thừa: túi luôn trống khi không có gì rơi vào, không cần "đồ dự phòng có sẵn".

> 📄 **Code ví dụ:** [`examples/04-bay-3-rest-parameter-khong-co-default.js`](examples/04-bay-3-rest-parameter-khong-co-default.js)

> **Tóm gọn 1 câu:** `null` không kích hoạt default, biểu thức default tính lại mỗi lần gọi, và rest parameter thì không có default — ba bẫy cần nhớ.

## Khi nào dùng

Mục này là "la bàn": những tình huống dưới đây là lúc default parameter đáng giá nhất.

- Function có nhiều optional params
- Config object pattern
- API wrapper với default options
- React component props

## Ví dụ

> 📄 **Code ví dụ:** [`examples/05-vi-du.js`](examples/05-vi-du.js)

> **Tóm gọn 1 câu:** Hàm có tham số tùy chọn — khai default ngay chữ ký là xong, đừng để dòng check `undefined` rải khắp thân hàm.

## Liên kết chéo

- Xem: `20_modern-javascript/04_enhanced-literals-default-params/01_enhanced-object-literals`
- Xem: `09_functions/01_parameters-and-arrow/06_function-parameters`
