# Memory Leaks — 4 Pattern Rò Rỉ Bộ Nhớ Phổ Biến — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu memory leak là gì và 4 pattern kinh điển — đọc để nhận diện kẻ "ăn RAM lặng lẽ" trước khi nó làm app của bạn chậm.

**Memory leak** xảy ra khi chương trình **giữ tham chiếu tới dữ liệu không còn dùng nữa**, khiến GC không thể thu hồi, bộ nhớ tăng dần theo thời gian và cuối cùng dẫn tới chậm, treo, hoặc **OOM (Out of Memory)**. Ví von dễ hình dung: như bạn vứt rác vào thùng nhưng vẫn nắm chặt túi rác — đội vệ sinh (GC) nhìn thấy túi đang "bị giữ" nên không dám lấy.

Vì GC chỉ dọn object "unreachable từ root", nên cách phòng chống leak đơn giản nhất là: **đừng tạo đường tham chiếu thừa**. Có bốn pattern rò rỉ kinh điển trong JavaScript:

### 1. Biến toàn cục (Global Variable Leak)
Quên `var`/`let`/`const` khi khai báo → biến tự động trở thành property của `globalThis` (browser: `window`, Node: `global`). Biến toàn cục sống suốt lifecycle app → không bao giờ bị GC. Giống như dán tem "đồ công sở dùng vĩnh viễn" lên một món đồ cá nhân — chẳng ai dám dọn nó.

> 📄 **Code ví dụ:** [`examples/01-1-bien-toan-cuc-global-variable-leak.js`](examples/01-1-bien-toan-cuc-global-variable-leak.js)

### 2. Event Listener Leak
Gắn callback vào element nhưng không `removeEventListener` khi không cần. Callback là closure — giữ mọi biến trong scope mà nó capture. Element bị hold → toàn bộ closure scope bị giữ → leak.

> 📄 **Code ví dụ:** [`examples/02-2-event-listener-leak.js`](examples/02-2-event-listener-leak.js)

### 3. Closure Leak
Hàm inner giữ biến của scope cha. Nếu hàm còn "sống" lâu hơn dự định (trong array callbacks, global registry), dữ liệu lớn trong scope bị giữ cùng.

> 📄 **Code ví dụ:** [`examples/03-3-closure-leak.js`](examples/03-3-closure-leak.js)

### 4. Timer/Interval Leak
`setInterval`/`setTimeout` nhắc callback định kỳ. Quên `clearInterval`/`clearTimeout` → callback chạy mãi → callback closure giữ mọi thứ nó capture.

> 📄 **Code ví dụ:** [`examples/04-4-timer-interval-leak.js`](examples/04-4-timer-interval-leak.js)

### Bonus: Detached DOM Node
Node bị gỡ khỏi DOM (`.remove()`) nhưng JavaScript vẫn giữ tham chiếu qua biến. Node không hiển thị trên trang nhưng vẫn chiếm bộ nhớ — như đã trả phòng khách sạn nhưng vẫn giữ chìa khóa phòng trong túi.

> 📄 **Code ví dụ:** [`examples/05-bonus-detached-dom-node.js`](examples/05-bonus-detached-dom-node.js)

Các yếu tố làm leak trở nên nghiêm trọng: biến bị "nhô" lên global, closure bao quanh dữ liệu lớn, listener/callback không được dọn khi **unmount** (SPA chuyển trang).

> **Tóm gọn 1 câu:** Leak là "rác bị ai đó nắm giữ" — bốn pattern kinh điển đều quy về một tội: còn đường tham chiếu sống từ root tới dữ liệu đã chết.

## 📐 Cấu trúc / Cú pháp

Mục này hướng dẫn cách phát hiện và sửa leak bằng DevTools cùng các pattern cleanup — đọc để có quy trình "bắt tay" rò rỉ.

### Phát hiện leak qua DevTools

1. **Memory → Heap Snapshot**: chụp ở trạng thái sạch, thực hiện action, chụp lần 2, so sánh.
2. **Allocation instrumentation on timeline**: ghi lại mọi allocation theo thời gian, thấy call stack.
3. **Allocation sampling**: nhẹ hơn, lấy mẫu allocation thay vì record tất cả.

### Kiểm tra leak qua code

> 📄 **Code ví dụ:** [`examples/06-kiem-tra-leak-qua-code.js`](examples/06-kiem-tra-leak-qua-code.js)

