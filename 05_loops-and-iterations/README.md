# Vòng Lặp và Lặp (Loops & Iterations) — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này trả lời câu hỏi nền tảng nhất: vòng lặp là gì, JS cho bạn mấy loại, và mỗi loại "sinh ra để làm gì". Đọc để định hướng trước khi đi vào từng cú pháp.

**Vòng lặp (loop)** là cơ chế cho phép JavaScript thực hiện **lặp đi lặp lại một khối lệnh** nhiều lần mà không cần viết lặp lại cùng một đoạn code. Dưới nền tảng, mỗi lần vòng lặp chạy, JavaScript engine (V8, SpiderMonkey, JavaScriptCore...) tạo ra một **execution context** mới trong call stack, đánh giá điều kiện, thực thi thân vòng lặp, rồi quay lại kiểm tra điều kiện lần nữa. Nếu không có cơ chế dừng, loop sẽ chạy vô hạn và chiếm toàn bộ main thread — trình duyệt sẽ hiển thị "trang web đang bận" và người dùng có thể phải đóng tab.

Ví von cho dễ hình dung: vòng lặp như chiếc máy chạy bộ — bạn đặt sẵn quãng đường (điều kiện), máy cứ bước từng bước (mỗi iteration) cho tới khi hết quãng; quên đặt điểm dừng thì chân bạn chạy mãi (và trình duyệt "đứng hình").

JavaScript cung cấp **5 loại vòng lặp chính**, mỗi loại tối ưu cho một kịch bản khác nhau:

| Cú pháp | Mục đích | Khi nào nên dùng |
|---|---|---|
| `for` | Lặp với bộ đếm rõ ràng | Biết trước số lần lặp, cần truy cập index |
| `while` | Lặp khi điều kiện đúng | Chưa biết số lần, chỉ biết điều kiện dừng |
| `do...while` | Lặp ít nhất 1 lần | Luôn cần chạy thân trước rồi mới kiểm tra |
| `for...in` | Duyệt key của object | Khi cần liệt kê tên thuộc tính (property keys) |
| `for...of` | Duyệt value của iterable | Khi cần từng giá trị thực tế (array, string, Set, Map) |

> **Cách đọc bảng này:** đây là "menu 5 món" — cột **Khi nào nên dùng** chính là gợi ý đặt món: biết trước số lần thì `for`, chỉ biết điều kiện dừng thì `while`, v.v. Đọc cột phải trước nếu đang phân vân chọn loop.

**Khác biệt then chốt**: `for...in` trả về **key dạng chuỗi** (`"0"`, `"name"`, ...), còn `for...of` trả về **giá trị thực** (số, object, ký tự...). Đây là nguồn lỗi phổ biến nhất: dùng nhầm `for...in` để duyệt mảng khiến index bị ép thành chuỗi, gây khó khăn khi tính toán số học.

> **Tóm gọn 1 câu:** Vòng lặp là máy chạy bộ cho code — 5 kiểu máy cho 5 kiểu quãng đường, nhớ `for...in` lấy nhãn còn `for...of` lấy đồ là tránh được lỗi phổ biến nhất.

## 📐 Cấu trúc / Cú pháp

Mục này đi qua từng loại loop một — mỗi mục gói gọn cú pháp, cách vận hành và những lưu ý "muốn sống sót thì phải nhớ".

### `for` — Vòng lặp đếm kinh điển
> 📄 **Code ví dụ:** [`examples/01-for-vong-lap-em-kinh-ien.js`](examples/01-for-vong-lap-em-kinh-ien.js)
- `khởi_tạo`: chạy **1 lần duy nhất** trước khi vòng lặp bắt đầu.
- `điều_kiện`: được đánh giá **trước mỗi lần lặp**; nếu sai (`false`) thì dừng.
- `bước_nhảy`: chạy **sau mỗi lần lặp** hoàn tất.

### `while` — Vòng lặp theo điều kiện
> 📄 **Code ví dụ:** [`examples/02-while-vong-lap-theo-ieu-kien.js`](examples/02-while-vong-lap-theo-ieu-kien.js)
Điều kiện được kiểm tra **trước** thân — nếu sai ngay từ đầu, thân **không bao giờ chạy**.

### `do...while` — Đảm bảo chạy ít nhất 1 lần
> 📄 **Code ví dụ:** [`examples/03-do-while-am-bao-chay-it-nhat-1.js`](examples/03-do-while-am-bao-chay-it-nhat-1.js)
Thân luôn chạy **ít nhất 1 lần** trước khi điều kiện được kiểm tra.

