# Reactivity — Tự Động Đồng Bộ Dữ Liệu ↔ Giao Diện — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này giải thích reactivity là gì và các mức "tự động hóa" từ tay đặt tay cho tới tự động hoàn toàn. Đọc nó để hiểu vì sao framework hiện đại cập nhật UI không cần bạn nhúng tay vào.

**Reactivity** là khả năng hệ thống **tự theo dõi sự thay đổi của dữ liệu** và **tự cập nhật giao diện** tương ứng — bạn không phải gọi tay "sửa DOM lại" sau mỗi lần đổi state. Ví von: như **cầu tự động ngập nước thì lên, cạn thì xuống** — không cần ai đứng điều khiển, nước đổi mức là cầu tự đổi. Mức độ reactivity khác nhau giữa các cách tiếp cận:

### Các mức reactivity

| Mức | Cơ chế | Tự động update UI? | Performance | Framework example |
|---|---|---|---|---|
| **DOM Manipulation** | Thủ công | ❌ Không — developer phải gọi tay `el.textContent = ...` | ⭐⭐⭐ Fastest | jQuery, vanilla JS |
| **Shadow DOM** | Encapsulated subtree | ❌ Không tự động — cần manual update | ⭐⭐⭐ Fast | Web Components |
| **Virtual DOM** | Diff + patch tree | ✅ Có — framework auto diff | ⭐⭐ Medium | React, Preact |
| **Proxy Reactivity** | Trap set/get trên object | ✅ Có — fine-grained update | ⭐⭐ Medium | Vue 2, Polymer |
| **Signals** | Dependency tracking | ✅ Có — most granular | ⭐⭐⭐ Fast | Solid, Svelte, Vue 3 |

> **Cách đọc bảng này:** bảng xếp các cách tiếp cận từ "tay chân" (manual, trên cùng) xuống "tự động mịn" (signals, dưới cùng); đọc cột **Tự động update UI?** để thấy điểm khác biệt chính, cột **Performance** để biết tự động không có nghĩa là chậm.

### Proxy-based reactivity — cơ chế then chốt

Mục này đi vào cơ chế Proxy: cách "cài người canh gác" lên object để mỗi lần ai ghi giá trị, UI được báo ngay.

Đoạn code trong thư mục minh họa một **reactive counter** bằng `Proxy` — Proxy giống như **người gác cổng đứng trước kho dữ liệu**: ai muốn bỏ đồ vào (set) đều bị chặn lại hỏi han, và người gác viện cớ đó để làm thêm việc (cập nhật UI):

- `state` là `new Proxy({ count: 0 }, { set })`.
- Trong trap `set`: gán `target[key] = value` **và trực tiếp** `document.getElementById('counter').innerText = ...`.
- Click nút → `state.count += 1` → trap `set` chạy → UI tự đổi.

**Flow**: User action → modify proxy state → `set` trap fires → read new value → update DOM directly.

### So sánh Virtual DOM vs Proxy Reactivity

| Aspect | Virtual DOM (React) | Proxy Reactivity (Vue 2) |
|---|---|---|
| Update strategy | Re-create whole VTree, diff, patch | Trap set, update only dependent DOM |
| Granularity | Component level | Property level (fine-grained) |
| Overhead | Diff + patch cost | Proxy access cost per property |
| Learning curve | Lower | Higher (understanding traps) |
| Debug difficulty | Easier (clear render cycle) | Harder (implicit updates) |

Tóm lược: *DOM thực = reactivity thấp (thao tác tay)*; *Virtual DOM = reactivity cao (tự diff/patch)*; *Proxy = nền tảng reactivity "fine-grained" dùng trong Vue/Polymer*.

> **Tóm gọn 1 câu:** Reactivity là "cầu tự động theo mực nước": dữ liệu đổi, UI tự đổi theo — Proxy là người gác cổng báo tin, Signals là mức mịn nhất, còn thao tác tay là bậc thấp nhất.

## 📐 Cấu trúc / Cú pháp

Mục này dẫn tới ba file ví dụ: proxy reactive cơ bản, nhiều property, và computed property qua getter.

### Basic reactive proxy
> 📄 **Code ví dụ:** [`examples/01-basic-reactive-proxy.js`](examples/01-basic-reactive-proxy.js)

### Multi-property reactivity
> 📄 **Code ví dụ:** [`examples/02-multi-property-reactivity.js`](examples/02-multi-property-reactivity.js)

