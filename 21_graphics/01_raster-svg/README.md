# Raster & SVG

## Khái niệm

Mục này trả lời câu hỏi nền tảng nhất của bài: "một bức ảnh trong browser được mô tả theo cách nào?" — đọc để hiểu vì sao có lúc nên dùng SVG, có lúc nên dùng ảnh raster.

Trước khi vẽ bất kỳ thứ gì trong browser, bạn cần trả lời câu hỏi nền tảng: **ảnh được lưu và render theo cách nào?** Có hai họ lớn:

| Loại | Đặc điểm | Định dạng | Zoom | Tương tác |
|---|---|---|---|---|
| **Raster** | Tập hợp điểm ảnh (pixel), mờ khi zoom | PNG, JPG, GIF, WebP | Mờ/nhòe | CSS filter, canvas drawImage |
| **SVG** | Vector dựa trên XML, co giãn vô hạn | `.svg` inline hoặc file | Sắc nét mọi level | DOM query, CSS, JS animate |

> **Cách đọc bảng này:** mỗi dòng là một "họ ảnh"; so cột Đặc điểm với cột Zoom để thấy nguyên nhân → kết quả (lưu bằng pixel nên zoom ra mờ, lưu bằng hình học thì sắc nét mọi cỡ), cột Tương tác cho biết bạn có thể "chạm" vào nó bằng cách nào.

- **Raster (bitmap)**: file mô tả màu của từng pixel. Phóng to = trình duyệt phải "đoán" pixel mới → nhòe. Phù hợp ảnh chụp, texture, hiệu ứng gradient phức tạp.
- **SVG (Scalable Vector Graphics)**: file mô tả *hình học* (đường tròn tâm nào, bán kính bao nhiêu...). Trình duyệt vẽ lại sắc nét ở mọi kích thước. Phù hợp icon, logo, chart, illustration.

Ví von dễ nhớ: raster là ảnh chụp in trên giấy kẻ ô vuông — phóng to là thấy từng ô mờ dần; SVG là bản vẽ kỹ thuật — chỉ ghi "vẽ hình tròn tâm (50,50) bán kính 40", nên muốn phóng cỡ nào máy cũng vẽ lại nét nguyên.

Điểm quan trọng nhất cần ghi nhớ: **SVG là thành phần DOM** — có thể query bằng `document.querySelector`, style bằng CSS, animate bằng JS/CSS. Điều này khiến SVG khác biệt hoàn toàn so với ảnh raster và cả Canvas (bài 04).

> **Tóm gọn 1 câu:** Raster lưu "từng ô màu" (zoom ra nhòe), SVG lưu "công thức hình học" (sắc nét mọi cỡ) — và SVG còn là DOM node nên style/animate/query được như element HTML.

## Hệ tọa độ của SVG

Mục này nói về "tấm lưới" mà mọi hình SVG đứng trên đó — đọc xong bạn sẽ hiểu `viewBox` là gì và vì sao trục y chạy ngược với toán học quen thuộc.

Mọi SVG làm việc trên hệ tọa độ riêng, điều khiển bởi 2 thuộc tính:

> 📄 **Code ví dụ:** [`examples/01-he-toa-o-cua-svg.html`](examples/01-he-toa-o-cua-svg.html)

- `width`/`height`: kích thước hiển thị trên trang (CSS pixels).
- `viewBox="minX minY width height"`: "cửa sổ" vào hệ tọa độ nội bộ. Trình duyệt scale nội dung của viewBox cho vừa với width/height.

Hãy hình dung `viewBox` như khung ngắm của máy ảnh: tấm phim (hệ tọa độ nội bộ) cố định, nhưng bạn chụp khung nào, phóng cỡ nào là do khung ngắm quyết định — đổi khung ngắm, nội dung tự co giãn theo.

> 📄 **Code ví dụ:** [`examples/02-he-toa-o-cua-svg.html`](examples/02-he-toa-o-cua-svg.html)

Lưu ý hướng trục: **y tăng từ trên xuống** (khác hệ tọa độ toán học quen thuộc). Điều này gây lỗi rất thường gặp khi vẽ chart — cột bar phải tính `y = chiềuCao - chiềuCaoCột`, không phải `y = 0`.

> **Tóm gọn 1 câu:** `width/height` là cỡ khung tranh ngoài đời, `viewBox` là khung ngắm nội bộ — và nhớ trục y chạy xuống chứ không lên.

## Các element SVG thường dùng

Mục này giới thiệu "bảng chữ cái" của SVG — đọc để biết mỗi element vẽ được hình gì, và `<path>` là vị "vua" viết được mọi hình.

