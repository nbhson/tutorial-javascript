# Vòng Lặp (Loops) — Thực hành chi tiết — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu bộ "7 bài tập thực hành" về vòng lặp — mỗi file một loại loop, xếp từ dễ tới khó. Đọc để biết lộ trình tập luyện trước khi mở từng file ra chạy.

Thư mục này chứa **7 file thực hành** các loại vòng lặp cơ bản nhất trong JavaScript, được sắp xếp theo thứ tự độ phức tạp tăng dần. Mỗi file `.js` minh họa một khái niệm riêng biệt, chạy độc lập được bằng `node <tên-file>.js`.

JavaScript có 5 loại vòng lặp chính, và thư mục này cover đầy đủ:

| File | Loại vòng lặp | Đặc điểm then chốt |
|---|---|---|
| `1_for.js` | `for` | Đếm từ 0 đến N, kiểm tra điều kiện trước mỗi lần lặp |
| `2_for-in.js` | `for...in` | Duyệt **key** của object / index của mảng / vị trí ký tự của string |
| `3_for-of.js` | `for...of` | Duyệt **value** của iterable (array, string, Set, Map...) |
| `4_while.js` | `while` | Kiểm tra điều kiện **trước** khi chạy thân — có thể không chạy lần nào |
| `5_do-while.js` | `do...while` | Chạy thân **trước**, rồi kiểm tra — luôn chạy ít nhất 1 lần |
| `6_break-continue.js` | `break` / `continue` | Điều khiển luồng: thoát sớm hoặc bỏ qua iter hiện tại |
| `7_lap-long-nhau.js` | Nested loop | Vòng lặp trong vòng lặp — duyệt cấu trúc 2 chiều |

> **Cách đọc bảng này:** đây là "thực đơn 7 món" — mỗi dòng một file, cột **Đặc điểm then chốt** chính là "mùi vị" của món đó. Chọn file theo đúng thứ tự từ trên xuống sẽ học mượt nhất.

**Khác biệt cốt lõi giữa `while` và `do...while`**: nếu điều kiện sai từ đầu (`i < 0` với `i = 5`), `while` không chạy lần nào, còn `do...while` vẫn chạy đúng 1 lần rồi mới kiểm tra. Đây là khác biệt quan trọng nhất trong việc chọn loại vòng lặp.

**Khác biệt then chốt giữa `for...in` và `for...of`**:
- `for...in`: trả về **key** (dạng chuỗi `"0"`, `"name"`...) — phù hợp object, không phải array thuần.
- `for...of`: trả về **value** thực tế (`"HTML"`, `1`, ký tự...) — phù hợp array, string, và mọi iterable.

> **Tóm gọn 1 câu:** Vòng lặp là cách bảo máy "làm đi làm lại việc này" — `for...in` lấy nhãn tủ, `for...of` lấy đồ trong tủ, `while` hỏi trước làm sau, `do...while` làm trước hỏi sau.

## 📐 Cấu trúc / Cú pháp

Mục này đi qua từng file một — mỗi mục ngắn gọn nói cú pháp "đặc trưng" của loại loop đó, kèm link file code để mở chạy ngay.

### `1_for.js` — For kinh điển
> 📄 **Code ví dụ:** [`examples/01-1-for-js-for-kinh-ien.js`](examples/01-1-for-js-for-kinh-ien.js)
- Ba phần trong `()` cách nhau bởi `;`: **khởi tạo**, **điều kiện**, **bước nhảy**.
- Ba phần đều **tùy chọn** — `for (;;) {}` là vòng lặp vô hạn (cần `break` bên trong).

### `2_for-in.js` — Duyệt key
> 📄 **Code ví dụ:** [`examples/02-2-for-in-js-duyet-key.js`](examples/02-2-for-in-js-duyet-key.js)
- Với **object**: `key` là tên thuộc tính (chuỗi).
- Với **mảng**: `key` là index dạng chuỗi (`"0"`, `"1"`).
- Với **string**: `key` là vị trí ký tự (`"0"`, `"1"`...).

