# Quy tắc đặt tên biến & Best Practices — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này phân biệt "luật bắt buộc" và "nền văn hóa đặt tên đẹp" — đọc để biết cái nào vi phạm là lỗi, cái nào vi phạm chỉ khiến người khác khóc khi đọc code của bạn.

Tên biến là **"giấy tờ tùy thân"** của dữ liệu trong code. JavaScript có **quy tắc hợp lệ** (cú pháp — vi phạm là lỗi) và **quy ước hay** (thói quen — vi phạm thì chạy được nhưng code khó đọc). Ví von: quy tắc hợp lệ như luật giao thông (vi phạm là bị phạt ngay), còn quy ước đặt tên như văn hóa nhường chỗ trên xe buýt — không nhường vẫn đi được, nhưng cả xe sẽ khó chịu. Nhóm bài này tập trung vào cả hai khía cạnh.

### Quy tắc hợp lệ (Rules — bắt buộc, vi phạm = SyntaxError)

Mục con này liệt kê 5 "luật cứng" của đặt tên — vi phạm luật nào engine cũng dừng code lại ngay.

| Quy tắc | Mô tả | Ví dụ đúng | Ví dụ sai |
|---------|-------|-----------|-----------|
| **Ký tự hợp lệ** | Chỉ dùng `a-z A-Z`, `0-9`, `_`, `$` | `userName`, `total_1` | `my name`, `1a` |
| **Không bắt đầu bằng số** | Ký tự đầu phải là chữ, `_`, hoặc `$` | `_temp`, `$elem` | `1a`, `2ndPlace` |
| **Không chứa khoảng trắng** | Dấu `-` bị hiểu là phép trừ | `myVariable` | `my-variable` |
| **Không trùng reserved keyword** | `var`, `let`, `const`, `class`, `function`, `return`, `if`, `else`, `for`, `while`, `new`, `this`, `true`, `false`, `null`, `undefined`, `typeof`, `instanceof`, `throw`, `try`, `catch`, `finally`, `switch`, `case`, `break`, `continue`, `default`, `do`, `in`, `of`, `yield`, `import`, `export`, `extends`, `super`, `implements`, `interface`, `package`, `private`, `protected`, `public`, `static`, `await`, `async` | `let data = 1;` | `let class = 1;` ❌ SyntaxError |
| **Phân biệt hoa/thường** | `myAge` ≠ `myage` ≠ `MYAGE` | `userCount`, `UserCount` | — |

> 📄 **Code ví dụ:** [`examples/01-quy-tac-hop-le-rules-bat-buoc-vi.js`](examples/01-quy-tac-hop-le-rules-bat-buoc-vi.js)

### Quy ước đặt tên (Conventions — khuyến nghị, vi phạm = chạy được nhưng khó đọc)

Mục con này là "sổ tay phong cách" mà cộng đồng JS thống nhất — đọc để code của bạn "nói cùng tiếng" với cả hệ sinh thái.

| Pattern | Mục đích | Ví dụ |
|---------|----------|-------|
| **camelCase** | Biến, hàm, method | `userName`, `totalScore`, `getFullName` |
| **PascalCase** | Constructor function, class | `User`, `Product`, `DataLoader` |
| **UPPER_SNAKE_CASE** | Hằng số, configuration | `MAX_SIZE`, `API_URL`, `DEFAULT_TIMEOUT` |
| **snake_case** | (hiếm trong JS, dùng trong SQL/query) | `user_id`, `created_at` |
| **prefix `is/has/can`** | Boolean biến | `isVisible`, `hasPermission`, `canEdit` |
| **prefix `get/set`** | Method truy cập property | `getName()`, `setName()` |
| **prefix `_`** | Private convention (thường bằng ES2022 `#private`) | `_internalCache`, `_tempResult` |

> **Cách đọc bảng này:** mỗi dòng là một "kiểu viết tên" kèm mục đích dùng — quy tắc nhớ nhanh: camelCase cho thứ thường dùng, PascalCase cho "khuôn" (class), UPPER_SNAKE cho thứ không đổi.

### Best practices chính

Mục con này gom 5 nguyên tắc vàng — đọc kỹ vì đây là phần "thấm" vào mọi dòng code sau này.

1. **Ưu tiên `const` trước, dùng `let` khi cần gán lại, tránh `var`.**
2. **Đặt tên theo ý nghĩa dữ liệu, không theo cách triển khai** — `cart` thay vì `arr2`, `userList` thay vì `data`.
3. **Khai báo biến gần nơi sử dụng nhất** — giảm scope, dễ garbage collect.
4. **Khai báo rõ ràng, có từ khóa** — không phụ thuộc implicit global (`num = 5` trong non-strict mode).
5. **Tên đủ dài để rõ nghĩa, không quá dài đến mức rườm rà** — `userAge` tốt hơn `x`, nhưng `numberOfUsersInTheSystem` có thể viết tắt thành `userCount`.

