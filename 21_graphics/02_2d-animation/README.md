# 2D Animation

## Khái niệm

Mục này nói về "trái tim" của mọi animation trong browser: vòng lặp vẽ lại mỗi frame — đọc để hiểu vì sao `requestAnimationFrame` là người được chọn thay `setInterval`.

**2D animation** trong browser dùng `requestAnimationFrame` (rAF) -- callback được gọi trước mỗi frame repaint (~60fps). Khác với `setInterval` vì rAF sync với browser refresh rate, pause khi tab inactive, tiết kiệm pin.

Hãy hình dung rAF như người họa sĩ "lên lịch" với khán phòng: mỗi lần khán giả (màn hình) chớp mắt một nhịp, họa sĩ vẽ đúng một bức mới — không vẽ thừa, không vẽ khi khán phòng vắng (tab ẩn).

> 📄 **Code ví dụ:** [`examples/01-khai-niem.js`](examples/01-khai-niem.js)

### Delta time là gì?

Mục này nói về "chất bôi trơn" của animation: cách tính chuyển động theo thời gian thực thay vì theo số frame — đọc để animation chạy cùng tốc độ trên mọi màn hình.

Delta time = thời gian giữa 2 frames (giây). Dùng để tính position độc lập với fps:

- 60fps: delta ≈ 0.016s
- 30fps: delta ≈ 0.033s
- Cùng tốc độ vật lý, khác fps --> delta time đảm bảo animation mượt như nhau

Không dùng delta time thì animation của bạn sẽ **chạy nhanh gấp đôi trên màn hình 120Hz** so với màn hình 60Hz — đây là bug rất phổ biến khi người mới viết game loop.

Ví von: nếu mỗi frame di chuyển 2px cố định, thì "mỗi giây" trên 120Hz là 240px còn trên 60Hz chỉ 120px — cùng một object nhưng "chạy" khác nhau tùy máy. Delta time chuyển sang tư duy "px/giây": frame nhanh thì đi ít, frame chậm thì đi nhiều, tổng quãng đường luôn đúng.

> **Tóm gọn 1 câu:** Delta time = đo thời gian giữa 2 frame và nhân vào chuyển động, để tốc độ vật lý đồng nhất dù fps của người xem là 60 hay 120.

### Tại sao không dùng setInterval?

Mục này "đấu giá" trực diện setInterval với rAF — đọc bảng để hiểu vì sao animation nên dùng rAF chứ không phải timer cũ.

| | `setInterval(fn, 16)` | `requestAnimationFrame` |
|---|---|---|
| Sync với refresh rate | Không (timer của OS) | Có |
| Tab ẩn | Vẫn chạy (throttle ~1s/lần nhưng vẫn tốn) | Tự dừng/tiêu giảm |
| Frame drop | Chạy dồn các callback bị trễ | Bỏ qua frame lỡ, không dồn |
| Timestamp chính xác | `Date.now()` trong callback | `DOMHighResTimeStamp` vi-độ chính xác |
| Battery | Tốn pin | Tối ưu bởi browser |

> **Cách đọc bảng này:** mỗi hàng là một tiêu chí (sync, tab ẩn, frame drop, timestamp, pin), so từng hàng giữa 2 cột là thấy rAF thắng rõ ở mọi tiêu chí liên quan animation — dùng bảng để có lý lẽ khi review code người khác.

Ngoài ra `setInterval(fn, 16)` không đảm bảo 16ms — timer có tối thiểu ~4ms và có thể trễ vì main thread bận. rAF được browser lên lịch ngay trước lần vẽ tiếp theo nên không bao giờ "vẽ thừa" frame mà không ai thấy.

> **Tóm gọn 1 câu:** `setInterval` chạy theo đồng hồ của OS còn rAF chạy theo nhịp vẽ của browser — nên rAF mượt, tiết kiệm pin, và không vẽ frame vô ích.

## Điểm mạnh

Mục này tổng hợp lợi ích của rAF — đọc để có "bằng chứng" khi thuyết phục team chuyển từ setInterval.

- Sync với monitor refresh --> mượt, không giật, không waste frames
- Tự pause khi tab inactive --> tiết kiệm CPU/pin đáng kể
- Delta time đảm bảo tốc độ animation đồng nhất mọi frame rate
- Callback nhận timestamp chính xác (DOMHighResTimeStamp)
- Có thể cancel bằng `cancelAnimationFrame(id)`

