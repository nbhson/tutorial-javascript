# Arrow function — lexical `this` (Chi tiết) — [Level: Advanced]

## 🔑 Khái niệm cốt lõi

Mục này đi sâu vào cơ chế "lexical `this`" — lý do arrow function hành xử khác function thường. Đọc để hiểu arrow "ghim" `this` vào chỗ khai báo như thế nào.

"Lexical `this`" nghĩa là `this` của arrow function được xác định bởi **cấu trúc code (scope lồng nhau)** tại nơi nó được khai báo, không phải cách nó được gọi. Khi inside một arrow function, `this` chính là `this` của hàm/scope bao bọc nó **tại thời điểm khai báo**.

Hãy hình dung arrow function như con dấu đóng mộc ngay lúc viết hợp đồng: dù hợp đồng sau đó được chuyển đi đâu, con dấu vẫn là con dấu của nơi nó được đóng — không đổi được nữa.

Điều này khác hoàn toàn với function thường — function thường có **dynamic `this`** (xác định lúc gọi), trong khi arrow có **static `this`** (xác định lúc khai báo). once the arrow is created, its `this` can never change.

Cơ chế hoạt động: mỗi lần engine gặp arrow function, nó "ghi nhớ" `this` hiện tại của execution context bao quanh. Khi arrow được gọi sau đó (dù ở đâu, bằng cách nào), engine dùng `this` đã ghi nhớ — không tính toán lại.

> 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

> **Tóm gọn 1 câu:** Lexical `this` = `this` bị "đóng mộc" lúc khai báo — arrow nhìn lên scope cha, không nhìn xuống ai gọi nó.

## 📐 Cấu trúc / Cú pháp

Mục này nói về "cây gia phả" của `this` qua các tầng scope và bảng so sánh lexical vs dynamic. Đọc để biết `this` kế thừa theo đúng luồng nào.

### Mức độ lexical binding

```
Global scope        → this = window/globalThis
  └─ Function A     → this = A's caller
      └─ Arrow 1    → this = A's this (kế thừa)
          └─ Arrow 2 → this = A's this (kế thừa 2 cấp)
```

### Bảng so sánh lexical vs dynamic

| Đặc tính | Arrow function (lexical) | Function thường (dynamic) |
|----------|--------------------------|---------------------------|
| `this` xác định lúc | Khai báo | Gọi hàm |
| `call`/`apply`/`bind` ảnh hưởng | ❌ Không | ✅ Có |
| Dùng làm method | ❌ Không nên | ✅ Được |
| Dùng làm callback | ✅ Perfect | ⚠️ Cần bind |
| Readable `this` | Nhìn lên scope chain | Nhìn xuống call-site |

> **Cách đọc bảng này:** mỗi dòng là một khía cạnh của `this`, cột giữa là arrow (lexical), cột phải là function thường (dynamic). Đọc ngang từng dòng để thấy hai "tính cách" đối lập.

### Các quy tắc kế thừa `this`

1. **Arrow trong global scope** → `this` = `globalThis`
2. **Arrow trong function thường** → `this` = function thường's `this`
3. **Arrow trong method** → `this` = method's `this` (object gọi method)
4. **Arrow trong arrow** → kế thừa từ arrow cha (không từ object)

> **Tóm gọn 1 câu:** 4 quy tắc kế thừa: arrow luôn "nhìn lên" scope cha gần nhất để lấy `this` — như con nối nghiệp vụ của cha, không tự chọn chủ khác.

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này nói về những lợi ích khi tận dụng lexical `this`. Đọc để biết vì sao arrow được "cưng chiều" trong callback và framework hiện đại.

