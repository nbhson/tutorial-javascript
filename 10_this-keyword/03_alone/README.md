# `this` đứng một mình (global scope) — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Ở **global scope** — tức bên ngoài mọi function, tại vị trí top-level của script — `this` trỏ tới **object toàn cục** của môi trường chạy. Ví von: global scope như "sảnh chung của tòa nhà" — ai chưa được cấp phòng riêng thì đứng ở sảnh, còn `this` chính là cái sảnh đó:

- **Browser:** `this === window` và `window === globalThis` — cùng một object.
- **Node.js:** ở top-level module, `this` thường bằng `module.exports`, nhưng `globalThis` luôn trỏ object toàn cục (dùng được ở cả browser và Node).

Khi gọi một hàm **trần** (không phải method, không bind, không `new`) trong **non-strict mode**, `this` bên trong hàm cũng rơi về global object — đây chính là **default binding** (quy tắc thấp nhất trong 4 quy tắc). Nếu thuộc mọi quy tắc khác không, mặc định quay về global.

Trong **strict mode** (`"use strict"`), default binding trả về `undefined` thay vì global — đây là sự cải tiến quan trọng để tránh bug.

`this` ở global scope là "con số 0" của mọi binding: khi không có rule nào áp dụng, giá trị mặc định là global/undefined.

> **Tóm gọn 1 câu:** `this` ở global là "sảnh chung": browser thì là `window`, Node thì là `globalThis` — còn strict mode thì sảnh trống rỗng (`undefined`).

## 📐 Cấu trúc / Cú pháp

Mục này tổng hợp `this` theo từng môi trường và các cách truy cập global object — đọc để biết viết code đa môi trường nên dùng từ khóa nào.

### Bảng `this` theo môi trường

| Môi trường | `this` tại global scope | `this` trong hàm trần (non-strict) | `this` trong hàm trần (strict) |
|------------|-------------------------|-------------------------------------|--------------------------------|
| Browser | `window` | `window` | `undefined` |
| Node.js (module) | `module.exports` | `globalThis` | `undefined` |
| Node.js (script) | `global` | `global` | `undefined` |

> **Cách đọc bảng này:** mỗi dòng là một môi trường chạy; đọc ngang để thấy `this` thay đổi thế nào giữa global scope, hàm trần non-strict và hàm trần strict.

### Các cách truy cập global object

| Cách | Browser | Node.js | Gợi ý |
|------|---------|---------|-------|
| `this` | `window` | `module.exports` | Không khuyên |
| `window` | ✅ | ❌ ReferenceError | Chỉ browser |
| `global` | ❌ ReferenceError | ✅ | Chỉ Node |
| `globalThis` | ✅ | ✅ | **Khuyên dùng** — cross-platform |

> **Cách đọc bảng này:** mỗi dòng là một cách truy cập global object; cột **Browser / Node.js** cho biết cách đó chạy được ở đâu (❌ là lỗi ReferenceError), cột **Gợi ý** là khuyến nghị cuối cùng — `globalThis` thắng mọi mặt trận.

> **Tóm gọn 1 câu:** Muốn "sảnh chung" chạy được mọi nơi, dùng `globalThis` — còn `this` ở global thì mỗi môi trường trả về một món đồ khác nhau.

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này tóm lại vì sao cần hiểu `this` ở global — đó là "sàn" mà mọi quy tắc `this` khác đều rơi về.

1. **Hiểu hành vi mặc định** — là nền tảng suy luận mọi trường hợp `this` khác.
2. **Truy cập object toàn cục an toàn** — `globalThis` hoạt động đồng nhất trên mọi môi trường.
3. **Kiểm tra môi trường chạy** — `typeof window !== "undefined"` phân biệt browser/Node.
4. **Ghi log debugging** — `console.log(this)` ở global cho biết môi trường hiện tại.
5. **Nền tảng strict mode** — hiểu vì sao strict mode đổi default binding thành `undefined`.
6. **Avoid global pollution** — hiểu `this` giúp tránh vô tình gán vào `window`.

> **Tóm gọn 1 câu:** Hiểu `this` global là biết "sàn nhà" của mọi binding — và biết `globalThis` là chìa khóa vạn năng mở cả hai ngôi nhà browser và Node.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" của `this` global — đọc để không bất ngờ khi đổi môi trường hay bật strict mode.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | `this` khác nhau giữa browser và Node | Browser: `this === window`; Node: `this` là `module.exports`/`global` | Dùng `globalThis` — đồng nhất mọi môi trường |
| 2 | `window` không tồn tại trong Node.js | Gán/đọc `window` ở Node gây ReferenceError | Kiểm tra `typeof window !== "undefined"` hoặc dùng `globalThis` |
| 3 | Strict mode đổi hoàn toàn hành vi | Default binding trả `undefined` thay vì global object | Luôn bật strict mode; không dựa vào `this` ở global |
| 4 | Gán biến global qua `this` — naming clash | Biến âm thầm gắn vào global, dễ trùng tên, khó maintain | Khai báo tường minh bằng `let`/`const`, không gán qua `this` |
| 5 | `this` trong top-level arrow function | Arrow function không có `this` riêng — kế thừa từ scope ngoài | Dùng `globalThis` thay cho `this` trong arrow function |