> **Tóm gọn 1 câu:** rAF sync nhịp màn hình, tự nghỉ khi tab ẩn, timestamp chính xác vi-độ, và cancel được — bộ tiêu chuẩn của một animation loop lành mạnh.

## Lưu ý

Mục này là "bản đồ mìn" của animation loop — đọc để không dẫm phải những lỗi lặp đi lặp lại của người mới.

- Không dùng `setInterval` cho animation -- không sync với refresh rate, có thể miss frames
- rAF callback nhận `DOMHighResTimeStamp` (ms since navigationStart) -- KHÔNG phải Date.now()
- Animation loop phải `cancelAnimationFrame(id)` khi component unmount (cleanup)
- rAF chạy trên main thread -- heavy computation blocks UI rendering
- Một số browser throttle rAF xuống 1fps khi tab ẩn (tiết kiệm pin)

### Cleanup — bẫy rò rỉ callback

> 📄 **Code ví dụ:** [`examples/02-cleanup-bay-ro-ri-callback.js`](examples/02-cleanup-bay-ro-ri-callback.js)

Nếu bạn quên cancel, mỗi lần component "tạo mới" sẽ chồng thêm một loop — animation chạy nhanh dần đều và CPU tăng vọt. Trong React, đây chính là lý do `useEffect` cần return cleanup function.

Ví von: quên cancel giống như để máy bơm nước chạy thêm mỗi lần vào phòng — lần nào cũng thêm một máy, cuối cùng phòng ngập và điện cháy cầu chì.

> **Tóm gọn 1 câu:** Loop không được cancel là loop "ma" — chồng chất, đốt CPU, và biểu hiện là animation tự nhanh dần đều.

## Khi nào dùng

Mục này là "la bàn" chọn công cụ — đọc bảng phía dưới trước khi vội viết một animation loop tay.

- Game 2D đơn giản (platformer, pong, snake)
- Particle system, firework, rain effects
- Data visualization động (bar chart animate, line chart scroll)
- UI micro-interaction (hover effects, loading spinner)
- Scroll-triggered animations

### rAF vs CSS animation vs Web Animations API

Trước khi viết animation loop, kiểm tra xem CSS có đủ dùng không — CSS animation chạy trên compositor thread, rẻ hơn rAF chạy trên main thread:

| Nhu cầu | Giải pháp tốt nhất |
|---|---|
| Di chuyển/fade một element theo thời gian cố định | CSS transition/animation |
| Animation lặp vô hạn đơn giản (spinner, pulse) | CSS `@keyframes` |
| Animation cần tương tác vật lý (nảy, va chạm, kéo) | rAF + Canvas/SVG |
| Kiểm soát play/pause/reverse từ JS | Web Animations API (`element.animate()`) |
| Vẽ hàng nghìn object mỗi frame | rAF + Canvas 2D |

| Vẽ hàng nghìn object mỗi frame | rAF + Canvas 2D |

> **Cách đọc bảng này:** cột Nhu cầu là tình huống bạn gặp, cột Giải pháp tốt nhất là công cụ nên cầm — trước mỗi dự án animation, dò một lượt bảng này để chọn đúng "bút" ngay từ đầu.

> 📄 **Code ví dụ:** [`examples/03-raf-vs-css-animation-vs-web-animations-api.js`](examples/03-raf-vs-css-animation-vs-web-animations-api.js)

> **Tóm gọn 1 câu:** CSS animation rẻ hơn rAF — chỉ rơi vào rAF khi cần vật lý, tương tác, hoặc vẽ hàng nghìn object mỗi frame.

## Ví dụ 1: Bouncing Ball

Mục này là "hello world" của game loop — đọc để ghi nhớ bộ xương 3 bước dùng lại được ở mọi project animation.

> 📄 **Code ví dụ:** [`examples/04-vi-du-1-bouncing-ball.js`](examples/04-vi-du-1-bouncing-ball.js)

Đây là "hello world" của game loop: **update** trạng thái → **draw** → **hẹn frame kế tiếp**. Ba bước này xuất hiện nguyên xi trong mọi game engine.

## Ví dụ 2: Delta Time Movement

