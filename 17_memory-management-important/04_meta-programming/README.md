# Metaprogramming — Proxy và Reflect — [Level: Advanced]

## 🔑 Kh khái niệm cốt lõi

Mục này giới thiệu metaprogramming qua hai công cụ Proxy và Reflect — đọc để hiểu cách "bọc" object mà không đụng vào code gốc.

**Metaprogramming** là kỹ thuật lập trình trong đó chương trình có thể **đọc, sinh, phân tích hoặc tự sửa đổi** chính chương trình (hoặc chương trình khác) khi đang chạy. Hãy ví von như việc gắn camera hành trình và bộ điều khiển từ xa cho một chiếc xe: xe vẫn chạy như thường, nhưng bạn vừa theo dõi được, vừa chặn/điều chỉnh được từng thao tác. Trong JavaScript, metaprogramming hiện thực qua hai cơ chế chính:

### Reflection (Khả năng nhìn vào cấu trúc)
- **Introspection**: chỉ đọc cấu trúc object — `Object.keys()`, `Object.getOwnPropertyNames()`, `Reflect.ownKeys()`.
- **Self-Modification**: sửa đổi chính mình — tự thêm property, thay đổi descriptor qua `Object.defineProperty()`.
- **Intercession**: thay đổi ngữ nghĩa của toán tử/hành vi mặc định — đây là chỗ **Proxy** hoạt động.

### Reflect API (ES6)
Tập hàm tiện ích chuẩn hóa các thao tác thường làm thủ công. Hoạt động như counterparts của các object operations:
- `Reflect.get(target, prop, receiver)` — tương đương `target[prop]`
- `Reflect.set(target, prop, value, receiver)` — tương đương `target[prop] = value`
- `Reflect.has(target, prop)` — tương đương `prop in target`
- `Reflect.deleteProperty(target, prop)` — tương đương `delete target[prop]`
- `Reflect.construct(target, args)` — tương đương `new Target(...args)`
- `Reflect.apply(target, thisArg, args)` — tương đương `target.call(thisArg, ...args)`
- `Reflect.ownKeys(target)` — liệt kê tất cả keys (including symbols)
- `Reflect.defineProperty(target, prop, descriptor)` — tương đương `Object.defineProperty`

### Proxy (ES6) — "Wraper" can thiệp hành vi
Proxy bọc quanh object `target`, cho phép **trap** (can thiệp) các thao tác qua `handler`:
- `get` — chặn đọc property
- `set` — chặn ghi property
- `has` — chặn `in` operator
- `apply` — chặn function call
- `construct` — chặn `new`
- `deleteProperty` — chặn `delete`
- `ownKeys` — chặn `Object.keys()`, `for...in`
- `getPrototypeOf` / `setPrototypeOf` — chặn prototype manipulation
- `isExtensible` / `preventExtensions` — chặn extension
- `defineProperty` — chặn `Object.defineProperty`
- `getOwnPropertyDescriptor` — chặn `Object.getOwnPropertyDescriptor`

**Kết hợp kinh điển**: `Proxy` = nơi viết logic can thiệp; `Reflect` = nơi gọi **đúng hành vi mặc định** bên trong trap (giữ nguyên ngữ nghĩa gốc). Ví von: Proxy là trạm thu phí — Reflect là đường dẫn ngang để xe đi qua đúng như chưa từng có trạm. Pattern này gọi là "forward with interception".

File `app.js` trong thư mục này là ví dụ hoàn chỉnh: Proxy log mỗi lần GET/SET property trên object `employee` và dùng `Reflect` để chuyển tiếp mặc định.

> **Tóm gọn 1 câu:** Proxy là "người gác cổng" chặn mọi thao tác trên object, Reflect là "cuốn sổ tay quy trình gốc" — kết hợp lại bạn can thiệp mà không phá ngữ nghĩa.

## 📐 Cấu trúc / Cú pháp

Mục này liệt kê các trap phổ biến và pattern thực dụng — đọc để biết gài "cổng chặn" nào cho nhu cầu nào.

### Proxy cơ bản
> 📄 **Code ví dụ:** [`examples/01-proxy-co-ban.js`](examples/01-proxy-co-ban.js)

### Các trap phổ biến
| Trap | Intercept | Default via Reflect |
|---|---|---|
| `get(target, prop, receiver)` | `proxy.prop`, `proxy['prop']` | `Reflect.get(...)` |
| `set(target, prop, value, receiver)` | `proxy.prop = val` | `Reflect.set(...)` |
| `has(target, prop)` | `prop in proxy` | `Reflect.has(...)` |
| `deleteProperty(target, prop)` | `delete proxy.prop` | `Reflect.deleteProperty(...)` |
| `apply(target, thisArg, args)` | `proxy(...)` | `Reflect.apply(...)` |
| `construct(target, args)` | `new proxy(...)` | `Reflect.construct(...)` |
| `ownKeys(target)` | `Object.keys(proxy)`, `for...in` | `Reflect.ownKeys(...)` |
| `getPrototypeOf(target)` | `Object.getPrototypeOf(proxy)` | `Reflect.getPrototypeOf(...)` |

