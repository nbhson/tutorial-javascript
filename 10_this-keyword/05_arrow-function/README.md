# Arrow function không có `this` — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này nói về đặc điểm "định mệnh" của arrow function: nó không có `this` riêng mà phải mượn của scope bên ngoài. Đọc để hiểu tại sao arrow function đôi khi "cứu" bạn khỏi mất `this`, đôi khi lại khiến `this` sai bét.

Arrow function (`() => {}`) **không có `this` riêng của nó**. Đây là đặc điểm khác biệt quan trọng nhất so với function thường. Thay vì tạo `this` mới dựa trên cách gọi (call-site), arrow function **mượn lexical `this`** — tức `this` từ phạm vi bao bọc ngay bên ngoài nơi nó được khai báo.

Hãy hình dung arrow function như một đứa con chưa có sổ ngân hàng: mọi giao dịch "this" của nó đều quẹt thẻ của cha mẹ (scope bao ngoài) — từ lúc khai báo đến mãi về sau, không đổi được.

Điều này có nghĩa:
- Gọi `arrow.call(obj)` / `arrow.apply(obj)` / `arrow.bind(obj)` đều **hoàn toàn không đổi** được `this` — các phương thức explicit binding bị bỏ qua.
- Gọi `arrow()` như method của object (`obj.arrow()`) thì `this` vẫn **không phải `obj`** — nó là `this` của scope bao quanh lúc khai báo.
- `this` bên trong arrow được "chốt" ngay lúc **khai báo**, dựa vào scope LEXICAL chứ không phải lúc gọi.

Chính vì vậy, arrow function **không bao giờ được dùng làm method của object** nếu bạn cần `this` trỏ object đó.

## 📐 Cấu trúc / Cú pháp

Mục này nói về "hồ sơ lý lịch" của arrow function so với function thường. Đọc bảng để biết ngay arrow function bị cấm/giới hạn ở đâu.

### Đặc điểm arrow function liên quan đến `this`

| Đặc điểm | Function thường | Arrow function |
|----------|-----------------|----------------|
| Có `this` riêng | ✅ | ❌ — kế thừa từ outer scope |
| `call`/`apply`/`bind` đổi được `this` | ✅ | ❌ — bị bỏ qua |
| Dùng làm method | ✅ | ❌ — `this` sai |
| Dùng làm constructor (`new`) | ✅ | ❌ — TypeError |
| Có `arguments` object | ✅ | ❌ — dùng rest params `...args` |
| Lexical `this` | ❌ — dynamic binding | ✅ — static binding |

> **Cách đọc bảng này:** mỗi dòng là một khả năng, cột giữa nói function thường ✅/❌ ra sao, cột phải là arrow function. Cột "❌" của arrow là những chỗ bạn sẽ bị sập nếu dùng nhầm.

> **Tóm gọn 1 câu:** Arrow function không tự có `this` — nó là "người mượn" `this` của scope khai báo, nên call/apply/bind với nó như ném đá xuống nước.

### Cú pháp cơ bản

> 📄 **Code ví dụ:** [`examples/01-cu-phap-co-ban.js`](examples/01-cu-phap-co-ban.js)

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này liệt kê các "điểm cộng" khi chọn arrow function. Đọc để biết arrowFunction phát huy ở những tình huống nào.

1. **Giữ context ổn định trong callback** — `setTimeout(() => this.method(), 0)` không lo mất `this` — giống như dán ghi chú ngay tại chỗ cần nhớ, thay vì chạy đi chạy lại tìm.
2. **Không cần `const that = this` hay `.bind(this)`** — code sạch hơn nhiều.
3. **Dự đoán được** — nhìn vào nơi khai báo là biết `this` là gì.
4. **Ngắn gọn, súc tích** — cú pháp ít chữ, phù hợp callback one-liner.
5. **Không có `arguments`** — tránh nhầm lẫn với biến `arguments` của outer function.
6. **Không dùng được `new`** — ngăn ngừa việc gọi nhầm arrow làm constructor.
7. **Hiệu suất tốt** — engine tối ưu arrow function tốt hơn function thường trong nhiều case.
8. **Phù hợp array methods** — `arr.map(x => x * 2)` — `this` không liên quan, không lo conflict.

> **Tóm gọn 1 câu:** Arrow function giống "khóa cố định" — chốt `this` ngay lúc khai báo, callback chạy đâu cũng không rơi.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này nói về 6 cái bẫy kinh điển khi dùng arrow function sai chỗ. Đọc để tránh "dính đòn" trước khi gặp lỗi ngoài đời.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | Arrow làm method — `this` là global/undefined ([📄 code](examples/02-bay-1-arrow-lam-method-this-la-global.js)) | Arrow làm method giống như thuê bảo vệ tòa nhà bên cạnh trông nhà bạn — "làm việc" trong nhà bạn nhưng vẫn trung thành với chủ cũ: `this` không trỏ object mà là global/undefined | Dùng function thường khi cần method có `this` đúng |
| 2 | Call/Apply/Bind vô dụng với arrow ([📄 code](examples/03-bay-2-call-apply-bind-vo-dung-voi.js)) | `call`/`apply`/`bind` bị bỏ qua hoàn toàn — không đổi được `this` | Dùng function thường nếu cần explicit binding |
| 3 | Arrow trong object method — kế thừa từ method, không từ object ([📄 code](examples/04-bay-3-arrow-trong-object-method-ke-thua.js)) | Arrow kế thừa `this` từ scope khai báo method, không phải từ object | Không dùng arrow làm method của object |
| 4 | Không dùng được `new` với arrow ([📄 code](examples/05-bay-4-khong-dung-uoc-new-voi-arrow.js)) | Gọi `new ArrowFn()` gây TypeError | Dùng constructor function hoặc class |
| 5 | Mất `arguments` object ([📄 code](examples/06-bay-5-mat-arguments-object.js)) | Arrow không có `arguments` riêng | Dùng rest params `...args` |
| 6 | Arrow trong event handler — `this` không phải element ([📄 code](examples/07-bay-6-arrow-trong-event-handler-this-khong.js)) | `this` trong handler không trỏ element được gắn sự kiện | Dùng function thường cho event handler cần `this` là element |