### `3_for-of.js` — Duyệt value
> 📄 **Code ví dụ:** [`examples/03-3-for-of-js-duyet-value.js`](examples/03-3-for-of-js-duyet-value.js)
- **Không dùng trực tiếp cho object thường**:
  > 📄 **Code ví dụ:** [`examples/04-3-for-of-js-duyet-value.js`](examples/04-3-for-of-js-duyet-value.js)

### `4_while.js` — While
> 📄 **Code ví dụ:** [`examples/05-4-while-js-while.js`](examples/05-4-while-js-while.js)

### `5_do-while.js` — Do...while
> 📄 **Code ví dụ:** [`examples/06-5-do-while-js-do-while.js`](examples/06-5-do-while-js-do-while.js)

### `6_break-continue.js` — Break / Continue
> 📄 **Code ví dụ:** [`examples/07-6-break-continue-js-break-continue.js`](examples/07-6-break-continue-js-break-continue.js)

### `7_lap-long-nhau.js` — Nested Loop
> 📄 **Code ví dụ:** [`examples/08-7-lap-long-nhau-js-nested-loop.js`](examples/08-7-lap-long-nhau-js-nested-loop.js)

## ✅ Điểm mạnh

Mục này tóm tắt vì sao bộ thực hành này được "bày" như vậy — 8 lý do từ cách chia file cho tới giá trị debugging.

1. **Mỗi file một chủ đề** — học từng khái niệm riêng lẻ, không bị quá tải thông tin.
2. **Sắp xếp theo độ phức tạp tăng dần** — từ đơn giản nhất (`for`) đến phức tạp nhất (nested loop).
3. **Chạy độc lập** — mỗi file có thể chạy bằng `node <file>.js` để quan sát kết quả ngay.
4. **Dữ liệu thực tế** — object thông tin cá nhân, mảng ngôn ngữ lập trình, ma trận số.
5. **Minh họa rõ sự khác biệt** — cùng một bài toán (duyệt mảng) nhưng `for...in` vs `for...of` cho kết quả khác nhau, giúp người học ghi nhớ sâu.
6. **Ghép cặp trực tiếp lý thuyết — thực hành** — mỗi khái niệm trong tài liệu roadmap.sh đều có file demo tương ứng.
7. **File nhỏ, dễ đọc** — không có boilerplate thừa, tập trung vào cú pháp cần học.
8. **Hello world của debugging** — chạy từng file giúp người mới làm quen với terminal và Node.js.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "ghi chú từ hiện trường tai nạn" — 7 bẫy kinh điển với vòng lặp, kèm file code tái hiện lỗi để bạn nhìn thấy tận mắt.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|---|---|---|
| 1 | Quên `let` trong `for` | Dùng `var` khiến biến đếm rò rỉ ra ngoài scope | Dùng `let`/`const` khai báo biến đếm — [📄 `09-...che.js`](examples/09-bay-thuong-gap-han-che.js) |
| 2 | `for...in` trên mảng có ô trống | Chỉ lặp qua ô có giá trị thực, bỏ qua ô `empty` | Dùng `for...of` hoặc `Object.keys()` — [📄 `10-...che.js`](examples/10-bay-thuong-gap-han-che.js) |
| 3 | `for...in` duyệt prototype chain | Thuộc tính thêm vào prototype cũng xuất hiện | Kiểm tra `hasOwnProperty()` hoặc dùng `Object.keys()` — [📄 `11-...che.js`](examples/11-bay-thuong-gap-han-che.js) |
| 4 | Dùng `for...of` trực tiếp trên object thường | Throw TypeError | Convert trước bằng `Object.values()`/`Object.entries()` — [📄 `12-...che.js`](examples/12-bay-thuong-gap-han-che.js) |
| 5 | Nested loop O(n²) | Dữ liệu lớn khiến chương trình chậm nghiêm trọng | Giới hạn 2-3 tầng; với >10k phần tử cân nhắc Map/Set — [📄 `13-...che.js`](examples/13-bay-thuong-gap-han-che.js) |
| 6 | Nhầm `break` và `continue` | `break` thoát hoàn toàn, `continue` chỉ bỏ qua iter hiện tại; đặt `continue` sau `break` là dead code | Nắm rõ khác biệt, không đặt `continue` sau `break` trong cùng iter |
| 7 | Vòng `while` vô hạn do quên cập nhật biến | Điều kiện luôn luôn đúng | Luôn cập nhật biến điều kiện trong thân vòng lặp — [📄 `14-...che.js`](examples/14-bay-thuong-gap-han-che.js) |

