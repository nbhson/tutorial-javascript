# Canvas 2D

## Khái niệm

Mục này nói về "tấm vải" thứ hai của browser: một tấm bitmap bạn tô trực tiếp bằng lệnh — đọc để hiểu tư duy canvas khác SVG chỗ nào và hệ quả của nó.

`<canvas>` là vùng raster (pixel-based) vẽ bằng **Canvas 2D Context API**. Khác SVG -- canvas là 1 bitmap, không phải DOM tree. Mỗi pixel được vẽ trực tiếp vào buffer bộ nhớ.

Hãy hình dung: SVG là một bản vẽ kỹ thuật gồm nhiều mảnh ghép riêng (mỗi mảnh là một DOM node, cầm được, di chuyển được); canvas là một tờ giấy — bạn tô màu lên tờ giấy, và sau khi tô thì màu chỉ là màu, không còn "vật thể" nào để cầm.

> 📄 **Code ví dụ:** [`examples/01-khai-niem.js`](examples/01-khai-niem.js)

Tư duy then chốt: khi bạn vẽ một hình tròn lên canvas, **không có "object hình tròn" nào tồn tại** — chỉ có màu các pixel thay đổi. Muốn di chuyển hình, bạn phải xóa vùng vẽ và vẽ lại toàn bộ. Đây là lý do mọi canvas app đều có animation loop (xem bài 02_2d-animation).

### Canvas vs SVG -- Sự khác biệt cốt lõi

Mục này đặt hai "họa sĩ" cạnh nhau để so tài từng hạng mục — đọc bảng để quyết định công nghệ nào hợp bài toán của bạn.

| | Canvas 2D | SVG |
|---|---|---|
| Type | Raster (bitmap) | Vector (XML DOM) |
| Resolution | Fixed (pixel) | Scalable (infinite) |
| Event handling | Manual hit detection | Direct on elements |
| DOM access | No (need manual tracking) | Yes (querySelector) |
| Performance | Better for many objects | Better for few objects |
| Animation | Native (clear + redraw) | CSS/JS on elements |
| Use case | Games, image processing | Icons, charts, illustrations |

> **Cách đọc bảng này:** mỗi hàng là một tiêu chí so sánh, mỗi cột là một "họa sĩ" — đọc theo hàng để trả lời từng câu hỏi cụ thể; hàng Use case là tóm tắt "mỗi người hợp nghề gì".

> **Tóm gọn 1 câu:** Canvas là tờ giấy tô màu trực tiếp (nhanh, nhưng không cầm được từng hình), SVG là bộ mảnh ghép DOM (chậm hơn nhưng mỗi mảnh điều khiển riêng được).

## Điểm mạnh

Mục này điểm lại sức mạnh của canvas — đọc để biết nó "vua" ở lĩnh vực nào.

- Hiệu suất cao -- vẽ hàng ngàn object 60fps
- Pixel-level control --> image filter, drawing app, photo editor
- Batch operations: `ctx.save()` / `ctx.restore()` state management
- Export thành ảnh: `canvas.toDataURL()` / `canvas.toBlob()`
- OffscreenCanvas cho web worker (không block main thread)
- WebGL extension cho 3D graphics

> **Tóm gọn 1 câu:** Canvas mạnh nhất ở số lượng (hàng ngàn object 60fps) và mức độ chi tiết (từng pixel) — vương quốc của game 2D, filter, drawing app.

## Lưu ý

Mục này là "bản đồ mìn" — canvas trả hiệu năng bằng sự bất tiện, đọc để biết "giá" đó gồm những gì.

- Canvas **không phải DOM** -- không attach event listener trực tiếp lên shape đã vẽ
- Mỗi frame phải **clear** rồi **redraw** tất cả (không có incremental render)
- Không tự động scale responsive -- cần tính toán lại width/height mỗi resize
- `devicePixelRatio` cần xử lý cho retina screen (1x, 2x, 3x)
- Path không tự động stroke/fill -- phải gọi `ctx.stroke()` / `ctx.fill()` sau `beginPath()`
- Canvas context state là global -- dùng save/restore khi cần

### Retina/HiDPI — bẫy số 1 của người mới