> **Tóm gọn 1 câu:** Bẫy lớn nhất của arrow là dùng nó ở nơi cần `this` động (method, event handler) — lúc đó `this` không phải object bạn đang nghĩ.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này nói về "địa bàn hoạt động" của arrow function. Đọc để chọn đúng lúc cầm arrow, đúng lúc cầm function thường.

1. **Callback bất đồng bộ giữ context** — `setTimeout`, `Promise.then`, `fetch().then()`.
2. **Array methods** — `map`, `filter`, `reduce` với callback ngắn, không cần `this`.
3. **React/Vue component callbacks** — `onClick={() => this.handleSubmit()}`.
4. **Higher-order functions** — `compose`, `curry` không cần `this`.
5. **One-liner expressions** — `arr.sort((a, b) => a - b)`.
6. **IIFE hiện đại thay thế** — `(params => { ... })(values)` không cần function keyword.
7. **Data transformation pipelines** — chuỗi `.map().filter().reduce()` sạch sẽ.

> **Tóm gọn 1 câu:** Dùng arrow khi cần callback "mượn `this` của nhà ngoài" — đặc biệt là setTimeout, Promise và array methods.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập thực hành" với 6 ví dụ đi từ dễ đến khó. Đọc kết hợp file code để thấy `this` hành xử thế nào trong từng case.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Arrow không đổi bằng call/apply/bind | Demo explicit binding không thay đổi được `this` của arrow | [📄 `08-...call.js`](examples/08-vi-du-1-arrow-khong-oi-bang-call.js) |
| 2 | Arrow làm method — sai kết quả | `this` không trỏ object nên kết quả sai khi dùng arrow làm method | [📄 `09-...ket.js`](examples/09-vi-du-2-arrow-lam-method-sai-ket.js) |
| 3 | Arrow giữ context trong setTimeout | Callback arrow giữ `this` của scope ngoài trong setTimeout | [📄 `10-...out.js`](examples/10-vi-du-3-arrow-giu-context-trong-settimeout.js) |
| 4 | So sánh function thường vs arrow trong setTimeout | Đối chiếu hành vi `this` giữa function thường và arrow | [📄 `11-...vs.js`](examples/11-vi-du-4-so-sanh-function-thuong-vs.js) |
| 5 | Arrow trong Array methods | Dùng arrow với map/filter/reduce không lo `this` conflict | [📄 `12-...ods.js`](examples/12-vi-du-5-arrow-trong-array-methods.js) |
| 6 | Arrow trong object method — trường hợp hợp lệ | Khi nào dùng arrow bên trong method là hợp lệ | [📄 `13-...ong.js`](examples/13-vi-du-6-arrow-trong-object-method-truong.js) |

## 🔬 So sánh với alternatives

Mục này so arrow với các cách "giữ `this`" khác. Đọc để biết nên chọn vũ khí nào cho từng tình huống.

| Cách | `this` behavior | Ưu điểm | Nhược điểm |
|------|-----------------|---------|------------|
| Arrow `()=>{}` | Kế thừa từ outer scope | Dự đoán được, không bind | Không dùng làm method |
| Function thường | Dynamic (call-site) | Linh hoạt, dùng được mọi chỗ | Dễ mất context |
| `.bind(this)` | Ép thành object | Giữ được function thường | Tạo thêm closure |
| `const that = this` | Tham chiếu outer `this` | Works everywhere | Dài dòng |

> **Cách đọc bảng này:** mỗi dòng là một cách tiếp cận, đọc từ cột `this` behavior sang phải để cân ưu/nhược. Nếu cần đổi `this` linh hoạt → function thường + bind; nếu muốn "chốt một lần, mãi an toàn" → arrow.

> **Tóm gọn 1 câu:** Arrow là lựa chọn tốt nhất cho callback, nhưng đừng dùng nó làm method — mỗi cách trong bảng có "lối đi riêng" của nó.

## 📊 Performance & Best Practices

Mục này nói về hiệu năng và quy tắc code sạch với arrow. Đọc để tránh những thói quen gây memory leak hoặc code khó debug.

- **Arrow function nhẹ hơn** function thường — engine tối ưu tốt hơn cho callback pattern.
- **Tránh arrow trong class fields** nếu không cần — có thể gây memory leak nếu subclass override.
- **Luôn dùng arrow trong Promise chains** — `promise.then(() => ...)` giữ context đúng.
- **Không bao giờ dùng arrow làm constructor hoặc object method** — trái với ý đồ thiết kế.
- **Dùng arrow trong React props** — `onClick={() => handler()}` hoặc arrow method field.

> **Tóm gọn 1 câu:** Arrow tối ưu cho callback và React props, nhưng cấm dùng làm method/constructor — đó là quy tắc vàng của mục này.

## 🔗 Liên kết chéo

- **Xem thêm:** `10_this-keyword/06_arrow-lexical` — lexical binding sâu hơn
- **Xem thêm:** `10_this-keyword/05_arrow-function` — bài này đang đọc
- **Xem thêm:** `10_this-keyword/04_event-handler` — tại sao arrow sai trong event handler
- **Xem thêm:** `11_function-borrowing/01_bind` — alternative khi cần bind
- **Xem thêm:** `09_functions/01_parameters-and-arrow/03_arrow-functions` — arrow functions chi tiết