1. **Giữ `this` ổn định trong callback bất đồng bộ** — `setTimeout(() => this.x, 0)` luôn đúng object ban đầu.
2. **Không cần `const that = this` hay `.bind(this)`** — code sạch, ít bug hơn.
3. **Nhất quán cho mọi nesting depth** — càng lồng sâu, `this` càng rõ ràng theo từng cấp.
4. **Dễ suy luận** — nhìn vào nơi khai báo là biết `this`, không cần trace call-site.
5. **Perfect cho React hooks** — `useEffect(() => { ... }, [])` giữ context component.
6. **Tránh được "this lost" bug** — nguyên nhân số 1 của junior developer.
7. **Kết hợp với Promise chain** — `.then(() => this.method())` an toàn.
8. **Tương thích với IIFE và module pattern** — giữ context xuyên suốt.

> **Tóm gọn 1 câu:** Lexical `this` giúp arrow "trung thành với một chủ duy nhất" — callback chạy muộn mấy vẫn không đổi lòng.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này nói về 5 cái bẫy khi lexical `this` không hành động như bạn tưởng. Đọc để tránh những "cú lừa" kinh điển.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | `this` bị "chốt" từ scope khai báo — không đổi được ([📄 code](examples/02-bay-1-this-bi-chot-tu-scope-khai.js)) | Arrow giống hợp đồng trọn đời — dù chủ cũ kéo cũng không đổi sếp; tiện khi giữ context, phiền khi cần `this` động | Chọn function thường + `.bind(this)` nếu thực sự cần `this` động |
| 2 | Arrow trong object literal — `this` là global, không phải object ([📄 code](examples/03-bay-2-arrow-trong-object-literal-this-la.js)) | Arrow "đóng mộc" ở scope ngoài object nên `this` trỏ về global | Dùng method thường (`method() {}`) cho property của object |
| 3 | Deeply nested arrows — khó theo dõi `this` ([📄 code](examples/04-bay-3-deeply-nested-arrows-kho-theo-doi.js)) | Nhiều tầng arrow lồng nhau khiến không rõ `this` đến từ scope nào | Giới hạn nesting ≤ 3 cấp, tách logic thành hàm riêng |
| 4 | Không dùng được làm method cần `this` động ([📄 code](examples/05-bay-4-khong-dung-uoc-lam-method-can.js)) | Arrow không có `this` riêng nên không làm method động được | Dùng function thường hoặc class method khi cần `this` theo call-site |
| 5 | Scope bên ngoài là global → arrow `this` = global ([📄 code](examples/06-bay-5-scope-ben-ngoai-la-global-arrow.js)) | Khi scope cha là global, arrow kế thừa `global` chứ không phải object nào khác | Khai báo arrow bên trong function/method để "nhìn lên" đúng scope |

> **Tóm gọn 1 câu:** Bẫy lexical này nằm ở chỗ "kế thừa nhưng không phải thứ bạn muốn" — khi scope cha là global, arrow cũng kế thừa `global` chứ không phải object nào khác.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này nói về các tình huống thực chiến mà lexical `this` tỏa sáng. Đọc để biết "địa bàn" tốt nhất của arrow.

1. **Callback trong `setTimeout`/`setInterval`** — giữ `this` của component/object.
2. **`Promise.then` chain** — `.then(() => this.processData())`
3. **`fetch().then()`** — parse JSON rồi xử lý với `this.state`.
4. **React class component** — `this.handleClick.bind(this)` không cần nếu dùng arrow.
5. **Event handler nội bộ** — method của class gọi callback arrow giữ context.
6. **Nested callbacks** — vài tầng callback lồng nhau, arrow duy trì context xuyên suốt.
7. **IIFE pattern** — `(function() { const that = this; ... })()` thay bằng arrow.
8. **Functional programming helpers** — `compose`, `pipe` với arrow giữ scope đúng.

