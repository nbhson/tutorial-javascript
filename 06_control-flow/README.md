# Luồng điều khiển (Control Flow) — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này trả lời câu hỏi nền tảng: "chương trình biết đường nào mà chạy?" — giới thiệu control flow và ba cú pháp rẽ nhánh của JS. Đọc để nắm bức tranh lớn trước khi đi vào từng cú pháp.

**Control flow** (luồng điều khiển) là cách chương trình JavaScript **quyết định đoạn code nào sẽ chạy, và chạy theo thứ tự nào**. Mặc định, JavaScript chạy code **theo thứ tự từ trên xuống dưới** (sequential execution) — đây là dòng chảy mặc định. Khi cần thay đổi dòng chảy này, ta dùng **cấu trúc điều kiện** hoặc **vòng lặp**.

Ví von: code mặc định chạy như nước chảy suối từ trên núi xuống; cấu trúc điều kiện là đập chắn ngang suối — tới chỗ đập, nước (code) phải chọn luồng nào để đi tiếp.

Nhóm này tập trung vào **cấu trúc điều kiện** — công cụ cho phép chương trình **rẽ nhánh** (branching) dựa trên điều kiện đúng/sai. JavaScript cung cấp ba cú pháp điều kiện chính, mỗi cú pháp phù hợp một kiểu bài toán:

| Cú pháp | Mức độ linh hoạt | Trường hợp dùng tốt nhất |
|---|---|---|
| `if...else if...else` | Cao nhất | Điều kiện phức tạp, so sánh khoảng, kết hợp nhiều điều kiện |
| `switch...case` | Trung bình | So sánh **bằng** một giá trị với nhiều trường hợp rời rạc |
| Ternary (`? :`) | Thấp nhất | Chọn một trong hai giá trị, viết gọn trong một biểu thức |

> **Cách đọc bảng này:** xếp theo cột **Mức độ linh hoạt** từ cao xuống thấp — `if` là dao đa năng, `switch` là cốc phân loại đồ, ternary là công tắc hai chế độ. Chọn càng linh hoạt thì code càng dài, nên chọn "đủ dùng" là đẹp nhất.

Dưới bề mặt, mỗi cấu trúc điều kiện đều dựa trên **cơ chế đánh giá truthy/falsy** của JavaScript. Giá trị `true`, số khác 0, chuỗi khác rỗng, object — đều là truthy. Giá trị `false`, `0`, `NaN`, `""`, `null`, `undefined` — đều là falsy. Điều kiện trong `if` được JavaScript **ép ngầm thành boolean** thông qua cơ chế này.

**Tại sao có nhiều cách?** Vì mỗi cách tối ưu cho một tình huống khác nhau: `if` linh hoạt với so sánh `>` `<` `&&` `||`, `switch` gọn gàng khi so sánh nhiều giá trị cố định, ternary tiện lợi khi gán biến trong một dòng.

> **Tóm gọn 1 câu:** Control flow là hệ thống biển báo giao thông của code — mặc định chạy thẳng, gặp điều kiện thì rẽ nhánh, và có 3 cú pháp cho 3 cỡ ngã rẽ.

## 📐 Cấu trúc / Cú pháp

Mục này đi qua ba cú pháp một lượt — mỗi mục chốt vài dòng "cần nhớ", kèm link file code để chạy thử ngay.

### `if...else if...else`
> 📄 **Code ví dụ:** [`examples/01-if-else-if-else.js`](examples/01-if-else-if-else.js)
- Các nhánh `else if` chạy **theo thứ tự từ trên xuống** — nhánh đầu tiên **đúng** sẽ thắng, các nhánh sau bị bỏ qua.
- Không giới hạn số lượng `else if`.
- `else` là tùy chọn — có thể bỏ qua nếu không cần nhánh mặc định.

