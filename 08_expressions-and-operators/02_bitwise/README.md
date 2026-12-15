# Toán tử Bitwise — Thực hành chi tiết — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này nói về toán tử bitwise — cách "nói chuyện trực tiếp với từng bit" của số. Đọc để hiểu 7 toán tử trong nhóm và vì sao JS ép mọi số về 32-bit trước khi xử lý.

**Toán tử bitwise** thao tác trực tiếp lên **từng bit** của số nhị phân (biểu diễn 32-bit có dấu). Máy tính lưu mọi số dưới dạng bit, nên các toán tử này cho phép bạn "nói chuyện" với phần cứng theo đúng cách máy hiểu.

JavaScript **ép mọi số thành 32-bit signed integer** trước khi thực hiện bitwise operation. Điều này có nghĩa là số thực bị cắt phần thập phân, và số vượt quá 32-bit cho kết quả bất ngờ. Hãy hình dung: bitwise chỉ làm việc với "dãy 32 ô công tắc" — số của bạn phải xếp gọn vào đúng 32 ô, số to hơn hay lẻ (thập phân) sẽ bị "cắt tỉa" trước khi vào việc.

Các toán tử trong nhóm:

| Toán tử | Tên | Ví dụ `5` và `1` | Giải thích |
|---|---|---|---|
| `&` | AND | `5 & 1` → `1` | Chỉ giữ bit khi CẢ HAI đều 1 |
| `\|` | OR | `5 \| 1` → `5` | Giữ bit khi ÍT NHẤT MỘT là 1 |
| `^` | XOR | `5 ^ 1` → `4` | Giữ bit khi CHỈ MỘT là 1 |
| `~` | NOT (đảo bit) | `~5` → `-6` | Đảo tất cả bit (0→1, 1→0) |
| `<<` | Dịch trái | `5 << 1` → `10` | Nhân đôi (×2) |
| `>>` | Dịch phải có dấu | `5 >> 1` → `2` | Chia đôi (÷2), giữ sign bit |
| `>>>` | Dịch phải không dấu | `-5 >>> 1` → `2147483645` | Chia đôi, fill 0 |

> **Cách đọc bảng này:** mỗi hàng là một "phép tính trên công tắc bit" — cột **Ví dụ** cho kết quả cụ thể, cột **Giải thích** là quy tắc chơi. Hai hàng cuối đáng chú ý: dịch trái = nhân đôi, dịch phải = chia đôi — như gập/mở dãy ghế.

