# Tối ưu tốc độ tải trang — CSS & JS Delivery

> Bài này trả lời: làm sao để trình duyệt parse HTML và hiển thị nội dung **nhanh nhất có thể**. Nối tiếp bài `1-How-Browser-Reads-HTML` (browser parse HTML thế nào) và `2-Node` (cây node được tạo ra).

## Bối cảnh: render blocking là gì

Mục này giải thích vì sao có những thứ "chặn" trang — đọc để hiểu kẻ cản đường trước khi tìm cách né nó.

Từ bài trước bạn đã biết: browser đọc HTML tuần tự từ trên xuống, gặp tag thì tạo node — như một người đọc tài liệu từ đầu tới cuối, gặp "phụ lục cần xử lý ngay" thì phải dừng hẳn. Nhưng có 2 loại tài nguyên **chặn quá trình này**:

1. **CSS bên ngoài** — trình duyệt không render bất cứ thứ gì cho đến khi tải và xử lý xong toàn bộ CSS (nếu không, người dùng sẽ thấy trang "nháy" không style).
2. **JavaScript** — script có thể thay đổi DOM qua `document.write()` hoặc thao tác DOM khác, nên parser phải **dừng** cho đến khi script tải xong và chạy xong (trừ khi bạn báo hiệu khác — xem phần async/defer).

Mục tiêu tối ưu hóa: **giảm khối lượng dữ liệu cần thiết để hiển thị nội dung đầu tiên** (HTML markup, images, CSS, JavaScript). Một số cách làm:

- Cấu trúc HTML để tải nội dung quan trọng trong màn hình đầu tiên trước tiên:
  - Tải nội dung chính của trang trước. Cấu trúc trang sao cho phản hồi ban đầu từ máy chủ gửi dữ liệu cần thiết để hiển thị ngay phần quan trọng, và trì hoãn phần còn lại.
  - Điều này có thể nghĩa là bạn phải chia CSS thành hai phần: phần nội tuyến **chịu trách nhiệm tạo kiểu cho phần hiển thị đầu tiên** và phần **có thể trì hoãn**.
- Giảm lượng dữ liệu được sử dụng bởi tài nguyên:
  - Minify HTML, CSS, JS
  - Cân nhắc dùng CSS thay vì hình ảnh khi có thể (gradient, border, icon SVG)
  - Bật nén (gzip/brotli) trên server

> **Tóm gọn 1 câu:** Trình duyệt không render nổi khi còn bị chặn — giảm khối lượng thứ nó phải tải trước màn hình đầu tiên là chìa khóa của mọi tối ưu.

## Tối ưu CSS Delivery

Mục này hướng dẫn giao CSS sao cho trang hiện ra sớm nhất — đọc để biết khi nào inline, khi nào tách critical CSS.

**Tổng quan**: Trước khi trình duyệt có thể hiển thị nội dung, nó phải xử lý tất cả thông tin về kiểu dáng và bố cục cho trang hiện tại. Do đó, trình duyệt sẽ chặn hiển thị cho đến khi các bảng định kiểu bên ngoài được tải xuống và xử lý — điều này có thể yêu cầu nhiều lần round-trip và trì hoãn thời gian hiển thị lần đầu (First Paint / LCP). Ví von: CSS giống bộ đồng phục — người ta không cho "lên sân khấu" cho tới khi mặc xong đồng phục, nên bộ đồng phục càng giao nhanh, show càng bắt đầu sớm.

**Khuyến nghị**

- Nếu tài nguyên CSS bên ngoài nhỏ, bạn có thể chèn trực tiếp vào tài liệu HTML (inline):
  > 📄 **Code ví dụ:** [`examples/01-toi-uu-css-delivery.html`](examples/01-toi-uu-css-delivery.html)
- Lưu ý rằng nếu tệp CSS lớn, việc nội tuyến toàn bộ có thể khiến PageSpeed Insights cảnh báo phần head quá lớn.
- Với CSS lớn: xác định và **nội tuyến chỉ phần CSS cần cho màn hình đầu tiên** (critical CSS), trì hoãn phần còn lại:
  > 📄 **Code ví dụ:** [`examples/02-toi-uu-css-delivery.html`](examples/02-toi-uu-css-delivery.html)
- Don't inline large data URIs — data URI làm phình HTML, mất khả năng cache riêng của CSS.
- Don't inline CSS attributes (style="...") rải rác trong markup — khó cache, khó maintain.

Mẹo thực chiến: dùng tool như `critters` (build-time) hoặc Lighthouse để tìm critical CSS thay vì tự đoán.

> **Tóm gọn 1 câu:** Inline critical CSS cho màn hình đầu, trì hoãn phần còn lại — "đồng phục phần đầu" mặc trước khi mở màn.

## Tối ưu JS Delivery