### `for...in` — Duyệt key
> 📄 **Code ví dụ:** [`examples/04-for-in-duyet-key.js`](examples/04-for-in-duyet-key.js)
- Duyệt qua **tất cả enumerable keys**, kể cả **thuộc tính kế thừa** từ prototype chain.
- **Luôn dùng `hasOwnProperty()`** để lọc chỉ các thuộc tính trực tiếp:
  > 📄 **Code ví dụ:** [`examples/05-for-in-duyet-key.js`](examples/05-for-in-duyet-key.js)

### `for...of` — Duyệt value
> 📄 **Code ví dụ:** [`examples/06-for-of-duyet-value.js`](examples/06-for-of-duyet-value.js)
- Duyệt qua **giá trị** của các đối tượng iterable: `Array`, `String`, `Map`, `Set`, `arguments`, DOM NodeList.
- **Không dùng trực tiếp cho object thường** — phải chuyển qua `Object.keys()`, `Object.values()`, hoặc `Object.entries()`.

### `break` và `continue`
> 📄 **Code ví dụ:** [`examples/07-break-va-continue.js`](examples/07-break-va-continue.js)
- `break`: thoát ngay khỏi vòng lặp.
- `continue`: bỏ qua phần còn lại của lần lặp hiện tại, nhảy sang lần lặp tiếp theo.
- Cả hai đều **có thể chỉ định label** để thoát/bỏ qua vòng lặp ngoài (advanced).

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này kể 10 lý do vòng lặp là "vũ khí cơ bản nhưng mạnh nhất" của mọi ngôn ngữ lập trình.
1. **Giảm thiểu code lặp**: thay vì viết 100 dòng để in 100 số, chỉ cần 3-5 dòng với vòng lặp — code ngắn gọn, dễ bảo trì.
2. **Linh hoạt theo ngữ cảnh**: mỗi loại loop sinh ra để giải quyết một tình huống cụ thể, chọn đúng loại giúp code tự nhiên, dễ đọc.
3. **Duyệt object theo key/value**: `for...in` cho key, `for...of` cho value — phân biệt rõ ràng tránh bug.
4. **Hỗ trợ điều khiển luồng**: `break` và `continue` cho phép dừng sớm hoặc bỏ qua phần tử không phù hợp.
5. **Lồng nhau (nested)**: giải quyết bài toán 2 chiều như ma trận, bảng điểm, cờ vua, grid layout.
6. **Nền tảng thuật toán**: mọi giải thuật tìm kiếm, sắp xếp, lọc dữ liệu đều dựa trên vòng lặp ở tầng thấp.
7. **Tương thích ngược**: `for`, `while`, `for...in`, `for...of` đều hoạt động trên mọi trình duyệt và Node.js.
8. **Kết hợp hàm cao cấp**: `forEach`, `map`, `filter` thực chất là sugar trên `for`/`for...of` — hiểu loop giúp hiểu sâu các phương thức mảng.
9. **Hiệu năng tốt**: `for` kinh điển thường nhanh nhất vì engine tối ưu tốt cho pattern đếm số.
10. **Dễ debug**: mỗi lần lặp chạy tuần tự, có thể đặt breakpoint hoặc `console.log` để theo dõi trạng thái biến.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "ghi chú từ hiện trường tai nạn" — 8 bẫy khiến vòng lặp treo máy, rò rỉ biến hoặc chạy sai kết quả, kèm code tái hiện từng lỗi.

1. **Vòng lặp vô hạn**: quên điều kiện dừng hoặc quên tăng biến đếm → treo browser.
   > 📄 **Code ví dụ:** [`examples/08-bay-thuong-gap-han-che.js`](examples/08-bay-thuong-gap-han-che.js)

2. **`for...in` duyệt cả prototype**: thuộc tính kế thừa từ prototype chain cũng xuất hiện.
   > 📄 **Code ví dụ:** [`examples/09-bay-thuong-gap-han-che.js`](examples/09-bay-thuong-gap-han-che.js)

3. **`for...in` trên mảng với ô trống**: chỉ lặp qua ô có giá trị thực, bỏ qua ô `empty`.
   > 📄 **Code ví dụ:** [`examples/10-bay-thuong-gap-han-che.js`](examples/10-bay-thuong-gap-han-che.js)

4. **Nhầm `for...in` vs `for...of`**: `for...in` trả key (chuỗi), `for...of` trả value.
   > 📄 **Code ví dụ:** [`examples/11-bay-thuong-gap-han-che.js`](examples/11-bay-thuong-gap-han-che.js)

5. **`let` trong vòng `for` bị closure bắt hold**: `var` chia sẻ cùng 1 biến trên các lần lặp.
   > 📄 **Code ví dụ:** [`examples/12-bay-thuong-gap-han-che.js`](examples/12-bay-thuong-gap-han-che.js)

6. **Dùng `break` trước `continue` trong cùng iter**: `continue` bị bỏ qua vì vòng đã exit.
   > 📄 **Code ví dụ:** [`examples/13-bay-thuong-gap-han-che.js`](examples/13-bay-thuong-gap-han-che.js)