### `switch...case`
> 📄 **Code ví dụ:** [`examples/02-switch-case.js`](examples/02-switch-case.js)
- So sánh dùng **nghiêm ngặt** (`===`) — kiểu dữ liệu cũng phải khớp.
- `break` là **bắt buộc** nếu không muốn fall-through (chạy tiếp các case phía dưới).
- `default` là tùy chọn — chạy khi không có case nào khớp.
- Một giá trị có thể có nhiều `case` gộp chung hành vi (fall-through có chủ đích).

### Ternary (`? :`)
> 📄 **Code ví dụ:** [`examples/03-ternary.js`](examples/03-ternary.js)
- Là **expression** (trả về giá trị), không phải statement — có thể gán biến, truyền đối số.
- Chỉ hỗ trợ **2 nhánh** (đúng / sai) — không có `else if`.
- Có thể lồng nhau (`a ? b : c ? d : e`) nhưng **rất khó đọc** — không khuyến khích.

## ✅ Điểm mạnh

Mục này kể 9 lý do bộ công cụ rẽ nhánh của JS đầy đủ và dễ dùng — từ kiểm soát rõ ràng cho tới hỗ trợ JSX.
1. **Kiểm soát chương trình rõ ràng**: biết chính xác nhánh nào chạy trong tình huống nào — code dễ đọc, dễ debug.
2. **Ba cú pháp phủ hết mọi tình huống**: so sánh phức tạp → `if`, nhiều giá trị rời rạc → `switch`, biểu thức ngắn gọn → ternary.
3. **`switch` tránh được bẫy ép kiểu** của `==` — so sánh nghiêm ngặt `===` đảm bảo an toàn.
4. **Ternary viết gọn 1 dòng** — thay thế 5-7 dòng `if/else` thành một biểu thức, đặc biệt hữu ích khi gán biến.
5. **Kết hợp với toán tử logic** `&&`, `||`, `!` để viết điều kiện phức tạp một cách tự nhiên.
6. **Không giới hạn số nhánh `else if`** — có thể mở rộng logic dần mà không cần đổi cấu trúc.
7. **Fall-through trong `switch` có chủ đích** — gộp nhiều case cùng hành vi (`case 1: case 2: doSomething(); break;`).
8. **Ternary là expression** — có thể dùng trực tiếp trong JSX, template literal, hoặc làm đối số hàm.
9. **Readability cao** khi dùng đúng cú pháp: code tự nói lên ý đồ (switch cho giá trị cố định, if cho điều kiện linh hoạt).

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "ghi chú từ hiện trường tai nạn" — 7 bẫy với rẽ nhánh: quên `break`, truthy/falsy ngầm, ternary lồng sâu...

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Quên `break` trong `switch`** | Fall-through chạy tiếp các case phía sau, gây kết quả sai | Thêm `break` (hoặc `return`) vào cuối mỗi case |
| 2 | **`switch` dùng `===` nghiêm ngặt** | `"2"` không khớp với `2` → rơi vào `default` | Ép kiểu trước khi so, hoặc dùng số/string nhất quán |
| 3 | **`if (x)` kiểm tra truthy/falsy, không phải `x !== undefined`** | `0`, `""`, `null`, `NaN` đều falsy → nhánh else chạy oan | Kiểm tra tường minh: `x !== undefined`, `x != null` |
| 4 | **Ternary lồng nhau quá sâu** | Mất readability, khó bảo trì | Tách thành `if...else` hoặc hàm riêng khi lồng > 1 tầng |
| 5 | **`else if` không chạy đồng thời** | Nhánh đầu tiên đúng sẽ thắng, các nhánh sau dù đúng cũng bỏ qua | Đặt điều kiện theo thứ tự ưu tiên, hoặc gộp case |
| 6 | **Quên dấu `:` trong ternary** | SyntaxError ngay khi parse | Kiểm tra cú pháp `cond ? a : b` đủ 3 phần |
| 7 | **Side-effect trong ternary** | Gọi hàm có tác dụng phụ trong nhánh đúng/sai gây khó test | Ternary chỉ nên trả giá trị, không gọi hàm side-effect |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/04-bay-thuong-gap-han-che.js) · [Bẫy 2](examples/05-bay-thuong-gap-han-che.js) · [Bẫy 3](examples/06-bay-thuong-gap-han-che.js) · [Bẫy 4](examples/07-bay-thuong-gap-han-che.js) · [Bẫy 5](examples/08-bay-thuong-gap-han-che.js) · [Bẫy 6](examples/09-bay-thuong-gap-han-che.js) · [Bẫy 7](examples/10-bay-thuong-gap-han-che.js)