## 💡 Khi nào dùng

Mục này là "la bàn chọn loop" — mỗi dòng ghép một loại vòng lặp với tình huống phù hợp nhất của nó.

- `for` — khi biết trước **số lần lặp** (duyệt mảng theo index, in bảng cửu chương).
- `for...in` — khi cần **liệt kê key** của object (duyệt config, liệt kê thuộc tính).
- `for...of` — khi cần **lấy từng value** của array/string/Set/Map (biến đổi, tính tổng).
- `while` — khi **chưa biết số lần lặp**, chỉ biết điều kiện dừng (chờ API phản hồi, retry logic).
- `do...while` — khi thân **bắt buộc chạy ít nhất 1 lần** (menu, input validation, poll).
- `break`/`continue` — khi cần **thoát sớm** hoặc **bỏ qua** phần tử không phù hợp.
- Nested loop — khi xử lý **bảng 2 chiều** (ma trận, grid, cờ vua, render canvas).

> **Tóm gọn 1 câu:** Chọn loop như chọn xe: biết trước chặng đường dùng `for`, chỉ biết điểm dừng dùng `while`, cần dừng giữa chừng thì `break` là phanh.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập 10 bài" — đi từ in 5 số đơn giản tới ma trận và bảng cửu chương, mỗi bài một file code mở chạy ngay.

| # | Ví dụ | Nội dung | Code |
|---|---|---|---|
| 1 | `for` — In 5 số (file `1_for.js`) | Vòng lặp `for` kinh điển, đếm từ 0 đến 4 | [📄 `15-...file.js`](examples/15-vi-du-1-for-in-5-so-file.js) |
| 2 | `for...in` — Duyệt object (file `2_for-in.js`) | Dùng `for...in` để duyệt key của object | [📄 `16-...file.js`](examples/16-vi-du-2-for-in-duyet-object-file.js) |
| 3 | `for...in` trên string (file `2_for-in.js`) | Dùng `for...in` để duyệt vị trí ký tự của string | [📄 `17-...file.js`](examples/17-vi-du-3-for-in-tren-string-file.js) |
| 4 | `for...of` — Duyệt value của mảng (file `3_for-of.js`) | Dùng `for...of` để lấy từng value của mảng | [📄 `18-...cua.js`](examples/18-vi-du-4-for-of-duyet-value-cua.js) |
| 5 | `for...of` trên object (phải convert trước) (file `3_for-of.js`) | `for...of` trên object sau khi convert bằng `Object.values()` | [📄 `19-...phai.js`](examples/19-vi-du-5-for-of-tren-object-phai.js) |
| 6 | `while` (file `4_while.js`) | Vòng lặp `while` khi chưa biết trước số lần lặp | [📄 `20-...e-js.js`](examples/20-vi-du-6-while-file-4-while-js.js) |
| 7 | `do...while` (file `5_do-while.js`) | Vòng lặp `do...while` luôn chạy ít nhất 1 lần | [📄 `21-...5-do.js`](examples/21-vi-du-7-do-while-file-5-do.js) |
| 8 | `break` và `continue` (file `6_break-continue.js`) | Điều khiển luồng với `break` và `continue` | [📄 `22-...e-6.js`](examples/22-vi-du-8-break-va-continue-file-6.js) |
| 9 | Nested loop — duyệt ma trận 3×3 (file `7_lap-long-nhau.js`) | Vòng lặp lồng nhau duyệt ma trận 3×3 | [📄 `23-...tran.js`](examples/23-vi-du-9-nested-loop-duyet-ma-tran.js) |
| 10 | In bảng cửu chương với nested loop (tự mở rộng) | In bảng cửu chương bằng nested loop | [📄 `24-...voi.js`](examples/24-vi-du-10-in-bang-cuu-chuong-voi.js) |