7. **`for...of` không hoạt động trên plain object**: object thường không phải iterable.
   > 📄 **Code ví dụ:** [`examples/14-bay-thuong-gap-han-che.js`](examples/14-bay-thuong-gap-han-che.js)

8. **Nested loop O(n²)**: lồng quá nhiều vòng lặp với dữ liệu lớn sẽ chậm nghiêm trọng.
   > 📄 **Code ví dụ:** [`examples/15-bay-thuong-gap-han-che.js`](examples/15-bay-thuong-gap-han-che.js)

> **Tóm gọn 1 câu:** Đa số bẫy của loop đều chung gốc: điều kiện dừng sai hoặc chọn sai loại loop — kiểm soát được hai thứ đó là gần như vô địch.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này là "8 tình huống đời thực" — mỗi dòng một bài toán quen thuộc (bảng cửu chương, input validation, duyệt DOM...) và loop nào giải nó gọn nhất.

1. **In bảng cửu chương**: `for` với hai vòng lồng nhau, một biến đếm hàng, một biến đếm cột — vì biết trước kích thước 9×9.
2. **Duyệt mảng để tính tổng**: `for...of` lấy từng số, cộng dồn — đơn giản hơn `reduce` khi cần debug trung gian.
3. **Lặp cho đến khi dữ liệu hợp lệ** (input validation): `while` chờ người dùng nhập đúng email format — không biết trước cần bao nhiêu lần thử.
4. **Hiển thị menu luôn hỏi lại**: `do...while` — bắt buộc hiện menu ít nhất 1 lần rồi mới kiểm tra chọn hợp lệ.
5. **Duyệt properties của object cấu hình**: `for...in` + `hasOwnProperty` — khi cấu hình có thể thêm bớt key động.
6. **Duyệt DOM NodeList**: `for...of` vòng qua các phần tử `document.querySelectorAll('.item')` — NodeList là iterable.
7. **Ma trận / bảng 2 chiều**: nested `for` — tính tổng ma trận, in bàn cờ, thuật toán pathfinding.
8. **Tìm kiếm phần tử đầu tiên thỏa điều kiện**: `for` + `break` — dừng ngay khi tìm thấy để tiết kiệm thời gian.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập 10 bài" — mỗi bài demo một loại loop với dữ liệu thực tế, mở file code kèm theo để chạy và tự tay sửa.

### Ví dụ 1: `for` cơ bản — In 5 số
> 📄 **Code ví dụ:** [`examples/16-vi-du-1-for-co-ban-in-5.js`](examples/16-vi-du-1-for-co-ban-in-5.js)

### Ví dụ 2: `for...in` duyệt object
> 📄 **Code ví dụ:** [`examples/17-vi-du-2-for-in-duyet-object.js`](examples/17-vi-du-2-for-in-duyet-object.js)

### Ví dụ 3: `for...of` duyệt mảng
> 📄 **Code ví dụ:** [`examples/18-vi-du-3-for-of-duyet-mang.js`](examples/18-vi-du-3-for-of-duyet-mang.js)

### Ví dụ 4: `while` với điều kiện thay đổi
> 📄 **Code ví dụ:** [`examples/19-vi-du-4-while-voi-ieu-kien-thay.js`](examples/19-vi-du-4-while-voi-ieu-kien-thay.js)

### Ví dụ 5: `do...while` — menu luôn hiện ít nhất 1 lần
> 📄 **Code ví dụ:** [`examples/20-vi-du-5-do-while-menu-luon-hien.js`](examples/20-vi-du-5-do-while-menu-luon-hien.js)

### Ví dụ 6: `for...in` với `hasOwnProperty` lọc prototype
> 📄 **Code ví dụ:** [`examples/21-vi-du-6-for-in-voi-hasownproperty-loc.js`](examples/21-vi-du-6-for-in-voi-hasownproperty-loc.js)

### Ví dụ 7: `break` và `continue` kết hợp
> 📄 **Code ví dụ:** [`examples/22-vi-du-7-break-va-continue-ket-hop.js`](examples/22-vi-du-7-break-va-continue-ket-hop.js)

### Ví dụ 8: Vòng lặp lồng nhau — ma trận 3×3
> 📄 **Code ví dụ:** [`examples/23-vi-du-8-vong-lap-long-nhau-ma.js`](examples/23-vi-du-8-vong-lap-long-nhau-ma.js)

### Ví dụ 9: Duyệt string bằng `for...of`
> 📄 **Code ví dụ:** [`examples/24-vi-du-9-duyet-string-bang-for-of.js`](examples/24-vi-du-9-duyet-string-bang-for-of.js)

