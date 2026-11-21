# Lịch sử ngắn gọn của JavaScript — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này kể câu chuyện JS ra đời thế nào và tại sao ngôn ngữ có dáng vẻ ngày nay — đọc để hiểu "gốc rễ" của những cú pháp và bẫy mà bạn sẽ gặp suốt sự nghiệp.

JavaScript ra đời năm **1995**, do **Brendan Eich** tạo ra tại **Netscape Communications Corporation** — ban đầu chỉ là một ngôn ngữ kịch bản nhỏ cho trình duyệt, được phát triển trong khoảng **10 ngày**. Hãy hình dung: giống như một ngôi nhà được dựng nhanh trong 10 ngày — vẫn ở được, nhưng mấy góc tường lệch, cửa hơi kẹt, và người ta phải sửa dần suốt 30 năm sau. Từ một công cụ khiêm tốn, nó trở thành một trong những ngôn ngữ phổ biến nhất thế giới, minh chứng cho **"Định luật Atwood"**: *"Bất kỳ ứng dụng nào có thể được viết bằng JavaScript, cuối cùng sẽ được viết bằng JavaScript."* — Jeff Atwood, đồng sáng lập Stack Overflow.

### Timeline lịch sử chi tiết

| Năm | Sự kiện | Ý nghĩa |
|-----|---------|---------|
| **1995** | Brendan Eich tạo JS tại Netscape; tên đầu là **Mocha**, đổi thành **LiveScript** | Ngôn ngữ kịch bản đầu tiên cho trình duyệt web |
| **1996** | Đổi tên thành **JavaScript** (mượn danh tiếng Java dù không liên quan); Netscape 2.0 ra mắt | Marketing decision — tên gây hiểu lầm phổ biến đến nay |
| **1997** | Gửi chuẩn hóa cho **ECMA International** → **ECMAScript 1 (ES1)** | Bắt đầu quá trình chuẩn hóa, tránh Fragmentation |
| **1998** | **ES2** — đồng bộ với ISO/IEC 16262 | International standard hóa |
| **1999** | **ES3** — thêm regex, `try/catch`, improved string handling | Phiên bản đầu tiên được hầu hết trình duyệt hỗ trợ rộng |
| **1999–2009** | "**Thập kỷ im lặng**"; dự án **ES4** bị từ bỏ (chính trị + độ phức tạp) | ES4 tham vọng quá mức (static typing, class, module) gây chia rẽ |
| **2006** | **Ecma International** thành lập **TC39** (Technical Committee 39) | Ủy ban chuyên trách phát triển ECMAScript |
| **2009** | **ES5** — `"use strict"`, `JSON`, `Array.prototype` methods, `Object.create` | Bước ngoặt chất lượng — strict mode, better object manipulation |
| **2009** | **Node.js** ra đời bởi Ryan Dahl | JavaScript chạy được trên server, không chỉ browser |
| **2015** | **ES6 / ES2015** — bước ngoặt lớn nhất: `let`/`const`, `class`, arrow, `Promise`, `import`/`export`, destructuring, spread, template string, `Map`/`Set`, `Symbol`, generator | Kỷ nguyên hiện đại của JavaScript |
| **2016** | **ES2016** — `**` (lũy thừa), `Array.prototype.includes` | increments nhỏ |
| **2017** | **ES2017** — `async`/`await`, `Object.values()`/`Object.entries()`, `padStart`/`padEnd` | Async programming đạt maturity |
| **2018–2024** | **ES2018→ES2024** — Optional chaining `?.`, nullish coalescing `??`, private class fields `#`, `Array.at()`, top-level await, `matchAll`, pipeline operator (stage) | Tinh chỉnh, năng suất developer |
| **ESNext** | Tên gọi động cho phiên bản đang phát triển (Stage 0–3 proposals) | Không phải bản release cụ thể |

> **Cách đọc bảng này:** đọc theo cột "Năm" từ trên xuống như xem một cuốn phim; cột "Sự kiện" kể chuyện gì xảy ra, cột "Ý nghĩa" cho biết nó ảnh hưởng ra sao tới ngôn ngữ bạn đang dùng — hai mốc đáng nhớ nhất là 2009 (Node.js + ES5) và 2015 (ES6).

