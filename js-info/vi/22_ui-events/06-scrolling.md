# Cuộn trang (Scrolling)

> Source: [https://javascript.info/onscroll](https://javascript.info/onscroll)

<!-- fetched: 2026-09-14 -->

Mục này nói về sự kiện `scroll` — thứ giúp trang web "biết" bạn đang cuộn tới đâu và phản ứng kịp thời, ví dụ hiện nút "lên đầu trang" hay tự tải thêm bài viết khi bạn gần chạm đáy trang.

Sự kiện `scroll` cho phép phản ứng khi người dùng cuộn trang hoặc cuộn một phần tử. Có khá nhiều điều hay làm được với nó.

Ví dụ:

- Hiển thị/ẩn các nút điều khiển hoặc thông tin bổ sung, tùy người dùng đang ở vị trí nào trong tài liệu.
- Tải thêm dữ liệu khi người dùng cuộn xuống gần tới cuối trang.

Đây là một hàm nhỏ hiển thị vị trí cuộn hiện tại:

```
window.addEventListener('scroll', function() {
  document.getElementById('showScroll').innerHTML = window.pageYOffset + 'px';
});
```

Trong hành động:

Current scroll = **scroll the window**

Sự kiện `scroll` chạy được cả trên `window` lẫn trên các phần tử có thể cuộn (scrollable).

## [Ngăn scrolling](#prevent-scrolling)

Mục này trả lời câu hỏi ngược lại: làm sao chặn một khu vực không cho cuộn? Ví dụ bạn đang mở hộp thoại và không muốn nền phía sau cuộn lung tung.

Làm thế nào để làm cho một thứ gì đó không cuộn được?

Ta không thể chặn cuộn bằng `event.preventDefault()` ngay trong listener `onscroll`, vì nó kích hoạt *sau khi* cuộn đã xảy ra rồi — giống như hét "dừng lại" sau khi xe buýt đã lăn bánh.

Nhưng ta có thể chặn cuộn bằng `event.preventDefault()` trên chính sự kiện gây ra cuộn, chẳng hạn `keydown` cho phím `pageUp` và `pageDown`.

Nếu ta thêm handler cho các sự kiện đó và gọi `event.preventDefault()` bên trong, thì cuộn sẽ không bắt đầu.

Vì có rất nhiều cách khởi tạo cuộn (chuột, bàn phím, cảm ứng…), nên cách đáng tin hơn vẫn là dùng CSS, thuộc tính `overflow`.

Đây là vài bài tập bạn có thể giải hoặc đọc qua để thấy các ứng dụng của `onscroll`.

> **Tóm gọn 1 câu:** Muốn chặn cuộn, đừng can thiệp vào `onscroll` (chạy muộn) — dùng CSS `overflow` hoặc `preventDefault()` trên sự kiện khởi tạo cuộn như `keydown`.

---

---

## Bài tập

## [Bài tập](#tasks)

### [Endless page](#endless-page)

mức độ khó: 5

Mục này luyện kỹ thuật "trang vô hạn": người dùng cuộn mãi, nội dung tự nạp thêm — như Facebook hay các trang tin tức.

Tạo một endless page. Khi người truy cập cuộn tới cuối, trang tự động nối thời gian hiện tại vào văn bản (để họ có thể cuộn tiếp).

Như vậy:

Xin lưu ý hai tính năng quan trọng của scroll:

1. **Scroll là "elastic" (đàn hồi).** Ở một số trình duyệt/thiết bị, ta cuộn được vượt quá một chút khỏi điểm đầu/cuối tài liệu (thấy khoảng trống, rồi tài liệu tự "nảy" về chỗ cũ).
2. **Scroll không chính xác.** Khi ta cuộn tới cuối trang, thực tế có thể vẫn còn cách đáy thật của tài liệu 0-50px.

Vì vậy, "cuộn tới cuối" nên hiểu là người dùng không cách đáy tài liệu quá 100px.

P.S. Trong thực tế, ta sẽ muốn hiển thị "thêm tin nhắn" hoặc "thêm sản phẩm" thay vì ngày tháng.

[Mở sandbox cho bài tập.](https://plnkr.co/edit/YWQcVXPxWF9zG60Q?p=preview)

lời giải

Lõi của lời giải là một hàm cứ thêm ngày mới vào trang (hoặc tải thêm dữ liệu trong thực tế) khi ta đang ở cuối trang.

Ta có thể gọi nó ngay lập tức và gán nó làm handler `window.onscroll`.

Câu hỏi quan trọng nhất là: "Làm thế nào biết trang đã được cuộn tới đáy?"

Hãy dùng tọa độ tương đối cửa sổ (window-relative).

Toàn bộ tài liệu nằm trong thẻ `<html>`, tức là `document.documentElement`.

Ta lấy tọa độ tương đối cửa sổ của cả tài liệu bằng `document.documentElement.getBoundingClientRect()`, thuộc tính `bottom` chính là tọa độ (tính theo cửa sổ) của đáy tài liệu.

Ví dụ, nếu chiều cao cả tài liệu là `2000px`, thì:

```
// khi chúng ta đang ở top của trang
// window-relative top = 0
document.documentElement.getBoundingClientRect().top = 0

// window-relative bottom = 2000
// document dài, vì vậy có lẽ xa beyond window bottom
document.documentElement.getBoundingClientRect().bottom = 2000
```

Nếu ta cuộn xuống `500px`, thì:

```
// document top nằm above window 500px
document.documentElement.getBoundingClientRect().top = -500
// document bottom gần hơn 500px
document.documentElement.getBoundingClientRect().bottom = 1500
```

Khi ta cuộn tới cuối, giả sử chiều cao cửa sổ là `600px`:

```
// document top nằm above window 1400px
document.documentElement.getBoundingClientRect().top = -1400
// document bottom nằm below window 600px
document.documentElement.getBoundingClientRect().bottom = 600
```

Lưu ý `bottom` không thể là `0`, vì nó không bao giờ chạm tới đỉnh cửa sổ. Giới hạn thấp nhất của `bottom` là chiều cao cửa sổ (ta giả sử là `600`), không thể cuộn lên hơn nữa.

Chiều cao cửa sổ lấy bằng `document.documentElement.clientHeight`.

Với bài toán của ta, cần biết khi nào đáy tài liệu cách đáy cửa sổ không quá 100px (tức là `600-700px`, nếu chiều cao là `600`).

Vậy đây là hàm:

```
function populate() {
  while(true) {
    // document bottom
    let windowRelativeBottom = document.documentElement.getBoundingClientRect().bottom;

    // nếu người dùng chưa scroll đủ xa (>100px đến end)
    if (windowRelativeBottom > document.documentElement.clientHeight + 100) break;

    // hãy thêm nhiều data hơn
    document.body.insertAdjacentHTML("beforeend", `<p>Date: ${new Date()}</p>`);
  }
}
```

[Mở solution trong sandbox.](https://plnkr.co/edit/cclA6BokVrkqb5Ls?p=preview)

> **Tóm gọn 1 câu:** Trang vô hạn = kiểm tra `getBoundingClientRect().bottom` trong `onscroll`, và nạp thêm dữ liệu khi `bottom` cách đáy cửa sổ không quá 100px.

### [Nút up/down](#up-down-button)

mức độ khó: 5

Mục này luyện bài toán quen thuộc trên mọi trang dài: nút mũi tên "lên đầu trang" — ẩn lúc đầu, hiện khi cuộn đủ sâu, bấm vào là về đỉnh.

Tạo một nút "up to top" để giúp việc cuộn trang.

Nó nên hoạt động như sau:

- Khi trang chưa được cuộn xuống ít nhất bằng chiều cao cửa sổ — nút ẩn.
- Khi trang được cuộn xuống hơn chiều cao cửa sổ — một mũi tên "hướng lên" xuất hiện ở góc trên bên trái. Nếu cuộn ngược lại, nó biến mất.
- Khi bấm vào mũi tên, trang cuộn về đỉnh.

Như vậy (góc trên bên trái, hãy cuộn để xem):

[Mở sandbox cho bài tập.](https://plnkr.co/edit/kbmUE99oEnyd6ASc?p=preview)

lời giải

[Mở solution trong sandbox.](https://plnkr.co/edit/h5fkZMlKRJOB1dcI?p=preview)

> **Tóm gọn 1 câu:** Nút "lên đầu trang" = so vị trí cuộn với chiều cao cửa sổ để ẩn/hiện, bấm vào thì cuộn về đỉnh.

### [Load visible images](#load-visible-images)

mức độ khó: 4

Mục này luyện "lazy loading ảnh" — chỉ tải ảnh khi nó sắp hiện ra màn hình, tiết kiệm 3G/4G cho người dùng mạng chậm. Đây là kỹ thuật thật mà mọi trang ảnh lớn đều dùng.

Giả sử ta có một client tốc độ chậm và muốn tiết kiệm mobile traffic cho họ.

Vì vậy, ta quyết định không hiển thị ảnh ngay, mà thay thế bằng placeholders (ảnh chờ), như sau:

```
<img src="placeholder.svg" width="128" height="128" data-src="real.jpg">
```

Tức là ban đầu mọi ảnh đều là `placeholder.svg`. Khi trang cuộn tới vị trí người dùng có thể thấy ảnh — ta đổi `src` sang giá trị trong `data-src`, và ảnh bắt đầu tải.

Đây là ví dụ trong `iframe`:

Hãy cuộn nó để thấy các ảnh tải "on-demand" (theo nhu cầu).

Requirements:

- Khi trang vừa load, những ảnh đang nằm trên màn hình phải tải ngay, trước mọi thao tác cuộn.
- Một số ảnh có thể là ảnh thường, không có `data-src`. Mã không được đụng vào chúng.
- Một khi ảnh đã tải, nó không được tải lại khi cuộn ra/khỏi vào màn hình.

P.S. Nếu được, hãy làm một bản nâng cao hơn, "preload" (tải trước) các ảnh nằm dưới vị trí hiện tại một trang.

P.P.S. Chỉ xử lý cuộn dọc, không có cuộn ngang.

[Mở sandbox cho bài tập.](https://plnkr.co/edit/bS3h5iJHSS2xAG6O?p=preview)

lời giải

Handler `onscroll` nên kiểm tra những ảnh nào đang nhìn thấy được và hiển thị chúng.

Ta cũng muốn chạy nó ngay khi trang load, để phát hiện và tải luôn các ảnh đang nằm trong màn hình.

Mã nên chạy sau khi document đã load, để nó truy cập được vào nội dung trang.

Hoặc đặt nó ở đáy `<body>`:

```
// ...the page content is above...

function isVisible(elem) {

  let coords = elem.getBoundingClientRect();

  let windowHeight = document.documentElement.clientHeight;

  // top elem edge visible?
  let topVisible = coords.top > 0 && coords.top < windowHeight;

  // bottom elem edge visible?
  let bottomVisible = coords.bottom < windowHeight && coords.bottom > 0;

  return topVisible || bottomVisible;
}
```

Hàm `showVisible()` dùng phép kiểm tra hiển thị của `isVisible()` để tải các ảnh đang nhìn thấy được:

```
function showVisible() {
  for (let img of document.querySelectorAll('img')) {
    let realSrc = img.dataset.src;
    if (!realSrc) continue;

    if (isVisible(img)) {
      img.src = realSrc;
      img.dataset.src = '';
    }
  }
}

showVisible();
window.onscroll = showVisible;
```

P.S. Lời giải còn một biến thể của `isVisible` có "preload" (tải trước) các ảnh nằm trong phạm vi 1 trang trên/dưới vị trí cuộn hiện tại.

[Mở solution trong sandbox.](https://plnkr.co/edit/ENtjdtkVRwkmKqZ4?p=preview)

> **Tóm gọn 1 câu:** Lazy-load ảnh = thay `src` bằng placeholder + `data-src`, chỉ gán `src` thật khi ảnh nằm trong màn hình.