> **Tóm gọn 1 câu:** Bẫy điều kiện phần lớn đến từ hai chỗ: quên phanh (`break`) và JS tự ép truthy/falsy ngầm — nhớ hai điều này là tránh được phần lớn.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này là "8 tình huống đời thực" — từ thẩm định form, phân quyền cho tới render UI, mỗi tình huống chỉ rõ nên dùng cú pháp nào.

1. **Thẩm định form nhập liệu**: `if` kiểm tra email hợp lệ, password đủ mạnh, số điện thoại đúng định dạng — điều kiện phức tạp, cần nhiều nhánh.
2. **Xử lý quyền truy cập**: `switch` kiểm tra role (`"admin"`, `"editor"`, `"viewer"`) — mỗi role có hành vi khác nhau, so sánh bằng giá trị cố định.
3. **Render UI có điều kiện**: ternary chọn class CSS (`className={isActive ? "active" : "inactive"}`) — gán giá trị trong một dòng.
4. **Phân loại điểm số**: `if...else if` xếp loại (Giỏi ≥ 8, Khá ≥ 6.5, Trung bình ≥ 5, Yếu) — so sánh khoảng giá trị.
5. **Chọn nhánh theo mã trạng thái HTTP**: `switch` với `200`, `404`, `500` — mỗi mã có cách xử lý riêng.
6. **Gán giá trị mặc định**: ternary `const theme = userPref ? userPref : "dark"` — ngắn gọn, dễ đọc.
7. **Kiểm tra điều kiện kết hợp**: `if (age >= 18 && hasID)` — cần cả hai điều kiện cùng đúng.
8. **Ngày trong tuần / tháng trong năm**: `switch` với giá trị cố định 1-7 hoặc 1-12 — gọn gàng, dễ thêm case mới.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập 10 bài" — đi từ if/switch/ternary cơ bản tới guard clause và case gộp chung, mỗi bài một file code chạy ngay.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | `if...else` cơ bản | Rẽ nhánh điều kiện kinh điển | [📄 `11-...co-ban.js`](examples/11-vi-du-1-if-else-co-ban-file.js) |
| 2 | `switch...case` | Chọn nhánh theo giá trị cố định | [📄 `12-...case.js`](examples/12-vi-du-2-switch-case-file-2-switch.js) |
| 3 | Ternary cơ bản | Điều kiện rút gọn trong expression | [📄 `13-...3.js`](examples/13-vi-du-3-ternary-co-ban-file-3.js) |
| 4 | Ternary gán biến | Ứng dụng thực tế khi gán giá trị | [📄 `14-...dung.js`](examples/14-vi-du-4-ternary-gan-bien-ung-dung.js) |
| 5 | Switch với nhiều case gộp chung | Nhiều giá trị chung một hành vi | [📄 `15-...gop.js`](examples/15-vi-du-5-switch-voi-nhieu-case-gop.js) |
| 6 | If với điều kiện kết hợp | Logic phức tạp với `&&`, `\|\|` | [📄 `16-...ket.js`](examples/16-vi-du-6-if-voi-ieu-kien-ket.js) |
| 7 | Switch tránh được bẫy ép kiểu `==` | So sánh nghiêm ngặt an toàn | [📄 `17-...ep.js`](examples/17-vi-du-7-switch-tranh-uoc-bay-ep.js) |
| 8 | Ternary trong template literal | Nhúng điều kiện vào chuỗi | [📄 `18-...literal.js`](examples/18-vi-du-8-ternary-trong-template-literal.js) |
| 9 | If-elseif tối ưu thứ tự | Sắp xếp điều kiện theo tần suất | [📄 `19-...thu.js`](examples/19-vi-du-9-if-elseif-toi-uu-thu.js) |
| 10 | Dùng return thay else khi mọi nhánh đều return | Guard clause gọn gàng | [📄 `20-...khi.js`](examples/20-vi-du-10-dung-return-thay-else-khi.js) |