> **Cách đọc bảng này:** mỗi dòng là một trap; cột giữa cho biết thao tác nào của người dùng sẽ "rớt" vào trap đó, cột phải là cách gọi hành vi mặc định bên trong trap bằng `Reflect` — luôn đọc cặp giữa-phải cùng nhau.

### Handler pattern — validation
> 📄 **Code ví dụ:** [`examples/02-handler-pattern-validation.js`](examples/02-handler-pattern-validation.js)

## ✅ Điểm mạnh — Tại sao nên dùng

1. **Không xâm lấn** — kiểm soát hành vi object từ bên ngoài mà không sửa code gốc.
2. **Reactivity** — phát hiện và phản ứng với mọi thay đổi property — nền tảng Vue/Polymer reactivity system.
3. **Validation/tiền-điều-kiện** — chặn gán giá trị sai (loại, phạm vi) ngay tại `set` trap — single point of truth.
4. **Computed/derived property** — tính `fullName` từ `firstName` + `lastName` tại `get` trap — lazy computed.
5. **Friendly error cho property không tồn tại** — tại `get` trap, trả message thân thiện thay vì `undefined`.
6. **Logging/audit** — ghi nhật ký mọi truy cập hoặc thay đổi dữ liệu nhạy cảm mà code ứng dụng không đổi.
7. **Mock/stub testing** — bọc object thật bằng Proxy để ghi nhận method calls trong unit test.
8. **Immutable proxy** — `set` trap throw error → object read-only từ bên ngoài.
9. **Default values** — `get` trap trả default khi property không tồn tại.
10. **Serialization customization** — `ownKeys` + `get` trap kiểm soát JSON.stringify output.

## ⚠️ Bẫy thường gặp & Hạn chế

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Hiệu năng — mỗi truy cập qua proxy tốn thêm trap** | Mỗi lần access đi qua trap + `Reflect` — hot loop chậm hơn 5-10x | Đừng bọc proxy vào hot path; chỉ bọc object ở boundary |
| 2 | **Khó gỡ lỗi** | Lỗi trong proxy khó trace — stack trace không hiển thị proxy | Giữ handler mỏng; log trong trap khi debug để "nhìn xuyên proxy" |
| 3 | **Ma thuật quá mức** | Proxy lồng proxy — code khó đọc, khó suy đoán | Giới hạn proxy đúng chỗ cần — không bọc mọi object |
| 4 | **`Reflect.set` trả false khi không thể set** | Set vào property non-writable trả `false` im lặng — không throw | Check return value của `set` trap, hoặc throw lỗi tường minh |
| 5 | **Proxy không clone được bằng structuredClone** | `structuredClone(proxy)` ném `TypeError: Could not create a cloned copy of a Proxy object` | Clone target thật thay vì clone proxy |
| 6 | **` instanceof Proxy` không hoạt động** | `instanceof` forward sang target — kết quả khó đoán khi handler đụng prototype | Không dựa vào `instanceof` với proxy; kiểm tra target hoặc marker tường minh |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/03-bay-1-hieu-nang-moi-truy-cap-qua.js) · [Bẫy 2](examples/04-bay-2-kho-go-loi.js) · [Bẫy 3](examples/05-bay-3-ma-thuat-qua-muc.js) · [Bẫy 4](examples/06-bay-4-reflect-set-tra-false-khi-khong.js) · [Bẫy 5](examples/07-bay-5-proxy-khong-clone-uoc-bang-structuredclone.js) · [Bẫy 6](examples/08-bay-6-instanceof-proxy-khong-hoat-ong.js)

## 💡 Khi nào dùng — Tình huống thực tế