### Sửa leak — patterns phổ biến

> 📄 **Code ví dụ:** [`examples/07-sua-leak-patterns-pho-bien.js`](examples/07-sua-leak-patterns-pho-bien.js)

## ✅ Điểm mạnh (của việc hiểu và tránh leak)

1. **Ứng dụng ổn định** — RAM không "leo thang", không giật, không treo khi chạy lâu.
2. **Tự tin trong SPA lớn** — biết khi nào phải dọn listener, interval, và ref DOM đã gỡ.
3. **Kết nối tốt với GC** — hiểu reachability để quyết định đúng lúc cắt tham chiếu.
4. **Tránh được lớp lỗi tinh vi** — chỉ xuất hiện sau hours chạy thực tế, khó reproduce.
5. **Dùng được WeakMap/WeakRef** — biến một số cache nguy hiểm thành an toàn.
6. **Tiết kiệm battery** — RAM ít hơn → CPU ít work hơn → pin device kéo dài.
7. **Better user experience** — app mượt mà, không lag sau khi mở nhiều tab.
8. **Professional code** — cleanup trong lifecycle hook là dấu hiệu của senior developer.

## ⚠️ Bẫy thường gặp & Hạn chế

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Leak khó thấy** | Không có lỗi ngay, chỉ RAM tăng chậm — rất khó nhận biết | Đo bằng heap snapshot trước/sau action để thấy object tăng bất thường |
| 2 | **`clearInterval` không tự nhớ** | Không nhớ handle timer đã tạo — không thể `clearInterval` về sau | Lưu handle vào biến component-level và clear trong unmount |
| 3 | **`removeEventListener` chỉ hiệu quả với đúng hàm reference** | Anonymous function không gỡ được — listener sống mãi sau unmount | Lưu handler vào biến, truyền cùng reference cho cả add lẫn remove |
| 4 | **Closure vô hại ở mức nhỏ, nguy hiểm khi bao quanh dữ liệu lớn / DOM** | Closure giữ dữ liệu lớn/DOM sống suốt khi scope còn sống | Không để closure giữ dữ liệu lớn; cắt reference khi không cần nữa |
| 5 | **Gán `= null` giúp cắt tham chiếu** | Null mà object vẫn còn root reference thì GC không dọn — vô dụng | Cắt mọi đường tham chiếu trước khi kỳ vọng GC thu hồi |
| 6 | **SPA route change** | Component unmount nhưng listener/timer không cleanup — leak tích lũy qua mỗi lần navigate | Cleanup trong lifecycle unmount: listener, timer, observer |
| 7 | **Third-party library leak** | Thư viện bên thứ ba có thể không cleanup đúng — giữ tài nguyên | Chủ động gọi dispose/cleanup method của thư viện khi dùng xong |

> 📄 **Xem code từng bẫy:** [Bẫy 3](examples/08-bay-thuong-gap-han-che.js)

## 💡 Khi nào dùng (điểm áp dụng)

1. **SPA chuyển trang / mở-đóng modal** liên tục — dọn listener, interval, ref DOM trong lifecycle teardown.
2. **Danh sách vô hạn (infinite scroll)** — hủy observer (`IntersectionObserver.disconnect`) và ref node cũ.
3. **Cache ứng dụng** — dùng `Map` hay `WeakMap`; xóa entry khi data hết hạn.
4. **Cảnh báo khi viết closure** bao quanh mảng lớn hoặc DOM để "dùng sau".
5. **Component unmount** trong framework vanilla — gọi cleanup function để removeAllListeners, clearAllTimers.
6. **Before page unload** — gửi analytics ping, lưu state quan trọng qua `beforeunload`.
7. **Worker cleanup** — `worker.terminate()` khi không cần, close channel.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Global variable leak | Quên `let/const` — biến thành global, sống mãi | [📄 `09-...leak.js`](examples/09-vi-du-1-global-variable-leak.js) |
| 2 | Event listener leak | Không remove listener khi unmount — closure sống tiếp | [📄 `10-...leak.js`](examples/10-vi-du-2-event-listener-leak.js) |
| 3 | Closure giữ data lớn | Closure giữ mảng 1 triệu phần tử — tách data cần dùng ra | [📄 `11-...lon.js`](examples/11-vi-du-3-closure-giu-data-lon.js) |
| 4 | Timer leak | Quên `clearInterval` — interval chạy mãi sau unmount | [📄 `12-...leak.js`](examples/12-vi-du-4-timer-leak.js) |
| 5 | Detached DOM node leak | Node đã remove khỏi DOM nhưng JS còn giữ reference | [📄 `13-...leak.js`](examples/13-vi-du-5-detached-dom-node-leak.js) |
| 6 | SPA route change leak pattern | Cleanup function chạy khi chuyển route — gỡ listener/timer | [📄 `14-...pattern.js`](examples/14-vi-du-6-spa-route-change-leak-pattern.js) |
| 7 | IntersectionObserver leak | Quên `disconnect()` — observer giữ reference đến node | [📄 `15-...leak.js`](examples/15-vi-du-7-intersectionobserver-leak.js) |
| 8 | WeakMap cache (không leak) | Cache bằng WeakMap — entry tự GC khi key hết reference | [📄 `16-...leak.js`](examples/16-vi-du-8-weakmap-cache-khong-leak.js) |

