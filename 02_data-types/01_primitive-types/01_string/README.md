# String (Chuỗi) — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu kiểu string — "nguyên liệu văn bản" của mọi ứng dụng — và một đặc tính quan trọng: string là bất biến. Đọc để hiểu nền móng trước khi học các phương thức.

**String** là kiểu primitive dùng để biểu diễn **chuỗi ký tự** (văn bản). Trong JavaScript, string là **bất biến (immutable)** — mọi thao tác trên string đều tạo ra string mới, không sửa string gốc. Hãy hình dung string như bản in sẵn trên giấy: bạn không tẩy xóa được chữ trên tờ giấy cũ — muốn thay đổi thì in một tờ mới.

### 3 cách tạo string

Mục con này so sánh ba cách viết string — đọc để biết cách nào nên dùng cho tình huống nào.

> 📄 **Code ví dụ:** [`examples/01-3-cach-tao-string.js`](examples/01-3-cach-tao-string.js)

**Cách nên dùng:** Template string `` ` `` khi cần chèn biến (`${ten}`) hoặc viết chuỗi nhiều dòng; nháy đơn/kép tùy quán đội nhóm nhưng **giữ nhất quán** ( ESLint `quotes` rule enforce).

**Cách tránh:** `new String('...')` — kết quả là **object** wrapper, không phải primitive:

> 📄 **Code ví dụ:** [`examples/02-3-cach-tao-string.js`](examples/02-3-cach-tao-string.js)

### Ký tự đặc biệt (escape) bằng backslash `\`

> 📄 **Code ví dụ:** [`examples/03-ky-tu-ac-biet-escape-bang-backslash.js`](examples/03-ky-tu-ac-biet-escape-bang-backslash.js)

### Độ dài chuỗi — `.length`

> 📄 **Code ví dụ:** [`examples/04-o-dai-chuoi-length.js`](examples/04-o-dai-chuoi-length.js)

### Template string (ES6) — chèn biến + xuống dòng thoải mái

Mục con này giới thiệu "công cụ tiên phong" của ES6: backtick ` — chèn biến `${...}` và xuống dòng tự nhiên như viết văn.

> 📄 **Code ví dụ:** [`examples/05-template-string-es6-chen-bien-xuong-dong-thoai.js`](examples/05-template-string-es6-chen-bien-xuong-dong-thoai.js)

### Các phương thức thao tác chuỗi thường dùng

Mục con này là "hộp dụng cụ" đầy đủ nhất của string — không cần nhớ hết, chỉ cần biết có gì để quay lại tra khi cần.

| Phương thức | Ý nghĩa | Trả về | Mutable? |
|-------------|---------|--------|----------|
| `indexOf(tìm)` | vị trí ký tự đầu tiên, `-1` nếu không thấy | number | — |
| `lastIndexOf(tìm)` | vị trí ký tự cuối cùng | number | — |
| `search(regex)` | tìm theo biểu thức chính quy | number (-1 if not found) | — |
| `slice(from, to)` | cắt chuỗi (hỗ trợ index âm) | string | — |
| `substring(from, to)` | tương tự slice, không hỗ trợ âm | string | — |
| `replace(a, b)` | thay thế lần đầu | string | — |
| `replace(/a/g, b)` | thay thế TẤT CẢ (cờ `g`) | string | — |
| `replaceAll(a, b)` | ES2021: thay thế tất cả | string | — |
| `toUpperCase()` | viết hoa | string | — |
| `toLowerCase()` | viết thường | string | — |
| `trim()` | bỏ khoảng trắng hai đầu | string | — |
| `trimStart()` / `trimLeft()` | bỏ khoảng trắng đầu | string | — |
| `trimEnd()` / `trimRight()` | bỏ khoảng trắng cuối | string | — |
| `split(dấu_phân_cách)` | tách thành mảng | array | — |
| `charAt(i)` / `str[i]` | lấy ký tự theo vị trí | string (1 char) | — |
| `charCodeAt(i)` | mã Unicode tại vị trí | number | — |
| `concat(str2, str3...)` | nối chuỗi (ít dùng, `+` hoặc template tiện hơn) | string | — |
| `includes(searchString)` | ES2015: có chứa không? | boolean | — |
| `startsWith(prefix)` | ES2015: bắt đầu bằng? | boolean | — |
| `endsWith(suffix)` | ES2015: kết thúc bằng? | boolean | — |
| `repeat(n)` | ES2015: lặp n lần | string | — |
| `padStart/targetWidth, padString)` | ES2017: padding đầu | string | — |
| `padEnd(targetWidth, padString)` | ES2017: padding cuối | string | — |

> **Cách đọc bảng này:** cột "Phương thức" là tên dụng cụ, "Ý nghĩa" cho biết nó làm gì, "Trả về" cho biết nhận lại cái gì — chú ý cột "Mutable?" toàn "—" vì string bất biến: không method nào sửa chuỗi gốc, tất cả trả về chuỗi mới.