### Vì sao ES4 thất bại?

Mục con này kể "tập phim gay cấn" nhất của lịch sử JS — đọc để hiểu vì sao TC39 sau này cẩn trọng đến mức chia giai đoạn như hôm nay.

ES4 (2007) tham vọng quá mức: static typing, class, module, pattern matching, coroutines. Cộng đồng chia rẽ thành hai phe:
- **Phe ES4** (Mozilla, Opera): muốn nâng cấp lớn.
- **Phe ES3.1** (Google, Microsoft, Yahoo): muốn nâng cấp nhẹ, ổn định.

Kết quả: ES4 bị hủy, thay vào đó ES3.1 được phát triển và trở thành **ES5 (2009)**. Nhiều ý tưởng của ES4 (class, module) cuối cùng được "hồi sinh" vào **ES6 (2015)** với cách tiếp cận thận trọng hơn.

### Quá trình chuẩn hóa — TC39

TC39 (Technical Committee 39) là ủy ban gồm đại diện từ Google, Mozilla, Microsoft, Apple, Google, Facebook… họp hàng tháng để phê duyệt tính năng mới. Quy trình gồm **4 giai đoạn (stages)**:

```
Stage 0 (Strawman)  →  Ý tưởng, thảo luận mở
       ↓
Stage 1 (Proposal)  →  Được chấp nhận nghiên cứu, có sponsor
       ↓
Stage 2 (Draft)     →  Spec sơ bộ, API có thể thay đổi
       ↓
Stage 3 (Candidate) →  Spec gần như cuối cùng, browser bắt đầu implement
       ↓
Stage 4 (Finished)  →  Chính thức đưa vào ECMAScript standard
```

Chỉ tính năng đạt **Stage 4** mới được đưa vào chuẩn ECMAScript chính thức. Tính năng ở stage thấp có thể bị thay đổi hoặc bỏ mà không báo trước. Ví von: Stage 0–3 giống như món đồ đang ở lô thử nghiệm của siêu thị — có thể đổi bao bì, đổi giá, thậm chí rút khỏi kệ; còn Stage 4 là món đã lên kệ chính thức, cam kết bảo hành.

> **Tóm gọn 1 câu:** JS sinh ra vội trong 10 ngày năm 1995, suýt "gãy" với ES4, rồi trưởng thành nhờ quy trình stage chặt chẽ của TC39 — hiểu đoạn lịch sử này là hiểu vì sao ngôn ngữ có những đặc thù ngày nay.

## 📐 Cấu trúc kiến thức

Mục này cho biết bài gồm những phần nào — lướt qua để có bản đồ trước khi đọc tiếp.

```
02_history-of-javascript/
├── README.md                 ← bài tổng quan này
│   ● Lịch sử 1995 → nay
│   ● Bảng timeline
│   ● ES4 thất bại và bài học
│   ● Quy trình TC39 4 stages
│   ● Tầm quan trọng của hiểu lịch sử
```

## ✅ Điểm mạnh — Tại sao nên hiểu lịch sử

Mục này thuyết phục bạn rằng lịch sử không phải "chuyện cũ" — đọc để biết kiến thức này dùng được vào việc gì.

| # | Lợi ích | Giải thích |
|---|---------|-----------|
| 1 | **Giải thích được các "bẫy" kỳ lạ** | `typeof null === "object"`, `NaN !== NaN` — là di sản từ những ngày đầu |
| 2 | **Hiểu vì sao ES6 đổi nhiều đến vậy** | ES4 thất bại → TC39 thận trọng hơn → ES6 được thiết kế kỹ lưỡng |
| 3 | **Dự đoán xu hướng tương lai** | Biết quy trình TC39 → biết tính năng nào sắp ra đời |
| 4 | **Ra quyết định transpile hay không** | Hiểu version history giúp chọn target ES cho Babel |
| 5 | **Tự tin phỏng vấn** | Câu "Nêu lịch sử và các phiên bản JavaScript" xuất hiện trong hầu hết interview |
| 6 | **Hiểu quan hệ ECMAScript – JavaScript** | ECMAScript là chuẩn, JavaScript là implementation — tên khác nhau nhưng cùng một ngôn ngữ nền |
| 7 | **Đánh giá được "cũ/mới" của tính năng** | Biết method nào có từ ES5 (an toàn) hay ES2020 (cần polyfill) |
| 8 | **Hiểu vai trò của Node.js** | JavaScript không còn giới hạn ở browser — chạy được backend, desktop, mobile |

