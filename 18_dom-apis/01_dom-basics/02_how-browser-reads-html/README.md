# Trình duyệt đọc HTML như thế nào (Rendering Pipeline) — [Level: Beginner → Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này nói về hành trình một file HTML trở thành trang web trên màn hình. Đọc xong bạn sẽ biết vì sao sửa DOM lại "đắt" và nên tối ưu ở bước nào.

Khi bạn nhập URL, trình duyệt trải qua chuỗi bước để vẽ trang lên màn hình. Hãy hình dung như một **dây chuyền lắp ráp trong nhà máy**: nguyên liệu thô (HTML/CSS) đi qua từng trạm, đến trạm cuối mới thành sản phẩm (ảnh hiển thị trên màn hình). Hiểu pipeline này là chìa khóa để **debug performance** và **tối ưu đúng chỗ** — vì nếu một trạm giữa chừng chậm, cả dây chuyền đều chậm theo.

### 10 Bước rendering pipeline

1. **Request**: trình duyệt tạo HTTP request tới server (GET, header...).
2. **Server xử lý**: tìm tài nguyên, xác thực, trả **Response** kèm HTML/CSS/JS.
3. **Download**: trình duyệt tải về các tài nguyên (tuần tự/song song tùy browser optimization).
4. **HTML Parsing**: đọc từng ký tự HTML → chuyển thành **nodes** (mỗi thẻ là một node với attribute).
5. **DOM Tree Construction**: sắp xếp nodes thành **cây DOM** theo hệ phân cấp cha/con. Cây này đại diện trang web và được **phơi bày cho JS** qua API — "Cái nhận về từ mạng là chuỗi text; trình duyệt parse nó thành mô hình dữ liệu mà máy hiểu".
6. **CSSOM Construction**: các file CSS được tạo thành **CSS Object Model** — cây quy tắc CSS tương tự DOM.
7. **Render Tree**: gộp DOM + CSSOM — chỉ giữ phần tử cần hiển thị (bỏ `display:none`, `hidden`).
8. **Layout (Reflow)**: đặt vị trí và kích thước từng phần tử trên trang — tính toán geometry.
9. **Paint**: vẽ từng pixel lên màn hình — color, border, shadow, text.
10. **Composite**: sắp xếp các layer theo z-order, combine thành final image gửi đến screen.

> **Tóm gọn 1 câu:** Rendering pipeline là dây chuyền 10 trạm — HTML text vào, ảnh trên màn hình ra, và chậm một trạm là chậm cả trang.

### JavaScript Execution — điểm quan trọng
Nếu gặp `<script>` trong HTML — giống như có người chen ngang dây chuyền để đọc chỉ dẫn:
- **Blocking script** (`<script src="...">` không có defer/async): parser **dừng** lại, tải và execute script, rồi mới tiếp tục parse.
- **Defer** (`<script defer src="...">`): tải song song với parse, execute **SAU** khi DOM xong.
- **Async** (`<script async src="...">`): tải song song, execute **NGAY** khi download xong (có thể trước DOM xong).

### Tại sao sửa DOM lại "đắt"?
Mục này trả lời câu hỏi khiến nhiều người mới bất ngờ: đổi một dòng style nhỏ, sao trang lại giật? Vì mỗi lần JS đổi DOM/CSSOM, trình duyệt có thể phải làm lại gần nửa dây chuyền:
1. **Reflow (Layout)** — tính lại vị trí/kích thước các element.
2. **Repaint (Paint)** — vẽ lại pixel.
3. **Composite** — sắp xếp lại layers.

Reflow là tốn kém nhất — một thay đổi nhỏ có thể trigger reflow cả subtree. Ví von: như sắp lại bàn ghế cả căn phòng chỉ vì bạn muốn dịch một chiếc ghế.

## 📐 Cấu trúc / Cú pháp

Mục này dẫn tới các file ví dụ chạy được cho từng chủ đề: script loading, event timing và đo pipeline bằng Performance API.