## 🔬 So sánh với alternatives

| Phương án | Ưu điểm | Nhược điểm | Nên dùng khi |
|---|---|---|---|
| `if...else` | Linh hoạt nhất, so sánh được mọi operator | Code dài hơn với nhiều giá trị cố định | Điều kiện phức tạp, so sánh khoảng |
| `switch...case` | Gọn gàng khi có nhiều giá trị rời rạc | Chỉ so sánh bằng `===`, không so sánh khoảng | Ngày trong tuần, mã trạng thái, role |
| Ternary | Một dòng, là expression | Chỉ 2 nhánh, khó đọc khi lồng nhau | Gán biến điều kiện ngắn, JSX/class |
| Map/Object lookup | Tra cứu O(1), code cực gọn | Không phù hợp với điều kiện phức tạp | Giá trị cố định → hành vi cố định |

> **Cách đọc bảng này:** mỗi hàng là một ứng viên cho vai trò rẽ nhánh — cột **Nên dùng khi** là câu trả lời trực tiếp. Đáng chú ý nhất là hàng cuối: khi chỉ "map" giá trị cố định sang hành vi, object lookup đôi khi gọn hơn cả switch.

## 📊 Performance & Best Practices

Mục này chốt quy tắc chọn cú pháp, tối ưu readability, và câu chuyện performance (spoiler: hầu như không đáng lo).

**Quy tắc chọn cú pháp**:
- 2-3 giá trị cố định → `switch` (rõ ràng, dễ đọc).
- Điều kiện phức tạp (kết hợp `&&`, `||`, `>` `<`) → `if...else`.
- Gán giá trị trong 1 dòng → ternary.
- Quá 5 case trong `switch` → cân nhắc dùng object lookup hoặc `if/else`.

**Tối ưu readability**:
- Đặt điều kiện chặt nhất lên đầu trong `if...else if`.
- Dùng `return` sớm thay `else` khi mỗi nhánh đều return (guard clause pattern).
- Tránh nest quá 2-3 tầng — refactor thành hàm riêng.
- Luôn có `default` trong `switch` để xử lý trường hợp không mong đợi.

**Benchmark** (không đáng kể trong hầu hết ứng dụng):
- `switch` nhanh hơn `if...else` khi số case nhiều (>5) vì engine tối ưu jump table.
- Ternary không ảnh hưởng performance — chỉ là syntax sugar cho if/else.

## 🔗 Liên kết chéo

Mục này là "bản chỉ đường" sang các bài thực hành chi tiết và chủ đề liên quan (loop, throw, toán tử logic).

- Xem chi tiết từng loại condition: `06_control-flow/01_conditionals/5_condition/` — `1_if.js`, `2_switch-case.js`, `3_toan-tu-3-ngoi.js`.
- Thực hành ternary trong browser: `06_control-flow/01_conditionals/03_ternary/app.js` + `index.html`.
- Kết hợp với vòng lặp: `05_loops-and-iterations/01_loops/` — loop thường đi kèm `if` bên trong thân.
- Xử lý lỗi khi điều kiện sai: `07_exceptional-handling/01_throw/` — throw lỗi khi điều kiện đầu vào không hợp lệ.
- Toán tử logic: `08_expressions-and-operators/01_operators/5_toan-tu-logical.js` — hiểu `&&`, `||`, `!` để viết điều kiện phức tạp.