Mục này trả lời câu hỏi kinh điển "đặt script ở đâu và tại sao?" — đọc để chọn đúng giữa đặt thường, `async`, và `defer`.

**Tổng quan**: Bất kỳ tập script nào cũng có thể chèn HTML của riêng nó qua `document.write()` hoặc thao tác DOM. Điều này ngụ ý parser phải **đợi** script tải xuống và thực thi trước khi parse tiếp phần còn lại một cách an toàn. Ví von: script là vị khách hay mang quà bất ngờ — parser phải dừng chờ khách "bày quà" xong mới dám đọc tiếp tài liệu. *Câu hỏi lớn: bạn nên đặt thẻ script ở đâu và tại sao?*

**Khuyến nghị**: Cách tiếp cận cũ là đặt thẻ `script` ở **cuối body** — đảm bảo parser không bị chặn cho tới cuối.

- **Cách này có vấn đề riêng**: browser không thể bắt đầu tải script cho tới khi toàn bộ tài liệu đã parse xong. Với site lớn, script/stylesheet nặng, việc bắt đầu tải script càng sớm càng tốt là rất quan trọng.
- Giải pháp tối ưu: trình duyệt bắt đầu **tải xuống script càng sớm càng tốt**, đồng thời vẫn parse tiếp phần còn lại của tài liệu.

> Cách tiếp cận hiện đại: các browser hỗ trợ thuộc tính `async` và `defer`. Các thuộc tính này báo cho browser biết rằng việc tiếp tục parse trong khi script đang được tải xuống là an toàn.

### So sánh 3 cách đặt script

> 📄 **Code ví dụ:** [`examples/03-so-sanh-3-cach-at-script.html`](examples/03-so-sanh-3-cach-at-script.html)

| | Thường | `async` | `defer` |
|---|---|---|---|
| Chặn parsing HTML | Có | Không | Không |
| Thời điểm thực thi | Ngay khi tải xong | Ngay khi tải xong | Sau khi DOM parse xong (trước `DOMContentLoaded`) |
| Thứ tự thực thi | Theo thứ tự tài liệu | **Không đảm bảo** | **Đúng thứ tự tài liệu** |
| Truy cập DOM an toàn? | Có (nếu cuối body) | Không đảm bảo | Có |
| Phù hợp | Script nhỏ phụ thuộc DOM | Analytics, tracking, script độc lập | App chính, script có phụ thuộc lẫn nhau |

> **Cách đọc bảng này:** mỗi cột là một cách đặt script — đọc theo cột dọc để so sánh; hai hàng quyết định nhất là "Thứ tự thực thi" và "Truy cập DOM an toàn?" — script phụ thuộc nhau thì cần hàng thứ tự, script đụng DOM thì cần hàng an toàn.

### async

- Các tập script có thuộc tính `async` được thực thi không đồng bộ.
- Script được thực thi ngay khi tải xong.
- Điều này ngụ ý: có thể script 2 được tải và thực thi **trước** script 1.

> 📄 **Code ví dụ:** [`examples/04-async.html`](examples/04-async.html)

Vì thế: **đừng dùng `async` cho các script phụ thuộc lẫn nhau** (ví dụ script A định nghĩa global mà script B dùng). Nó phù hợp cho script độc lập — analytics, quảng cáo, widget xã hội.

### defer

- Các tập script có thuộc tính `defer` được thực thi **theo thứ tự** trong tài liệu (script 1 trước, script 2 sau), và không chặn browser.
- Script trì hoãn chỉ được thực thi sau khi toàn bộ tài liệu được parse (trước sự kiện `DOMContentLoaded`).
- Vì chạy sau khi DOM đã parse xong, script `defer` **truy cập DOM an toàn** mà không cần bọc trong `DOMContentLoaded`.

> 📄 **Code ví dụ:** [`examples/05-defer.html`](examples/05-defer.html)

Ghi chú về browser cũ: một số phiên bản IE cũ (≤9) có thể thực thi script `defer` sai thứ tự. Ngày nay (2026) đây chủ yếu là kiến thức lịch sử — `defer` và `async` được hỗ trợ đều khắp nơi từ lâu.

### type="module" — defer miễn phí

> 📄 **Code ví dụ:** [`examples/06-type-module-defer-mien-phi.html`](examples/06-type-module-defer-mien-phi.html)

ES modules mặc định hành xử giống `defer`: không chặn parse, thực thi sau khi tài liệu parse xong, đúng thứ tự. Đây là lựa chọn mặc định của code hiện đại (xem `16_modules/`).

> **Tóm gọn 1 câu:** `async` = "ai xong trước chạy trước" (không đảm bảo thứ tự), `defer` = "xếp hàng đúng thứ tự, chờ DOM xong" — script chính của app cứ dùng `defer`.

## Ví dụ: đo lường trước — tối ưu sau