| Element | Dùng để | Ví dụ |
|---|---|---|
| `<rect>` | Hình chữ nhật | `<rect x="10" y="10" width="80" height="50" rx="4"/>` |
| `<circle>` | Đường tròn | `<circle cx="50" cy="50" r="40"/>` |
| `<ellipse>` | Elip | `<ellipse cx="50" cy="50" rx="40" ry="20"/>` |
| `<line>` | Đoạn thẳng | `<line x1="0" y1="0" x2="100" y2="50"/>` |
| `<polyline>` | Đường gấp khúc mở | biểu đồ đường |
| `<polygon>` | Đa giác kín | mũi tên, ngôi sao |
| `<path>` | Mọi hình bất kỳ | `d="M10 80 Q 95 10 180 80"` — element mạnh nhất |
| `<text>` | Chữ | label của chart |
| `<g>` | Nhóm element | áp transform/fill cho cả nhóm |
| `<defs>` + `<use>` | Định nghĩa & tái sử dụng | icon system |
| `<image>` | Nhúng ảnh raster | `<image href="photo.jpg"/>` |

> **Cách đọc bảng này:** mỗi dòng là một "con chữ" của SVG — cột Dùng để nói hình gì, cột Ví dụ cho thấy cú pháp thật; khi cần vẽ hình nào, quay lại tra đúng dòng đó.

`<path>` đáng chú ý nhất: chữ `d` là một mini-language — `M` (move to), `L` (line to), `Q`/`C` (đường cong Bézier), `A` (arc), `Z` (đóng đường). Dùng nó bạn vẽ được mọi hình 2D.

> 📄 **Code ví dụ:** [`examples/03-cac-element-svg-thuong-dung.html`](examples/03-cac-element-svg-thuong-dung.html)

> **Tóm gọn 1 câu:** Mỗi hình có element riêng (`rect`, `circle`, `text`...), còn `<path>` là "tổng thống" viết được mọi hình 2D qua mini-language của thuộc tính `d`.

## Điểm mạnh

Mục này điểm lại lý do SVG được ưa chuộng cho icon, logo, chart — đọc để biết khi nào nó là lựa chọn thắng thế.

- SVG không mờ khi zoom -- lý tưởng cho icon, logo, chart, map
- Inline SVG có thể style CSS trực tiếp (fill, stroke, transform, animation)
- Animated SVG qua CSS @keyframes hoặc JS requestAnimationFrame
- File size nhỏ cho shape đơn giản (icon ~1KB vs PNG ~10KB)
- Accessible: `<title>`, `<desc>` cho screen readers
- Scriptable: mỗi element là DOM node, attach event listener được

> 📄 **Code ví dụ:** [`examples/04-iem-manh.html`](examples/04-iem-manh.html)

> **Tóm gọn 1 câu:** SVG sắc nét vô hạn, nhẹ, style/animate bằng CSS/JS, và mỗi shape là DOM node gắn event được — một "hình vẽ" hành xử như element HTML thật.

## Lưu ý

Mục này là mặt trái của đồng tiền — đọc để biết giới hạn của SVG trước khi đặt cược sai chỗ.

- SVG phức tạp (nhiều path, hàng nghìn element) có thể nặng DOM, chậm render — nếu vượt ngưỡng này, chuyển sang Canvas (bài 04)
- `<image>` trong SVG cần CORS header để load external URL
- Raster ảnh nhỏ hơn SVG cho ảnh chụp thực tế (photo vs illustration)
- SVG inline làm tăng HTML size -- dùng `<img src="*.svg">` cho file độc lập (nhưng khi đó KHÔNG style được từ CSS bên ngoài)
- Firefox/Safari có khác biệt nhỏ về SVG rendering -- test đa browser

> **Tóm gọn 1 câu:** SVG yếu khi quá nhiều element (nặng DOM) và không phải "vua ảnh chụp" — biết giới hạn mới chọn đúng.

## Các định dạng raster — chọn cái nào?

Mục này là "menu chọn ảnh" — đọc để biết định dạng nào hợp với loại nội dung nào, thay vì dùng JPG mặc định cho mọi thứ.

| Định dạng | Nén | Transparency | Dùng khi |
|---|---|---|---|
| PNG | Không mất dữ liệu | Có | Ảnh cần nét chữ, screenshot, đồ họa phẳng |
| JPG | Mất dữ liệu | Không | Ảnh chụp (nhỏ nhất cho photo) |
| WebP | Cả hai loại | Có | Mặc định hiện đại — nhỏ hơn PNG ~25% |
| AVIF | Mất dữ liệu | Có | Mới nhất, nhỏ hơn WebP nữa (Baseline 2025) |
| GIF | 256 màu, mất dữ liệu | 1-bit | Chỉ còn hợp lý cho animation đơn giản |
| SVG | Vector | Có | Icon, logo, chart |