Trên màn hình Retina (dpr = 2), một canvas 300×300 CSS sẽ bị render ở 300×300 device pixels rồi phóng to 2 lần → **nhòe**. Cách chuẩn:

Ví von: giống như in ảnh 300px lên giấy khổ 600px rồi kéo dãn — ảnh không tự nét thêm, bạn phải chuẩn bị ảnh độ phân giải gấp đôi ngay từ đầu (`buffer = CSS size × dpr`).

> 📄 **Code ví dụ:** [`examples/02-retina-hidpi-bay-so-1-cua-nguoi-moi.js`](examples/02-retina-hidpi-bay-so-1-cua-nguoi-moi.js)

> **Tóm gọn 1 câu:** Nhòe trên Retina là vì buffer nhỏ hơn số pixel thật — nhân buffer với `devicePixelRatio` là hết.

## Khi nào dùng

Mục này là "la bàn" — những tình huống dưới đây là vùng sở trường của canvas.

- Game 2D (platformer, breakout, snake)
- Drawing/painting app (brush, eraser, layers)
- Image processing filter (blur, grayscale, sepia)
- Real-time data visualization (heatmap, waveform, oscilloscope)
- Particle systems, visual effects

## Ví dụ 1: Basic Shapes

> 📄 **Code ví dụ:** [`examples/03-vi-du-1-basic-shapes.js`](examples/03-vi-du-1-basic-shapes.js)

Quy trình path cần thuộc như bảng cửu chương: `beginPath()` → `moveTo()` → các lệnh vẽ (`lineTo`, `arc`, `quadraticCurveTo`...) → `closePath()` (nếu muốn kín) → `fill()` và/hoặc `stroke()`. Quên gọi `fill()`/`stroke()` thì đường chỉ tồn tại trong bộ nhớ, không hiện lên.

Hãy hình dung như vẽ bằng bút chì rồi mới tô màu: `beginPath` là nhấc bút, các lệnh vẽ là phác nét, còn `fill()`/`stroke()` mới là lúc mực thấm xuống giấy.

> **Tóm gọn 1 câu:** Path canvas có 2 pha: phác nét trong bộ nhớ, rồi `fill()`/`stroke()` mới hiển thị — quên pha 2 là hình "vô hình".

## Ví dụ 2: Animation loop

> 📄 **Code ví dụ:** [`examples/04-vi-du-2-animation-loop.js`](examples/04-vi-du-2-animation-loop.js)

## Ví dụ 3: Transform & save/restore

Transform (translate, rotate, scale) là cách "di chuyển bút vẽ" thay vì tự cộng tọa độ. `save()`/`restore()` hoạt động như một **stack** — save đẩy trạng thái hiện tại vào stack, restore lấy ra:

> 📄 **Code ví dụ:** [`examples/05-vi-du-3-transform-save-restore.js`](examples/05-vi-du-3-transform-save-restore.js)

Tại sao cần save/restore? Vì `fillStyle`, `lineWidth`, transform... là **trạng thái toàn cục** của context — nếu hàm vẽ của bạn đổi trạng thái mà không restore, mọi hình vẽ sau đó đều bị ảnh hưởng.

Ví von: `save()`/`restore()` như đặt lại bàn làm việc — trước khi thử kiểu vẽ mới, chụp lại "cảnh" bàn hiện tại; thử xong, restore là về đúng cảnh cũ, không lo lỡ tay đổi màu hay xoay bút quên trả.

## Ví dụ 4: Gradient & text

> 📄 **Code ví dụ:** [`examples/06-vi-du-4-gradient-text.js`](examples/06-vi-du-4-gradient-text.js)

## Ví dụ 5: Vẽ ảnh & image processing

> 📄 **Code ví dụ:** [`examples/07-vi-du-5-ve-anh-image-processing.js`](examples/07-vi-du-5-ve-anh-image-processing.js)

Lưu ý: `ctx.drawImage` với ảnh cross-origin (không có CORS) khiến canvas bị "tainted" — các lệnh `toDataURL()`, `toBlob()`, `getImageData()` sẽ throw `SecurityError`.

## Ví dụ 6: Hit detection — tương tác với shape

Vì shape không phải DOM node, bạn tự kiểm tra tọa độ click:

> 📄 **Code ví dụ:** [`examples/08-vi-du-6-hit-detection-tuong-tac-voi.js`](examples/08-vi-du-6-hit-detection-tuong-tac-voi.js)