> **Tóm gọn 1 câu:** String là "tờ giấy in" bất biến — mọi method đều in ra tờ mới thay vì tẩy sửa tờ cũ, và template string là cách in đẹp nhất.

## ✅ Điểm mạnh — Tại sao nên dùng string

Mục này nêu lợi thế của string trong JS — đọc để thấy bộ công cụ văn bản đã sẵn sàng mà không cần thư viện.

| # | Điểm mạnh | Lý do |
|---|-----------|-------|
| 1 | **Primitive bất biến** | An toàn, không lo bị thay đổi ngoài ý muốn — pass around freely |
| 2 | **Template string sạch** | Nối chuỗi phức tạp gọn gàng thay cho dấu `+` chồng chất |
| 3 | **Hệ thống phương thức đầy đủ** | slice, trim, split, replace... đủ mạnh cho phần lớn thao tác văn bản |
| 4 | **`replace` kết hợp regex** | Chỉnh sửa cụm linh hoạt — chuẩn hóa định dạng, validate |
| 5 | **Đọc/gỡ lỗi dễ** | Chuỗi hiển thị trực tiếp trong console, log rõ nghĩa |
| 6 | **Native JSON serialization** | `JSON.stringify()` serialize object → string, `JSON.parse()` ngược lại |
| 7 | **DOM text content** | `.textContent`, `.innerText` — tương tác trực tiếp với DOM |

> **Cách đọc bảng này:** mỗi dòng là một lợi thế; dòng 1 (bất biến) và dòng 2 (template string) là hai điểm JS string "ăn tiền" nhất — cột "Lý do" giải thích vì sao.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là bản đồ mìn của string — bẫy 1 (method không sửa gốc) là hiểu lầm phổ biến nhất, bẫy 2 (`replace` chỉ thay lần đầu) là bug "âm thầm" hay gặp nhất.

| # | Bẫy | Ví dụ | Cách tránh |
|---|-----|-------|-----------|
| 1 | **Bất biến — method không sửa gốc** | `"abc".toUpperCase()` → `"ABC"`, `"abc"` vẫn nguyên | Hiểu rằng mọi string method trả về string MỚI |
| 2 | **`replace('a','b')` chỉ thay kết quả đầu** | `"aaa".replace('a','b')` → `"baa"`, không phải `"bbb"` | Dùng regex `/a/g` với cờ `g` để thay tất cả |
| 3 | **`search` không hỗ trợ start position** | `str.search('x', 5)` — tham số thứ 2 bị ignore | Dùng `str.indexOf('x', 5)` nếu cần start position |
| 4 | **`new String()` tạo object** | `typeof new String('x')` → `"object"` | Dùng `String(x)` thay `new String(x)` |
| 5 | **So sánh & tìm kiếm phân biệt hoa/thường** | `"abc".includes("ABC")` → `false` | Dùng `.toLowerCase()` trước khi so sánh |
| 6 | **Emoji length ≠ visual length** | `"😀".length` → `2` (surrogate pair) | Dùng `[...str].length` hoặc `Array.from(str).length` |
| 7 | **`slice` vs `substring` khác âm index** | `"-1"`: `slice(-1)` = last char, `substring(-1)` = same as `substring(0)` | Dùng `slice` cho flexibility, nhớ `substring` không support âm |

> **Cách đọc bảng này:** bảng có 4 cột — "Bẫy" nêu vấn đề, "Ví dụ" là hiện trường, "Cách tránh" là đơn thuốc; bẫy 1–2 là "bắt buộc phải thuộc" còn 3–7 tra khi cần.

> **Tóm gọn 1 câu:** Nhớ 2 điều là tránh 90% bẫy string: method trả về chuỗi mới (không sửa gốc), và `replace` thường chỉ thay lần đầu.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này gom các việc đời thực với string — đọc để biết method nào "đúng việc" cho từng tình huống.

1. **Hiển thị/chèn dữ liệu động vào giao diện** — `` `Chào ${name}` `` template string.
2. **Xử lý form input** — `trim()` đầu vào, `includes('@')` validate email sơ bộ.
3. **Tách/ghép văn bản** — `split(',')` đọc CSV, `join(' - ')` ghép lại.
4. **Kiểm tra từ khóa/tìm kiếm** — `indexOf`/`includes` trong tìm kiếm text.
5. **Làm sạch dữ liệu từ API** — `replace(/ +/g, ' ')` chuẩn hóa khoảng trắng, `toLowerCase()` normalize.
6. **Format số tiền/ngày** — `toFixed(2)` cho giá tiền, `padStart(2, '0')` cho ngày/tháng.
7. **Trích xuất thông tin từ chuỗi** — `match(regex)`, `slice` cắt lấy phần cần.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là phòng tập 6 ví dụ: từ method cơ bản đến kiểm tra chuỗi — làm tuần tự để thành thạo từng nhóm công cụ.

