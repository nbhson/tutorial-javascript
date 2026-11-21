# ES2026 Features — Tính Năng Mới Trong ECMAScript 2026 — [Level: Intermediate]

> **ES2026 (ECMAScript 2026)** — edition kế tiếp của chuẩn ECMAScript, dự kiến được Ecma General Assembly phê duyệt tháng **06/2026**. Bản cập nhật này là "bộ sưu tập chất lượng cuộc sống" (quality-of-life): các API nhỏ, gọn, giải quyết đúng một vấn đề mỗi tính năng — từ async iterable → array, upsert cho Map, cộng số chính xác, kiểm tra Error, mã hóa Base64/Hex chuẩn ngôn ngữ, và ghép iterator.

> **Nguồn chính thức:** [TC39 Finished Proposals](https://github.com/tc39/proposals/blob/main/finished-proposals.md). Tất cả tính năng trong tài liệu này đều đã đạt **Stage 4** (chính thức vào chuẩn).

## 🔑 Khái niệm cốt lõi

Mục này là "danh sách khách mời" của ES2026 — biết trước mỗi tính năng giải quyết việc gì để đọc phần sau không bỡ ngỡ. ES2026 final hóa các proposal Stage 4 sau:

| Tính năng | Proposal | Mô tả |
|---|---|---|
| **`Array.fromAsync()`** | [proposal-array-from-async](https://github.com/tc39/proposal-array-from-async) | Tạo array từ async iterable / array-like — bản async của `Array.from()` |
| **Upsert — `Map.prototype.getOrInsert` / `getOrInsertComputed`** | [proposal-upsert](https://github.com/tc39/proposal-upsert) | Lấy giá trị theo key, chèn giá trị mặc định nếu chưa có |
| **`Math.sumPrecise()`** | [proposal-math-sum](https://github.com/tc39/proposal-math-sum) | Cộng dồn mảng số **không mất chính xác** trung gian |
| **`Error.isError()`** | [proposal-is-error](https://github.com/tc39/proposal-is-error) | Kiểm tra "giá trị này có phải Error thật không" — không thể bị giả mạo |
| **`Uint8Array.fromBase64()` / `.toBase64()` / `.fromHex()` / `.toHex()` / `.setFromBase64()` / `.setFromHex()`** | [proposal-arraybuffer-base64](https://github.com/tc39/proposal-arraybuffer-base64) | Chuyển đổi Base64 / Hex ↔ binary ngay trong ngôn ngữ |
| **Iterator Sequencing — `Iterator.concat()`** | [proposal-iterator-sequencing](https://github.com/tc39/proposal-iterator-sequencing) | Ghép nhiều iterator thành một, lazy |
| **JSON.parse source text access** | [proposal-json-parse-source-text-access](https://github.com/tc39/proposal-json-parse-source-text-access) | Reviver nhận `source` — văn bản gốc của số khi parse JSON |

> **Cách đọc bảng này:** Cột "Tính năng" là tên hàm, cột "Proposal" dẫn về tài liệu gốc trên GitHub, cột "Mô tả" tóm tắt nó làm gì — đọc theo hàng để nắm từng tính năng.

> **Tóm gọn 1 câu:** ES2026 là bản "nâng cấp đồ gia dụng": từng tính năng nhỏ nhưng xóa đúng một phiền toái quen thuộc trong code JS hàng ngày.

> ⚠️ **Temporal KHÔNG thuộc ES2026.** Temporal đang ở **Stage 3** và được dự kiến đạt Stage 4 cho **ES2027**. Đừng tin các bài viết ghi "Temporal ra mắt trong ES2026" — xem [proposal-temporal](https://github.com/tc39/proposal-temporal).

## 📐 Browser Support (tham khảo — kiểm tra caniuse trước khi dùng)

Mục này cho biết tính năng nào chạy được trên trình duyệt/Node nào — tra trước khi dùng, đừng để production mới biết. Lưu ý: "chạy được" và "thuộc chuẩn ES nào" là hai chuyện khác nhau, đừng nhầm.

| Tính năng | Chrome | Firefox | Safari | Node.js |
|---|---|---|---|---|
| `Array.fromAsync` | 134+ | 137+ | 18.4+ | 24+ |
| `Map.getOrInsert` / `getOrInsertComputed` | 136+ | 139+ | 18.4+ | 24+ |
| `Math.sumPrecise` | 132+ | 135+ | 18.2+ | 24+ |
| `Error.isError` | 135+ | 137+ | 18.4+ | 24+ |
| Uint8Array Base64/Hex | 140+ | 133+ | 18.2+ | 24+ |
| `Iterator.concat` | 138+ | 139+ | 18.4+ | 24+ |
| JSON.parse source text | 114+ | 128+ | 17.4+ | 21+ |

> **Cách đọc bảng này:** Mỗi dòng một tính năng, các cột là phiên bản tối thiểu của từng trình duyệt/Node — số càng nhỏ nghĩa là được hỗ trợ càng sớm.

> Bảng trên mang tính tham khảo tại thời điểm viết. Phiên bản chính xác có thể khác giữa các engine — luôn kiểm tra [caniuse.com](https://caniuse.com) hoặc [MDN](https://developer.mozilla.org/) trước khi dùng production, và dùng feature detection.

## 1️⃣ Array.fromAsync() — bản async của Array.from()

Mục này giải thích tính năng đầu tiên: gom giá trị từ các thao tác chờ (async) vào một mảng, đúng nghĩa "đi thu tiền từng nhà rồi gom vào một túi".

**Vấn đề trước đây:** muốn thu thập giá trị từ async iterator (hoặc array của Promise) thành mảng, bạn phải viết vòng lặp tay — như phải đến từng nhà thu tiền rồi tự ghi sổ, thay vì có thùng gom sẵn.

> 📄 **Code ví dụ:** [`examples/01-1-array-fromasync-ban-async-cua-array-from.js`](examples/01-1-array-fromasync-ban-async-cua-array-from.js)

> 📄 **Code ví dụ:** [`examples/02-1-array-fromasync-ban-async-cua-array-from.js`](examples/02-1-array-fromasync-ban-async-cua-array-from.js)

**Khác biệt với `Promise.all`:**

| Tiêu chí | `Array.fromAsync(iterableOfPromises)` | `Promise.all(iterableOfPromises)` |
|---|---|---|
| Async iterator (`for await`) | ✅ Hoạt động | ❌ Không (không await từng giá trị) |
| Async generator | ✅ | ❌ |
| Sync iterable chứa Promise | ✅ (await từng cái, tuần tự) | ✅ (song song) |
| Thứ tự thực thi | **Tuần tự** — await từng giá trị | **Song song** — tất cả cùng lúc |
| Kết quả | Array giá trị | Array giá trị |

> **Cách đọc bảng này:** Mỗi dòng là một loại dữ liệu vào hoặc một khía cạnh chạy — dấu ✅/❌ cho biết `fromAsync` và `Promise.all` xử lý được không; quan trọng nhất là dòng "Thứ tự thực thi".

> 📖 MDN: [Array.fromAsync()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fromAsync)

### Ví dụ thực tế: đọc toàn bộ file lớn theo từng dòng

> 📄 **Code ví dụ:** [`examples/03-vi-du-thuc-te-oc-toan-bo-file.js`](examples/03-vi-du-thuc-te-oc-toan-bo-file.js)

**Bẫy thường gặp:**

> 📄 **Code ví dụ:** [`examples/04-vi-du-thuc-te-oc-toan-bo-file.js`](examples/04-vi-du-thuc-te-oc-toan-bo-file.js)

> **Tóm gọn 1 câu:** `Array.fromAsync` = bản async của `Array.from`: gom tuần tự từng giá trị chờ vào mảng — hợp đọc dữ liệu lớn từng phần, không nhầm với `Promise.all` chạy song song.

## 2️⃣ Upsert — Map.prototype.getOrInsert() / getOrInsertComputed()

Mục này xử lý một việc ai code JS cũng làm cả nghìn lần: "lấy trong Map, không có thì tạo mới". Upsert đúng nghĩa "update hoặc insert" — như tủ locker ở gym: có chìa thì mở lấy đồ, không có thì nhân cho chìa mới luôn.

**Vấn đề trước đây:** pattern "lấy từ Map, nếu chưa có thì tạo mới rồi set" xuất hiện khắp nơi trong code JS — nhưng phải viết 3 dòng lặp đi lặp lại (và đọc Map 2 lần). Ba dòng rườm rà cho một việc vặt, giống phải làm ba thủ tục chỉ để hỏi một câu.

> 📄 **Code ví dụ:** [`examples/05-2-upsert-map-prototype-getorinsert-getorinsertcomputed.js`](examples/05-2-upsert-map-prototype-getorinsert-getorinsertcomputed.js)

> 📄 **Code ví dụ:** [`examples/06-2-upsert-map-prototype-getorinsert-getorinsertcomputed.js`](examples/06-2-upsert-map-prototype-getorinsert-getorinsertcomputed.js)

**So sánh các cách tiếp cận:**

| Cách | Đọc Map bao nhiêu lần | Tính default khi key đã có? | Gọn? |
|---|---|---|---|
| `has` + `get` + `set` | 2–3 lần | Có (dù không dùng) | ❌ |
| `get` + `??` + `set` | 2 lần | Có | ⚠️ |
| `getOrInsert(key, value)` | 1 lần | Có — value được tạo sẵn | ✅ |
| `getOrInsertComputed(key, fn)` | 1 lần | ❌ — chỉ tính khi cần | ✅✅ |

> **Cách đọc bảng này:** So sánh 4 cách viết cùng một việc — cột "Đọc Map bao nhiêu lần" và "Tính default khi key đã có?" cho thấy cách nào rẻ và an toàn nhất (dòng cuối thắng).

**Use case kinh điển — grouping (thay cho Object.groupBy khi cần Map):**

> 📄 **Code ví dụ:** [`examples/07-2-upsert-map-prototype-getorinsert-getorinsertcomputed.js`](examples/07-2-upsert-map-prototype-getorinsert-getorinsertcomputed.js)

### Polyfill cho môi trường cũ

> 📄 **Code ví dụ:** [`examples/08-polyfill-cho-moi-truong-cu.js`](examples/08-polyfill-cho-moi-truong-cu.js)

> 📖 MDN: [Map.prototype.getOrInsert()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/getOrInsert) · [getOrInsertComputed()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/getOrInsertComputed)

**Bẫy thường gặp:**

> 📄 **Code ví dụ:** [`examples/09-polyfill-cho-moi-truong-cu.js`](examples/09-polyfill-cho-moi-truong-cu.js)

> **Tóm gọn 1 câu:** `getOrInsertComputed` thay 3 dòng has/get/set bằng 1 dòng — và chỉ tạo default khi thật sự cần, vừa gọn vừa rẻ.

## 3️⃣ Math.sumPrecise() — cộng số không mất chính xác

Mục này giải thích vì sao JS cộng số thực hay "lệch tiền lẻ" và tính năng mới chữa nó ra sao. Ai đã từng thấy `0.1 + 0.2 !== 0.3` sẽ hiểu ngay nỗi đau này.

**Vấn đề trước đây:** `reduce((a, b) => a + b, 0)` với mảng số thực có thể trả kết quả sai nổi tiếng:

> 📄 **Code ví dụ:** [`examples/10-3-math-sumprecise-cong-so-khong-mat-chinh.js`](examples/10-3-math-sumprecise-cong-so-khong-mat-chinh.js)

> 📄 **Code ví dụ:** [`examples/11-3-math-sumprecise-cong-so-khong-mat-chinh.js`](examples/11-3-math-sumprecise-cong-so-khong-mat-chinh.js)

**Cách hoạt động bên trong:** thay vì cộng tuần tự từng cặp (mỗi phép cộng làm tròn một lần), `Math.sumPrecise` dùng giải thuật compensated summation — giữ phần "số dư" bị làm tròn rồi cộng lại sau. Giống kế toán ghi riêng phần lẻ bị làm tròn ở từng hóa đơn, cuối tháng cộng nốt — không mất xu nào. Kết quả là tổng **chính xác đến số thực gần nhất** của tổng toán học.

**Use case thực tế:**

> 📄 **Code ví dụ:** [`examples/12-3-math-sumprecise-cong-so-khong-mat-chinh.js`](examples/12-3-math-sumprecise-cong-so-khong-mat-chinh.js)

**Lưu ý:**

> 📄 **Code ví dụ:** [`examples/13-3-math-sumprecise-cong-so-khong-mat-chinh.js`](examples/13-3-math-sumprecise-cong-so-khong-mat-chinh.js)

> 📖 MDN: [Math.sumPrecise()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/sumPrecise)

> **Tóm gọn 1 câu:** `Math.sumPrecise` cộng float không mất xu lẻ nhờ giữ lại phần làm tròn — dùng khi tổng tiền/tài chính không được phép lệch.

## 4️⃣ Error.isError() — kiểm tra Error "thật"

Mục này dạy cách nhận diện "thật giả" của Error — vì cách kiểm tra cũ bị qua mặt được, như giấy tờ photo không có dấu đỏ. `Error.isError` là "dấu đỏ" không thể làm giả.

**Vấn đề trước đây:** cách kiểm tra phổ biến `value instanceof Error` **sai trong 3 trường hợp**:

1. **Cross-realm:** Error tạo từ iframe khác / vm context → prototype khác → `instanceof Error` trả `false` dù là Error thật.
2. **Giả mạo:** object tự set `Symbol.hasInstance` hoặc kế thừa để qua mặt kiểm tra.
3. **Serialization:** Error đi qua `postMessage`/`structuredClone` có thể mất prototype.

> 📄 **Code ví dụ:** [`examples/14-4-error-iserror-kiem-tra-error-that.js`](examples/14-4-error-iserror-kiem-tra-error-that.js)

> 📄 **Code ví dụ:** [`examples/15-4-error-iserror-kiem-tra-error-that.js`](examples/15-4-error-iserror-kiem-tra-error-that.js)

**Use case thực tế — xử lý rejection an toàn:**

> 📄 **Code ví dụ:** [`examples/16-4-error-iserror-kiem-tra-error-that.js`](examples/16-4-error-iserror-kiem-tra-error-that.js)

> 📖 MDN: [Error.isError()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error/isError)

**Bẫy thường gặp:**

> 📄 **Code ví dụ:** [`examples/17-4-error-iserror-kiem-tra-error-that.js`](examples/17-4-error-iserror-kiem-tra-error-that.js)

> **Tóm gọn 1 câu:** `instanceof Error` bị qua mặt ở 3 tình huống (iframe, giả mạo, serialization) — `Error.isError(x)` là cách hỏi không thể bị lừa.

## 5️⃣ Uint8Array Base64/Hex — mã hóa binary chuẩn ngôn ngữ

Mục này giải thích tính năng "chuyển đổi định dạng" cuối cùng đã vào chuẩn ngôn ngữ — hết cảnh đi mượn API của từng môi trường.

**Vấn đề trước đây:** để encode/decode Base64 với binary data, bạn phải đi vòng qua **string** và API của trình duyệt (`btoa`/`atob` chỉ tồn tại trên window, xử lý sai với byte > 127), hoặc cài thư viện ngoài. Node.js thì có `Buffer` — nhưng đó là API riêng của Node, không phải chuẩn JS. Ví dụ đời thường: trước đây mỗi loại xe mỗi kiểu vặn ốc, giờ chuẩn chung một cờ lê cho cả nhà.

> 📄 **Code ví dụ:** [`examples/18-5-uint8array-base64-hex-ma-hoa-binary-chuan.js`](examples/18-5-uint8array-base64-hex-ma-hoa-binary-chuan.js)

> 📄 **Code ví dụ:** [`examples/19-5-uint8array-base64-hex-ma-hoa-binary-chuan.js`](examples/19-5-uint8array-base64-hex-ma-hoa-binary-chuan.js)

**Tổng hợp API:**

| Method | Chức năng | Static/Instance |
|---|---|---|
| `Uint8Array.fromBase64(string, opts?)` | Base64 → Uint8Array mới | static |
| `Uint8Array.prototype.setFromBase64(string, opts?)` | Base64 → ghi vào buffer hiện có | instance |
| `Uint8Array.prototype.toBase64(opts?)` | Uint8Array → chuỗi Base64 | instance |
| `Uint8Array.fromHex(string)` | Hex → Uint8Array mới | static |
| `Uint8Array.prototype.setFromHex(string)` | Hex → ghi vào buffer hiện có | instance |
| `Uint8Array.prototype.toHex()` | Uint8Array → chuỗi Hex | instance |

> **Cách đọc bảng này:** Cột "Static/Instance" cho biết gọi theo kiểu `Uint8Array.fromX(...)` (static) hay `buffer.toX()` (instance) — gọi sai kiểu là lỗi ngay.

**Options cho Base64:**

| Option | Giá trị | Ý nghĩa |
|---|---|---|
| `alphabet` | `"base64"` (mặc định) \| `"base64url"` | Base64 chuẩn (có `+/`) hay URL-safe (`-_`) |
| `omitPadding` | boolean | Bỏ dấu `=` đệm cuối |

> **Cách đọc bảng này:** 2 dòng tùy chỉnh cho Base64 — chọn bộ chữ cái thường hay URL-safe, và có bỏ đệm `=` cuối không.

**Use case thực tế:**

> 📄 **Code ví dụ:** [`examples/20-5-uint8array-base64-hex-ma-hoa-binary-chuan.js`](examples/20-5-uint8array-base64-hex-ma-hoa-binary-chuan.js)

> 📖 MDN: [Uint8Array.fromBase64()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array/fromBase64) · [toBase64()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array/toBase64) · [toHex()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array/toHex)

**Bẫy thường gặp:**

> 📄 **Code ví dụ:** [`examples/21-5-uint8array-base64-hex-ma-hoa-binary-chuan.js`](examples/21-5-uint8array-base64-hex-ma-hoa-binary-chuan.js)

> **Tóm gọn 1 câu:** Base64/Hex giờ là API chuẩn của JS: khỏi `btoa`, khỏi `Buffer` — một bộ cờ lê chạy trên cả trình duyệt lẫn Node.

## 6️⃣ Iterator Sequencing — Iterator.concat()

Mục này giải thích cách "ghép nhiều dòng hàng thành một băng chuyền" mà không phải dồn hàng về kho trước. **Vấn đề trước đây:** muốn duyệt tuần tự nhiều iterator/iterable bằng một vòng lặp, phải spread (mất lazy + tốn bộ nhớ) hoặc dùng generator trung gian:

> 📄 **Code ví dụ:** [`examples/22-6-iterator-sequencing-iterator-concat.js`](examples/22-6-iterator-sequencing-iterator-concat.js)

> 📄 **Code ví dụ:** [`examples/23-6-iterator-sequencing-iterator-concat.js`](examples/23-6-iterator-sequencing-iterator-concat.js)

**Điểm mạnh:** giữ tính **lazy** — phần tử chỉ được tính khi duyệt tới. Hợp với chuỗi dữ liệu lớn/vô hạn, phân trang:

> 📄 **Code ví dụ:** [`examples/24-6-iterator-sequencing-iterator-concat.js`](examples/24-6-iterator-sequencing-iterator-concat.js)

> 📖 MDN: [Iterator.concat()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Iterator/concat)

**Bẫy thường gặp:**

> 📄 **Code ví dụ:** [`examples/25-6-iterator-sequencing-iterator-concat.js`](examples/25-6-iterator-sequencing-iterator-concat.js)

> **Tóm gọn 1 câu:** `Iterator.concat` nối nhiều nguồn dữ liệu thành một luồng duy nhất — phần tử nào tới lượt mới được tính, không tốn bộ nhớ dồn cả đống về trước.

## 7️⃣ JSON.parse source text access (nhắc lại — thuộc ES2026)

Mục này nhắc lại một tính năng "đến trước giấy mời": trình duyệt đã chạy sẵn từ trước, giờ chính thức ghi vào chuẩn ES2026. Khi parse JSON, reviver nhận tham số thứ 3 là `context.source` — văn bản gốc của giá trị số. Ví dụ: `1.50` trong JSON — bạn được đọc lại đúng chữ "1.50" thay vì số `1.5` đã bị làm tròn.

> 📄 **Code ví dụ:** [`examples/26-7-json-parse-source-text-access-nhac-lai.js`](examples/26-7-json-parse-source-text-access-nhac-lai.js)

> Chi tiết đầy đủ đã trình bày trong [`22_es2025-features/README.md`](../22_es2025-features/README.md) (mục 8) — tính năng này **ship sớm hơn edition của nó**, một hiện tượng phổ biến (như `Array.prototype.at` ship từ ES2022 nhưng có mặt trên trình duyệt từ 2021).

> **Tóm gọn 1 câu:** Tính năng "vào sớm, hợp lệ muộn" — `context.source` chạy được từ Chrome 114 nhưng chính thức mang tên ES2026.

## ⚠️ Sắp xếp phiên bản — ES2025 / ES2026 / ES2027

Mục này là "bảng phân loại nhà" — tính năng nào ở nhà phiên bản nào, để bạn đừng bị các bài viết chép lại lẫn lộn. Đây là bảng "ai thuộc version nào" — hay bị nhầm lẫn trong các bài viết:

| Tính năng | Phiên bản | Ghi chú |
|---|---|---|
| Iterator Helpers, Set Methods, `Promise.try`, `RegExp.escape`, Import Attributes, `Float16Array` | **ES2025** | |
| `Array.fromAsync`, `Map.getOrInsert` (Upsert), `Math.sumPrecise`, `Error.isError`, Uint8Array Base64/Hex, `Iterator.concat`, JSON.parse source text | **ES2026** | |
| **Temporal** | **ES2027** (dự kiến) | Hiện Stage 3 |
| Iterator chunking (`chunk`/`windowed`), `Iterator.includes`/`join`, `Iterator.zip`, Explicit Resource Management (`using`), `Atomics.pause` | **ES2027** (dự kiến) | Đã Stage 4, chờ ES2027 |

> **Cách đọc bảng này:** Mỗi dòng gom các tính năng cùng "đời" — cột Phiên bản cho biết thuộc ES nào, cột Ghi chú cho biết trạng thái (chính thức hay đang chờ).

> **Tóm gọn 1 câu:** Tra nhanh tính năng thuộc đời nào: ES2025 đã phát hành, ES2026 là của mới, còn Temporal và một số thứ khác phải đợi ES2027.

> 💡 Lưu ý: nhiều tính năng **ship trên trình duyệt trước khi edition chứa nó phát hành** (được gọi là "shipping ahead of ratification"). Việc một tính năng chạy được trên Chrome KHÔNG có nghĩa là nó thuộc ES hiện hành — hãy tra [TC39 finished proposals](https://github.com/tc39/proposals/blob/main/finished-proposals.md) theo cột "Expected Publication Year".

## ✅ Tổng kết — khi nào dùng gì

| Nhu cầu | Dùng |
|---|---|
| Thu thập async iterator thành mảng | `await Array.fromAsync(gen)` |
| Song song + nhanh | `Promise.all([...])` |
| Lấy hoặc tạo giá trị trong Map | `map.getOrInsertComputed(key, () => ...)` |
| Cộng số float chính xác | `Math.sumPrecise([...])` |
| Kiểm tra giá trị có phải Error | `Error.isError(x)` |
| Encode/decode Base64 hoặc Hex của binary | `Uint8Array.fromBase64` / `.toBase64` / `.fromHex` / `.toHex` |
| Ghép nhiều iterator thành một (lazy) | `Iterator.concat(...)` |
| Giữ văn bản gốc số khi parse JSON | `JSON.parse(text, (k, v, ctx) => ctx.source)` |
| Ngày tháng / múi giờ phức tạp | Chưa có — chờ **Temporal (ES2027)**, tạm dùng [Temporal polyfill](https://github.com/js-temporal/temporal-polyfill) |

> **Cách đọc bảng này:** Cột trái là nhu cầu thật trong code, cột phải là công cụ đúng cần dùng — tra theo nhu cầu, không cần nhớ theo tên chuẩn.

> **Tóm gọn 1 câu:** Bảng "bị bệnh nào uống thuốc đó": nhìn nhu cầu ở cột trái là biết dùng API nào của ES2026 ngay.

## 🎯 Bài tập tự luyện

Mục này cho 6 bài từ dễ tới khó — làm hết là các API ES2026 đi vào tay bạn chứ không chỉ vào mắt.

1. Viết hàm `groupByToMap(items, keyFn)` dùng `getOrInsertComputed` — so sánh với `Map.groupBy` của ES2024, khi nào nên dùng cái nào?
2. Đọc một file log lớn bằng async generator + `Array.fromAsync`, đếm số dòng ERROR mà không load cả file vào RAM.
3. Cho mảng 1 triệu số thực ngẫu nhiên: so sánh kết quả `reduce((a,b)=>a+b)` và `Math.sumPrecise` — tìm trường hợp chênh lệch.
4. Viết hàm chuyển đổi `ArrayBuffer` ↔ Base64 URL-safe dùng API mới, không dùng `btoa`/`Buffer`.
5. Dùng `Iterator.concat` + `take` để lấy 10 phần tử đầu từ 3 nguồn dữ liệu mà không ghép mảng trung gian.
6. Kiểm tra: `Error.isError` trả gì với `new DOMException()`, object giả mạo có `stack`, và Error từ iframe?

> **Tóm gọn 1 câu:** Sáu bài phủ đủ 6 tính năng — làm xong mỗi bài thì đọc code ví dụ tương ứng để đối chiếu cách giải.

## 🔗 Liên kết chéo

- Xem thêm: `22_es2025-features/README.md` — Iterator Helpers (nền tảng cho `Iterator.concat`), Set Methods, `Promise.try`
- Xem thêm: `03_data-structures/01_arrays/` — Array.from, spread
- Xem thêm: `03_data-structures/02_keyed-collections/` — Map chi tiết
- Xem thêm: `12_asynchronous-javascript/` — Promise, async/await
- Xem thêm: `03_data-structures/03_typed-arrays/` — Uint8Array, ArrayBuffer
- Tài liệu: [TC39 finished proposals](https://github.com/tc39/proposals/blob/main/finished-proposals.md) · [ES2026 draft spec](https://tc39.es/ecma262/) · [caniuse.com](https://caniuse.com)

> **Tóm gọn 1 câu:** Muốn đi sâu hơn về Map, Promise hay typed array — danh sách dưới đây dẫn tới các bài nền tảng tương ứng.