Mục này nhắc quy tắc vàng của mọi tối ưu — đọc để không lao vào sửa trước khi đo.

Đừng tối ưu mù quáng — đo bằng DevTools trước:

> 📄 **Code ví dụ:** [`examples/07-vi-du-o-luong-truoc-toi-uu-sau.js`](examples/07-vi-du-o-luong-truoc-toi-uu-sau.js)

## Resource Hints — nói với browser trước

Browser có thể làm việc hiệu quả hơn nếu bạn **nói trước** cho nó biết sắp cần gì:

> 📄 **Code ví dụ:** [`examples/08-resource-hints-noi-voi-browser-truoc.html`](examples/08-resource-hints-noi-voi-browser-truoc.html)

Quy tắc chọn nhanh: `preload` cho thứ bạn cần **ngay lần này** (font hiển thị text), `prefetch` cho thứ **lần sau** (trang kế), `preconnect` cho tài nguyên bên thứ 3 (CDN, API).

> **Tóm gọn 1 câu:** Resource hints là "lời nhắc trước" cho browser — cần ngay thì `preload`, để dành lần sau thì `prefetch`, bắt tay trước với server lạ thì `preconnect`.

## Image lazy loading và modern formats

Mục này nói về cách cho ảnh "lên sân khấu" đúng lúc — đọc để tối ưu LCP, chỉ số đo ảnh lớn nhất hiện ra bao nhanh.

> 📄 **Code ví dụ:** [`examples/09-image-lazy-loading-va-modern-formats.html`](examples/09-image-lazy-loading-va-modern-formats.html)

**Thứ tự ưu tiên LCP (Largest Contentful Paint):**

1. Đặt `fetchpriority="high"` trên ảnh hero (LCP element)
2. `preload` ảnh này nếu nó nằm trong `<head>` style CSS
3. `loading="eager"` (mặc định) cho LCP, `loading="lazy"` cho các ảnh dưới fold
4. Chuyển sang WebP/AVIF để giảm size mà không giảm chất lượng

## HTTP/2 và bundle strategy cũ

Với HTTP/2 (hầu hết server hiện đại), việc gộp nhiều file CSS/JS thành 1 bundle lớn **đôi khi chậm hơn** việc tải nhiều file nhỏ (vì bundle lớn bị head-of-line blocking). Khuyến nghị hiện đại:

- Để build tool (Vite, Webpack) quyết định bundle strategy (chúng tự split code thông minh)
- Vite mặc định dùng native ESM, chia chunk theo dynamic import — không cần manual bundle
- Mục tiêu: **code splitting theo route/feature** — mỗi trang chỉ tải code nó cần

> **Tóm gọn 1 câu:** Thời HTTP/2, "gộp chung một vali lớn" không còn luôn nhanh hơn — để build tool chia code theo route/feature, mỗi trang chỉ mang vali cần thiết.

## Quy trình tối ưu thực chiến

Mục này ghép mọi kỹ thuật trên thành một quy trình 6 bước — đọc để có checklist làm theo từ đầu tới cuối.

```
1. Lighthouse → identify LCP, CLS, FID (Core Web Vitals)
   ↓
2. Đo TTFB (server response time) → nếu > 600ms: tối ưu server/database trước
   ↓
3. Sửa render-blocking resources (preload, inline critical CSS, async/defer JS)
   ↓
4. Optimize images (lazy load, modern format, srcset)
   ↓
5. Bật nén (brotli/gzip) → kiểm tra bằng DevTools → Network → transferred size
   ↓
6. Đo lại Lighthouse → so sánh score
```

> **Tóm gọn 1 câu:** Đo (Lighthouse/TTFB) → sửa blocking → tối ưu ảnh → nén → đo lại — vòng lặp "đo rồi mới sửa" là toàn bộ tinh thần của bài này.

## Checklist tự kiểm tra

- [ ] Giải thích được vì sao CSS chặn render và JS chặn parse
- [ ] Phân biệt `async` vs `defer` (thời điểm chạy, thứ tự, an toàn DOM)
- [ ] Biết `type="module"` mặc định như `defer`
- [ ] Biết khái niệm critical CSS và preload
- [ ] Dùng được Performance/Lighthouse để đo thay vì đoán
- [ ] Biết khi nào dùng preload vs prefetch vs preconnect
- [ ] Thêm được `fetchpriority="high"` vào ảnh LCP

## References

- Tổng quan tối ưu page speed: https://gist.github.com/nishantmendiratta/db09531f80803465da36f0d43c3e58ac
- MDN — script async/defer: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/script
- web.dev — Render-blocking CSS: https://web.dev/articles/render-blocking-css
- web.dev — Optimize LCP: https://web.dev/articles/optimize-lcp
- web.dev — Resource Hints: https://web.dev/articles/prefetch-seo-audit
