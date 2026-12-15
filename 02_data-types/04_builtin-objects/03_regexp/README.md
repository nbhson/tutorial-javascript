# Built-in: RegExp (Biểu thức chính quy) — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

**RegExp** (Regular Expression) là object đại diện cho **mẫu tìm kiếm trong chuỗi** theo quy tắc pattern matching. Ví von: nếu string methods (`includes`, `split`) là tìm "một từ chính xác", thì RegExp là tìm "một *họ* từ" — như cảnh sát phát lệnh truy nã theo *đặc điểm* (tên bắt đầu bằng "Ng", có 9 chữ số liên tiếp) thay vì chỉ một tên cụ thể. RegExp được dùng để **tìm kiếm, kiểm tra, thay thế** text theo quy luật — mạnh hơn nhiều so với string methods thủ công.

### Hai cách tạo RegExp

Mục này giới thiệu 2 "cửa vào" của RegExp: literal `/pattern/flags` (dùng cho pattern cố định) và constructor (dùng cho pattern động).

> 📄 **Code ví dụ:** [`examples/01-hai-cach-tao-regexp.js`](examples/01-hai-cach-tao-regexp.js)

### Cấu trúc pattern cơ bản

Bảng dưới đây là "bảng chữ cái" của regex — 16 ký tự đặc biệt phổ biến nhất; thuộc bảng này là viết được 80% pattern thông thường.

| Syntax | Ý nghĩa | Ví dụ |
|--------|---------|-------|
| `abc` | literal characters | `/cat/` khớp "cat", "category" |
| `.` | bất kỳ ký tự nào (trừ newline) | `/a.c/` khớp "abc", "aXc" |
| `\d` | chữ số [0-9] | `/\d{3}/` khớp 3 chữ số |
| `\w` | word character [a-zA-Z0-9_] | `/\w+/` khớp word |
| `\s` | whitespace [ \t\n\r] | `/\s+/` khớp khoảng trắng liên tiếp |
| `*` | 0 hoặc nhiều | `/ab*c/` khớp "ac", "abc", "abbbc" |
| `+` | 1 hoặc nhiều | `/ab+c/` khớp "abc", "abbbc" nhưng không "ac" |
| `?` | 0 hoặc 1 | `/ab?c/` khớp "ac", "abc" |
| `[abc]` | một trong a, b, c | `/[aeiou]/` khớp nguyên âm |
| `[^abc]` | KHÔNG phải a, b, c | `/[^0-9]/` khớp ký tự không phải số |
| `^` | bắt đầu chuỗi | `/^Hello/` khớp string bắt đầu bằng "Hello" |
| `$` | kết thúc chuỗi | `/world$/` khớp string kết thúc bằng "world" |
| `(xyz)` | capture group | `/(ab)+/` khớp "ab", "abab" |
| `x\|y` | OR | `/cat\|dog/` khớp "cat" hoặc "dog" |
| `{n}` | đúng n lần | `/\d{3}/` khớp đúng 3 chữ số |
| `{n,m}` | từ n đến m lần | `/\d{2,4}/` khớp 2-4 chữ số |

> **Cách đọc bảng này:** đọc theo nhóm: 5 dòng đầu là "ngôn từ" (ký tự nào), các dòng sau là "số lượng" (lặp mấy lần) và "vị trí" (`^`, `$`). Cột Ví dụ là cách nhớ tốt nhất — mỗi hàng một hình ảnh cụ thể.

### Cờ flags (tùy chọn)

Mục này là "bảng chế độ" của regex: cùng một pattern, bật cờ khác nhau thì hành xử khác nhau — quan trọng nhất là `g`, `i`, `m`.

| Cờ | Tên | Mục đích |
|----|-----|---------|
| `g` | global | Tìm TẤT CẢ match thay vì dừng ở lần đầu |
| `i` | ignore case | Không phân biệt hoa/thường |
| `m` | multiline | `^` và `$` khớp bắt đầu/kết thúc MỖI dòng |
| `s` | dotAll (ES2018) | `.` cũng khớp newline `\n` |
| `u` | unicode | Hỗ trợ Unicode đầy đủ (surrogate pairs) |
| `y` | sticky | Chỉ khớp tại vị trí `lastIndex` hiện tại |
| `d` | hasIndices (ES2022) | Kết quả match có property `indices` |

> **Cách đọc bảng này:** 7 cờ xếp theo tần suất dùng giảm dần — `g`, `i`, `m` chiếm 90% nhu cầu, các cờ còn lại đọc một lần để biết tồn tại là đủ.

