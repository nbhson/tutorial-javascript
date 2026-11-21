# Optional Chaining (?.)

## 🔑 Khái niệm

Mục này nói về cách "gõ cửa một cách lịch sự" khi đi xuống chuỗi property lồng nhau — đọc xong bạn sẽ không còn bị vấp `Cannot read properties of undefined` nữa.

Vấn đề cũ như thế nào? Khi bạn không chắc đối tượng có tồn tại hay không, mỗi lần chạm vào property là một lần có thể ngã: `user.address.city` nổ tung ngay nếu `address` là `undefined`. Optional chaining `?.` truy cập property/method **an toàn** — nếu bên trái là `null` hoặc `undefined` thì trả về `undefined` thay vì throw `TypeError`.

Hãy hình dung `?.` như người giao hàng kiên nhẫn: nếu không có địa chỉ ở mỗi nấc, họ lặng lẽ quay về (trả `undefined`) chứ không đập cửa la ó (throw lỗi).

> 📄 **Code ví dụ:** [`examples/01-khai-niem.js`](examples/01-khai-niem.js)

Hỗ trợ:
- Property access: `obj?.prop`
- Element access: `arr?.[i]`
- Function call: `fn?.()`
- Method chain: `obj?.method?.()`

> **Tóm gọn 1 câu:** `?.` là "gõ cửa an toàn" — gặp `null`/`undefined` ở nấc nào thì dừng nấc đó, trả `undefined` thay vì nổ lỗi.

## ✅ Điểm mạnh

Mục này điểm lại những lợi ích cụ thể của `?.` — đọc để hiểu vì sao nên ưu tiên nó thay vì chuỗi check `&&` rải rác.

- Ngăn `Cannot read properties of undefined` crash
- Code ngắn gọn, đọc tự nhiên
- Kết hợp `??` default value đẹp
- Short-circuit: dừng chain ngay khi gặp nullish

Điểm cuối rất quan trọng: giống như chuỗi đèn nháy — một bóng cháy (`null`) là cả chuỗi phía sau tắt luôn, không đoạn nào chạy tiếp.

> **Tóm gọn 1 câu:** `?.` vừa cứu bạn khỏi crash, vừa cho code đọc êm như câu kể chuyện.

## ⚠️ Bẫy thường gặp

Ba cái bẫy dưới đây đều xuất phát từ việc hiểu sai `?.` "kiểm tra được gì". Đọc để không dùng nhầm chỗ.

### Bẫy 1: Chỉ check nullish, không check falsy

`?.` chỉ quan tâm `null`/`undefined`, không hề quan tâm `0`, `""`, `false` — giống như bảo vệ chỉ chặn đúng hai gương mặt cấm cửa, còn những vị khách khác vẫn được vào kể cả khi "hơi đáng ngờ".

> 📄 **Code ví dụ:** [`examples/02-bay-1-chi-check-nullish-khong-check-falsy.js`](examples/02-bay-1-chi-check-nullish-khong-check-falsy.js)

### Bẫy 2: Optional call với không phải function

`fn?.()` vẫn bùng nổ nếu `fn` tồn tại nhưng không phải hàm — người có mặt ở nhà không có nghĩa là họ biết trả lời điện thoại.

> 📄 **Code ví dụ:** [`examples/03-bay-2-optional-call-voi-khong-phai-function.js`](examples/03-bay-2-optional-call-voi-khong-phai-function.js)

### Bẫy 3: Không dùng thay thế && cho điều kiện

`?.` sinh ra để truy cập an toàn, không phải để viết điều kiện — dùng sai chỗ là code đọc khó hiểu hơn chứ không an toàn hơn.

> 📄 **Code ví dụ:** [`examples/04-bay-3-khong-dung-thay-the-cho-ieu.js`](examples/04-bay-3-khong-dung-thay-the-cho-ieu.js)

> **Tóm gọn 1 câu:** `?.` chỉ cúp electric khi gặp `null`/`undefined` — ngoài ra mọi giá trị (kể cả falsy) vẫn đi tiếp bình thường.

## 💡 Khi nào dùng

Mục này là "la bàn": những tình huống dưới đây là lúc `?.` đắt giá nhất.

- Access nested API response có thể thiếu field
- Optional method call
- Safe array access với index có thể out-of-bounds
- Deep property chain với optional segments

## 🎯 Ví dụ

> 📄 **Code ví dụ:** [`examples/05-vi-du.js`](examples/05-vi-du.js)

> **Tóm gọn 1 câu:** Dữ liệu từ API hay chuỗi property sâu — chỗ nào "không chắc có", chỗ đó nên có `?.`.

## 🔗 Liên kết chéo
- Xem: `20_modern-javascript/03_optional-chaining-nullish/02_nullish-coalescing`
- Xem: `04_equality-comparisons/01_loose-strict`