### Script loading strategies
> 📄 **Code ví dụ:** [`examples/01-script-loading-strategies.html`](examples/01-script-loading-strategies.html)

### Event timing trong pipeline
> 📄 **Code ví dụ:** [`examples/02-event-timing-trong-pipeline.js`](examples/02-event-timing-trong-pipeline.js)

### Performance API — measure pipeline
> 📄 **Code ví dụ:** [`examples/03-performance-api-measure-pipeline.js`](examples/03-performance-api-measure-pipeline.js)

## ✅ Điểm mạnh (khi hiểu pipeline)

Mục này tổng hợp lợi ích khi bạn nắm được pipeline thay vì mù mờ tối ưu — đọc nhanh để thấy việc học phần này "lời" ở đâu.

1. **Biết vì sao sửa DOM lại "đắt"** — mỗi lần JS đổi DOM/CSSOM có thể kích hoạt layout + paint lại.
2. **Tối ưu đúng chỗ** — batch thay đổi, hạn chế reflow, dùng `content-visibility`... trở nên có căn cứ.
3. **Hiểu thứ tự load** — `<script>` (chặn parsing) vs `defer`/`async` — quyết định đúng khi tối ưu FCP.
4. **Nối logic với sự kiện** — vì sao phải đợi `DOMContentLoaded`/`load` trước khi DOM manipulation.
5. **Đọc được CDP/Lighthouse reports** — "render-blocking resources", "layout shift" giờ có ý nghĩa cụ thể.
6. **Debug FOUC (Flash of Unstyled Content)** — hiểu CSSOM delay so với DOM.
7. **Optimize Critical Rendering Path** — minimize blocking resources, inline critical CSS.

## ⚠️ Lưu ý / Hạn chế

Mục này liệt kê những chỗ dễ sảy chân: hiểu sai cây nào chứa gì, hoặc quên rằng parser có thể bị chặn giữa đường.

1. **Render Tree ≠ DOM Tree** — Render Tree chỉ chứa phần tử hiển thị; phần `display:none` có trong DOM nhưng không vào render.
2. **JS đang parse bị chặn** — `<script>` ở giữa trang làm **dừng HTML parser** — tài nguyên nặng làm chậm trang.
3. **Cây DOM đầy đủ node text (xuống dòng)** — dễ làm bạn đếm sai `childNodes`.
4. **Canvas/SVG/quy trình "server-side rendering" không đi theo toàn bộ chuỗi này** theo cách giống hệt.
5. **Chrome DevTools Performance panel** — record có thể ảnh hưởng kết quả do overhead recording.
6. **Pipeline khác nhau giữa browser** — Firefox (Gecko), Safari (WebKit) có implementation detail khác.

> **Tóm gọn 1 câu:** Nhớ 3 bẫy chính: Render Tree không phải DOM Tree, `<script>` giữa trang chặn parser, và mỗi browser một cách cài đặt.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này chỉ ra bạn sẽ gặp pipeline ở đâu trong công việc thật — từ tối ưu tốc độ trang cho tới phòng vấn frontend.