Đây là "giá" phải trả cho hiệu năng của canvas: thay vì browser lo hit-testing (như SVG), bạn tự quản lý danh sách object và viết thuật toán kiểm tra click. Với nhiều loại shape phức tạp, dùng `ctx.isPointInPath(x, y)` sau khi dựng path lại.

## Ví dụ 7: Tính năng tiện dụng của API hiện đại

> 📄 **Code ví dụ:** [`examples/09-vi-du-7-tinh-nang-tien-dung-cua.js`](examples/09-vi-du-7-tinh-nang-tien-dung-cua.js)

### OffscreenCanvas — vẽ ngoài main thread

> 📄 **Code ví dụ:** [`examples/10-offscreencanvas-ve-ngoai-main-thread.js`](examples/10-offscreencanvas-ve-ngoai-main-thread.js)

`OffscreenCanvas` được hỗ trợ tốt trên các browser hiện đại (Baseline 2024). Dùng khi canvas của bạn cần recompute nặng (filter, particle lớn) mà không muốn UI khựng.

## Canvas vs SVG — quyết định cuối cùng

Hỏi bản thân 3 câu, theo thứ tự:

1. **Có cần phóng to không mất nét?** (icon, logo, chart in ấn) → SVG
2. **Có cần tương tác riêng với từng shape không?** (hover/click từng cột) → SVG
3. **Có nhiều hơn ~1.000 object hoặc vẽ lại 60 lần/giây không?** (game, particle, filter) → Canvas

Trường hợp biên: chart vài trăm điểm nhưng cần hiệu năng mobile → vẫn nên cân nhắc Canvas; icon cần đổi màu theo theme → SVG với `currentColor`.

> **Tóm gọn 1 câu:** Ba câu hỏi phóng to / tương tác / khối lượng — trả lời được là chọn được canvas hay SVG, không cần cảm tính.

## Bẫy tổng hợp

Mục này là "hồ sơ án tích" của canvas — 6 lỗi phổ biến nhất, kèm triệu chứng và thuốc chữa.

| # | Bẫy | Triệu chứng | Cách tránh |
|---|---|---|---|
| 1 | Không xử lý `devicePixelRatio` | Canvas nhòe trên Retina | setupCanvas với dpr như trên |
| 2 | Đổi `canvas.width` khi chỉ muốn resize CSS | Buffer bị reset, mất hết hình | Tách CSS size vs buffer size |
| 3 | Vẽ path mà không `beginPath()` | Hình nối dính nhau | `beginPath()` trước mỗi shape mới |
| 4 | Đọc pixel từ ảnh cross-origin | SecurityError | Cần CORS header hoặc cùng origin |
| 5 | Quên `restore()` | Màu/transform "dính" sang shape sau | `save()`/`restore()` theo cặp |
| 6 | Vẽ trước khi `DOMContentLoaded` | Canvas size = 0 | Chạy code sau khi DOM ready |

> **Cách đọc bảng này:** mỗi dòng là một "án tích" — nhìn cột Triệu chứng để nhận diện lỗi mình đang gặp, lần ngược ra cột Bẫy, rồi dùng cột Cách tránh như đơn thuốc.

## Checklist tự kiểm tra

Mục này là "giấy ra Trưởng thành" của cả nhóm đồ họa — tick đủ 6 ô là bạn tự tin dùng canvas trong dự án thật.

- [ ] Giải thích được canvas = bitmap vs SVG = DOM, và hệ quả của mỗi mô hình
- [ ] Vẽ được rect, arc, line, path tự do
- [ ] Dùng được `save()`/`restore()` với transform
- [ ] Xử lý được devicePixelRatio cho màn hình Retina
- [ ] Export canvas ra PNG và biết hạn chế của ảnh cross-origin
- [ ] Tự viết được hit-testing đơn giản cho một shape

## Tham khảo

- File: `index.html`
- MDN Canvas: https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API
- Canvas 2D API Reference: https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D
- MDN — Optimizing canvas: https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas
- Bài liên quan: `21_graphics/02_2d-animation/` (animation loop), `21_graphics/01_raster-svg/` (khi nào chọn SVG thay vì Canvas)