> 📄 **Code ví dụ:** [`examples/05-vi-du-2-delta-time-movement.js`](examples/05-vi-du-2-delta-time-movement.js)

Giải thích đơn vị: `speed` khai báo bằng **pixels/giây** (đại lượng vật lý), còn từng frame chỉ di chuyển `speed × delta`. Frame nhanh (delta nhỏ) → đi ít; frame chậm (delta lớn) → đi nhiều. Tổng quãng đường mỗi giây luôn đúng 200px.

## Ví dụ 3: Easing — chuyển động tự nhiên

Chuyển động tuyến tính trông "robot". Thực tế vật tăng tốc rồi giảm tốc — gọi là **easing**:

> 📄 **Code ví dụ:** [`examples/06-vi-du-3-easing-chuyen-ong-tu-nhien.js`](examples/06-vi-du-3-easing-chuyen-ong-tu-nhien.js)

Trong thực tế bạn có thể dùng `element.animate()` (Web Animations API) hoặc CSS `transition-timing-function` thay vì tự viết — nhưng hiểu easing tay giúp bạn tùy biến hiệu ứng mà thư viện không hỗ trợ.

## Ví dụ 4: Animation loop hoàn chỉnh — pause/resume + cleanup

> 📄 **Code ví dụ:** [`examples/07-vi-du-4-animation-loop-hoan-chinh-pause.js`](examples/07-vi-du-4-animation-loop-hoan-chinh-pause.js)

Ba chi tiết "pro" trong ví dụ trên đáng ghi nhớ:

1. **Clamp delta** (giới hạn tối đa ~0.1s): khi tab ẩn 30 giây rồi quay lại, nếu không clamp thì mọi vật thể sẽ bay vọt đi 30 giây.
2. **Cờ `running`**: `cancelAnimationFrame` đơn lẻ không chống được việc callback đã vào hàng đợi.
3. **Cleanup** gắn với vòng đời (unmount, beforeunload, IntersectionObserver...).

## Bẫy tổng hợp

| # | Bẫy | Hệ quả | Cách tránh |
|---|---|---|---|
| 1 | Không dùng delta time | Tốc độ khác nhau giữa 60/120Hz | Nhân mọi thay đổi vị trí với delta |
| 2 | Không clamp delta | Vật "teleport" sau khi tab ẩn | `Math.min(delta, 0.1)` |
| 3 | Gọi rAF nhiều lần trong cùng loop | Animation nhanh dần đều | Đảm bảo mỗi frame chỉ schedule đúng 1 callback |
| 4 | Quên `cancelAnimationFrame` | Leak, CPU nóng khi unmount | Cleanup trong effect/unmount |
| 5 | Xóa canvas bằng `fillRect` màu trắng mờ đuổi | Hiệu ứng "trail" không chủ đích | Dùng `clearRect` hoặc chủ động muốn trail |

> **Cách đọc bảng này:** mỗi dòng là một "án tích" — đọc theo thứ tự Bẫy → Hệ quả → Cách tránh, để khi gặp triệu chứng (cột Hệ quả) lần ngược ra được nguyên nhân và thuốc chữa.

> **Tóm gọn 1 câu:** Delta time, clamp delta, một callback mỗi frame, cancel đúng lúc, clear đúng cách — năm nếp nhà của một animation loop khỏe mạnh.

## Checklist tự kiểm tra

Mục này là "giấy ra Trưởng thành" của bài — tick đủ 5 ô là bạn tự tin viết animation loop production-ready.

- [ ] Giải thích được vì sao rAF tốt hơn setInterval cho animation
- [ ] Viết được loop có delta time, chạy đúng tốc độ trên màn hình 60Hz lẫn 120Hz
- [ ] Biết clamp delta để tránh nhảy vọt sau khi tab ẩn
- [ ] Cancel được loop đúng lúc (unmount, tab rời view)
- [ ] Biết khi nào nên dùng CSS animation thay vì rAF

## Tham khảo

- File: `app.js`, `index.html`, `style.css`
- MDN rAF: https://developer.mozilla.org/en-US/docs/Web/API/window/requestAnimationFrame
- MDN — Web Animations API: https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API
- Bài liên quan: `12_asynchronous-javascript/` (event loop), `js-info/vi/34_animation/` (chương animation của javascript.info)