> 📄 **Code ví dụ:** [📄 `01-...va.js`](examples/01-bay-1-this-khac-nhau-giua-browser-va.js) · [📄 `02-...node.js`](examples/02-bay-2-window-khong-ton-tai-trong-node.js) · [📄 `03-...hanh.js`](examples/03-bay-3-strict-mode-oi-hoan-toan-hanh.js) · [📄 `04-...ming.js`](examples/04-bay-4-gan-bien-global-qua-this-naming.js) · [📄 `05-...tion.js`](examples/05-bay-5-this-trong-top-level-arrow-function.js)

> **Tóm gọn 1 câu:** Bẫy chính là "mỗi môi trường một `this`": `window` chỉ có ở browser, `global` chỉ có ở Node — và strict mode làm cả hai biến `undefined`.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này là thực đơn tình huống — chủ yếu xoay quanh code đa môi trường và debug.

1. **Code đa môi trường** — dùng `globalThis` thay vì `window`/`global` để chạy được cả browser và Node.
2. **Debug environment** — `console.log(typeof this)` xác định đang chạy ở đâu.
3. **Kiểm tra strict mode** — `console.log(this)` trong hàm xem là `undefined` hay không.
4. **Plugin/Library pattern** — một số thư viện cũ dùng `this` để attach plugin vào global.
5. **Nền tảng hiểu `this`** — trước khi học binding, cần nắm default binding tại global scope.

> **Tóm gọn 1 câu:** Nhu cầu thực tế nhất là "code chạy được cả hai thế giới": `globalThis` cho truy cập, `typeof window` cho dò môi trường.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này gồm 6 ví dụ đi từ cơ bản đến nâng cao — đọc code theo thứ tự là thấy được khác biệt browser/Node và strict/non-strict.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | `this` tại global scope trong browser | Quan sát `this === window` ở top-level trong browser | [📄 `06-...rong.js`](examples/06-vi-du-1-this-tai-global-scope-trong.js) |
| 2 | Khác biệt browser vs Node | So sánh `this`/`window`/`global` giữa hai môi trường | [📄 `07-...node.js`](examples/07-vi-du-2-khac-biet-browser-vs-node.js) |
| 3 | Default binding trong hàm trần | Hàm trần non-strict có `this` rơi về global object | [📄 `08-...tran.js`](examples/08-vi-du-3-default-binding-trong-ham-tran.js) |
| 4 | Dùng `globalThis` cross-platform | Truy cập global object đồng nhất ở cả browser và Node | [📄 `09-...form.js`](examples/09-vi-du-4-dung-globalthis-cross-platform.js) |
| 5 | So sánh strict vs non-strict | `this` trong hàm trần: global (non-strict) vs `undefined` (strict) | [📄 `10-...non.js`](examples/10-vi-du-5-so-sanh-strict-vs-non.js) |
| 6 | Cảnh báo — global pollution | Tránh vô tình gán biến vào `window`/global | [📄 `11-...tion.js`](examples/11-vi-du-6-canh-bao-global-pollution.js) |

> **Tóm gọn 1 câu:** Từ soi `this` ở sảnh đến cảnh báo pollution — mỗi ví dụ là một bài học "đừng xả rác vào phòng chung".

## 🔬 So sánh với alternatives

Mục này đặt các cách truy cập global cạnh nhau — đọc để chốt được lựa chọn duy nhất nên dùng.

| Cách truy cập global | Browser | Node.js | Khuyến nghị |
|----------------------|---------|---------|-------------|
| `this` (global scope) | `window` | `module.exports` | ❌ Không đáng tin |
| `window` | ✅ | ❌ Error | ❌ Chỉ browser |
| `global` | ❌ Error | ✅ | ❌ Chỉ Node |
| `globalThis` | ✅ | ✅ | ✅ **Khuyên dùng** |

> **Cách đọc bảng này:** mỗi dòng là một cách truy cập global; cột **Browser / Node.js** cho biết chạy được ở đâu, cột **Khuyến nghị** là phán quyết cuối. Dòng `globalThis` là câu trả lời duy nhất sạch cho cả hai môi trường.

## 📊 Performance & Best Practices

Mục này nói về thói quen viết tốt — đọc để code đa môi trường không bị "kẹt" ở một phía.

- **Ưu tiên `globalThis`** — cross-platform, an toàn, chuẩn ES2020.
- **Luôn bật strict mode** — tránh `this` vô tình gán vào global, dễ debug hơn.
- **Không dùng `this` trong global scope để gán biến** — gây naming clash, khó maintain.
- **Kiểm tra `typeof window`** khi viết code chạy đa môi trường.
- **Dùng `globalThis` thay cho `window`** trong library đểtương thích cả Node.

> **Tóm gọn 1 câu:** `globalThis` + strict mode là cặp bài trùng: một cái cho code chạy mọi nơi, một cái cho `this` không lảng vảng vào phòng chung.

## 🔗 Liên kết chéo

- **Xem thêm:** `10_this-keyword/02_in-function` — default binding chi tiết
- **Xem thêm:** `10_this-keyword/01_in-method` — implicit binding (đối lập)
- **Xem thêm:** `10_this-keyword/03_alone` — bài này đang đọc
- **Xem thêm:** `12_asynchronous-javascript/01_event-loop/00_js-runtime-deep-dive` — runtime environment