### Ví dụ 10: Tìm phần tử đầu tiên thỏa điều kiện (early exit)
> 📄 **Code ví dụ:** [`examples/25-vi-du-10-tim-phan-tu-au-tien.js`](examples/25-vi-du-10-tim-phan-tu-au-tien.js)

## 🔬 So sánh với alternatives

Mục này đặt loop "thuần" cạnh các phương pháp duyệt hiện đại (forEach, map, filter, reduce) — đọc để biết khi nào nên dùng cái nào thay vì mặc định một loại.

| Phương án | Khi nào thay thế được loop | Ưu điểm | Nhược điểm |
|---|---|---|---|
| `forEach` | Duyệt mảng chỉ để side-effect | Cú pháp gọn, callback nhận `(val, idx, arr)` | Không `break` được, return trong callback chỉ thoát callback |
| `map` | Khi cần biến đổi mảng thành mảng mới | Trả về mảng mới, immutable style | Tạo mảng phụ — tốn bộ nhớ |
| `filter` | Khi cần lọc phần tử | Trả về mảng con | Tương tự map — tốn bộ nhớ |
| `for...of` + `break` | Khi cần early exit | Hỗ trợ `break`/`continue`, không tạo mảng phụ | Chỉ duyệt array/string/Set/Map |
| `reduce` | Khi cần gom dữ liệu thành 1 giá trị | Linh hoạt: tổng, object, map đều được | Khó đọc với logic phức tạp |
| `while`/`do...while` | Khi điều kiện không dựa vào index | Linh hoạt hơn `for` khi không biết số lần lặp | Dễ quên tăng biến → infinite loop |

> **Cách đọc bảng này:** cột **Khi nào thay thế được loop** là "điều kiện xuất trận" của từng phương án, cột **Nhược điểm** là cái giá phải trả. Quy tắc nhanh: cần dừng sớm → `for...of` + `break`; chỉ biến đổi dữ liệu → `map`/`filter`.

## 📊 Performance & Best Practices

Mục này xếp hạng tốc độ các loại loop và tổng hợp quy tắc viết code nên tuân thủ — đọc để code vừa nhanh vừa sạch.

**Thứ tự hiệu năng** (từ nhanh nhất đến chậm nhất, trong hầu hết engine hiện đại):
1. `for` kinh điển — engine tối ưu tốt cho pattern đếm số
2. `for...of` — gần bằng `for`, có chút overhead kiểm tra iterator
3. `while` — tương đương `for`, nhưng cần tự quản lý biến đếm
4. `for...in` — chậm nhất với mảng vì phải kiểm tra prototype chain
5. `forEach`/`map`/`filter` — overhead do callback invocation

**Quy tắc coding nên tuân thủ**:
- Luôn dùng `let`/`const` thay `var` trong `for` để tránh rò rỉ scope.
- Ưu tiên `for...of` cho array/string; `for...in` chỉ cho object (với `hasOwnProperty`).
- Với mảng lớn (>10k phần tử), dùng `for` thông thường để tránh overhead iterator.
- Tránh nested loop sâu hơn 2-3 tầng; dùng hàm riêng hoặc thư viện hỗ trợ.
- Luôn đảm bảo biến đếm tiến về điều kiện dừng — kiểm tra kỹ trước khi deploy.

**Benchmark tham khảo** (Node.js V8, 1 triệu lần lặp):
- `for (let i=0; i<N; i++)`: ~10ms
- `forEach()`: ~25ms (gấp 2.5 lần do callback)
- `for...in` trên mảng: ~15ms (chậm hơn `for` nhẹ)

> **Cách đọc bảng này:** số ms càng nhỏ càng nhanh — nhưng đừng tối ưu sớm: chênh lệch vài chục ms trên triệu vòng lặp chỉ đáng quan tâm khi xử lý dữ liệu rất lớn.

## 🔗 Liên kết chéo

Mục này là "bản chỉ đường" sang bài thực hành chi tiết và các chủ đề liên quan (callback, control flow).

- Xem chi tiết từng loại vòng lặp: `05_loops-and-iterations/01_loops/`
  - `1_for.js` — vòng lặp `for` chuẩn
  - `2_for-in.js` — `for...in` duyệt object, mảng, string
  - `3_for-of.js` — `for...of` duyệt value của iterable
  - `4_while.js` — `while` lặp theo điều kiện
  - `5_do-while.js` — `do...while` đảm bảo chạy 1 lần
  - `6_break-continue.js` — điều khiển luồng với break/continue
  - `7_lap-long-nhau.js` — vòng lặp lồng nhau (nested loop)
- So sánh với **Callbacks**: `09_functions/01_parameters-and-arrow/01_callbacks/` — hiểu cách `forEach`/`map` hoạt động bên dưới.
- So sánh với **Control Flow**: `06_control-flow/` — vòng lặp là một dạng điều khiển luồng, kết hợp với `if/switch` tạo thành logic hoàn chỉnh.