> **Tóm gọn 1 câu:** Đặt tên như viết địa chỉ giao hàng — sai luật thì đơn không đi (SyntaxError), viết mơ hồ thì người nhận (đồng nghiệp, chính bạn sau 3 tháng) không tìm ra.

## 📐 Cấu trúc nhóm

Mục này cho biết nhóm bài gồm những file nào — lướt qua để có bản đồ trước khi đọc tiếp.

```
01_variables/04_naming-and-practices/
└── README.md         ← bài này (không có file app.js riêng)
```

## ✅ Điểm mạnh — Tại sao đặt tên quan trọng

Mục này chứng minh đặt tên tốt là khoản đầu tư sinh lời lâu — đọc để có động lực chăm chút từng cái tên.

| # | Điểm mạnh | Lý do |
|---|-----------|-------|
| 1 | **Tên tốt giúp code tự giải thích** | Giảm comment thừa, đọc là hiểu — "self-documenting code" |
| 2 | **Tránh lỗi cảnh báo từ linter** | ESLint: `camelcase`, `no-undef`, `prefer-const` — enforce rules tự động |
| 3 | **`const` + tên mô tả giúp người khác nắm ý định** | Nhìn dòng khai báo đã hiểu ngay biến dùng để làm gì |
| 4 | **Tên nhất quán giúp tìm kiếm (grep) dễ** | `grep -r "userName"` tìm được mọi nơi dùng biến này |
| 5 | **Tránh shadowing/trùng tên gây bug** | Tên rõ ràng → ít khả năng đặt trùng trong scope lồng nhau |
| 6 | **Hỗ trợ autocomplete trong IDE** | Tên rõ nghĩa → IDE gợi ý đúng → coding faster |
| 7 | **Code review nhanh hơn** | Reviewer hiểu ý định từ tên, không phải đọc logic |

> **Cách đọc bảng này:** mỗi dòng là một lợi ích; dòng 1 và 7 cảm nhận được ngay khi làm việc nhóm — tên tốt giúp người khác hiểu bạn mà không cần hỏi.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là bản đồ mìn của đặt tên — phần lớn bẫy không gây lỗi ngay mà "ôn thùng nổ chậm" khi ai đó (hoặc chính bạn) đọc lại code.

| # | Bẫy | Ví dụ | Cách tránh |
|---|-----|-------|-----------|
| 1 | **Tên quá dài** | `thisIsAReallyLongVariableNameLord` | Đủ rõ, không quá dài — `userRole` thay vì `userAccessRoleInSystem` |
| 2 | **Tên 1 ký tự hoặc chung chung** | `let x = 5;`, `let data = "abc"` | `let score = 5;`, `let userName = "abc"` |
| 3 | **`$`/`_` đứng đầu xung đột thư viện** | jQuery dùng `$`, underscore dùng `_` | Tránh dùng prefix này trừ khi có lý do |
| 4 | **Tên không phản ánh hành vi** | `let temp = doSomething()` — `temp` nghĩa là gì? | `let result = doSomething()` |
| 5 | **Inconsistent naming trong team** | Một người `userName`, người khác `username` | Đặt rule trong ESLint config, enforce by PR review |
| 6 | **Dùng keyword làm tên** | `let class = "JS";` | ESLint `no-reserved-keys` hoặc kiểm tra manual |
| 7 | **Mixed case style** | `userName`, `user_Name`, `UserName` — lộn xộn | Chọn camelCase hoặc PascalCase và tuân thủ |

> **Cách đọc bảng này:** mỗi dòng là một bẫy kèm "mẫu xấu" và "liều thuốc" — bẫy 2 (tên chung chung như `data`, `temp`) là phổ biến nhất trong code mới học.

> **Tóm gọn 1 câu:** Tên xấu là nợ kỹ thuật âm thầm — không gây lỗi hôm nay, nhưng tính lãi mỗi lần ai đó phải đọc lại code để hiểu `temp` nghĩa là gì.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này là "cẩm nang phong cách" theo từng loại biến — đọc để biết dùng pattern nào cho loại dữ liệu nào.

1. **Khai báo biến mới bất kỳ** — ưu tiên `const` + tên mô tả rõ hành vi/dữ liệu.
2. **Hằng số cấu hình app** — `UPPER_SNAKE_CASE`: `API_BASE_URL`, `MAX_RETRY_COUNT`.
3. **Làm việc nhóm / open source** — tuân thủ chặt chẽ rules + conventions, đặt trong ESLint/Prettier config.
4. **Viết test** — tên biến trong test phản ánh scenario: `expectedError`, `actualResult`, `mockResponse`.
5. **Viết hàm tái sử dụng** — tên hàm = verb + noun: `getUserById`, `calculateTotal`, `formatDate`.
6. **Boolean flags** — prefix `is/has/can`: `isLoading`, `hasPermission`, `canDelete`.
7. **DOM elements** — prefix `el` hoặc suffix `Ref`: `submitBtn`, `formEl`, `containerRef`.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là phòng tập 5 ví dụ: từ "tên tốt vs tên kém" đến ESLint config — làm tuần tự để rèn mắt nhìn tên đẹp.

