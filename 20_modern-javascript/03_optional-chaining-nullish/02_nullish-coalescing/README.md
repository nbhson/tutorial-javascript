# Nullish Coalescing (??)

## Khái niệm

Mục này nói về cách đặt "giá trị dự phòng" một cách thông minh — đọc xong bạn sẽ biết `??` khác `||` ở đâu và vì sao nó cứu được những bug tinh vi.

`a ?? b` trả về `b` **chỉ khi** `a` là `null` hoặc `undefined`. Khác với `||` -- `||` trả `b` khi `a` là **bất kỳ falsy value** nào (`0`, `""`, `false`, `NaN`).

Hãy hình dung: `||` là nhân viên dễ dãi — thấy hàng nào "tạm được" là lập tức thay hàng khác; còn `??` là nhân viên cẩn thận — chỉ đổi hàng khi kệ thật sự trống rỗng (không có gì để bán). Chính vì vậy `0 ?? 100` vẫn giữ nguyên số `0`, trong khi `0 || 100` lại âm thầm đổi thành `100` — bug kinh điển của việc đặt mặc định cho số.

> 📄 **Code ví dụ:** [`examples/01-khai-niem.js`](examples/01-khai-niem.js)

> **Tóm gọn 1 câu:** `??` chỉ thay thế khi giá trị thật sự "trống" (`null`/`undefined`), còn `0`, `""`, `false` vẫn được tôn trọng là giá trị hợp lệ.

## Điểm mạnh

Mục này tổng hợp lợi ích cụ thể của `??` — đọc để biết nó giải quyết đúng những "nỗi đau" nào của `||`.

- Phân biệt đúng `null`/`undefined` vs giá trị hợp lệ (0, "", false)
- Mặc định value an toàn cho form input, config
- Thay thế pattern `var = var || default` gây bug

> **Tóm gọn 1 câu:** `??` cho bạn phép đặt mặc định mà không âm thầm "nuốt" các giá trị falsy hợp lệ.

## Bẫy thường gặp

Hai bẫy dưới đây xoay quanh thứ tự tính toán và phạm vi áp dụng. Đọc để không đặt `??` sai chỗ.

### Bẫy 1: Precedence thấp hơn && / ||

`??` có độ ưu tiên thấp — giống như người xếp hàng cuối cùng, muốn đi trước phải "xếp lịch" bằng ngoặc rõ ràng, nếu không JS sẽ thẳng tay báo lỗi cú pháp khi trộn lẫn với `&&`/`||` mà không có ngoặc.

> 📄 **Code ví dụ:** [`examples/02-bay-1-precedence-thap-hon.js`](examples/02-bay-1-precedence-thap-hon.js)

### Bẫy 2: Không thay thế || cho mọi trường hợp

`??` không phải "bản nâng cấp" thay thế được `||` mọi nơi — khi bạn chủ động muốn coi mọi falsy đều là "không có" (ví dụ rỗng string thì fallback), `||` vẫn là đúng người đúng việc.

> 📄 **Code ví dụ:** [`examples/03-bay-2-khong-thay-the-cho-moi-truong.js`](examples/03-bay-2-khong-thay-the-cho-moi-truong.js)

> **Tóm gọn 1 câu:** `??` không phải viên đạn bạc — nhớ precedence thấp (dùng ngoặc) và biết lúc nào `||` vẫn là lựa chọn đúng.

## Khi nào dùng

Mục này là "la bàn" chọn việc: nếu bạn đang làm một trong các việc dưới đây, `??` là lựa chọn an toàn hơn `||`.

- Default config value cho số (0 là hợp lệ)
- Form input default text
- API response fallback
- Kết hợp với optional chaining: `user?.name ?? "Guest"`

Cặp đôi `?.` + `??` như hai người gác cổng nối tiếp nhau: `?.` an toàn đi tới nơi, `??` đứng sẵn đưa giá trị dự phòng nếu nơi đó trống.

## Ví dụ

> 📄 **Code ví dụ:** [`examples/04-vi-du.js`](examples/04-vi-du.js)

> **Tóm gọn 1 câu:** Mặc định cho số, config, form — chỗ nào `0` và `""` là giá trị thật, chỗ đó nên dùng `??`.

## Liên kết chéo

- Xem: `20_modern-javascript/03_optional-chaining-nullish/01_optional-chaining`
- Xem: `20_modern-javascript/05_misc/01_logical-or` (|| vs &&)