> **Tóm gọn 1 câu:** Dùng lexical `this` khi cần callback "bám gốc" qua nhiều tầng bất đồng bộ — từ setTimeout đến Promise chain đến React hooks.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 7 ví dụ từ lexical cơ bản đến React pattern. Đọc file code kèm theo để thấy rõ `this` ở từng tầng scope.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Lexical this cơ bản | Arrow kế thừa `this` từ scope khai báo — ví dụ nền tảng | [📄 `07-...ban.js`](examples/07-vi-du-1-lexical-this-co-ban.js) |
| 2 | setTimeout giữ context | Callback arrow trong `setTimeout` không mất `this` | [📄 `08-...ext.js`](examples/08-vi-du-2-settimeout-giu-context.js) |
| 3 | So sánh với function thường (sai) | Function thường trong callback mất `this` — minh họa phần sai | [📄 `09-...ong.js`](examples/09-vi-du-3-so-sanh-voi-function-thuong.js) |
| 4 | Promise chain với lexical this | `.then()` arrow giữ `this` xuyên suốt chuỗi Promise | [📄 `10-...his.js`](examples/10-vi-du-4-promise-chain-voi-lexical-this.js) |
| 5 | Deep nesting — tất cả arrow đều cùng one this | Nhiều tầng arrow lồng nhau vẫn chung một `this` | [📄 `11-...row.js`](examples/11-vi-du-5-deep-nesting-tat-ca-arrow.js) |
| 6 | Thực tế — React-style component pattern | Pattern component giữ context với arrow method | [📄 `12-...ent.js`](examples/12-vi-du-6-thuc-te-react-style-component.js) |
| 7 | Arrow trong object method — khi nào đúng, khi nào sai | Khi nào arrow trong method là đúng, khi nào là sai | [📄 `13-...khi.js`](examples/13-vi-du-7-arrow-trong-object-method-khi.js) |

## 🔬 So sánh với alternatives

Mục này đặt lexical `this` cạnh các cách giữ `this` khác. Đọc để cân nhắc nên "đóng mộc" bằng arrow hay "đổi thẻ" bằng bind.

| Cách | `this` khi gọi | Ưu điểm | Nhược điểm |
|------|----------------|---------|------------|
| Arrow lexical | Kế thừa từ scope khai báo | Dự đoán, không cần bind | Không đổi được |
| Function dynamic | Xác định lúc gọi | Linh hoạt | Dễ mất context |
| `.bind(this)` | Ép thành object | Giữ function thường | Cần nhớ bind mỗi chỗ |
| `const that = this` | Tham chiếu closure | Works in all environments | Dài dòng |

> **Cách đọc bảng này:** mỗi dòng là một chiến lược giữ `this`, đọc ngang để thấy ưu/nhược. Arrow thắng về độ dự đoán được; bind thắng về khả năng dùng function thường; `that = this` là "cứu cánh" cho code legacy.

## 📊 Performance & Best Practices

- **Arrow function được tối ưu tốt** bởi V8 và engine hiện đại — callback pattern là use case chính.
- **Không bind lặp lại trong loop** — tạo closure mới mỗi iteration, dùng arrow thay thế.
- **Class field arrow methods** (`method = () => {}`) tự bind `this` — pattern phổ biến trong React.
- **Deep nesting > 3 cấp** — nên refactor, arrow quá sâu khó debug `this`.
- **Test `this` bằng `console.log`** — nếu kết quả bất ngờ, trace ngược lên scope khai báo.

> **Tóm gọn 1 câu:** Lexical `this` là "bản hợp đồng trọn đời" giữa arrow và scope khai báo — tiện cho callback, phiền cho method.

## 🔗 Liên kết chéo

- **Xem thêm:** `10_this-keyword/05_arrow-function` — arrow function không có `this` riêng
- **Xem thêm:** `10_this-keyword/04_event-handler` — arrow sai trong event handler
- **Xem thêm:** `10_this-keyword/README` — 4 quy tắc this overview
- **Xem thêm:** `11_function-borrowing/01_bind` — alternative khi cần bind explicit
- **Xem thêm:** `09_functions/01_parameters-and-arrow/03_arrow-functions` — cú pháp arrow chi tiết
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/02_async-await` — async/await + arrow pattern
