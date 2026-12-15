# `this` trong event handler — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Khi bạn đăng ký một event listener bằng `addEventListener` hoặc gán vào property event (như `element.onclick`), trình duyệt sẽ gọi callback **như một method của element** — tức bên trong callback, `this` chính là **element đã kích hoạt sự kiện**.

Cơ chế nội bộ: browser gọi `callback.call(element, event)`. Nói cách khác, `this` được ép ngầm bởi engine — tương đương với explicit binding, nhưng bạn không cần viết thủ công. Ví von: browser giao hàm của bạn cho element như giao chìa khóa — khi sự kiện nổ, chính element cầm chìa khóa mở cửa, nên `this` chính là element đó.

Điều này rất hữu ích khi bạn muốn thao tác trực tiếp lên element kích hoạt sự kiện (`this.style.color = "red"`) mà không cần `event.target`. Tuy nhiên, có **một ngoại lệ quan trọng**: nếu callback là **arrow function**, thì `this` **không phải element** — arrow function kế thừa `this` từ scope lexical bên ngoài.

> 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

> **Tóm gọn 1 câu:** Trong event handler, browser "giao chìa khóa" cho element: `this` là element kích hoạt sự kiện — trừ khi handler là arrow function, khi đó `this` theo scope ngoài.

## 📐 Cấu trúc / Cú pháp

Mục này tổng hợp `this` theo từng kiểu handler và phân biệt `this` với `event.target` — đọc để chọn đúng kiểu handler và biết "ai click" khác "ai đăng ký".

### Bảng so sánh handler types

| Kiểu handler | Cú pháp | `this` bên trong | Ghi chú |
|--------------|---------|-------------------|---------|
| Function thường | `el.onclick = function(){}` | `el` (element) | Default behavior |
| Function expression | `el.addEventListener("click", fn)` | `el` | Cùng mechanism |
| Arrow function | `el.addEventListener("click", ()=>{})` | Outer scope's `this` | Không phải element |
| Method bind | `el.addEventListener("click", obj.fn.bind(obj))` | `obj` | Ép thành obj |

> **Cách đọc bảng này:** mỗi dòng là một kiểu handler; cột **`this` bên trong** trả lời "chìa khóa đang nằm trong tay ai". Dòng arrow function là ngoại lệ đáng nhớ nhất — nó từ chối nhận element.

### Sự khác biệt `this` vs `event.target`

| Thuộc tính | Ý nghĩa | Khi nào khác |
|------------|---------|---------------|
| `this` | Element đăng ký listener | Khi event bubbling từ con lên cha |
| `event.target` | Element thực sự được click | Luôn trỏ element gốc |
| `event.currentTarget` | Bằng `this` | Luôn bằng element có listener |

> **Cách đọc bảng này:** mỗi dòng là một thuộc tính cho biết "element nào đang được xử lý"; đọc cột **Khi nào khác** để thấy `this` và `event.target` tách đường khi event bong bóng (bubbling) từ con lên cha.

> **Tóm gọn 1 câu:** `this` là "người đăng ký nghe", `event.target` là "người bị click" — trùng nhau lúc bình thường, tách nhau khi bubbling.

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này tóm lại vì sao dùng `this` trong event handler thuận tiện — code ngắn, tự trỏ đúng element.

1. **Truy cập element trực tiếp** — `this.style`, `this.classList` gọn hơn `event.target`.
2. **Event delegation tự nhiên** — một listener trên container, `this` xác định phần tử click.
3. **Tái sử dụng handler** — cùng một function, `this` tự động trỏ đúng element.
4. **Code ngắn gọn** — không cần `const el = e.target` nếu chỉ cần element hiện tại.
5. **Dễ đọc** — `this.disabled = true` rõ nghĩa hơn `event.currentTarget.disabled = true`.
6. **Phù hợp với OOP** — handler method truy cập `this.data`, `this.render()`.

> **Tóm gọn 1 câu:** `this` trong handler là "cầu nối trực tiếp tới element": viết `this.disabled = true` là xong, khỏi cần đi vòng qua `event.target`.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" của `this` trong event handler — đọc để biết arrow function, inline handler và bubbling làm "chìa khóa" đổi tay lúc nào.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | Arrow function trong event handler | `this` sai — kế thừa scope ngoài, không phải element | Dùng function thường khi cần element — [📄 `02-...his.js`](examples/02-bay-1-arrow-function-trong-event-handler-this.js) |
| 2 | Method của object làm handler | Mất context nếu không bind — `this` thành element | Bind method hoặc dùng arrow closure — [📄 `03-...mat.js`](examples/03-bay-2-method-cua-object-lam-handler-mat.js) |
| 3 | `this` trong bubbling phase | `this` trỏ element có listener, không phải element gốc bị click | Phân biệt `this` / `event.target` / `event.currentTarget` — [📄 `04-...ase.js`](examples/04-bay-3-this-trong-bubbling-phase.js) |
| 4 | Inline handler `onclick="..."` | `this` là global, không phải element | Không dùng inline handler; gán qua `addEventListener` — [📄 `05-...bal.html`](examples/05-bay-4-inline-handler-onclick-this-la-global.html), [📄 `06-...bal.js`](examples/06-bay-4-inline-handler-onclick-this-la-global.js) |
| 5 | `removeEventListener` cần cùng function reference | Gán function mới (kể cả arrow) sẽ không remove được listener cũ | Lưu reference function ban đầu để remove đúng — [📄 `07-...nce.js`](examples/07-bay-5-removeeventlistener-can-cung-function-reference.js) |

