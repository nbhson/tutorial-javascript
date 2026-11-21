# Kích thước phần tử và scrolling (Element size and scrolling)

> Nguồn: [https://javascript.info/size-and-scroll](https://javascript.info/size-and-scroll)

<!-- fetched: 2026-09-14 -->

Có nhiều thuộc tính JavaScript giúp chúng ta đọc thông tin về chiều rộng, chiều cao và hình dạng của phần tử. Hãy hình dung phần tử như một chiếc thùng hàng: có lớp vỏ ngoài, lớp đệm bên trong, và không gian chứa đồ.

Chúng ta thường cần chúng khi di chuyển hoặc định vị phần tử bằng JavaScript.

## [Sample element](#sample-element)

Mục này giới thiệu một phần tử mẫu để chúng ta "mổ xẻ" trong suốt chương. Biết rõ phần tử này giúp bạn hiểu số đo ở các mục sau.

Chúng ta dùng phần tử dưới đây làm mẫu để minh họa các thuộc tính:

```
<div id="example">
  ...Text...
</div>
<style>
  #example {
    width: 300px;
    height: 200px;
    border: 25px solid #E8C48F;
    padding: 20px;
    overflow: auto;
  }
</style>
```

Nó có đủ border, padding và thanh cuộn. Đây là bộ đầy đủ nhất. Không có margin, vì margin không nằm trong phần tử nên không có thuộc tính riêng cho nó.

Phần tử trông như sau:

![](/article/size-and-scroll/metric-css.svg)

Bạn có thể [mở tài liệu trong sandbox](https://plnkr.co/edit/xPOfAnuT7lGQc7dP?p=preview).

Chú ý thanh cuộn

Hình trên là trường hợp phức tạp nhất: phần tử có thanh cuộn. Một số trình duyệt (không phải tất cả) dành chỗ cho thanh cuộn bằng cách "trừ" vào phần nội dung (nhãn "content width" trong hình).

Nghĩa là, nếu không có thanh cuộn, chiều rộng nội dung là `300px`. Nhưng nếu thanh cuộn rộng `16px` (tùy thiết bị và trình duyệt), thì chỉ còn `300 - 16 = 284px`. Các ví dụ trong chương này đều giả định có thanh cuộn để số liệu thống nhất. Không có thanh cuộn thì tính toán đơn giản hơn.

Vùng `padding-bottom` có thể chứa chữ

Thường padding được vẽ trống trong hình minh họa. Nhưng nếu chữ quá nhiều và tràn ra, trình duyệt sẽ hiển thị chữ tràn tại `padding-bottom`. Đây là hiện tượng bình thường.

> **Tóm gọn 1 câu:** Phần tử mẫu có đủ border, padding và thanh cuộn — là "mẫu chuẩn" để đo đạc suốt chương này.

## [Geometry](#geometry)

Mục này cho bạn bức tranh tổng thể các thuộc tính hình học trước khi đi vào từng cái. Nhìn tổng thể trước giúp bạn không bị lạc giữa các thuộc tính.

Đây là bức tranh tổng thể với các thuộc tính hình học:

![](/article/size-and-scroll/metric-all.svg)

Giá trị của các thuộc tính này về bản chất là số, nhưng đơn vị là pixel. Nói cách khác, đây là các số đo bằng pixel.

Hãy bắt đầu tìm hiểu từ ngoài cùng của phần tử, rồi đi dần vào trong — như bóc một lớp hành.

> **Tóm gọn 1 câu:** Các thuộc tính hình học trả về số đo pixel, ta sẽ khảo sát từ lớp ngoài cùng vào trong.

## [offsetParent, offsetLeft/Top](#offsetparent-offsetleft-top)

Mục này nói về "tọa độ tính từ ai". Khi định vị phần tử, bạn cần biết mốc so sánh nằm ở đâu.

Hai thuộc tính này ít khi cần đến, nhưng chúng là các thuộc tính hình học "ngoài cùng", nên ta xuất phát từ đây.

`offsetParent` là tổ tiên gần nhất mà trình duyệt dùng để tính tọa độ khi vẽ trang. Hãy nghĩ nó như "trạm mốc" để đo khoảng cách.

Đó là tổ tiên gần nhất thuộc một trong các loại sau:

1. Có CSS positioning (`position` là `absolute`, `relative`, `fixed` hoặc `sticky`), hoặc
2. `<td>`, `<th>`, hoặc `<table>`, hoặc
3. `<body>`.

Hai thuộc tính `offsetLeft/offsetTop` cho tọa độ x/y tính từ góc trên-trái của `offsetParent`. Ví dụ như đo khoảng cách từ góc sân đến vị trí bạn đứng, thay vì từ tận đầu con phố.

Trong ví dụ dưới, `<div>` bên trong có `offsetParent` là `<main>`, còn `offsetLeft/offsetTop` là độ lệch từ góc trên-trái của nó (`180`):

```
<main style="position: relative" id="main">
  <article>
    <div id="example" style="position: absolute; left: 180px; top: 180px">...</div>
  </article>
</main>
<script>
  alert(example.offsetParent.id); // main
  alert(example.offsetLeft); // 180 (note: a number, not a string "180px")
  alert(example.offsetTop); // 180
</script>
```

![](/article/size-and-scroll/metric-offset-parent.svg)

Có vài trường hợp `offsetParent` là `null`:

1. Phần tử không hiển thị (`display:none` hoặc không có trong tài liệu).
2. `<body>` và `<html>`.
3. Phần tử có `position:fixed`.

> **Tóm gọn 1 câu:** `offsetParent` là "trạm mốc" tính tọa độ, còn `offsetLeft/offsetTop` là độ lệch tính từ trạm mốc đó.

## [offsetWidth/Height](#offsetwidth-height)

Mục này đo kích thước tổng thể của phần tử, tính cả viền. Đây là số đo đơn giản và hay dùng nhất.

Giờ hãy chuyển sang chính phần tử.

Đây là hai thuộc tính đơn giản nhất. Chúng cho chiều rộng/cao "bên ngoài" của phần tử. Nói cách khác, là kích thước toàn phần tính cả viền.

Hãy tưởng tượng bạn đo một thùng hàng từ mép ngoài cùng của thùng — tính cả lớp băng keo dán viền. Đó chính là `offsetWidth/offsetHeight`.

![](/article/size-and-scroll/metric-offset-width-height.svg)

Với phần tử mẫu của chúng ta:

- `offsetWidth = 390` – chiều rộng bên ngoài, tính bằng CSS-width bên trong (`300px`) cộng padding (`2 * 20px`) và border (`2 * 25px`).
- `offsetHeight = 290` – chiều cao bên ngoài.

Thuộc tính hình học bằng 0/null với phần tử không hiển thị

Thuộc tính hình học chỉ được tính cho phần tử đang hiển thị.

Nếu một phần tử (hoặc bất kỳ tổ tiên nào của nó) có `display:none` hoặc không có trong tài liệu, mọi thuộc tính hình học đều bằng 0 (hoặc `null` với `offsetParent`).

Ví dụ, `offsetParent` là `null`, còn `offsetWidth`, `offsetHeight` là `0` khi chúng ta vừa tạo phần tử nhưng chưa gắn vào tài liệu, hoặc nó (hoặc tổ tiên của nó) có `display:none`.

Ta có thể dùng điều này để kiểm tra phần tử có đang ẩn không:

```
function isHidden(elem) {
  return !elem.offsetWidth && !elem.offsetHeight;
}
```

Lưu ý: hàm `isHidden` như vậy vẫn trả về `true` với phần tử đang hiện trên màn hình nhưng có kích thước bằng 0.

> **Tóm gọn 1 câu:** `offsetWidth/offsetHeight` là kích thước tổng thể tính cả viền, và luôn bằng 0 nếu phần tử chưa được hiển thị.

## [clientTop/Left](#clienttop-left)

Mục này đo phần viền của phần tử. Nghe tưởng tượng đơn giản, nhưng có một bẫy nhỏ ở dưới.

Trong phần tử có các đường viền (border).

Để đo chúng, có hai thuộc tính `clientTop` và `clientLeft`.

Trong ví dụ của chúng ta:

- `clientLeft = 25` – độ rộng viền trái
- `clientTop = 25` – độ rộng viền trên

![](/article/size-and-scroll/metric-client-left-top.svg)

…Nhưng chính xác hơn, hai thuộc tính này không phải "độ dày viền", mà là tọa độ tương đối từ mặt ngoài đến mặt trong của phần tử.

Khác biệt ở đâu?

Nó lộ rõ khi tài liệu viết từ phải sang trái (hệ điều hành dùng tiếng Ả Rập hoặc Do Thái). Khi đó thanh cuộn không nằm bên phải mà nằm bên trái, nên `clientLeft` cũng tính luôn cả độ rộng thanh cuộn.

Trường hợp đó, `clientLeft` sẽ không phải `25` mà là `25 + 16 = 41` (cộng thêm thanh cuộn).

Đây là ví dụ với tiếng Do Thái:

![](/article/size-and-scroll/metric-client-left-top-rtl.svg)

> **Tóm gọn 1 câu:** `clientTop/clientLeft` là khoảng cách từ góc ngoài vào góc trong của phần tử — thường chính là độ dày viền, trừ khi thanh cuộn nằm bên trái.

## [clientWidth/Height](#clientwidth-height)

Mục này đo không gian "bên trong" phần tử. Bạn cần nó khi muốn biết chỗ thực sự chứa nội dung.

Chúng gồm cả content lẫn padding, nhưng không tính thanh cuộn. Hãy hình dung: đo mặt bàn bên trong khung bàn, tính luôn tấm khăn phủ, nhưng không tính chiếc ghế chặn cạnh bàn:

![](/article/size-and-scroll/metric-client-width-height.svg)

Trong hình trên, xét `clientHeight` trước.

Không có thanh cuộn ngang, nên nó đúng bằng tổng những gì nằm trong viền: CSS-height `200px` cộng padding trên và dưới (`2 * 20px`), tổng `240px`.

Giờ đến `clientWidth` – chiều rộng nội dung không phải `300px` mà là `284px`, vì `16px` bị thanh cuộn chiếm chỗ. Vậy tổng là `284px` cộng padding trái phải, tổng `324px`.

**Nếu không có padding, `clientWidth/Height` chính là vùng nội dung, nằm trong viền và ngoài thanh cuộn (nếu có).**

![](/article/size-and-scroll/metric-client-width-nopadding.svg)

Vậy khi không có padding, dùng `clientWidth/clientHeight` để lấy kích thước vùng nội dung.

> **Tóm gọn 1 câu:** `clientWidth/clientHeight` đo vùng bên trong viền (gồm padding, trừ thanh cuộn) — chỗ thực sự cho nội dung.

## [scrollWidth/Height](#scrollwidth-height)

Mục này đo cả phần bị ẩn khi cuộn. Bạn cần nó khi muốn biết tổng dung lượng nội dung, kể cả phần ngoài màn hình.

`scrollWidth/scrollHeight` giống `clientWidth/clientHeight`, nhưng tính luôn cả phần bị cuộn ra ngoài (ẩn đi). Hãy tưởng tượng cuộn giấy: `clientHeight` là phần hiện trên bàn, còn `scrollHeight` là cả chiều dài tờ giấy.

![](/article/size-and-scroll/metric-scroll-width-height.svg)

Trong hình trên:

- `scrollHeight = 723` – tổng chiều cao bên trong của vùng nội dung, gồm cả phần bị cuộn ra ngoài.
- `scrollWidth = 324` – tổng chiều rộng bên trong; ở đây không cuộn ngang nên nó bằng `clientWidth`.

Ta có thể dùng các thuộc tính này để giãn phần tử ra hết cỡ chiều rộng/chiều cao nội dung.

Như sau:

```
// expand the element to the full content height
element.style.height = `${element.scrollHeight}px`;
```

Bấm nút để giãn phần tử:

text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text

element.style.height = `${element.scrollHeight}px`

## [scrollLeft/scrollTop](#scrollleft-scrolltop)

Mục này nói về "đã cuộn được bao nhiêu". Bạn cần nó khi muốn đọc hoặc điều khiển vị trí cuộn.

Hai thuộc tính `scrollLeft/scrollTop` là chiều rộng/chiều cao của phần bị ẩn, đã cuộn ra ngoài của phần tử. Ví dụ như dấu trang trong cuốn sách: nó cho biết bạn đã đọc đến trang nào.

Trong hình dưới, ta thấy `scrollHeight` và `scrollTop` của một khối có cuộn dọc.

![](/article/size-and-scroll/metric-scroll-top.svg)

Nói cách khác, `scrollTop` là "đã cuộn lên được bao nhiêu".

`scrollLeft/scrollTop` có thể thay đổi

Hầu hết các thuộc tính hình học ở đây là chỉ đọc, riêng `scrollLeft/scrollTop` có thể gán giá trị, và trình duyệt sẽ cuộn phần tử theo.

Nếu bạn bấm vào phần tử dưới đây, code `elem.scrollTop += 10` sẽ chạy. Nó làm nội dung của phần tử cuộn xuống `10px`.

Click
Me
1
2
3
4
5
6
7
8
9

Gán `scrollTop` bằng `0` hoặc một giá trị rất lớn, ví dụ `1e9`, sẽ khiến phần tử cuộn lên tận cùng hoặc xuống tận đáy.

> **Tóm gọn 1 câu:** `scrollTop/scrollLeft` cho biết đã cuộn được bao nhiêu — và đây là hai thuộc tính hiếm hoi mà bạn gán được để điều khiển cuộn.

## [Don't take width/height from CSS](#don-t-take-width-height-from-css)

Mục này giải thích vì sao không nên đọc kích thước từ CSS. Đây là bẫy phổ biến, nên đáng dành một mục riêng.

Vừa rồi chúng ta đã xem các thuộc tính hình học của phần tử DOM, dùng để lấy chiều rộng, chiều cao và tính khoảng cách.

Như đã biết từ chương [Styles and classes](/styles-and-classes), ta có thể đọc chiều cao/rộng CSS bằng `getComputedStyle`.

Vậy sao không đọc chiều rộng phần tử bằng `getComputedStyle`, như sau?

```
let elem = document.body;

alert( getComputedStyle(elem).width ); // show CSS width for elem
```

Tại sao nên dùng thuộc tính hình học thay vì CSS? Có hai lý do:

1. Thứ nhất, CSS `width/height` phụ thuộc một thuộc tính khác: `box-sizing`, thứ quyết định "cái gì" được tính là chiều rộng/cao CSS. Thay đổi `box-sizing` cho mục đích CSS có thể làm hỏng code JavaScript.
2. Thứ hai, CSS `width/height` có thể là `auto`, ví dụ với phần tử inline:

    ```
    <span id="elem">Hello!</span>

    <script>
      alert( getComputedStyle(elem).width ); // auto
    </script>
    ```

    Với CSS, `width:auto` hoàn toàn bình thường. Nhưng JavaScript cần một con số chính xác tính bằng `px` để tính toán. Ở đây chiều rộng CSS trở nên vô dụng.

Còn một lý do nữa: thanh cuộn. Đôi khi code chạy tốt khi không có thanh cuộn, nhưng lỗi khi có, vì thanh cuộn chiếm chỗ của nội dung trong một số trình duyệt. Nói cách khác, chiều rộng thực cho nội dung *ít hơn* chiều rộng CSS. `clientWidth/clientHeight` đã tính đến chuyện này.

…Còn `getComputedStyle(elem).width` thì khác. Một số trình duyệt (ví dụ Chrome) trả về chiều rộng trong thực tế, đã trừ thanh cuộn; số khác (ví dụ Firefox) trả về chiều rộng CSS (bỏ qua thanh cuộn). Chính sự khác nhau giữa các trình duyệt là lý do nên dùng thuộc tính hình học thay vì `getComputedStyle`.

Nếu trình duyệt của bạn dành chỗ cho thanh cuộn (đa số trình duyệt trên Windows đều vậy), bạn có thể thử bên dưới.

Phần tử chứa chữ có CSS `width:300px`.

Trên Windows desktop, Firefox, Chrome, Edge đều dành chỗ cho thanh cuộn. Nhưng Firefox hiện `300px`, còn Chrome và Edge hiện ít hơn. Vì Firefox trả về chiều rộng CSS, còn các trình duyệt khác trả về chiều rộng "thực".

Lưu ý: sự khác biệt trên chỉ liên quan đến việc đọc `getComputedStyle(...).width` từ JavaScript. Về hiển thị, mọi thứ vẫn đúng.

> **Tóm gọn 1 câu:** Đừng lấy kích thước từ `getComputedStyle` — hãy dùng thuộc tính hình học, vì chúng cho số pixel chính xác và ổn định trên mọi trình duyệt.

## [Summary](#summary)

Chương này đã đi qua đủ các thuộc tính hình học. Dưới đây là bản tóm tắt để bạn tra nhanh.

Các phần tử có những thuộc tính hình học sau:

- `offsetParent` – tổ tiên gần nhất có positioned, hoặc `td`, `th`, `table`, `body`.
- `offsetLeft/offsetTop` – tọa độ tính từ góc trên-trái của `offsetParent`.
- `offsetWidth/offsetHeight` – chiều rộng/cao "bên ngoài" của phần tử, tính cả viền.
- `clientLeft/clientTop` – khoảng cách từ góc trên-trái bên ngoài đến góc trên-trái bên trong (content + padding). Với hệ điều hành viết từ trái sang phải, chúng luôn là độ rộng viền trái/trên. Với hệ viết từ phải sang trái, thanh cuộn dọc nằm bên trái nên `clientLeft` tính cả độ rộng của nó.
- `clientWidth/clientHeight` – chiều rộng/cao nội dung, gồm padding nhưng không gồm thanh cuộn.
- `scrollWidth/scrollHeight` – chiều rộng/cao nội dung, giống `clientWidth/clientHeight` nhưng tính luôn cả phần bị cuộn ra ngoài, không nhìn thấy được.
- `scrollLeft/scrollTop` – chiều rộng/cao phần đã cuộn ra ngoài, tính từ góc trên-trái của phần tử.

Mọi thuộc tính đều chỉ đọc, trừ `scrollLeft/scrollTop` — gán giá trị sẽ khiến trình duyệt cuộn phần tử.

> **Tóm gọn 1 câu:** Nhớ bốn nhóm số đo: offset (tọa độ + kích thước ngoài), client (bên trong viền), scroll (cả phần ẩn), và scrollTop/scrollLeft (vị trí cuộn).

---

---

## Tasks

## [Tasks](#tasks)

### [What's the scroll from the bottom?](#what-s-the-scroll-from-the-bottom)

importance: 5

Bài tập rèn cách tính "còn bao nhiêu chưa cuộn". Bạn sẽ phối hợp ba thuộc tính đã học.

Thuộc tính `elem.scrollTop` là kích thước phần đã cuộn ra khỏi đỉnh. Vậy làm sao lấy kích thước phần cuộn từ đáy lên (tạm gọi là `scrollBottom`)?

Viết code hoạt động với `elem` bất kỳ.

P.S. Hãy kiểm tra code: nếu không có cuộn hoặc đã cuộn hết xuống đáy, kết quả phải là `0`.

solution

Đáp án là:

```
let scrollBottom = elem.scrollHeight - elem.scrollTop - elem.clientHeight;
```

Nói cách khác: (chiều cao toàn bộ) trừ (phần đã cuộn khỏi đỉnh) trừ (phần đang hiện thấy) – đó chính là phần chưa cuộn tới ở đáy.

### [What is the scrollbar width?](#what-is-the-scrollbar-width)

importance: 3

Bài tập tính độ rộng thanh cuộn. Thêm một mẹo trừ số để lấy số cần thiết.

Viết code trả về độ rộng của thanh cuộn chuẩn.

Trên Windows nó thường nằm trong khoảng `12px` đến `20px`. Nếu trình duyệt không dành chỗ cho thanh cuộn (thanh cuộn trong mờ đè lên chữ, cũng hay gặp), kết quả có thể là `0px`.

P.S. Code phải chạy được với mọi tài liệu HTML, không phụ thuộc nội dung.

solution

Cách làm: tạo một phần tử có thanh cuộn, nhưng không viền và không padding.

Khi đó hiệu giữa chiều rộng toàn phần `offsetWidth` và chiều rộng vùng nội dung `clientWidth` sẽ đúng bằng thanh cuộn:

```
// create a div with the scroll
let div = document.createElement('div');

div.style.overflowY = 'scroll';
div.style.width = '50px';
div.style.height = '50px';

// must put it in the document, otherwise sizes will be 0
document.body.append(div);
let scrollWidth = div.offsetWidth - div.clientWidth;

div.remove();

alert(scrollWidth);
```

### [Place the ball in the field center](#place-the-ball-in-the-field-center)

importance: 5

Bài tập cổ điển: đặt bóng vào chính giữa sân. Bạn sẽ kết hợp tọa độ và kích thước vừa học.

Đây là giao diện ban đầu:

Tọa độ của tâm sân là gì?

Hãy tính chúng và dùng để đặt bóng vào giữa sân xanh:

- Phần tử phải được di chuyển bằng JavaScript, không dùng CSS.
- Code phải chạy với mọi kích thước bóng (`10`, `20`, `30` pixel) và mọi kích thước sân, không bám vào số liệu cho sẵn.

P.S. Đúng là căn giữa có thể làm bằng CSS, nhưng ở đây ta muốn dùng JavaScript. Sau này sẽ có những tình huống phức tạp hơn bắt buộc dùng JavaScript. Bài này chỉ là "khởi động".

[Open a sandbox for the task.](https://plnkr.co/edit/vrbv3tdVE12i9qWj?p=preview)

solution

Quả bóng có `position:absolute`. Nghĩa là tọa độ `left/top` của nó tính từ phần tử có positioned gần nhất, tức là `#field` (vì nó có `position:relative`).

Tọa độ bắt đầu từ góc trên-trái bên trong sân:

![](/task/put-ball-in-center/field.svg)

Chiều rộng/cao bên trong sân là `clientWidth/clientHeight`. Vậy tâm sân có tọa độ `(clientWidth/2, clientHeight/2)`.

…Nhưng nếu gán `ball.style.left/top` bằng các giá trị đó, thì không phải cả quả bóng mà chỉ mép trên-trái của bóng nằm ở tâm:

```
ball.style.left = Math.round(field.clientWidth / 2) + 'px';
ball.style.top = Math.round(field.clientHeight / 2) + 'px';
```

Kết quả trông như sau:

Để tâm bóng khớp với tâm sân, ta phải dịch bóng sang trái nửa chiều rộng của nó, và lên trên nửa chiều cao của nó:

```
ball.style.left = Math.round(field.clientWidth / 2 - ball.offsetWidth / 2) + 'px';
ball.style.top = Math.round(field.clientHeight / 2 - ball.offsetHeight / 2) + 'px';
```

Giờ quả bóng đã nằm đúng giữa sân.

Chú ý: có bẫy!

Code sẽ không chạy đáng tin cậy khi `<img>` chưa có width/height:

```
<img src="ball.png" id="ball">
```

Khi trình duyệt chưa biết chiều rộng/cao của ảnh (từ thuộc tính thẻ hoặc CSS), nó coi như ảnh có kích thước `0` cho đến khi ảnh tải xong.

Nói cách khác, `ball.offsetWidth` sẽ là `0` cho đến khi ảnh tải xong. Điều này làm code trên ra tọa độ sai.

Sau lần tải đầu, trình duyệt thường cache ảnh, nên những lần sau nó có kích thước ngay lập tức. Nhưng lần tải đầu thì `ball.offsetWidth` là `0`.

Ta nên sửa bằng cách thêm `width/height` vào `<img>`:

```
<img src="ball.png" width="40" height="40" id="ball">
```

…Hoặc khai báo kích thước bằng CSS:

```
#ball {
  width: 40px;
  height: 40px;
}
```

[Open the solution in a sandbox.](https://plnkr.co/edit/R5JkVBsfnBee3d4x?p=preview)

### [The difference: CSS width versus clientWidth](#the-difference-css-width-versus-clientwidth)

importance: 5

Bài tập cuối dùng để "kiểm tra hiểu bài". Liệt kê khác nhau giữa hai cách đo chiều rộng.

What's the difference between `getComputedStyle(elem).width` and `elem.clientWidth`?

Nêu ít nhất 3 điểm khác nhau. Càng nhiều càng tốt.

solution

Các khác nhau:

1. `clientWidth` là số, còn `getComputedStyle(elem).width` trả về chuỗi có đuôi `px`.
2. `getComputedStyle` có thể trả về giá trị không phải số, như `"auto"` với phần tử inline.
3. `clientWidth` là vùng nội dung bên trong cộng padding, còn chiều rộng CSS (với `box-sizing` chuẩn) là vùng nội dung bên trong *không tính padding*.
4. Nếu có thanh cuộn và trình duyệt dành chỗ cho nó, một số trình duyệt trừ chỗ đó khỏi chiều rộng CSS (vì không còn dành cho nội dung), một số thì không. `clientWidth` luôn nhất quán: trừ kích thước thanh cuộn nếu nó được dành chỗ.