> **Tóm gọn 1 câu:** RegExp = pattern (tìm gì) + flags (tìm thế nào) — bảng syntax là bảng chữ cái, bảng cờ là các chế độ hoạt động.

## 📐 Cấu trúc nhóm

```
02_data-types/04_builtin-objects/03_regexp/
├── README.md         ← bài này
├── app.js            ← demo test, match, replace
└── index.html
```

## ✅ Điểm mạnh — Tại sao nên dùng RegExp

Mục này lý giải vì sao regex đáng đầu tư: một dòng pattern thay hàng chục dòng if/else.

| # | Điểm mạnh | Lý do |
|---|-----------|-------|
| 1 | **Validation cực nhanh** | Một regex thay hàng chục dòng if/else logic |
| 2 | **Engine tối ưu native** | V8 JIT-compile regex — nhanh hơn JS loop tay xử lý text |
| 3 | **Replace pattern-based** | `replace(/pattern/g, replacement)` gọn cho bulk transform |
| 4 | **Extract structured data** | Capture groups trích xuất thông tin có cấu trúc từ string |
| 5 | **Universal support** | Có trong mọi JavaScript runtime — không dependency |
| 6 | **Reusable pattern objects** | Compiler regex một lần, dùng nhiều lần — cache hiệu quả |

> **Cách đọc bảng này:** dòng 1 là lý do "bán hàng" chính (validation), các dòng còn lại là tốc độ và tính di động — đọc quét một lượt là đủ.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này cảnh báo 6 bẫy — nguy hiểm thật sự là bẫy 1 (`lastIndex` stateful) và bẫy 3 (ReDoS, có thể treo server).

| # | Bẫy | Ví dụ | Cách tránh |
|---|-----|-------|-----------|
| 1 | **`lastIndex` stateful với cờ `g`** | `re.test(str)` lần 1 = true, lần 2 = false nếu str cũ | Tạo regex mới mỗi lần hoặc `str.match(regex)` |
| 2 | **`match` không `g` → return detailed array** | `str.match(/(ab)+/)` → có thêm index, groups | Dùng `g` flag nếu muốn chỉ danh sách kết quả |
| 3 | **BREDO (ReDoS) — catastrophic backtracking** | `/(a+)+b/` với input "aaaaaaaaaaaaaaaaaaac" → hang | Tránh nested quantifiers, giới hạn độ dài input |
| 4 | **Constructor double-escape** | `new RegExp("\\d+")` cần 2 backslash; `/\\d+/` chỉ 1 | Ưu tiên regex literal cho static patterns |
| 5 | **`^`/`$` mặc định là toàn string, không phải line** | `^abc$` chỉ khớp toàn bộ string | Dùng cờ `m` cho multiline mode |
| 6 | **Regex escape khác string escape** | `/\\/ ` = escaped backslash, `new RegExp("\\\\")` cần 4 backslash | Thử tại regex101.com trước khi dùng |

> 📄 **Code ví dụ:** [`examples/02-bay-thuong-gap-han-che.js`](examples/02-bay-thuong-gap-han-che.js)

> **Tóm gọn 1 câu:** Regex mạnh vì có "trí nhớ" (lastIndex) và "tính tham ăn" (backtracking) — đúng hai thứ này cũng là nguồn của hai bẫy nguy hiểm nhất.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này liệt kê 7 việc text hằng ngày mà regex làm trong một dòng — từ validate email cho tới sanitize input.

1. **Validate email, phone, zip code** — regex chuẩn, tránh viết if/else dài.
2. **Tách token từ text** — `str.split(/\s+/)` chia theo whitespace, bỏ khoảng trắng thừa.
3. **Chuẩn hóa format** — `replace(/\s+/g, " ")`, `replace(/-/g, "")`.
4. **Trích xuất thông tin có cấu trúc** — ngày giờ, mã sản phẩm, URL parts.
5. **Censor/sanitize input** — thay thế từ cấm `replace(/badword/g, "***")`.
6. **Custom search with wildcards** — `*` → `.*`, exact match regex.
7. **Diff-style matching** — tìm string khác biệt trong log, git output.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