### Computed property via getter
> 📄 **Code ví dụ:** [`examples/03-computed-property-via-getter.js`](examples/03-computed-property-via-getter.js)

## ✅ Điểm mạnh

Mục này tóm lợi ích của reactivity: UI luôn khớp state mà bạn không phải nhớ "sửa DOM chỗ nào".

1. **Tự động** — UI luôn khớp state, không quên cập nhật, không sai lệch chỗ này chỗ kia.
2. **Giảm code thao tác tay** — bớt boilerplate DOM update lặp lại.
3. **Hiệu năng tốt hơn** với Virtual DOM: chỉ patch phần thực sự đổi (fine-grained).
4. **Proxy không xâm lấn** — đọc/ghi qua state như bình thường, trap làm phần "phản ứng".
5. **Nền tảng của framework hiện đại** — nắm reactivity là hiểu được Vue/Polymer/Svelte.
6. **Debug traceable** — mỗi lần set chạy, có thể log state change dễ dàng.
7. **Composeable** — nhiều proxy nested, computed properties, watchers.
8. **No reconciliation needed** — không cần diff tree, update trực tiếp target DOM node.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này cảnh báo: "tự động" không có nghĩa là "miễn phí" — Proxy có overhead, có chỗ không trap được, và debug còn khó hơn thao tác tay.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Proxy có overhead nhỏ** mỗi lần truy cập | Mỗi lần access/set qua Proxy tốn overhead; quên `return true` khiến gán thất bại âm thầm | Luôn `return true` trong trap `set`; tránh dùng Proxy trong hot loop |
| 2 | **`Array` qua Proxy cũng bắt được nhưng cần xử lý riêng** (chỉ số, push) | Thao tác array (chỉ số, push) qua Proxy cần xử lý riêng — dễ bỏ sót | Xử lý explicit case chỉ số/push; test kỹ thao tác array qua proxy |
| 3 | **Reactivity không miễn phí** | Re-render quá rộng (diff cả cây) vẫn tốn chi phí ở app lớn | Giữ re-render hẹp — chỉ update DOM phụ thuộc dữ liệu vừa đổi |
| 4 | **Khó gỡ lỗi** khi "tự cập nhật" vô hình trung | Updates implicit khó trace ngược về nguồn thay đổi | Dùng tooling như Vue devtools; log state change trong trap |
| 5 | **Đừng nhầm reactivity "tự cập nhật" với hiệu năng tự nhiên** | "Tự động" không có nghĩa là nhanh miễn phí — vẫn phải tối ưu đúng chỗ | Profile trước khi tối ưu; tránh Proxy trong vòng lặp nặng |
| 6 | **Proxy không work với primitive direct** | `new Proxy(0, ...)` không work — Proxy chỉ wrap được object | Wrap primitive trong object: `new Proxy({ value: 0 }, ...)` |
| 7 | **Nested object requires deep proxy** | Proxy chỉ trap ở top-level — nested object không fire trap | Tạo deep proxy đệ quy cho object lồng nhau; lưu ý chi phí |
| 8 | **Serialization issues** | `JSON.stringify(proxy)` không stringify trap properly | Thêm method `.toJSON()`, hoặc stringify target gốc |

> **Tóm gọn 1 câu:** Bẫy lớn nhất của Proxy reactivity là "ma thuật vô hình": cập nhật tự chạy thì lỗi cũng tự chạy âm thầm — nhớ `return true` trong trap và wrap primitive trong object.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này chỉ ra các tình huống reactivity đáng giá: nhiều state liên quan nhau, widget tự cập nhật, form state.

1. **Ứng dụng có nhiều state** và nhiều nơi phụ thuộc vào state đó (user login, cart, form liên quan).
2. **Chọn framework**: cần reactivity cao → React/Vue (Virtual DOM) hoặc Vue/Polymer (Proxy).
3. **Widget nhỏ cần tự cập nhật** — dùng một `Proxy` reactive thay vì rải `document.getElementById` khắp nơi.
4. **Muốn theo dõi sự thay đổi của một object cụ thể** (log, trigger fetch, save).
5. **Học nền tảng để hiểu cơ chế two-way/tracked state** của các framework.
6. **Audit/logging data changes** — proxy log mọi change vào console/history.
7. **Form state management** — reactive form state tự validate và update UI.
8. **Real-time dashboard** — data changes → UI updates automatically.

## 🎯 Ví dụ minh họa

