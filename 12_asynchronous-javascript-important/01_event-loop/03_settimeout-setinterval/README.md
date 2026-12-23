# setTimeout / setInterval — hẹn giờ trong JavaScript — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này nói về hai hàm hẹn giờ cơ bản nhất của JS. Đọc để hiểu cách lập lịch chạy trễ/lặp và "cái giá" của sự chờ đợi trong event loop.

`setTimeout` và `setInterval` là hai hàm hẹn giờ (timer) thuộc **Web APIs** — kết quả của chúng rơi vào **Macrotask Queue**. Chúng cho phép lập lịch thực thi code sau một khoảng thời gian, mà không chặn luồng chính.

| Hàm | Cách hoạt động | Dừng lại |
|-----|----------------|----------|
| `setTimeout(fn, ms)` | Chạy `fn` **một lần** sau ít nhất `ms` ms | `clearTimeout(id)` |
| `setInterval(fn, ms)` | Chạy `fn` **lặp lại mỗi** `ms` ms | `clearInterval(id)` |

> **Cách đọc bảng này:** dòng 1 là "báo thức" (chuông một lần), dòng 2 là "đồng hồ báo mỗi giờ" (chuông lặp lại). Cột Dừng lại chính là "nút tắt" — quên tắt là chuông kêu mãi.

Quan trọng: thời gian chỉ là **tối thiểu** (minimum delay). Callback chỉ chạy khi **Call Stack trống** — nên `setTimeout(fn, 0)` vẫn chạy sau toàn bộ code đồng bộ (và sau mọi microtask).

Ví von: hẹn giờ giống hẹn khách đến nhà — bạn hẹn 3 giờ, nhưng nếu mình đang bận dọn dẹp (sync code), khách vẫn phải đợi ngoài cửa dù đã đúng giờ.

Vì `setTimeout`/`setInterval` là **macrotask**, chúng luôn chạy **sau** mọi microtask (promise) đang chờ cùng lúc.

> **Tóm gọn 1 câu:** Timer chỉ hứa "ít nhất X ms" chứ không hứa "đúng X ms" — stack trống đến đâu callback chạy đến đó.

## 📐 Cấu trúc / Cú pháp

Mục này nói về signature và giá trị trả về của timer. Đọc để biết truyền gì và giữ gì lại để clear sau này.

### Signature đầy đủ

> 📄 **Code ví dụ:** [`examples/01-signature-ay-u.js`](examples/01-signature-ay-u.js)

### Bảng tham số

| Tham số | Bắt buộc? | Ý nghĩa |
|---------|-----------|---------|
| `callback` | ✅ | Hàm sẽ được gọi khi timer trigger |
| `delay_ms` | ✅ | Thời gian chờ (ms) trước khi chạy callback |
| `arg1, arg2, ...` | ❌ | Đối số truyền vào callback |

> **Cách đọc bảng này:** callback là "việc cần làm", delay là "hẹn bao giờ làm", các đối số sau là "nguyên liệu đưa sẵn cho việc đó". Hai tham số đầu bắt buộc, phần sau tùy chọn.

### Return value

| Hàm | Trả về | Kiểu |
|-----|--------|------|
| `setTimeout` | Timer ID | `number` (browser) / `Timeout` (Node) |
| `setInterval` | Timer ID | `number` (browser) / `Timeout` (Node) |

> **Tóm gọn 1 câu:** Timer ID là " vé để hủy chuyến" — lưu nó lại, cần thì `clearTimeout`/`clearInterval` ngay.

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này liệt kê lợi ích của timer. Đọc để thấy debounce, throttle, retry đều xuất phát từ hai hàm này.

1. **Trì hoãn/định kỳ tác vụ** mà không chặn luồng chính.
2. **Dùng `setTimeout`** chạy trễ sau khi sự kiện hiện tại xử lý xong.
3. **`setInterval`** tiện cho đồng hồ, đếm ngược, polling nhẹ.
4. **Kết hợp với `clearTimeout`/`clearInterval`** kiểm soát vòng lặp chính xác.
5. **Debouncing** — delay thực thi cho đến khi user stop typing.
6. **Throttling** — giới hạn tần suất chạy function.
7. **Animation frames** — thay thế `setInterval` bằng `requestAnimationFrame`.
8. **Retry logic** — retry request sau N giây khi fail.

> **Tóm gọn 1 câu:** Timer là "người hẹn lịch" của JS: từ debounce search đến retry request — mọi thứ cần "chờ một nhịp" đều qua tay nó.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này nói về 6 bẫy của timer. Đọc để tránh quên clear và hiểu vì sao timer không chính xác tuyệt đối.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **`setTimeout(fn, 0)` không chạy ngay** | Hẹn 0ms nhưng callback vẫn chờ — chạy sau toàn bộ sync code (A → C → B) | Nhớ rằng 0ms là "sớm nhất có thể sau lượt hiện tại", không phải "chạy ngay" |
| 2 | **`setInterval` chạy mãi nếu không `clearInterval`** | Quên clear → timer fire mãi: tốn CPU, memory leak, UI lag | Lưu timer id và gọi `clearInterval(id)` khi không còn cần |
| 3 | **Callback dồn chồng khi task nặng hơn interval** | fetch mất 2s mà interval 1s — requests chồng đống, server quá tải | Dùng recursive `setTimeout` sau khi task xong, hoặc guard cờ "đang chạy" |
| 4 | **`setTimeout(0)` chạy sau tất cả microtask** | Promise chạy trước dù `setTimeout` khai báo trước — macrotask luôn sau | Nhớ quy tắc ưu tiên: microtask dọn hết trước macrotask |
| 5 | **Timer accuracy không đảm bảo** | `setTimeout(fn, 100)` có thể chạy sau 150-500ms tùy stack load | Đừng dùng timer để đo thời gian chính xác; cần chuẩn thì dùng `Date.now()` |
| 6 | **Arrow function trong timer — `this` kế thừa outer scope** | Arrow giữ `this` của scope ngoài; dùng `function` thường sẽ mất `this` object | Dùng arrow function để giữ `this` = object, hoặc `.bind(this)` nếu cần |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/02-bay-1-settimeout-fn-0-khong-chay-ngay.js) · [Bẫy 2](examples/03-bay-2-setinterval-chay-mai-neu-khong-clearinterval.js) · [Bẫy 3](examples/04-bay-3-callback-don-chong-khi-task-nang.js) · [Bẫy 4](examples/05-bay-4-settimeout-0-chay-sau-tat-ca.js) · [Bẫy 5](examples/06-bay-5-timer-accuracy-khong-am-bao.js) · [Bẫy 6](examples/07-bay-6-arrow-function-trong-timer-this-ke.js)