## 🔬 So sánh với alternatives

Mục này đối chiếu loop "thuần" với các phương án thay thế (forEach, map, filter...) — đọc để chọn đúng công cụ thay vì lạm dụng một loại.

| Tình huống | Loop nào nên dùng | Lý do |
|---|---|---|
| Duyệt mảng theo index | `for` hoặc `for...of` | `for` cho index, `for...of` cho value — cả hai đều đúng |
| Duyệt object keys | `for...in` | Thiết kế riêng cho object enumeration |
| Duyệt object values | `for...of` + `Object.values()` | Không thể `for...of` trực tiếp object |
| Lặp cho đến điều kiện sai | `while` | Kiểm tra điều kiện trước, linh hoạt |
| Luôn chạy ít nhất 1 lần | `do...while` | Thân chạy trước, điều kiện kiểm tra sau |
| Dừng sớm khi tìm thấy | `for` + `break` | `break` thoát ngay, tiết kiệm thời gian |
| Bỏ qua phần tử không phù hợp | `for` + `continue` | Tiếp tục iter tiếp theo mà không thoát |

> **Cách đọc bảng này:** cột **Tình huống** là câu hỏi, cột **Loop nào nên dùng** là câu trả lời, cột **Lý do** là lời giải thích ngắn. Tìm hàng khớp với bài toán của bạn là xong.

## 📊 Performance & Best Practices

Mục này là "tủ mẹo của thợ lành nghề" — quy tắc vàng, danh sách best practices, và số benchmark để bạn biết loop nào nhanh hơn.

**Quy tắc vàng**: dùng đúng loại loop cho đúng bài toán.

- **Với mảng/array-like**: ưu tiên `for` (nhanh nhất) hoặc `for...of` (sạch nhất).
- **Với object**: dùng `for...in` + `hasOwnProperty()`, hoặc `Object.keys()/values()/entries()` + `for...of`.
- **Với string**: dùng `for...of` (dùng được với unicode đúng đắn) thay `for...in`.
- **Tránh nested loop quá sâu**: giới hạn 2-3 tầng; với dữ liệu lớn (>10k), cân nhắc dùng Map/Set để giảm O(n²).
- **Luôn dùng `let`/`const` trong `for`**: `var` rò rỉ biến ra ngoài scope, gây bug khó tìm.
- **Đặt điều kiện dừng rõ ràng**: kiểm tra lại biến đếm có tiến về điều kiện dừng hay không.

**Benchmark tương đối** (1 triệu lần lặp, Node.js V8):
- `for` (kinh điển):tốc độ cơ bản 1x
- `for...of`: ~1.1x (chậm hơn ~10%)
- `while`: ~1.05x
- `for...in` (trên object): ~1.3x
- `for...in` (trên mảng có prototype Pollution): ~2x+

> **Cách đọc bảng này:** `1x` là mốc chuẩn — số càng lớn nghĩa là càng chậm so với `for` kinh điển. Nhưng khoan vội tối ưu: chênh lệch ở đây là nano-giây, chỉ đáng chú ý với vòng lặp triệu lần.

## 🔗 Liên kết chéo

Mục này là "bản chỉ đường" sang các chủ đề hay đi kèm vòng lặp: điều kiện, callback, arrow function và closure.

- So sánh với **Control Flow (if/switch)**: `06_control-flow/01_conditionals/5_condition/1_if.js` — loop thường đi kèm điều kiện `if` bên trong thân.
- So sánh với **Callbacks**: `09_functions/01_parameters-and-arrow/01_callbacks/` — `forEach`/`map`/`filter` là vòng lặp dạng callback.
- So sánh với **Arrow Functions**: `09_functions/01_parameters-and-arrow/03_arrow-functions/` — arrow function thường đi kèm callback trong loop.
- So sánh với **Scope & Closure**: `09_functions/02_scope-closure-strict-mode/03_closure/` — biến trong vòng lặp `var` bị closure bắt hold, dẫn đến bug kinh điển.