Mục này gồm tám ví dụ từ counter cơ bản đến form state và so sánh với Virtual DOM — đọc theo thứ tự để thấy Proxy "gác cổng" cho mọi loại dữ liệu.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Reactive counter cơ bản | Trap `set` trên Proxy — `state.count += 1` tự cập nhật UI | [📄 `04-...ban.js`](examples/04-vi-du-1-reactive-counter-co-ban.js) |
| 2 | Multi-target reactive state | Một state cập nhật nhiều phần tử DOM cùng lúc | [📄 `05-...state.js`](examples/05-vi-du-2-multi-target-reactive-state.js) |
| 3 | Validation via proxy set trap | Trap `set` validate email/password, throw khi sai | [📄 `06-...trap.js`](examples/06-vi-du-3-validation-via-proxy-set-trap.js) |
| 4 | Computed property proxy | Trap `get` trả `fullName`/`isAdult` tính từ fields gốc | [📄 `07-...proxy.js`](examples/07-vi-du-4-computed-property-proxy.js) |
| 5 | Observable pattern với Proxy | `subscribe` + trap `set` thông báo key/value đổi cho subscribers | [📄 `08-...proxy.js`](examples/08-vi-du-5-observable-pattern-voi-proxy.js) |
| 6 | Reactive list | Gán `items` array mới → trap tự render lại `<ul>` | [📄 `09-...list.js`](examples/09-vi-du-6-reactive-list.js) |
| 7 | Form reactive state | Trap `set` validate username/email, cập nhật error display | [📄 `10-...state.js`](examples/10-vi-du-7-form-reactive-state.js) |
| 8 | So sánh với Virtual DOM approach | Proxy: 1 DOM operation vs VDOM: create VNode → diff → patch | [📄 `11-...dom.js`](examples/11-vi-du-8-so-sanh-voi-virtual-dom.js) |

## 🔬 So sánh với alternatives

| Approach | Automation | Granularity | Performance | Complexity |
|---|---|---|---|---|
| **DOM Manipulation** | ❌ Manual | N/A | ⭐⭐⭐ Fastest | Thấp |
| **Virtual DOM** | ✅ Auto diff/patch | Component level | ⭐⭐ Medium | Trung bình |
| **Shadow DOM** | ❌ Manual update | Component level | ⭐⭐⭐ Fast | Trung bình |
| **Proxy Reactivity** | ✅ Auto via traps | Property level | ⭐⭐ Medium | Cao |
| **Signals** | ✅ Auto tracking | Individual binding | ⭐⭐⭐ Fast | Cao |

> **Cách đọc bảng này:** so từng dòng theo cặp cột **Automation + Granularity** — đó là đặc điểm nhận dạng của mỗi approach; **Performance** và **Complexity** là cái giá đi kèm. Càng xuống dưới càng tự động và mịn, nhưng cũng càng khó học.

## 📊 Performance & Best Practices

Mục này gom các lưu ý hiệu năng khi dùng Proxy: overhead mỗi lần truy cập, cẩn thận deep proxy, và quy tắc `return true`.

- **Proxy overhead**: mỗi access qua proxy ~10-100ns thêm — chấp nhận được cho hầu hết apps.
- **Deep proxy caution**: recursive proxy creation expensive — chỉ proxy level cần thiết.
- **Avoid proxy in hot loops**: nếu vòng lặp chạy hàng ngàn lần/giây, direct access nhanh hơn.
- **Return true from set**: bắt buộc để proxy set hoạt động đúng — false = silent failure.
- **Combine with requestAnimationFrame**: batch DOM updates trong animation frame.
- **Use WeakMap for metadata**: attach reactive metadata không gây memory leak.
- **Test trap return values**: đảm bảo set trap luôn return true (hoặc throw có nghĩa).

> **Tóm gọn 1 câu:** Proxy reactivity tiết kiệm tay nhưng tốn giờ tra lệ phí: overhead nhỏ trên mỗi access, hot loop thì né, trap phải `return true`, và luôn đo trước khi tin "tự động là nhanh".

## 🔗 Liên kết chéo

- Xem thêm: `17_memory-management/04_meta-programming/` — Proxy/Reflect fundamentals.
- Xem thêm: `18_dom-apis/02_dom-advanced/03_virtual-dom/` — Virtual DOM so với Proxy reactivity.
- Xem thêm: `18_dom-apis/02_dom-advanced/` — DOM advanced concepts overview.
- Xem thêm: `17_memory-management/03_v8-engine/` — hidden class impact khi dùng Proxy.
