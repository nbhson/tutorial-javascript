# SVG Bar Chart

## Khái niệm

Mục này là "bài thực hành tổng hợp" đầu tiên: từ mảng số, bạn tự tính tỉ lệ và vẽ ra các cột SVG — đọc để hiểu 3 bước cốt lõi mà mọi thư viện chart đều làm.

Vẽ biểu đồ cột (bar chart) bằng SVG: mỗi cột là `<rect>`, label là `<text>`. Dữ liệu array --> tính scale --> render SVG elements.

Hãy hình dung như phóng to bản vẽ theo tỉ lệ: bạn có dãy số (chiều cao thật), một "thước đo" (scale), và từng cột là tờ giấy được cắt đúng chiều dài đó — thư viện chart chỉ làm tự động hóa 3 bước này thôi.

> 📄 **Code ví dụ:** [`examples/01-khai-niem.js`](examples/01-khai-niem.js)

### Scale calculation

Mục này nói về "toán học của cây thước" — đọc để biết ba công thức tính vị trí/chiều cao cột, đặc biệt vì sao trục y "mọc từ đáy".

- `barHeight = (val / max) * availableHeight`
- `x = index * (barWidth + gap) + leftPadding`
- `y = containerHeight - barHeight` (SVG y tăng từ trên xuống — cột "mọc" từ đáy lên)

Đây là pattern **data → scale → render** cốt lõi của mọi thư viện chart (Chart.js, D3, ECharts đều làm đúng 3 bước này bên dưới):

```
dữ liệu (array số) → tính tỉ lệ (scale) → tạo element SVG tương ứng
```

Khi bạn tự viết được bar chart thủ công, việc đọc code D3 (`d3.scaleLinear()`, `d3.select()...`) trở nên dễ hiểu gấp nhiều lần.

> **Tóm gọn 1 câu:** Bar chart = dữ liệu → scale → render; nắm được 3 bước này là bạn đã đọc hiểu "bếp" của Chart.js, D3, ECharts.

## Điểm mạnh

Mục này điểm lại vì sao tự viết SVG chart đáng công — đọc để biết bạn nhận được gì mà không cần thư viện.

- SVG scalable -- phóng to không mờ, retina-ready (không cần xử lý devicePixelRatio như Canvas)
- Mỗi `<rect>` là DOM element --> attach event listener riêng (hover, click)
- Animation bằng CSS transition hoặc JS rAF
- Accessible: `<title>`, `<desc>` cho screen readers
- Không cần thư viện ngoài -- pure SVG + JS

> **Tóm gọn 1 câu:** Tự viết SVG chart: nhẹ (0 KB thư viện), sắc nét mọi màn hình, từng cột gắn event được, và bạn toàn quyền tùy biến.

## Lưu ý

Mục này là "bản đồ mìn" của chart SVG — đọc để không dẫm phải các lỗi khiến chart trống trơn hoặc méo mó.

- SVG viewBox cần tính toán đúng tỷ lệ aspect ratio
- Nhiều cột chồng lên nhau nếu không tính gap đúng
- `Math.max` empty array --> `-Infinity` --> scale lỗi -- cần check guard
- SVG elements tạo bằng `createElementNS` với namespace "http://www.w3.org/2000/svg"
- DOM creation nhiều lần trong loop --> dùng DocumentFragment hoặc innerHTML chèn hàng loạt

### Bẫy `createElement` vs `createElementNS`

Bẫy số 1 của người mới khi vẽ SVG động:

> 📄 **Code ví dụ:** [`examples/02-bay-createelement-vs-createelementns.js`](examples/02-bay-createelement-vs-createelementns.js)

Không có error nào được throw — element chỉ "im lặng" không hiện ra. Nếu chart của bạn trắng trơn, kiểm tra chỗ này trước tiên.

Ví von: tạo element sai namespace giống như gửi thư sai bưu cục — thư không bị trả lại, không có thông báo lỗi, nó chỉ âm thầm biến mất.

> **Tóm gọn 1 câu:** `createElement` sai namespace là lỗi "vô hình" số một của SVG động — chart trắng nhưng không một dòng lỗi.

## Khi nào dùng

Mục này là "la bàn" ra quyết định: tự viết hay xài thư viện — đọc để chọn đúng cho từng dự án.

- Dashboard widget (biểu đồ đơn giản, không interactive phức tạp)
- Report visualization (static export, print-friendly)
- Simple chart không cần thư viện nặng (Chart.js, D3)
- Embed trong email HTML (SVG supported trong một số clients)

### SVG chart vs thư viện chart

| Tiêu chí | Tự viết SVG | Chart.js / D3 / ECharts |
|---|---|---|
| Bundle size | 0 KB | 60–300 KB |
| Thời gian làm chart đơn giản | ~1 giờ đầu | ~10 phút |
| Custom hiệu ứng đặc thù | Toàn quyền | Phụ thuộc API thư viện |
| Tooltip/legend/zoom có sẵn | Phải tự viết | Có sẵn |
| Phù hợp | 1-2 chart, nhu cầu riêng | Nhiều chart, chuẩn thương mại |