**Giải thích nhị phân** (file `app.js`):
- `5` = `101` (nhị phân), `1` = `001`.
- `101 & 001` = `001` = `1`; `101 | 001` = `101` = `5`; `101 ^ 001` = `100` = `4`.
- `~5` đảo tất cả bit → `-6` (vì bit đầu là bit dấu trong two's complement).
- `5 << 1` dời bit trái 1 vị trí → `1010` = `10` (tương đương ×2); `5 >> 1` → `10` = `2` (tương đương ÷2 làm tròn xuống).
- `>>>` không giữ bit dấu nên `-5 >>> 1` ra một số dương rất lớn.

**Ứng dụng hay nhất: bit flags** — dùng bit để bật/tắt và kiểm tra quyền (READ=1, WRITE=2, EXEC=4). Ví von: mỗi bit là một ô tick trên tấm thẻ quyền của nhân viên — gộp hết vào một con số duy nhất thay vì ba cột "đọc/ghi/chạy" riêng lẻ.

> **Tóm gọn 1 câu:** Bitwise là phép tính trên từng ô công tắc của số 32-bit — AND lọc, OR gộp, XOR đảo trạng thái, dịch bit là nhân/chia nhanh lũy thừa 2.

## 📐 Cấu trúc / Cú pháp

Mục này đi qua hai phần chính: 7 toán tử bitwise với ví dụ từng cái, và pattern bit flags — ứng dụng thực dụng nhất của cả nhóm.

### 7 Bitwise Operators
> 📄 **Code ví dụ:** [`examples/01-7-bitwise-operators.js`](examples/01-7-bitwise-operators.js)

### Bit Flags Pattern
> 📄 **Code ví dụ:** [`examples/02-bit-flags-pattern.js`](examples/02-bit-flags-pattern.js)

> **Tóm gọn 1 câu:** Học bitwise qua hai bài: cú pháp 7 toán tử, rồi pattern bit flags — gói nhiều quyền/flags vào một con số duy nhất.

## ✅ Điểm mạnh

Mục này kể 10 "sở trường" của bitwise — từ tiết kiệm bộ nhớ, tốc độ, cho tới giá trị khi đọc code thư viện và crypto.

1. **Cực nhanh và tiết kiệm bộ nhớ**: gói nhiều cờ boolean vào một số nguyên duy nhất — 32 flag chỉ tốn 4 bytes.
2. **Kiểm tra quyền, cờ trạng thái rất gọn**: `perm & READ` cho biết có quyền đọc hay không — một phép toán.
3. **Dịch bit là phép nhân/chia cho lũy thừa của 2 cực nhanh** — engine tối ưu tốt hơn so với `Math.floor(x / 2)`.
4. **Kỹ thuật này xuất hiện trong nhiều thư viện, chuẩn giao thức, game, image processing** — cần biết để đọc hiểu code.
5. **Giúp hiểu sâu cách máy tính lưu số** — nền tảng cho nhiều chủ đề hệ thống và optimization.
6. **Output minh họa rõ ràng** từng phép toán trong một dòng — dễ học, dễ nhớ.
7. **XOR toggle pattern** — `perm ^ FLAG` để bật/tắt flag mà không cần điều kiện.
8. **BITMASK** — mask nhiều flags cùng lúc: `perm & (READ | WRITE)` kiểm tra đồng thời nhiều quyền.
9. **Compact encoding** — encode nhiều thông tin thành một số (ví dụ: màu RGB thành một số nguyên).
10. **Sử dụng trong crypto, hash, checksum** — các thuật toán low-level đều dựa trên bitwise.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "ghi chú từ hiện trường tai nạn" — 8 bẫy và hạn chế: giới hạn 32-bit, `~` không phải phủ định logic, code khó đọc...

| # | Bẫy | Hiện tượng | Cách tránh |
|---|---|---|---|
| 1 | Chỉ an toàn với số nguyên 32-bit | Số thực bị cắt phần thập phân, số vượt 32-bit cho kết quả bất ngờ | Chỉ dùng với số nguyên, kiểm tra range trước khi thao tác — [📄 `03-...che.js`](examples/03-bay-thuong-gap-han-che.js) |
| 2 | `~` là phép đảo bit, không phải phủ định "logic" | `~5` không phải "không có 5" | Nhớ công thức `~x = -(x + 1)` — [📄 `04-...che.js`](examples/04-bay-thuong-gap-han-che.js) |
| 3 | `~arr.indexOf(x)` phát hiện index không tìm thấy | `-1` đảo thành `0` (falsy) nên `~indexOf` là `true` khi không có | Dùng `includes()` cho rõ ràng — [📄 `05-...che.js`](examples/05-bay-thuong-gap-han-che.js) |
| 4 | `>>>` với số âm cho số rất lớn | Dịch phải không dấu fill 0, kết quả dương khổng lồ | Hiểu số không dấu trước khi dùng `>>>` — [📄 `06-...che.js`](examples/06-bay-thuong-gap-han-che.js) |
| 5 | Ít dùng trong code nghiệp vụ thường ngày | Dễ bị lãng quên | Ôn lại khi gặp trong thư viện/code cũ |
| 6 | Kết quả luôn là số 32-bit có dấu | Overflow âm xảy ra silently | Cẩn trọng với số lớn, kiểm tra kết quả |
| 7 | Không dùng được cho BigInt | BigInt không hỗ trợ bitwise operators | Dùng toán tử BigInt riêng (xem `03_bigint-operators`) |
| 8 | Code bitwise khó đọc với người mới | Người mới không hiểu intent | Thêm comment giải thích từng bitmask |

> **Tóm gọn 1 câu:** Bitwise mạnh nhưng "dễ trúng số phận 32-bit": float bị cắt, số âm bất ngờ, code khó đọc — nhớ ba điều này trước khi dùng.

## 💡 Khi nào dùng

Mục này là "8 tình huống bitwise tỏa sáng" — từ permission systems, xử lý ảnh, cho tới crypto và WebGL.

1. **Kiểm tra quyền/cờ**: `perm & READ`, gộp cờ bằng `READ | WRITE`, toggle bằng `perm ^ DELETE`.
2. **Xử lý ảnh, màu sắc** (rgba), điều kiện trong game (bitmask cho trạng thái entity).
3. **Tối ưu nhân/chia lũy thừa 2** khi cần hiệu năng cao: `x << 3` thay `x * 8`.
4. **Thuật toán mã hóa, băm, checksum** — MD5, SHA, CRC đều dùng bitwise.
5. **Đọc/ghi packet dữ liệu nhị phân** trong networking — parse binary protocol.
6. **CSS/JS animation** — encode nhiều property vào một số để truyền nhanh.
7. **Permission systems** — database Permission Table dùng bitmask thay vì nhiều cột boolean.
8. **WebGL / canvas pixel manipulation** — thao tác trực tiếp trên bit của màu pixel.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập 10 bài" — đi từ 7 toán tử cơ bản tới bit flags, XOR toggle, color encoding và swap không biến trung gian.

| # | Ví dụ | Nội dung | Code |
|---|---|---|---|
| 1 | Cơ bản — 7 toán tử (file `app.js`) | Thực hành cả 7 toán tử bitwise: `&`, `\|`, `^`, `~`, `<<`, `>>`, `>>>` | [📄 `07-...tu.js`](examples/07-vi-du-1-co-ban-7-toan-tu.js) |
| 2 | Bit flags — quyền đọc ghi (file `app.js`) | Gói quyền READ/WRITE/EXEC thành bit flags trong một số | [📄 `08-...ghi.js`](examples/08-vi-du-2-bit-flags-quyen-oc-ghi.js) |
| 3 | Dịch bit — nhân/chia lũy thừa 2 | Dùng `<<`/`>>` để nhân/chia nhanh cho lũy thừa 2 | [📄 `09-...luy.js`](examples/09-vi-du-3-dich-bit-nhan-chia-luy.js) |
| 4 | XOR toggle pattern | Bật/tắt flag bằng `perm ^ FLAG` không cần điều kiện | [📄 `10-...tern.js`](examples/10-vi-du-4-xor-toggle-pattern.js) |
| 5 | AND mask — kiểm tra nhiều bit cùng lúc | Mask nhiều flags đồng thời: `perm & (READ \| WRITE)` | [📄 `11-...hieu.js`](examples/11-vi-du-5-and-mask-kiem-tra-nhieu.js) |
| 6 | Color encoding — RGB thành số nguyên | Encode màu RGB thành một số nguyên bằng dịch bit | [📄 `12-...so.js`](examples/12-vi-du-6-color-encoding-rgb-thanh-so.js) |
| 7 | Dùng `!` thay `~` để check existence (hiện đại hơn) | Cách hiện đại kiểm tra phần tử tồn tại thay cho `~indexOf` | [📄 `13-...ence.js`](examples/13-vi-du-7-dung-thay-e-check-existence.js) |
| 8 | Bitwise với số âm — two's complement | Hành vi bitwise với số âm qua two's complement | [📄 `14-...two.js`](examples/14-vi-du-8-bitwise-voi-so-am-two.js) |
| 9 | Sử dụng trong algorithm — đếm số bit 1 | Đếm số bit 1 trong một số bằng vòng lặp dịch bit | [📄 `15-...em.js`](examples/15-vi-du-9-su-dung-trong-algorithm-em.js) |
| 10 | Swap hai số không cần biến trung gian | Đổi chỗ hai số bằng XOR không cần biến trung gian | [📄 `16-...can.js`](examples/16-vi-du-10-swap-hai-so-khong-can.js) |

## 🔬 So sánh với alternatives

| Mục đích | Bitwise | Alternative | Khi nào chọn |
|---|---|---|---|
| Nhân/chia 2^n | `x << n` / `x >> n` | `x * 2^n` / `Math.floor(x / 2^n)` | Bitwise nhanh hơn ~10%, nhưng readability kém |
| Kiểm tra flag | `perm & FLAG` | `flags.includes(FLAG)` | Bitwise compact hơn, array dễ đọc hơn |
| Toggle flag | `perm ^ FLAG` | `perm &= ~FLAG` / `perm |= FLAG` | XOR gọn hơn 1 dòng |
| Check existence | `~arr.indexOf(x)` | `arr.includes(x)` | `includes` rõ ràng hơn, bitwise là cách cũ |
| Encode color | `(r<<16)|(g<<8)|b` | `[r,g,b]` array | Bitwise compact (4 bytes vs 24 bytes) |

> **Cách đọc bảng này:** mỗi hàng là một "cuộc so tài" bitwise vs cách viết thường — cột **Khi nào chọn** là phán quyết. Quy luật chung: bitwise thắng về tốc độ và độ gọn, alternative thắng về độ dễ đọc — chọn theo ưu tiên của dự án.

## 📊 Performance & Best Practices

Mục này chốt chuyện tốc độ (bitwise nhanh nhất trong các phép số học) và quy tắc "3 nên — 3 không" để đối chiếu nhanh.

**Performance**: Bitwise operations là **nhANH NHẤT** trong tất cả arithmetic operations — được thực hiện trực tiếp ở cấp CPU. `x << n` thường nhanh hơn `x * Math.pow(2, n)` ~2-3x.

**Best practices**:
- **Dùng bit flags** khi cần lưu nhiều boolean vào một số — tiết kiệm bộ nhớ, truy xuất nhanh.
- **Dùng `<<` `>>`** thay `*` `/` khi nhân/chia lũy thừa 2 trong tight loop — performance gain thực sự.
- **Comment giải thích intent** — code bitwise khó đọc, luôn thêm comment `// READ flag = 1`.
- **Dùng `!== 0` thay `!== -1`** khi check flag — rõ ràng hơn `~indexOf`.
- **Tránh bitwise với số float** — phần thập phân bị cắt, kết quả không dự đoán được.
- **Dùng `includes()` thay `~indexOf()`** — modern JavaScript đã có API rõ ràng hơn.
- **Giới hạn 32-bit** — nhớ rằng mọi số được ép thành 32-bit signed integer.

**Quy tắc "3 nên — 3 không"**:
- ✅ Nên dùng bit flags cho permission systems.
- ✅ Nên dùng `<<` `>>` trong performance-critical code.
- ✅ Nên comment giải thích bitmask.
- ❌ Không dùng bitwise thay cho logic thông thường.
- ❌ Không dùng `~indexOf()` — dùng `includes()`.
- ❌ Không dùng bitwise với số thực (float).

## 🔗 Liên kết chéo

Mục này là "bản chỉ đường" sang các nhóm toán tử khác và chủ đề liên quan.

- Tổng quan Operators: `08_expressions-and-operators/README.md` — all operator groups.
- Số học cơ bản: `08_expressions-and-operators/01_operators/1_toan-tu-so-hoc.js` — arithmetic operators.
- BigNint: `08_expressions-and-operators/03_bigint-operators/app.js` — BigInt không support bitwise.
- Unary: `08_expressions-and-operators/05_unary/app.js` — `typeof`, `void`, `delete`.
- Callbacks: `09_functions/01_parameters-and-arrow/01_callbacks/` — bitwise flags trong callback context.
- Functions: `09_functions/01_parameters-and-arrow/03_arrow-functions/` — arrow function với bitwise logic.