### Ví dụ 1: Tên tốt vs tên kém

> 📄 **Code ví dụ:** [`examples/02-vi-du-1-ten-tot-vs-ten-kem.js`](examples/02-vi-du-1-ten-tot-vs-ten-kem.js)

### Ví dụ 2: camelCase vs PascalCase vs UPPER_SNAKE

> 📄 **Code ví dụ:** [`examples/03-vi-du-2-camelcase-vs-pascalcase-vs-upper.js`](examples/03-vi-du-2-camelcase-vs-pascalcase-vs-upper.js)

### Ví dụ 3: Prefix conventions

> 📄 **Code ví dụ:** [`examples/04-vi-du-3-prefix-conventions.js`](examples/04-vi-du-3-prefix-conventions.js)

### Ví dụ 4: Quy tắc hợp lệ — thử các trường hợp

> 📄 **Code ví dụ:** [`examples/05-vi-du-4-quy-tac-hop-le-thu.js`](examples/05-vi-du-4-quy-tac-hop-le-thu.js)

### Ví dụ 5: ESLint config enforcement

> 📄 **Code ví dụ:** [`examples/06-vi-du-5-eslint-config-enforcement.json`](examples/06-vi-du-5-eslint-config-enforcement.json)

## 🔬 So sánh với alternatives

Mục này so các phong cách đặt tên — đọc để hiểu vì sao cộng đồng JS chọn những convention hiện tại.

| Phương án | Ưu điểm | Nhược điểm |
|-----------|---------|------------|
| **camelCase (JavaScript standard)** | Phổ biến nhất, IDE hỗ trợ tốt | Không phù hợp với naming convention của ngôn ngữ khác (Python snake_case) |
| **PascalCase cho class** | Phân biệt rõ function vs constructor | Có thể nhầm với regular function naming |
| **UPPER_SNAKE cho constants** | Dễ nhận diện hằng số | Không enforced bởi engine — chỉ là convention |
| **TypeScript naming** | Type annotation thêm thông tin | Learning curve cao hơn |
| **Linter enforcement (ESLint)** | Tự động enforce rules | Cần config, có thể gây tranh cãi trong team |

> **Cách đọc bảng này:** mỗi dòng là một phong cách; cột "Ưu điểm" cho biết nó giải quyết vấn đề gì — lưu ý UPPER_SNAKE chỉ là "lời hứa" chứ engine không cưỡng chế.

## 📊 Performance & Best Practices

Mục này gom các quy tắc vận hành ở cấp team — đọc khi bạn cần thống nhất phong cách cho cả dự án.

- **Dùng ESLint `camelcase`, `prefer-const`, `no-var`** — enforce naming + declaration rules tự động.
- **Prettier kết hợp ESLint** — format code nhất quán (indent, quotes, semicolons) + naming rules.
- **Đặt tên theo hành vi/dữ liệu, không theo implementation** — `userList` tốt hơn `arr2`, `formattedDate` tốt hơn `str`.
- **Giữ tên dưới 30 ký tự** — đủ rõ nghĩa nhưng không rườm rà; tránh `thisIsAReallyLongVariableName`.
- **One true naming convention per team** — quyết định trong team và document trong CONTRIBUTING.md / style guide.
- **Avoid `$` và `_` prefix trừ khi cần thiết** — xung đột với thư viện phổ biến (jQuery, lodash).
- **Boolean prefix `is/has/can`** — giúp reader hiểu ngay biến là flag, không phải dữ liệu thông thường.
- **Test file naming** — `component.test.js`, `utils.spec.js` — convention chung trong ecosystem.

> **Tóm gọn 1 câu:** Chọn một convention duy nhất cho team, ghi vào style guide, và để ESLint + Prettier gác luật — đặt tên nhất quán là rẻ nhất trong mọi khoản đầu tư chất lượng code.

## 🔗 Liên kết chéo

Mục này chỉ đường sang các bài liên quan — đọc khi muốn đào sâu khai báo, scope, hay operator.

- Xem thêm: `01_variables/01_declarations/` — var vs let vs const quy tắc khai báo
- Xem thêm: `01_variables/01_declarations/01_let-and-const/` — const + tên descriptive best practice
- Xem thêm: `01_variables/02_hoisting/` — hoisting + naming (function declaration hoist nên có tên rõ)
- Xem thêm: `01_variables/03_scopes/` — scope rules ảnh hưởng naming (avoid shadowing)
- Xem thêm: `08_expressions-and-operators/` — operator naming convention (`+=`, `-=`, `++`, `--`)
- Tài liệu: [Airbnb JavaScript Style Guide](https://github.com/airbnb/javascript), [Google JavaScript Style Guide](https://google.github.io/styleguide/jsguide.html), [MDN — Naming conventions](https://developer.mozilla.org/en-US/docs/Glossary/Identifier)