## 🔬 So sánh với alternatives

| Pattern | Mức độ nguy hiểm | Dễ phát hiện | Cách sửa |
|---|---|---|---|
| **Global variable** | Cao | Dễ (console.log window.keys) | Thêm let/const |
| **Event listener** | Trung bình | Heap snapshot (retainers) | removeEventListener |
| **Closure** | Thấp-Trung bình | Heap snapshot (big retained size) | Null large refs trong closure |
| **Timer/Interval** | Cao | setInterval ID leak | clearInterval |
| **Detached DOM** | Trung bình | DevTools "Detached DOM" filter | Null JS reference |
| **Observer không disconnect** | Cao | Heap snapshot (observer retainers) | observer.disconnect() |

> **Cách đọc bảng này:** mỗi dòng là một pattern leak; đọc cột "Dễ phát hiện" trước để biết dùng công cụ nào truy, rồi đến cột "Cách sửa" — đó là "thuốc" tương ứng cho từng "bệnh".

## 📊 Performance & Best Practices

Mục này tổng hợp thói quen chuyên nghiệp để phòng leak từ gốc — đọc trước khi viết code SPA.

- **Cleanup trong lifecycle**: mọi component nên có `mount()` và `unmount()` — cleanup tất cả listener, timer, observer trong unmount.
- **Single responsibility cleanup**: mỗi effect (listener, timer, observer) có một cleanup function tương ứng.
- **Test với heap snapshot**: thêm unit test so sánh heap before/after action — phát hiện leak tự động.
- **Use ESLint rules**: `no-invalid-this`, `prefer-const` giúp tránh global leak.
- **Framework hooks**: React `useEffect` cleanup, Vue `onUnmounted` — tận dụng lifecycle built-in.
- **Memory budget**: đặt giới hạn heap usage (ví dụ < 100MB) và alert khi vượt.
- **CI/CD memory test**: chạy load test trong CI, so sánh heap growth — fail build nếu leak.

> **Tóm gọn 1 câu:** Mọi listener, timer, observer mà bạn tạo ra đều cần một "lối thoát" trong unmount — ai tạo phải dọn.

## 📚 Tham khảo / Bài tập

- Đọc bài gốc: <https://kipalog.com/posts/Duc-khoet-Javascript--Phan-3---Quan-ly-bo-nho---4-truong-hop-ro-ri-pho-bien>
- Xem pattern demo có sẵn trong `01_garbage-collection/garbage-collection-examples.js` (mục **3. Memory Leak Examples** — global, event listener, closure) hoặc mở `index.html` để chạy trực quan.
- Tự làm trong DevTools: mở **Memory → Heap snapshot** ở trạng thái sạch, chạy một đoạn tạo `let arr = []` rồi push mảng lớn trong `setInterval`; chụp snapshot lần 2 — tìm node tăng bất thường để hiểu cách leak hiện hình.
- Tự làm: viết component nhỏ (vanilla JS) mô phỏng "unmount", trong đó quên `removeEventListener` — rồi dùng **Detached DOM / Retainers** trong snapshot để thấy node bị giữ.
- Tự làm: chuyển cache từ `Map` sang `WeakMap`, chụp snapshot và so sánh cấp phát khi key bị null.
- Xem thêm: `17_memory-management/01_memory-lifecycle-gc/` — lý thuyết GC nền tảng.
- Xem thêm: `19_browser-devtools/01_devtools-memory/` — thực hành heap snapshot.