> **Tóm gọn 1 câu:** Bẫy timer: 0ms vẫn chờ, interval quên clear chạy mãi, và callback dồn chồng khi task nặng hơn nhịp hẹn.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này nói về các tình huống thật của timer. Đọc để nhận diện các pattern quen thuộc trong app bạn đang viết.

1. **Debounce tìm kiếm** — `setTimeout` + `clearTimeout` cho autocomplete.
2. **Animation, đếm ngược, đồng hồ** — `setInterval` + `clearInterval`.
3. **Xếp tác vụ chạy sau khi render** — `setTimeout(0)` sau DOM mutation.
4. **Lazy loading** — load resource sau N ms khi element vào viewport.
5. **Auto-dismiss notification** — `setTimeout` ẩn toast sau 3s.
6. **Retrying failed requests** — exponential backoff với setTimeout.
7. **Rate limiting** — throttling API calls.

> **Tóm gọn 1 câu:** Timer dùng thật ở debounce, countdown, auto-dismiss, retry — mọi chỗ code cần "thở" một nhịp trước khi làm.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 7 ví dụ từ timer cơ bản đến lazy loading. Đọc kèm file code để tự lắp các pattern nổi tiếng từ hai hàm cơ bản.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Basic setTimeout | Hẹn chạy sau 0ms — macrotask chạy sau sync code | [📄 `08-...settimeout.js`](examples/08-vi-du-1-basic-settimeout.js) |
| 2 | Basic setInterval | Lặp lại mỗi khoảng thời gian, tự clear sau N lần | [📄 `09-...setinterval.js`](examples/09-vi-du-2-basic-setinterval.js) |
| 3 | Debounce pattern | Hủy timer cũ, chỉ chạy sau khi user ngừng gõ | [📄 `10-...pattern.js`](examples/10-vi-du-3-debounce-pattern.js) |
| 4 | Throttle pattern | Giới hạn tần suất chạy — scroll chỉ log mỗi 200ms | [📄 `11-...pattern.js`](examples/11-vi-du-4-throttle-pattern.js) |
| 5 | Retry với exponential backoff | Retry request thất bại, thời gian chờ nhân đôi mỗi lần | [📄 `12-...backoff.js`](examples/12-vi-du-5-retry-voi-exponential-backoff.js) |
| 6 | Countdown timer | Đếm ngược mỗi giây, tự clear khi hết, trả id để hủy | [📄 `13-...timer.js`](examples/13-vi-du-6-countdown-timer.js) |
| 7 | Lazy image loading | IntersectionObserver + delay — chỉ load ảnh khi vào viewport | [📄 `14-...loading.js`](examples/14-vi-du-7-lazy-image-loading.js) |

## 🔬 So sánh với alternatives

| Cách | Chính xác | Control | Browser support |
|------|-----------|---------|-----------------|
| `setTimeout` | ± vài ms | Manual clear | All |
| `setInterval` | ± vài ms | Manual clear | All |
| `requestAnimationFrame` | Sync with repaint (~60fps) | Auto-cancel on hide | All modern |
| `Atomics.wait` (Worker) | Precise | Thread-level | Limited |

> **Cách đọc bảng này:** mỗi dòng là một cách hẹn giờ, cột "Chính xác" cho biết sai số chấp nhận được. Animation → `requestAnimationFrame`; công việc thường → setTimeout/Interval là đủ.

## 📊 Performance & Best Practices

Mục này nói về thói quen tốt khi dùng timer. Đọc để app không dính "chuông ma" kêu ngầm tốn tài nguyên.

- **Prefer `requestAnimationFrame`** cho animation — sync với browser refresh rate.
- **Always clear timers** — `clearTimeout`/`clearInterval` khi component unmount.
- **Avoid nested setInterval** — dùng setTimeout recursive thay thế.
- **Debounce input handlers** — giảm frequency của expensive operations.
- **Throttle scroll/resize handlers** — giới hạn callback frequency.
- **Không dùng setInterval cho animation** — có thể miss frames, jittery.
- **Monitor timer count** — quá nhiều active timers = memory leak risk.

> **Tóm gọn 1 câu:** Best practice timer: animation dùng rAF, interval luôn clear, setInterval lồng nhau thay bằng setTimeout đệ quy.

## 🔗 Liên kết chéo

- **Xem thêm:** `12_asynchronous-javascript/01_event-loop/02_event-loop` — event loop cơ chế
- **Xem thêm:** `12_asynchronous-javascript/01_event-loop/00_js-runtime-deep-dive` — runtime architecture
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/01_promise-theory` — promise vs timer
- **Xem thêm:** `12_asynchronous-javascript/02_callbacks-promises/02_async-await` — async pattern alternative
- **Xem thêm:** `18_dom-apis/README` — DOM APIs interaction với timers