### Ví dụ 1: Các phương thức cơ bản

> 📄 **Code ví dụ:** [`examples/06-vi-du-1-cac-phuong-thuc-co-ban.js`](examples/06-vi-du-1-cac-phuong-thuc-co-ban.js)

### Ví dụ 2: Template string — chèn biến và expression

> 📄 **Code ví dụ:** [`examples/07-vi-du-2-template-string-chen-bien-va.js`](examples/07-vi-du-2-template-string-chen-bien-va.js)

### Ví dụ 3: Tìm kiếm và thay thế

> 📄 **Code ví dụ:** [`examples/08-vi-du-3-tim-kiem-va-thay-the.js`](examples/08-vi-du-3-tim-kiem-va-thay-the.js)

### Ví dụ 4: Cắt và tách chuỗi

> 📄 **Code ví dụ:** [`examples/09-vi-du-4-cat-va-tach-chuoi.js`](examples/09-vi-du-4-cat-va-tach-chuoi.js)

### Ví dụ 5: Chuẩn hóa và format

> 📄 **Code ví dụ:** [`examples/10-vi-du-5-chuan-hoa-va-format.js`](examples/10-vi-du-5-chuan-hoa-va-format.js)

### Ví dụ 6: Kiểm tra chuỗi — startsWith, endsWith, includes

> 📄 **Code ví dụ:** [`examples/11-vi-du-6-kiem-tra-chuoi-startswith-endswith.js`](examples/11-vi-du-6-kiem-tra-chuoi-startswith-endswith.js)

## 🔬 So sánh với alternatives

Mục này đặt string methods cạnh các công cụ xử lý văn bản khác — đọc để biết khi nào nên mượn thêm "đồ nghề" ngoài.

| Phương án | Ưu điểm | Nhược điểm | Phù hợp khi |
|-----------|---------|------------|-------------|
| **Native string methods** | Built-in, fast, no dependency | Limited regex power | Thao tác cơ bản: trim, split, replace |
| **Regex (`match`, `test`)** | Powerful pattern matching | Cú pháp khó đọc, khó viết đúng | Validate complex format (email, phone) |
| **Intl API (`Intl.DateTimeFormat`)** | Locale-aware formatting | More verbose | Format ngày/giờ theo locale |
| **Library (Lodash `_.truncate`, `_.chars`)** | Consistent API, edge cases handled | Extra dependency | Large projects with many string ops |
| **Template literals (ES6)** | Clean interpolation, multi-line | Slightly more memory than concat | Dynamic content generation |

> **Cách đọc bảng này:** cột "Phù hợp khi" bên phải là "lời khuyên tóm tắt" — đọc nó trước; native methods là lựa chọn mặc định, regex và library chỉ mời khi bài toán phức tạp hơn.

## 📊 Performance & Best Practices

Mục này gom thói quen tốt khi xử lý chuỗi — vài quy tắc ngắn giúp code sạch và nhanh hơn.

- **Dùng template literals** thay string concatenation `+` — clean hơn, ít bug quote nesting.
- **Dùng `includes`/`startsWith`/`endsWith`** thay `indexOf > -1` — readable hơn, intent clear.
- **Dùng regex `/g` flag** khi cần thay thế TẤT CẢ — `replace('a','b')` chỉ thay lần đầu.
- **Dùng `replaceAll` (ES2021)** thay regex `/g` cho simple string replacement — cleaner syntax.
- **Dùng `trim()` trước khi validate** — loại bỏ whitespace ẩn từ user input.
- **Dùng `[...str].length`** thay `str.length` khi cần đếm đúng Unicode code points (emoji).
- **Tránh `new String()`** — luôn dùng literal hoặc `String()` function.
- **Cache kết quả `split`/`replace`** nếu dùng nhiều lần — string immutable, gọi lại tốn CPU.

> **Tóm gọn 1 câu:** Template literal cho ghép chuỗi, `includes`/`startsWith` cho kiểm tra, `replaceAll` cho thay toàn bộ, `trim` trước khi validate — bộ tứ thói quen của code xử lý văn bản sạch.

## 🔗 Liên kết chéo

Mục này chỉ đường sang các bài liên quan — đọc khi muốn đào sâu coercion, regex, hay string operators.

- Xem thêm: `02_data-types/01_primitive-types/` — overview 7 primitive types
- Xem thêm: `02_data-types/01_primitive-types/03_value-vs-reference/` — string là primitive, copy by value
- Xem thêm: `02_data-types/03_type-casting-and-coercion/03_implicit/` — string coercion trong arithmetic
- Xem thêm: `02_data-types/04_builtin-objects/03_regexp/` — regex pattern matching nâng cao
- Xem thêm: `08_expressions-and-operators/06_string-operators/` — string operators chi tiết
- Tài liệu: [MDN — String](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String), [javascript.info/string](https://javascript.info/string)