> **Cách đọc bảng này:** mỗi dòng là một định dạng; cặp cột Nén + Transparency cho biết "tính năng" của nó, cột Dùng khi là khuyến nghị thực chiến — tra định dạng theo loại nội dung bạn đang có.

Quy tắc thực chiến: **photo → WebP/AVIF, icon/logo → SVG**, và luôn cung cấp `srcset`/`<picture>` cho responsive.

> **Tóm gọn 1 câu:** Ảnh chụp chọn WebP/AVIF, đồ họa phẳng chọn SVG, chữ nét chọn PNG — nhớ 3 cặp này là chọn đúng 90% trường hợp.

## Khi nào dùng

Mục này là "la bàn" tổng hợp: gặp tình huống nào, tra xuống dòng tương ứng để biết chọn SVG hay raster.

- Icon, logo, illustration đơn giản --> SVG
- Ảnh chụp, texture phức tạp --> Raster (PNG/JPG/WebP)
- Clock/widget SVG animated --> SVG + CSS/JS
- Chart/data visualization --> SVG (mỗi element tương tác được)
- Responsive design --> SVG (scale vô hạn)
- Print output --> SVG (vector, không pixelate)

> **Tóm gọn 1 câu:** Nội dung "vẽ tay" (icon, chart, illustration) chọn SVG; nội dung "chụp được" (photo, texture) chọn raster.

## Ví dụ 1: SVG Clock

Mục này đưa bạn xem một sản phẩm hoàn chỉnh đầu tiên — đọc để thấy mọi khái niệm trên ghép lại thành một cái đồng hồ chạy thật.

> 📄 **Code ví dụ:** [`examples/05-vi-du-1-svg-clock.html`](examples/05-vi-du-1-svg-clock.html)

> 📄 **Code ví dụ:** [`examples/06-vi-du-1-svg-clock.js`](examples/06-vi-du-1-svg-clock.js)

Điểm đáng học ở ví dụ này: `setAttribute("transform", "rotate(góc, tâmX, tâmY)")` — quay quanh điểm bất kỳ mà không cần tự tính tọa độ kim đồng hồ.

## Ví dụ 2: SVG tương tác bằng event listener

> 📄 **Code ví dụ:** [`examples/07-vi-du-2-svg-tuong-tac-bang-event.js`](examples/07-vi-du-2-svg-tuong-tac-bang-event.js)

> 📄 **Code ví dụ:** [`examples/08-vi-du-2-svg-tuong-tac-bang-event.css`](examples/08-vi-du-2-svg-tuong-tac-bang-event.css)

## Ví dụ 3: Tạo SVG element bằng JS

> 📄 **Code ví dụ:** [`examples/09-vi-du-3-tao-svg-element-bang-js.js`](examples/09-vi-du-3-tao-svg-element-bang-js.js)

Lý do: SVG là XML với namespace riêng. Nếu quên `createElementNS`, element được tạo nằm sai namespace → browser coi là HTML element không rõ nghĩa và **không render**. Bẫy này xuất hiện ở bài 03 (bar chart) nữa, bạn sẽ thấy dùng lại nhiều lần.

> **Tóm gọn 1 câu:** Tạo SVG bằng JS phải dùng `createElementNS` — sai namespace là element "vô hình" mà không một dòng lỗi nào hiện ra.

## Checklist tự kiểm tra

Mục này là "giấy ra Trưởng thành" của bài — tick đủ 5 ô là bạn đã nắm raster vs vector và SVG cơ bản.

- [ ] Phân biệt được raster vs vector và chọn đúng định dạng cho từng loại nội dung
- [ ] Hiểu `viewBox` và tại sao SVG scale không mờ
- [ ] Biết y-axis của SVG hướng xuống
- [ ] Tạo được SVG element bằng `createElementNS` (không dùng `createElement` thường)
- [ ] Attach được event listener lên shape SVG

## Tham khảo

- File: `index.html`, `style.css`, `clock.png` (reference image)
- MDN SVG: https://developer.mozilla.org/en-US/docs/Web/SVG
- MDN — Getting started with SVG: https://developer.mozilla.org/en-US/docs/Web/SVG/Tutorial/Getting_Started
- SVG Cookbook: https://svgcookbook.com/