> **Tóm gọn 1 câu:** Bẫy nhiều nhất là arrow function (từ chối nhận element) và inline handler (`this` nhảy về global) — nhớ quy tắc: cần element thì dùng function thường.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này là thực đơn tình huống — những thao tác UI quen thuộc mà `this` giúp code gọn hơn hẳn.

1. **Button toggle** — `this.classList.toggle("active")` đổi class element được click.
2. **Form input** — `this.value` lấy giá trị input mà không cần `event.target.value`.
3. **List item action** — một listener trên `<ul>`, `this` là `<li>` con trong delegation.
4. **Custom component** — method `handleClick()` dùng `this.setState(...)`.
5. **Dynamic form validation** — `this.checkValidity()` trên element focus.
6. **Drag & drop** — `this` là element đang drag, dễ truy cập attributes.

> **Tóm gọn 1 câu:** Bất cứ thao tác UI nào "làm gì đó với chính element bị tác động" — đổi class, đọc value, disable — đều là sân nhà của `this`.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này gồm 6 ví dụ đi từ cơ bản đến nâng cao — đọc code theo thứ tự là thấy được cả phần "đúng tay" lẫn phần bind cho object method.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Basic event handler với `this` | Handler cơ bản: `this` trỏ đúng element kích hoạt sự kiện | [📄 `08-...his.js`](examples/08-vi-du-1-basic-event-handler-voi-this.js) |
| 2 | Real DOM — function thường vs arrow | So sánh trên DOM thật: function thường nhận element, arrow thì không | [📄 `09-...vs.js`](examples/09-vi-du-2-real-dom-function-thuong-vs.js) |
| 3 | Event delegation — một listener xử lý nhiều phần tử | Một listener trên container, `this` xác định phần tử được click | [📄 `10-...xu.js`](examples/10-vi-du-3-event-delegation-mot-listener-xu.js) |
| 4 | Object method + bind cho event handler | Dùng method của object làm handler và bind để giữ context | [📄 `11-...ent.js`](examples/11-vi-du-4-object-method-bind-cho-event.js) |
| 5 | Multiple listeners với khác `this` | Nhiều listener trên cùng element, mỗi handler có `this` khác nhau | [📄 `12-...his.js`](examples/12-vi-du-5-multiple-listeners-voi-khac-this.js) |
| 6 | Form handler — lấy `this.value` | Handler form: đọc `this.value` trực tiếp trên input | [📄 `13-...ue.js`](examples/13-vi-du-6-form-handler-lay-this-value.js) |

> **Tóm gọn 1 câu:** Từ toggle class đến form handler — mỗi ví dụ là một lần kiểm chứng "chìa khóa đang cầm trong tay ai".

## 🔬 So sánh với alternatives

Mục này đặt `this` cạnh các cách truy cập element khác — đọc để biết khi nào nên dùng `this`, khi nào nên dùng `event.target`.

| Cách | `this` | Ưu điểm | Nhược điểm |
|------|--------|---------|------------|
| `function(){}` handler | Element | Tự động, trực quan | Arrow không được |
| Arrow `()=>{}` handler | Outer scope | Giữ context object | Không lấy được element |
| `event.target` | Element clicked | Chính xác nhất | Dài dòng hơn |
| `event.currentTarget` | Element có listener | Luôn = `this` | Ít dùng |
| `.bind(this)` | Ép thành object | Giữ context class | Cần nhớ bind |

> **Cách đọc bảng này:** mỗi dòng là một cách trỏ `this` trong handler; cột **`this`** trả lời "chìa khóa về tay ai", cột **Ưu điểm / Nhược điểm** cân nhắc giúp bạn. Chọn dòng nào tùy bạn cần element hay cần context object.

## 📊 Performance & Best Practices

Mục này nói về hiệu quả listener và thói quen viết tốt — đọc để UI vừa đúng `this` vừa nhẹ gánh.

- **Dùng function thường** khi cần `this` = element; **arrow** khi cần `this` = outer scope.
- **Sự kiện delegation** (một listener trên container) hiệu quả hơn nhiều listener trên từng item.
- **Ghi nhớ function reference** khi dùng `removeEventListener` — arrow tạo function mới mỗi lần.
- **Never dùng inline `onclick="..."`** — `this` trong inline handler là global, không phải element.

> **Tóm gọn 1 câu:** Function thường cho handler cần element, event delegation cho danh sách dài, giữ reference nếu cần remove — ba thói quen này giúp `this` luôn đúng tay.

## 🔗 Liên kết chéo

- **Xem thêm:** `10_this-keyword/01_in-method` — implicit binding (nền tảng)
- **Xem thêm:** `10_this-keyword/05_arrow-function` — tại sao arrow sai trong handler
- **Xem thêm:** `10_this-keyword/06_arrow-lexical` — lexical binding deep dive
- **Xem thêm:** `11_function-borrowing/01_bind` — fix handler bằng bind
- **Xem thêm:** `18_dom-apis/README` — DOM event handling patterns