> **Cách đọc bảng này:** mỗi dòng là một việc bạn làm được nhờ biết lịch sử; dòng 1 và 7 "hà hơi" thường xuyên nhất trong công việc hằng ngày — khi gặp code lạ hoặc phải quyết định dùng tính năng mới.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này liệt kê những hiểu lầm phổ biến về lịch sử và phiên bản JS — đọc để không "nói sai" khi bàn chuyện versions với đồng nghiệp.

| # | Bẫy | Ví dụ |
|---|-----|-------|
| 1 | **JavaScript ≠ Java** | Chỉ trùng tên vì mục đích marketing; hai ngôn ngữ hoàn toàn khác nhau về cú pháp, kiểu dữ liệu, runtime |
| 2 | **ES4 bị hủy → hiểu sai quy trình** | ES4 không "thất bại vô nghĩa" — nó cho thấy TC39 cần quy trình stage rõ ràng hơn |
| 3 | **ES6 = ES2015 — cùng một thứ** | Nhiều người gọi "ES6" nhưng tên chính thức là ES2015; từ đó mỗi năm có tên năm |
| 4 | **Tính năng mới không phải browser nào cũng hỗ trợ** | Optional chaining (ES2020) chưa support trên Safari cũ — cần kiểm tra compat-table |
| 5 | **Không phải mọi "proposal" đều thành chuẩn** | Pipeline operator `|>` đang ở Stage 2 — cú pháp có thể đổi |
| 6 | **ES3 (1999) vẫn là nền tảng quan trọng** | Nhiều legacy codebase chạy trên ES3-only environment (IE6/7) |

> **Cách đọc bảng này:** mỗi dòng là một hiểu lầm dễ mắc, bẫy 1 (JavaScript ≠ Java) là kinh điển nhất — cột "Ví dụ" cho biết thực tế đúng là gì.

> **Tóm gọn 1 câu:** Biết lịch sử JS là biết "vì sao" đằng sau từng đặc thù của ngôn ngữ — và không bao giờ nhầm JavaScript với Java nữa.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này gom các tình huống công việc mà kiến thức lịch sử "đổi cơm" — đọc để thấy nó không chỉ để kể chuyện.

1. **Giải thích cho đồng nghiệp** vì sao một bug kỳ lạ tồn tại — ví dụ `typeof null === "object"`.
2. **Ra quyết định transpile** — biết tính năng nào từ ES version nào để set target trong Babel/tsconfig.
3. **Chọn thư viện tương thích** — hiểu tính năng nào có từ ES2015 vs ES2020 để tránh polyfill không cần thiết.
4. **Theo dõi tính năng mới** — đọc TC39 proposal blog, biết stage của tính năng sắp ra mắt.
5. **Phỏng vấn kỹ thuật** — câu hỏi kinh điển về lịch sử và phiên bản JS.
6. **Debug legacy code** — nhận diện code viết cho ES5 vs ES6 qua cú pháp (`var` vs `let`, function vs arrow).
7. **Đánh giá risk khi dùng tính năng Stage 2** — chưa ổn định, có thể bị thay đổi hoặc drop.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là 3 ví dụ "cầm về chạy ngay": xem cú pháp đổi thế nào qua các thời kỳ, và cách kiểm tra trình duyệt có hỗ trợ không.

### Ví dụ 1: Cú pháp qua các thời kỳ