Kinh nghiệm: tự viết 1 bar chart + 1 line chart ít nhất một lần để hiểu nguyên lý, sau đó dùng thư viện cho sản phẩm thật.

> **Cách đọc bảng này:** mỗi hàng là một tiêu chí quyết định; đối chiếu cột "Tự viết SVG" với cột "Thư viện" để thấy đánh đổi — tự viết rẻ và tự do nhưng phải làm tay mọi thứ, thư viện đắt bytes nhưng có sẵn mọi tiện nghi.

> **Tóm gọn 1 câu:** Tự viết để hiểu nguyên lý (1-2 chart), dùng thư viện cho sản phẩm thật — đó là con đường của hầu hết dev.

## Ví dụ: Responsive Bar Chart

Mục này là bản demo đầu tiên — đọc để thấy 3 bước data → scale → render chạy trong code thật.

> 📄 **Code ví dụ:** [`examples/03-vi-du-responsive-bar-chart.js`](examples/03-vi-du-responsive-bar-chart.js)

## Ví dụ 2: Hoàn chỉnh — trục, hover tooltip, transition

Phiên bản "gần sản phẩm thật": có trục mốc giá trị, tooltip khi hover, cột animate từ 0 lên. Đây là lúc kiến thức DOM (18_dom-apis) và Set/Map (03_data-structures) kết hợp với đồ họa.

> 📄 **Code ví dụ:** [`examples/04-vi-du-2-hoan-chinh-truc-hover-tooltip.html`](examples/04-vi-du-2-hoan-chinh-truc-hover-tooltip.html)

> 📄 **Code ví dụ:** [`examples/05-vi-du-2-hoan-chinh-truc-hover-tooltip.js`](examples/05-vi-du-2-hoan-chinh-truc-hover-tooltip.js)

### Vì sao animate bằng `scaleY` mà không đổi `height` trong transition?

Đổi attribute `y`/`height` của SVG bằng CSS transition hoạt động ở đa số browser hiện đại, nhưng `transform: scaleY()` vẫn ổn định và mượt hơn (nếu thêm `transform-box: fill-box` cho SVG). Nguyên tắc chung: **animate bằng transform khi có thể**, đổi attribute khi cần.

## Bẫy tổng hợp

| # | Bẫy | Triệu chứng | Cách tránh |
|---|---|---|---|
| 1 | `createElement("rect")` không NS | Chart trống, không lỗi | `createElementNS(SVG_NS, "rect")` |
| 2 | `Math.max(...[])` → `-Infinity` | Cột height `NaN`, biến mất | `Math.max(...values, 1)` |
| 3 | Quên trục y hướng xuống | Cột "treo ngược" trên nóc | `y = đáy - chiềuCaoCột` |
| 4 | Ghép chuỗi lớn bằng `+=` vào `innerHTML` | Chậm, mất event listener | Tạo node + `appendChild`, hoặc build string rồi gán 1 lần |
| 5 | Re-render chồng SVG cũ | Chart trùng lớp | `container.innerHTML = ""` trước khi render |
| 6 | Đổi `width/height` khi resize mà không đổi `viewBox` | Chart méo | Đặt `width="100%"` và chỉ đổi `viewBox` |

> **Cách đọc bảng này:** mỗi dòng là một "án tích" — gặp triệu chứng (cột Triệu chứng) thì lần ngược ra Bẫy và đọc Cách tránh để chữa; dùng bảng này như checklist review trước khi ship chart.

## Bước tiếp theo

Mục này gợi ý đường đi sau khi nắm bar chart — đọc để biết kiến thức của bạn mở ra những cánh cửa nào.

Sau khi tự viết được bar chart, bạn đã hiểu đủ nền tảng để:

- Đọc source code đơn giản của Chart.js plugins
- Học D3.js — thư viện "scale + shape" mạnh nhất cho data viz (chỉ dùng phần scale của D3 kết hợp với SVG bạn đã biết cũng rất giá trị)
- Tự viết line chart (thay `<rect>` bằng `<polyline>`/`<path>`) như bài tập về nhà

> **Tóm gọn 1 câu:** Tự viết được bar chart là bạn đã có "chìa khóa" đọc hiểu và tùy biến mọi thư viện chart phía trước.

## Tham khảo

- File: `app.js`, `index.html`
- MDN SVG: https://developer.mozilla.org/en-US/docs/Web/SVG
- MDN — createElementNS: https://developer.mozilla.org/en-US/docs/Web/API/Document/createElementNS
- Bài liên quan: `21_graphics/01_raster-svg/` (nền tảng SVG), `18_dom-apis/` (DOM manipulation)