6 ví dụ đi từ method cơ bản tới tối ưu hiệu năng — ví dụ 5 (compile once, reuse many) là mẹo đáng nhớ nhất.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Các method cơ bản | Thực hành các method cơ bản: `test`, `match`, `replace`, `split` | [📄 `03-...ban.js`](examples/03-vi-du-1-cac-method-co-ban.js) |
| 2 | Capture groups — trích xuất có cấu trúc | Dùng capture groups để trích xuất dữ liệu có cấu trúc từ chuỗi | [📄 `04-...co.js`](examples/04-vi-du-2-capture-groups-trich-xuat-co.js) |
| 3 | Validation — real-world patterns | Các pattern validation thực tế: email, phone, zip code | [📄 `05-...rns.js`](examples/05-vi-du-3-validation-real-world-patterns.js) |
| 4 | Text processing patterns | Pattern xử lý text: chuẩn hóa format, tách token, censor | [📄 `06-...rns.js`](examples/06-vi-du-4-text-processing-patterns.js) |
| 5 | Performance — compile once, reuse many | Mẹo hiệu năng: compile regex một lần, tái sử dụng nhiều lần | [📄 `07-...many.js`](examples/07-vi-du-5-performance-compile-once-reuse-many.js) |
| 6 | Regex flags — khi nào dùng cái nào | Khi nào dùng cờ nào: `g`, `i`, `m`, `s`, `u`, `y` | [📄 `08-...ung.js`](examples/08-vi-du-6-regex-flags-khi-nao-dung.js) |

## 🔬 So sánh với alternatives

Mục này đặt regex cạnh 4 lựa chọn thay thế — đôi khi string methods đơn giản hơn là lựa chọn đúng đắn.

| Phương án | Ưu điểm | Nhược điểm | Phù hợp khi |
|-----------|---------|------------|-------------|
| **Native RegExp** | Fast, built-in, zero dependency | Cú pháp khó đọc/write đúng | Validation, simple extraction |
| **String methods** (`includes`, `indexOf`) | Simple, readable | No pattern matching | Exact substring check |
| **Validator.js** | Well-tested, many formats | Extra dependency (~70KB) | Project cần nhiều format validation |
| **Joi/Yup** | Declarative schema, composable | Overhead for simple check | Form validation in app |
| **Templating engine** | Regex-free pattern | Different skill set | Template substitution |

> **Cách đọc bảng này:** dùng cột "Phù hợp khi" để chọn — nguyên tắc chung: việc đơn giản thì string method, việc theo quy luật thì regex, validate nhiều format thì thư viện.

## 📊 Performance & Best Practices

Mục này là 8 quy tắc "an toàn lao động regex" — chống ReDoS, chống recreate, test trước khi dùng.

- **Compile regex một lần** — đặt ngoài function loop để tránh recreate mỗi lần gọi.
- **Dùng `str.match(regex)` thay `regex.test(str)` lặp lại** — tránh `lastIndex` state bug.
- **Anchor pattern khi validate full string** — `^...$` để tránh partial match.
- **Tránh nested quantifiers** — `/(a+)+/` gây catastrophic backtracking (ReDoS).
- **Dùng non-capturing group `(?:...)`** khi không cần extract — nhanh hơn, ít memory.
- **Test trên regex101.com** — visual debug pattern trước khi đưa vào code.
- **ESLint `no-useless-escape`** — phát hiện escape không cần thiết trong regex literal.
- **Limit input length** trước khi regex match — phòng ReDoS attack trên user input.

## 🗺️ Lộ trình regex đầy đủ — khóa regex hoàn chỉnh trong js-info

Mục này là "bản đồ hành trình" nếu bạn muốn học regex nghiêm túc: bài này chỉ là bản tóm tắt nhanh, khóa 17 bài trong mirror tiếng Việt mới là toàn bộ hành trình.

Bài này chỉ là "bản tóm tắt nhanh" của RegExp built-in. **Toàn bộ khóa regex chuyên sâu 17 bài đã có sẵn trong mirror tiếng Việt**: `js-info/vi/36_regular-expressions/`. Đừng học regex theo kiểu đọc lướt syntax — hãy đi theo lộ trình dưới đây, mỗi bước xây trên bước trước:

| # | File trong `js-info/vi/36_regular-expressions/` | Chủ đề | Bạn học được gì |
|---|---|---|---|
| 1 | `01-patterns-flags.md` | Pattern & flags | Cú pháp `/pattern/flags`, cờ `g i m s u y` |
| 2 | `02-character-classes.md` | Character classes | `\d`, `\w`, `\s` và dạng viết hoa đảo nghĩa |
| 3 | `03-unicode-regexp.md` | Unicode | Cờ `u`, surrogate pairs, `\p{...}` cho tiếng Việt có dấu |
| 4 | `04-anchors.md` | Anchors | `^` `$` — neo đầu/cuối string |
| 5 | `05-multiline-mode.md` | Multiline mode | Cờ `m`, anchor từng dòng |
| 6 | `06-word-boundary.md` | Word boundary | `\b` — khớp "từ nguyên vẹn" |
| 7 | `07-escaping.md` | Escaping | `\.` — khi nào cần escape ký tự đặc biệt |
| 8 | `08-sets-ranges.md` | Sets & ranges | `[a-z]`, `[^...]` — tập ký tự |
| 9 | `09-quantifiers.md` | Quantifiers | `{n,m}` `+` `*` `?` — lặp bao nhiêu lần |
| 10 | `10-greedy-lazy-quantifiers.md` | Greedy vs lazy | Vì sao `.+` "ngốn" quá mức, cách dùng `+?` |
| 11 | `11-capturing-groups.md` | Capturing groups | `( )`, named groups `(?<name>...)` |
| 12 | `12-backreferences.md` | Backreferences | `\1`, `$1` — dùng lại group trong pattern/replace |
| 13 | `13-alternation.md` | Alternation | `a\|b\|c` — hoặc cái này hoặc cái kia |
| 14 | `14-lookahead-lookbehind.md` | Lookahead/lookbehind | `(?=...)` `(?<=...)` — kiểm tra mà không "ăn" ký tự |
| 15 | `15-catastrophic-backtracking.md` | ReDoS | Backtracking nổ tung — lỗ hổng bảo mật thực sự |
| 16 | `16-sticky-flag.md` | Sticky flag | Cờ `y` + `lastIndex` — tokenizer tự viết |
| 17 | `17-regexp-methods.md` | Methods tổng hợp | `test`, `match`, `matchAll`, `replace`, `split`, `exec` |

> **Cách đọc bảng này:** mỗi dòng là một "chương" xếp theo thứ tự tăng dần độ khó — đừng đọc lộn xộn; cột Bạn học được gì tóm tắt chương đó trong một câu để bạn cân nhắc đọc trước/sau.

**Lộ trình học gợi ý** (khớp thứ tự file ở trên):

1. **Nền (01–07):** pattern, class ký tự, anchor, escape — đủ để đọc/viết regex đơn giản và validate cơ bản.
2. **Định lượng (08–10):** ranges + quantifiers + greedy/lazy — đây là lúc bắt đầu viết được pattern "thật".
3. **Trích xuất (11–13):** capturing groups, backreferences, alternation — trích dữ liệu có cấu trúc, replace nâng cao.
4. **Nâng cao (14–17):** lookahead/lookbehind, ReDoS, sticky, methods tổng hợp — phục vụ parsing và production code.

Đọc song song với bài này: khái niệm pattern/flags/methods cơ bản ở bài này là "bản đồ"; từng file trong js-info là "chương chi tiết". Nếu bạn chỉ có 1 buổi học regex, học theo đúng thứ tự trên — nhảy cóc sang lookahead trước khi nắm quantifiers là cách nhanh nhất để nản.

## 🔗 Liên kết chéo

- Xem thêm: `02_data-types/04_builtin-objects/` — overview built-in objects
- Xem thêm: `02_data-types/01_primitive-types/01_string/` — string methods có regex params
- Xem thêm: `08_expressions-and-operators/01_operators/` — string operators
- Tài liệu: [MDN — RegExp](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp), [regex101.com](https://regex101.com)

## 🆕 ES2025 — RegExp.escape()

Mục này giới thiệu tính năng mới ES2025: "chìa khóa an toàn" khi nhúng chuỗi động (đặc biệt user input) vào regex.

**Vấn đề:** nhúng chuỗi động (đặc biệt là user input) vào `new RegExp()` — các ký tự đặc biệt (`. * + ? ^ $ { } ( ) | [ ] \`) sẽ phá vỡ pattern, gây sai kết quả hoặc injection.

> 📄 **Code ví dụ:** [`examples/09-es2025-regexp-escape.js`](examples/09-es2025-regexp-escape.js)

**Ví dụ thực tế — tìm chính xác chuỗi người dùng nhập:**

> 📄 **Code ví dụ:** [`examples/10-es2025-regexp-escape.js`](examples/10-es2025-regexp-escape.js)

**Browser support:** Chrome 123+, Firefox 127+, Safari 17.4+ — Baseline 2025. Với môi trường cũ hơn, fallback:

> 📄 **Code ví dụ:** [`examples/11-es2025-regexp-escape.js`](examples/11-es2025-regexp-escape.js)

> 📖 MDN: [RegExp.escape()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/escape) · Tổng hợp ES2025: `22_es2025-features/README.md`