> 📄 **Code ví dụ:** [`examples/01-vi-du-1-cu-phap-qua-cac-thoi.js`](examples/01-vi-du-1-cu-phap-qua-cac-thoi.js)

### Ví dụ 2: Minh họa sự tiến hóa của Array methods

> 📄 **Code ví dụ:** [`examples/02-vi-du-2-minh-hoa-su-tien-hoa.js`](examples/02-vi-du-2-minh-hoa-su-tien-hoa.js)

### Ví dụ 3: Kiểm tra hỗ trợ trình duyệt

> 📄 **Code ví dụ:** [`examples/03-vi-du-3-kiem-tra-ho-tro-trinh.js`](examples/03-vi-du-3-kiem-tra-ho-tro-trinh.js)

## 🔬 So sánh với alternatives

Mục này so các cách học lịch sử JS với nhau — đọc để biết đi sâu thêm bằng nguồn nào nếu muốn.

| Cách học lịch sử | Ưu điểm | Nhược điểm |
|-----------------|---------|-----------|
| **Tutorial có timeline** (bài này) | Ngắn gọn, có ví dụ code thực tế | Không chi tiết bằng tài liệu gốc |
| **Đọc ECMAScript specification** | Chính xác tuyệt đối | Khó đọc, nặng về kỹ thuật |
| **Watch Brendan Eich talk** | Hiểu từ người sáng tạo | Tiếng Anh, cần time |
| **Đọc blog TC39 meetings** | Cập nhật tính năng mới nhất | Chuyên sâu, không phải beginner-friendly |
| **Xem kangax/compat-table** | Biết chính xác browser support | Chỉ là bảng, không có ngữ cảnh lịch sử |

> **Cách đọc bảng này:** mỗi dòng là một nguồn học, xếp từ dễ đến khó; dòng 1 là điểm khởi đầu, khi đã vững thì leo lên dòng 3–4 để cập nhật tính năng tương lai.

## 📊 Performance & Best Practices

Mục này biến lịch sử thành quy tắc thực hành: biết tính năng ra đời từ version nào để quyết định target và polyfill cho đúng.

- **Always target ES2015+** trừ khi phải hỗ trợ IE — modern browsers support hầu hết ES6 features.
- **Dùng Babel** để transpile nếu cần hỗ trợ browser cũ — set `targets` trong `.babelrc` theo thống kê người dùng.
- **Kiểm tra caniuse.com** cho từng tính năng cụ thể — không dựa vào "ES2020 = all browsers support".
- **Write future-proof code**: dùng `let`/`const` thay `var`, arrow function thay anonymous function, template literals thay string concat.
- **Theo dõi TC39 proposals** — biết tính năng nào sắp ra để chuẩn bị tâm thế (optional chaining đã ở Stage 4 từ 2019).

> **Tóm gọn 1 câu:** Target ES2015+ làm mặc định, kiểm tra caniuse trước khi dùng tính năng mới, và viết code "hướng tương lai" — lịch sử JS chính là cẩm nang ra quyết định kỹ thuật.

## 🔗 Liên kết chéo

Mục này chỉ đường sang các bài liên quan — đọc khi muốn đào sâu phiên bản, cách chạy, và cú pháp hiện đại.

- Xem thêm: `00_introduction/03_versions/` — các phiên bản ES chi tiết, bảng timeline
- Xem thêm: `00_introduction/04_how-to-run-javascript/` — cách chạy JS trong browser và Node
- Xem thêm: `01_variables/01_declarations/01_let-and-const/` — `let`/`const` từ ES6 thay `var`
- Xem thêm: `02_data-types/03_type-casting-and-coercion/` — coercion rules được định nghĩa trong ES spec
- Xem thêm: `09_functions/01_parameters-and-arrow/03_arrow-functions/` — arrow function từ ES6
- Xem thêm: `17_memory-management/03_v8-engine/` — V8 engine và cách JS runtime hoạt động
- Tài liệu: [ECMAScript History on Wikipedia](https://en.wikipedia.org/wiki/JavaScript#History), [TC39 Proposals](https://github.com/tc39/proposals), [MDN — ECMAScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Year_topics)