1. **Xây dựng system reactive** (state → UI) kiểu Vue — proxy thay cho việc poll hay setter thủ công.
2. **Validate input/API boundary** ở một điểm tập trung thay vì rải rác nhiều chỗ trong code.
3. **Log/audit** mọi truy cập hoặc thay đổi dữ liệu nhạy cảm (financial data, user PII).
4. **Tạo "computed" property ảo** (như `fullName`) hay message thân thiện cho field không tồn tại.
5. **Bọc thư viện bên thứ ba** để thêm hành vi (thống kê, cache, đảo ngược) mà không fork code.
6. **Mock object cho testing** — ghi nhận method calls, xác nhận gọi đúng số lần.
7. **Deep read-only** — frozen object có thể bị mutate qua prototype chain; proxy chặn được.
8. **Routing/URL proxy** — `get` trap redirect property access đến URL params.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Log proxy cơ bản (file `app.js`) | Log mọi GET/SET trên object, forward qua `Reflect` | [📄 `09-...file.js`](examples/09-vi-du-1-log-proxy-co-ban-file.js) |
| 2 | Validation proxy | Trap `set` validate age/email — throw khi sai | [📄 `10-...proxy.js`](examples/10-vi-du-2-validation-proxy.js) |
| 3 | Computed property proxy | `fullName` tính on-the-fly tại trap `get` | [📄 `11-...proxy.js`](examples/11-vi-du-3-computed-property-proxy.js) |
| 4 | Default value proxy | Property không tồn tại trả default thay vì `undefined` | [📄 `12-...proxy.js`](examples/12-vi-du-4-default-value-proxy.js) |
| 5 | Read-only proxy (immutable) | Trap `set` throw error — object read-only từ ngoài | [📄 `13-...immutable.js`](examples/13-vi-du-5-read-only-proxy-immutable.js) |
| 6 | Trapping `in` operator | Trap `has` chặn toán tử `in`, có thể thay logic | [📄 `14-...operator.js`](examples/14-vi-du-6-trapping-in-operator.js) |
| 7 | Function proxy (trap apply) | Trap `apply` log mỗi lần gọi hàm, forward qua `Reflect.apply` | [📄 `15-...apply.js`](examples/15-vi-du-7-function-proxy-trap-apply.js) |
| 8 | Array proxy — track changes | Trap `set`/`deleteProperty` log thay đổi phần tử array | [📄 `16-...changes.js`](examples/16-vi-du-8-array-proxy-track-changes.js) |

## 🔬 So sánh với alternatives

| Cách tiếp cận | Ưu điểm | Nhược điểm | Phù hợp khi |
|---|---|---|---|
| **Proxy + Reflect** | Can thiệp mọi thao tác, linh hoạt | Overhead performance, khó debug | Validation, reactivity, logging |
| **Object.defineProperty** | Standard, không cần wrapper | Chỉ trap property riêng lẻ, không catch all | Thuộc tính cố định, getter/setter |
| **Class với getter/setter** | Type-safe, IDE autocomplete | Phải redefine class, không áp dụng object có sẵn | Class design từ đầu |
| **Manual wrapper object** | Đơn giản, dễ hiểu | Không đồng bộ với target tự động | Object nhỏ, ít property |
| **Immutable.js / Immer** | Immutable data structures | Thư viện ngoài, bundle size tăng | State management phức tạp |

> **Cách đọc bảng này:** mỗi dòng là một cách can thiệp hành vi object; bắt đầu từ cột "Phù hợp khi" để lọc theo bài toán của bạn, cột "Nhược điểm" là cái giá phải trả cho mỗi lựa chọn.

## 📊 Performance & Best Practices

Mục này nhắc những quy tắc để Proxy không trở thành "vũ khí tự sát" hiệu năng — đọc trước khi dùng trong production.

- **Proxy overhead**: mỗi trap call ~10-100ns thêm so với direct access. Hot loop qua proxy chậm hơn 5-10x — đừng dùng trong animation frame.
- **Reflect là bắt buộc trong handler** — không `return target[prop]` trực tiếp (gây infinite recursion).
- **Nhẫn đạo khi bọc** — chỉ bọc object ở boundary (API response, user input), không bọc mọi object trong app.
- **Return true from set** — `set` trap phải return boolean (true = success), nếu false → Strict Mode throw TypeError.
- **Test handler comprehensively** — mỗi trap có thể có edge cases; test cả valid và invalid paths.
- **Deep proxy vs shallow proxy** — deep proxy (bọc nested object) phức tạp hơn, dễ bug — cân nhắc shallow trước.
- **Use Proxy.revocable()** khi cần thu hồi proxy — `proxyRevocable.revoke()` cắt connection proxy ↔ target.
- **Browser compatibility**: IE không support Proxy — cần polyfill hoặc fallback.

> **Tóm gọn 1 câu:** Proxy mạnh nhưng đắt — chỉ bọc ở biên (API, input), luôn đi kèm `Reflect`, và đừng bao giờ để proxy vào animation frame.

## 🔗 Liên kết chéo

- Xem thêm: `17_memory-management/04_meta-programming/` — file `app.js` demo log proxy cơ bản.
- Xem thêm: `18_dom-apis/02_dom-advanced/05_reactivity/` — Proxy-based reactivity cho UI.
- Xem thêm: `17_memory-management/03_v8-engine/` — hidden class impact khi dùng Proxy.
- Xem thêm: `17_memory-management/01_memory-lifecycle-gc/` — proxy object và GC behavior.
- Xem thêm: MDN Web Docs — Proxy, Reflect.