1. **Tối ưu tốc độ tải trang** — sắp xếp nơi đặt `<script>`, nén ảnh, giảm CSS render-blocking.
2. **Giải thích hiện tượng "trang nhấp nháy"** — FOUC do CSSOM tới sau DOM.
3. **Debug layout/paint** — dùng Performance panel xem các "Layout/Paint" tasks trong một thao tác.
4. **Trước khi bàn đến CSR vs SSR** — nắm pipeline là tiền đề hiểu vì sao SSR thân thiện với SEO.
5. **Trong phỏng vấn frontend** — câu "browser renders HTML như thế nào" cực kỳ kinh điển.
6. **Optimize Core Web Vitals** — LCP, FID, CLS đều liên quan đến rendering pipeline.
7. **Debug "white screen of death"** — script error block rendering → hiểu pipeline để tìm root cause.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Script placement impact | So sánh script chặn parse với `defer`/`async` trong `<head>` | [📄 `04-...impact.html`](examples/04-vi-du-1-script-placement-impact.html) |
| 2 | Event timing trong pipeline | Thứ tự inline script → `DOMContentLoaded` → `load` | [📄 `05-...pipeline.html`](examples/05-vi-du-2-event-timing-trong-pipeline.html) |
| 3 | Batch DOM changes để tránh nhiều reflow | 1000 lần append vs DocumentFragment — 1 lần reflow | [📄 `06-...tranh.js`](examples/06-vi-du-3-batch-dom-changes-e-tranh.js) |
| 4 | Avoid layout thrashing | Gộp reads trước rồi mới writes thay vì xen kẽ trong loop | [📄 `07-...thrashing.js`](examples/07-vi-du-4-avoid-layout-thrashing.js) |
| 5 | Critical CSS inline | Inline CSS above-the-fold, non-critical load async | [📄 `08-...inline.html`](examples/08-vi-du-5-critical-css-inline.html) |
| 6 | Measure rendering performance | `performance.mark`/`measure` và phát hiện long task | [📄 `09-...performance.js`](examples/09-vi-du-6-measure-rendering-performance.js) |
| 7 | Understanding FOUC | Nội dung hiện trước khi CSS tải xong — che đến khi ready | [📄 `10-...fouc.css`](examples/10-vi-du-7-understanding-fouc.css) · [📄 `11-...fouc.js`](examples/11-vi-du-7-understanding-fouc.js) |

## 🔬 So sánh với alternatives

Mục này đặt "hiểu pipeline" cạnh các cách làm khác để bạn thấy nó đứng ở đâu — đừng đọc để chọn ngay, đọc để có khung tham chiếu.

| Approach | Kiểm soát | Complexity | Performance |
|---|---|---|---|
| **Understanding pipeline** | High | Medium | Optimal |
| **Blind DOM manipulation** | Low | Low | Poor (reflows) |
| **Framework Virtual DOM** | Medium | High | Good (batched) |
| **Server-side rendering** | High | High | Best FCP |
| **Static HTML** | N/A | Low | Best possible |

> **Cách đọc bảng này:** mỗi dòng là một cách tiếp cận; cột **Performance** cho biết hiệu quả hiển thị khi trang lớn, cột **Complexity** cho biết bạn phải bỏ công bao nhiêu. So sánh từ trên xuống để thấy "hiểu pipeline" cho kết quả tốt mà không cần thêm framework.

## 📊 Performance & Best Practices

Mục này là "cẩm nang tay nghề" đúc kết từ pipeline: mỗi gạch đầu dòng là một thói quen tốt để trang mượt.

- **Place scripts at bottom** hoặc dùng `defer` — tránh chặn HTML parsing.
- **Batch DOM writes** — gộp nhiều changes thành 1 reflow cycle.
- **Read before write** — avoid layout thrashing (read all offsets first, then write).
- **Use `requestAnimationFrame`** cho animation — sync với browser paint cycle.
- **Minimize reflow scope** — thay đổi element level thấp nhất có thể (leaf nodes).
- **CSS over JS animation** — GPU-accelerated CSS transforms (`translate`, `scale`) nhanh hơn JS style changes.
- **Content-visibility** — `content-visibility: auto` skip rendering off-screen content.
- **Measure before optimizing** — dùng DevTools Performance panel để identify real bottlenecks.

> **Tóm gọn 1 câu:** Best practice của pipeline gói lại thành một thói quen: đọc ít, ghi gộp, đo trước khi tối ưu.

## 🔗 Liên kết chéo

- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/1_dom-api/` — DOM basics.
- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/12_EventListener/` — DOMContentLoaded timing.
- Xem thêm: `17_memory-management/` — memory implications của DOM operations.
- Xem thêm: `19_browser-devtools/02_devtools-performance/` — performance profiling.
- Ảnh minh họa: `DOM.png`, `HTML-Parsing.png`, `Painting-Phase-1.png`, `node-structure-in-dom.png`.
- Tài liệu thêm: [web.dev/articles/critical-rendering-path](https://web.dev/articles/critical-rendering-path/render-tree-construction).
