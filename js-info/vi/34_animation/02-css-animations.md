# Animation CSS

> Source: [https://javascript.info/css-animations](https://javascript.info/css-animations)

<!-- fetched: 2026-09-14 -->

Bạn muốn nút bấm đổi màu mượt mà, hay một khung ảnh lớn dần từ từ? CSS animation làm được việc đó mà không cần JavaScript.

Hãy tưởng tượng nó giống như hẹn giờ máy pha cà phê: bạn đặt lịch từ tối hôm trước, sáng ra cà phê tự nhiên có sẵn. Trình duyệt cũng vậy — nó tự lo toàn bộ phần chuyển động, bạn chỉ cần "đặt lịch".

JavaScript vẫn có thể vào cuộc để điều khiển CSS animation và làm chúng tốt hơn, với rất ít mã.

> **Tóm gọn 1 câu:** CSS animation giúp trình duyệt tự tạo chuyển động mượt mà, còn JavaScript chỉ hỗ trợ điều khiển khi cần.

## [CSS transitions](#css-transition)

Phần này nói về CSS transitions — công cụ "làm mượt" thay đổi của thuộc tính, nền tảng của mọi animation CSS.

Transition giống như nút vặn đèn mờ: thay vì bật tắt ánh sáng một cái "cạch", ánh sáng tăng giảm từ từ. Cách dùng cũng đơn giản vậy thôi: bạn nói rõ "thuộc tính nào đổi, đổi trong bao lâu", rồi thay đổi thuộc tính đó. Khi thuộc tính thay đổi, trình duyệt tự vẽ animation.

Nghĩa là, bạn chỉ cần thay đổi thuộc tính, và sự chuyển tiếp mượt mà sẽ do trình duyệt đảm nhiệm.

Ví dụ, CSS bên dưới animate thay đổi của `background-color` trong 3 giây:

```
.animated {
  transition-property: background-color;
  transition-duration: 3s;
}
```

Giờ nếu một element có class `.animated`, mọi thay đổi của `background-color` sẽ được animate trong 3 giây.

Nhấp vào nút bên dưới để animate nền:

```
<button id="color">Click me</button>

<style>
  #color {
    transition-property: background-color;
    transition-duration: 3s;
  }
</style>

<script>
  color.onclick = function() {
    this.style.backgroundColor = 'red';
  };
</script>
```

Để mô tả một CSS transition, người ta dùng 4 thuộc tính — hãy nghĩ như 4 thông số của một cuộc đua: ai chạy (thuộc tính), chạy bao lâu (thời lượng), chạy kiểu nào (tốc độ), xuất phát lúc nào (độ trễ):

- `transition-property`
- `transition-duration`
- `transition-timing-function`
- `transition-delay`

Ta sẽ xem từng thuộc tính ngay sau đây. Còn bây giờ, lưu ý một mẹo: thuộc tính gộp `transition` cho phép khai báo tất cả cùng lúc. Thứ tự là `property duration timing-function delay`. Nó cũng cho phép animate nhiều thuộc tính cùng lúc.

Ví dụ, nút này animate cả `color` và `font-size`:

```
<button id="growing">Click me</button>

<style>
#growing {
  transition: font-size 3s, color 2s;
}
</style>

<script>
growing.onclick = function() {
  this.style.fontSize = '36px';
  this.style.color = 'red';
};
</script>
```

Bây giờ, hãy xem xét các thuộc tính animation một bằng một.

> **Tóm gọn 1 câu:** Chỉ cần khai báo thuộc tính cần đổi và thời gian, trình duyệt sẽ tự lo phần chuyển động mượt mà.

## [transition-property](#transition-property)

Mục này trả lời câu hỏi: "animate cái nào?". Trong `transition-property`, chúng ta viết danh sách các thuộc tính cần animate, ví dụ: `left`, `margin-left`, `height`, `color`.

Hãy nghĩ như danh sách khách mời: ghi tên ai, người đó mới được lên sân khấu. Muốn mời tất cả thì viết `all` — nghĩa là "animate tất cả các thuộc tính".

Lưu ý rằng, có những thuộc tính không thể animate được. Tuy nhiên, [hầu hết các thuộc tính thường dùng đều có thể animate](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animated_properties).

> **Tóm gọn 1 câu:** `transition-property` chọn thuộc tính nào được animate, và `all` nghĩa là chọn tất cả.

## [transition-duration](#transition-duration)

Mục này trả lời câu hỏi: "animate trong bao lâu?". Với `transition-duration`, chúng ta có thể chỉ định animation nên kéo dài bao lâu.

Thời gian phải ở [định dạng thời gian CSS](https://www.w3.org/TR/css3-values/#time): bằng giây `s` hoặc mili-giây `ms`. Giống như hẹn đồng hồ bấm giây: `3s` là 3 giây, `300ms` là 300 phần nghìn giây.

> **Tóm gọn 1 câu:** `transition-duration` đặt thời lượng của animation, tính bằng `s` hoặc `ms`.

## [transition-delay](#transition-delay)

Mục này nói về việc "trì hoãn" animation: cho nó bắt đầu sớm hay muộn. Với `transition-delay`, chúng ta có thể chỉ định độ trễ *trước* animation — giống như đếm ngược 3... 2... 1... trước tiếng còi.

Ví dụ: `transition-delay` là `1s` và `transition-duration` là `2s`. Animation bắt đầu sau 1 giây kể từ khi thuộc tính thay đổi, và tổng thời lượng vẫn là 2 giây.

Các giá trị âm cũng được chấp nhận. Khi đó animation hiển thị ngay lập tức, nhưng đã "bỏ lỡ" mất đoạn đầu — điểm khởi động nằm sau giá trị cho trước. Ví dụ: delay là `-1s` và duration là `2s`, animation bắt đầu từ giữa chừng và chỉ còn 1 giây là xong. Giống như bạn vào rạp phim trễ 10 phút: phim vẫn chiếu tiếp, bạn chỉ bỏ qua phần đầu.

Ở đây animation dịch chuyển các chữ số từ `0` đến `9` bằng thuộc tính CSS `translate`:

Result

script.js

style.css

index.html

```
stripe.onclick = function() {
  stripe.classList.add('animate');
};
```

```
#digit {
  width: .5em;
  overflow: hidden;
  font: 32px monospace;
  cursor: pointer;
}

#stripe {
  display: inline-block
}

#stripe.animate {
  transform: translate(-90%);
  transition-property: transform;
  transition-duration: 9s;
  transition-timing-function: linear;
}
```

```
<!doctype html>
<html>

<head>
  <meta charset="UTF-8">
  <link rel="stylesheet" href="style.css">
</head>

<body>

  Click below to animate:

  <div id="digit"><div id="stripe">0123456789</div></div>

  <script src="script.js"></script>
</body>

</html>
```

Thuộc tính `transform` được animate như sau:

```
#stripe.animate {
  transform: translate(-90%);
  transition-property: transform;
  transition-duration: 9s;
}
```

Trong ví dụ trên JavaScript thêm class `.animate` vào element – và animation bắt đầu:

```
stripe.classList.add('animate');
```

Chúng ta cũng có thể bắt đầu từ giữa transition, từ một số chính xác. Ví dụ: bắt đầu đúng ở giây hiện tại, bằng cách dùng `transition-delay` âm.

Ở đây nếu bạn nhấp vào chữ số – nó bắt đầu animation từ giây hiện tại:

Result

script.js

style.css

index.html

```
stripe.onclick = function() {
  let sec = new Date().getSeconds() % 10;
  stripe.style.transitionDelay = '-' + sec + 's';
  stripe.classList.add('animate');
};
```

```
#digit {
  width: .5em;
  overflow: hidden;
  font: 32px monospace;
  cursor: pointer;
}

#stripe {
  display: inline-block
}

#stripe.animate {
  transform: translate(-90%);
  transition-property: transform;
  transition-duration: 9s;
  transition-timing-function: linear;
}
```

```
<!doctype html>
<html>

<head>
  <meta charset="UTF-8">
  <link rel="stylesheet" href="style.css">
</head>

<body>

  Click below to animate:
  <div id="digit"><div id="stripe">0123456789</div></div>

  <script src="script.js"></script>
</body>
</html>
```

JavaScript làm điều đó với thêm một dòng:

```
stripe.onclick = function() {
  let sec = new Date().getSeconds() % 10;
  // for instance, -3s here starts the animation from the 3rd second
  stripe.style.transitionDelay = '-' + sec + 's';
  stripe.classList.add('animate');
};
```

> **Tóm gọn 1 câu:** `transition-delay` cho phép trì hoãn animation, và giá trị âm giúp "nhảy" vào giữa chừng transition.

## [transition-timing-function](#transition-timing-function)

Mục này nói về "tốc độ" của animation: chạy đều, chạy nhanh rồi chậm, hay nhảy từng bước. Timing function mô tả quá trình animation được phân bố dọc theo timeline của nó như thế nào.

Hãy hình dung việc lái xe từ nhà đến văn phòng: có lúc đề pa ù ạch, có lúc chạy đều ga, có lúc giảm tốc trước khi đến nơi. Timing function chính là chọn kiểu lái xe đó.

Ban đầu, nó có vẻ là thuộc tính phức tạp nhất. Nhưng nó sẽ trở nên rất đơn giản nếu chúng ta dành một chút thời gian cho nó.

Thuộc tính đó nhận hai loại giá trị: một đường cong Bézier hoặc các bước (steps). Hãy bắt đầu với đường cong, vì nó được dùng thường hơn.

> **Tóm gọn 1 câu:** Timing function quyết định animation chạy nhanh chậm ra sao, qua đường cong Bézier hoặc các bước.

### [Bezier curve](#bezier-curve)

Timing function có thể được đặt là một [đường cong Bézier](/bezier-curve) với 4 control points thỏa mãn các điều kiện. Hãy tưởng tượng đường cong Bézier như tọa độ trên bản đồ: 4 "chốt chặn" quyết định quãng đường đi:

1. Control point đầu tiên: `(0,0)`.
2. Control point cuối: `(1,1)`.
3. Với các điểm trung gian, các giá trị của `x` phải nằm trong khoảng `0..1`, `y` có thể là bất kỳ.

Cú pháp cho một đường cong Bézier trong CSS: `cubic-bezier(x2, y2, x3, y3)`. Chúng ta chỉ cần chỉ định control point thứ 2 và thứ 3. Vì điểm thứ nhất được cố định là `(0,0)` và điểm thứ tư là `(1,1)`.

Timing function mô tả quá trình animation diễn ra nhanh như thế nào. Hai trục của đồ thị có ý nghĩa như sau:

- Trục `x` là thời gian: `0` – bắt đầu, `1` – kết thúc của `transition-duration`.
- Trục `y` chỉ định mức hoàn thành của quá trình: `0` – giá trị khởi đầu của thuộc tính, `1` – giá trị cuối cùng.

Biến thể đơn giản nhất: animation chạy đều đặn, tốc độ tuyến tính như nhau. Điều đó có thể được chỉ định bằng đường cong `cubic-bezier(0, 0, 1, 1)`.

Dưới đây là cách đường cong đó trông như thế nào:

![](/article/css-animations/bezier-linear.svg)

…Như chúng ta có thể thấy, đó chỉ là một đường thẳng. Khi thời gian (`x`) trôi qua, mức hoàn thành (`y`) của animation đều đặn đi từ `0` đến `1`.

Tàu trong ví dụ bên dưới đi từ trái sang phải với tốc độ không đổi (nhấp vào nó):

Result

style.css

index.html

```
.train {
  position: relative;
  cursor: pointer;
  width: 177px;
  height: 160px;
  left: 0;
  transition: left 5s cubic-bezier(0, 0, 1, 1);
}
```

```
<!doctype html>
<html>

<head>
  <meta charset="UTF-8">
  <link rel="stylesheet" href="style.css">
</head>

<body>

  <img class="train" src="https://js.cx/clipart/train.gif" onclick="this.style.left='450px'">

</body>

</html>
```

CSS `transition` dựa trên đường cong đó:

```
.train {
  left: 0;
  transition: left 5s cubic-bezier(0, 0, 1, 1);
  /* click on a train sets left to 450px, thus triggering the animation */
}
```

…Và chúng ta có thể cho tàu chạy chậm dần như thế nào?

Chúng ta có thể dùng một đường cong Bézier khác: `cubic-bezier(0.0, 0.5, 0.5 ,1.0)`.

Đồ thị:

![](/article/css-animations/train-curve.svg)

Như chúng ta có thể thấy, quá trình bắt đầu nhanh: đường cong vọt lên cao, rồi chậm dần dần.

Dưới đây là timing function trong thực tế (nhấp vào tàu):

Result

style.css

index.html

```
.train {
  position: relative;
  cursor: pointer;
  width: 177px;
  height: 160px;
  left: 0px;
  transition: left 5s cubic-bezier(0.0, 0.5, 0.5, 1.0);
}
```

```
<!doctype html>
<html>

<head>
  <meta charset="UTF-8">
  <link rel="stylesheet" href="style.css">
</head>

<body>

  <img class="train" src="https://js.cx/clipart/train.gif" onclick="this.style.left='450px'">

</body>

</html>
```

CSS:

```
.train {
  left: 0;
  transition: left 5s cubic-bezier(0, .5, .5, 1);
  /* click on a train sets left to 450px, thus triggering the animation */
}
```

Có một vài đường cong có sẵn: `linear`, `ease`, `ease-in`, `ease-out` và `ease-in-out`. Đây như các "khẩu vị" được pha sẵn, dùng ngay không cần tự tạo đường cong.

`linear` là viết tắt của `cubic-bezier(0, 0, 1, 1)` – một đường thẳng, mà chúng ta đã mô tả ở trên.

Các tên khác là viết tắt của các `cubic-bezier` sau:

| `ease`\* | `ease-in` | `ease-out` | `ease-in-out` |
| --- | --- | --- | --- |
| `(0.25, 0.1, 0.25, 1.0)` | `(0.42, 0, 1.0, 1.0)` | `(0, 0, 0.58, 1.0)` | `(0.42, 0, 0.58, 1.0)` |
|  |  |  |  |

> **Cách đọc bảng này:** mỗi cột là tên viết tắt của một timing function, hàng dưới là giá trị `cubic-bezier(...)` tương đương của nó.

`*` – mặc định, nếu không có timing function, `ease` được sử dụng.

Vì vậy chúng ta có thể dùng `ease-out` cho tàu chạy chậm dần:

```
.train {
  left: 0;
  transition: left 5s ease-out;
  /* same as transition: left 5s cubic-bezier(0, .5, .5, 1); */
}
```

Nhưng nó trông hơi khác.

**Một đường cong Bézier có thể làm animation vượt quá phạm vi của nó.**

Đây là "mẹ hay ho ít ai biết". Các control points trên đường cong có thể có bất kỳ tọa độ `y` nào: thậm chí là âm hoặc rất lớn. Khi đó đường cong Bézier cũng sẽ vươn rất thấp hoặc cao, khiến animation đi vượt ra ngoài phạm vi bình thường của nó. Tưởng tượng như bạn co người chuẩn bị bật nhảy: trùng xuống thấp hơn mức bình thường, rồi vọt lên cao hơn cả đầu.

Trong ví dụ bên dưới mã animation là:

```
.train {
  left: 100px;
  transition: left 5s cubic-bezier(.5, -1, .5, 2);
  /* click on a train sets left to 450px */
}
```

Thuộc tính `left` nên animate từ `100px` đến `400px`.

Nhưng nếu bạn nhấp vào tàu, bạn sẽ thấy rằng:

- Trước tiên, tàu đi *lùi*: `left` trở nên nhỏ hơn `100px`.
- Sau đó nó tiến về trước, xa hơn một chút so với `400px`.
- Rồi lại lùi về – đến `400px`.

Result

style.css

index.html

```
.train {
  position: relative;
  cursor: pointer;
  width: 177px;
  height: 160px;
  left: 100px;
  transition: left 5s cubic-bezier(.5, -1, .5, 2);
}
```

```
<!doctype html>
<html>

<head>
  <meta charset="UTF-8">
  <link rel="stylesheet" href="style.css">
</head>

<body>

  <img class="train" src="https://js.cx/clipart/train.gif" onclick="this.style.left='400px'">

</body>

</html>
```

Tại sao điều đó xảy ra thì khá rõ ràng nếu chúng ta nhìn vào đồ thị của đường cong Bézier cho trước:

![](/article/css-animations/bezier-train-over.svg)

Chúng ta đã di chuyển tọa độ `y` của điểm thứ 2 xuống dưới 0, và với điểm thứ 3 chúng ta đặt nó vượt quá `1`. Vì vậy đường cong đi ra ngoài "góc phần tư" thông thường. Giá trị `y` nằm ngoài "phạm vi chuẩn" `0..1`.

Như chúng ta biết, `y` đo "mức hoàn thành của quá trình animation". Giá trị `y = 0` tương ứng với giá trị khởi đầu của thuộc tính và `y = 1` – giá trị kết thúc. Vì vậy các giá trị `y<0` đẩy thuộc tính vượt quá giá trị `left` khởi đầu và `y>1` – vượt quá `left` cuối cùng.

Đó chắc chắn là một biến thể "mềm". Nếu chúng ta đặt các giá trị `y` như `-99` và `99` thì tàu sẽ nhảy ra ngoài phạm vi nhiều hơn.

Nhưng làm thế nào để tạo một đường cong Bézier cho một nhiệm vụ cụ thể? Có rất nhiều công cụ — như có sẵn những khuôn làm bánh, khỏi cần nhào bột thủ công:

- Ví dụ, chúng ta có thể làm điều đó trên trang <https://cubic-bezier.com>.
- Công cụ phát triển của trình duyệt cũng có hỗ trợ đặc biệt cho các đường cong Bézier trong CSS:
  1. Mở công cụ phát triển với `F12` (Mac: `Cmd+Opt+I`).
  2. Chọn tab `Elements`, rồi chú ý vào panel con `Styles` ở phía bên phải.
  3. Các thuộc tính CSS có từ `cubic-bezier` sẽ có một icon trước từ đó.
  4. Nhấp vào icon này để chỉnh sửa đường cong.

> **Tóm gọn 1 câu:** Đường cong Bézier mô tả tốc độ animation bằng 4 control points, và cho phép animation "vượt rào" ra ngoài phạm vi nếu tọa độ `y` nằm ngoài 0..1.

### [Steps](#steps)

Timing function `steps(number of steps[, start/end])` cho phép chia một transition thành nhiều bước — giống như đi cầu thang bộ thay vì đi thang cuộn: mỗi bậc một nhảy, không có giai đoạn "nửa vời".

Hãy xem điều đó trong một ví dụ với các chữ số.

Đây là một danh sách các chữ số, không có animation, chỉ như một nguồn:

Result

style.css

index.html

```
#digit {
  border: 1px solid red;
  width: 1.2em;
}

#stripe {
  display: inline-block;
  font: 32px monospace;
}
```

```
<!DOCTYPE html>
<html>

<head>
  <meta charset="utf-8">
  <link rel="stylesheet" href="style.css">
</head>

<body>

  <div id="digit"><div id="stripe">0123456789</div></div>

</body>
</html>
```

Trong HTML, dải chữ số được bao trong một `<div id="digits">` có chiều dài cố định:

```
<div id="digit">
  <div id="stripe">0123456789</div>
</div>
```

Div `#digit` có bề rộng cố định và viền, vì vậy nó trông như một ô cửa sổ màu đỏ.

Chúng ta sẽ tạo một đồng hồ: các chữ số sẽ xuất hiện lần lượt, theo cách rời rạc.

Để đạt được điều đó, chúng ta sẽ ẩn `#stripe` ngoài `#digit` bằng cách sử dụng `overflow: hidden`, rồi dịch chuyển `#stripe` sang trái từng bước một. Tưởng tượng một dải tem dài trượt ngang qua khe hở của hộp thư: mỗi lần trượt một khoảng là lộ ra một con số.

Sẽ có 9 bước, một bước dịch chuyển cho mỗi chữ số:

```
#stripe.animate  {
  transform: translate(-90%);
  transition: transform 9s steps(9, start);
}
```

Tham số đầu tiên của `steps(9, start)` là số bước. Transform sẽ được chia thành 9 phần (mỗi phần 10%). Khoảng thời gian cũng tự động được chia thành 9 phần, vì vậy `transition: 9s` cho chúng ta 9 giây cho toàn bộ animation – 1 giây cho mỗi chữ số.

Tham số thứ hai là một trong hai từ: `start` hoặc `end`.

`start` nghĩa là ở đầu animation, chúng ta cần thực hiện bước đầu tiên ngay lập tức — không chờ đợi gì cả.

Trong thực tế:

Result

style.css

index.html

```
#digit {
  width: .5em;
  overflow: hidden;
  font: 32px monospace;
  cursor: pointer;
}

#stripe {
  display: inline-block
}

#stripe.animate {
  transform: translate(-90%);
  transition-property: transform;
  transition-duration: 9s;
  transition-timing-function: steps(9, start);
}
```

```
<!DOCTYPE html>
<html>

<head>
  <meta charset="utf-8">
  <link rel="stylesheet" href="style.css">
</head>

<body>

  Click below to animate:

  <div id="digit"><div id="stripe">0123456789</div></div>

  <script>
    digit.onclick = function() {
      stripe.classList.add('animate');
    }
  </script>

</body>

</html>
```

Một nhấp vào chữ số sẽ thay đổi nó thành `1` (bước đầu tiên) ngay lập tức, và sau đó thay đổi vào đầu giây tiếp theo.

Quá trình diễn ra như sau:

- `0s` – `-10%` (thay đổi đầu tiên vào đầu giây thứ 1, ngay lập tức)
- `1s` – `-20%`
- …
- `8s` – `-90%`
- (giây cuối cùng hiển thị giá trị cuối cùng).

Ở đây, thay đổi đầu tiên diễn ra ngay lập tức vì `start` trong `steps`.

Giá trị thay thế `end` sẽ nghĩa là thay đổi nên được áp dụng không phải ở đầu, mà ở cuối mỗi giây — như trả tiền sau khi ăn xong, chứ không trả trước.

Vậy quá trình với `steps(9, end)` sẽ diễn ra như sau:

- `0s` – `0` (trong giây đầu tiên không có gì thay đổi)
- `1s` – `-10%` (thay đổi đầu tiên ở cuối giây thứ 1)
- `2s` – `-20%`
- …
- `9s` – `-90%`

Dưới đây là `steps(9, end)` trong thực tế (chú ý khoảng dừng trước khi chữ số đầu tiên thay đổi):

Result

style.css

index.html

```
#digit {
  width: .5em;
  overflow: hidden;
  font: 32px monospace;
  cursor: pointer;
}

#stripe {
  display: inline-block
}

#stripe.animate {
  transform: translate(-90%);
  transition-property: transform;
  transition-duration: 9s;
  transition-timing-function: steps(9, end);
}
```

```
<!DOCTYPE html>
<html>

<head>
  <meta charset="utf-8">
  <link rel="stylesheet" href="style.css">
</head>

<body>

  Click below to animate:

  <div id="digit"><div id="stripe">0123456789</div></div>

  <script>
    digit.onclick = function() {
      stripe.classList.add('animate');
    }
  </script>

</body>

</html>
```

Cũng có một vài viết tắt có sẵn cho `steps(...)`:

- `step-start` – giống hệt `steps(1, start)`. Nghĩa là, animation bắt đầu ngay lập tức và thực hiện 1 bước. Vì vậy nó bắt đầu và kết thúc ngay lập tức, như thể không có animation.
- `step-end` – giống `steps(1, end)`: thực hiện animation trong một bước duy nhất ở cuối `transition-duration`.

Các giá trị này ít được dùng, vì chúng không đại diện cho một animation thực sự, mà là một thay đổi một bước. Chúng ta đề cập ở đây cho đầy đủ.

> **Tóm gọn 1 câu:** `steps` chia transition thành nhiều bước rời rạc như đi cầu thang, với `start` nhảy ngay lập tức còn `end` chờ hết mỗi khoảng mới nhảy.

## [Sự kiện: “transitionend”](#event-transitionend)

Phần này nói về cách biết animation đã chạy xong — thông qua sự kiện `transitionend`. Khi CSS animation kết thúc, sự kiện `transitionend` kích hoạt.

Nó được dùng rộng rãi để thực hiện một hành động sau khi animation hoàn tất. Chúng ta cũng có thể nối các animation lại với nhau — giống như tiếp sức: người này chạy xong, người kia bắt ngay lượt của mình.

Ví dụ, con thuyền trong ví dụ bên dưới bắt đầu chạy đi và về khi được nhấp, mỗi lần xa hơn về phía bên phải:

Animation được khởi tạo bằng hàm `go` chạy lại mỗi khi transition hoàn tất, và đảo ngược hướng:

```
boat.onclick = function() {
  //...
  let times = 1;

  function go() {
    if (times % 2) {
      // sail to the right
      boat.classList.remove('back');
      boat.style.marginLeft = 100 * times + 200 + 'px';
    } else {
      // sail to the left
      boat.classList.add('back');
      boat.style.marginLeft = 100 * times - 200 + 'px';
    }

  }

  go();

  boat.addEventListener('transitionend', function() {
    times++;
    go();
  });
};
```

Đối tượng sự kiện cho `transitionend` có một vài thuộc tính cụ thể:

`event.propertyName`
:   Thuộc tính đã hoàn thành animation. Hữu ích nếu chúng ta animate nhiều thuộc tính cùng lúc — giúp biết chính xác "món nào vừa xong".

`event.elapsedTime`
:   Thời gian (tính bằng giây) mà animation đã mất, không tính `transition-delay`.

> **Tóm gọn 1 câu:** Sự kiện `transitionend` báo hiệu animation đã xong, giúp chạy hành động tiếp theo hoặc nối tiếp các animation.

## [Keyframes](#keyframes)

Mục này giới thiệu `@keyframes` — công cụ ghép nhiều animation đơn giản thành một màn trình diễn dài hơn. Chúng ta có thể kết hợp nhiều animation đơn giản lại bằng quy tắc CSS `@keyframes`.

Hãy tưởng tượng kịch bản phim: `@keyframes` ghi rõ từng cảnh (phút thứ mấy, nhân vật ở đâu), còn thuộc tính `animation` là đạo diễn bấm máy dựng phim đó lên element.

Cụ thể, nó chỉ định "tên" của animation và các quy tắc – animate cái gì, khi nào và ở đâu. Sau đó dùng thuộc tính `animation`, chúng ta có thể gắn animation vào element và chỉ định các tham số bổ sung cho nó.

Đây là một ví dụ kèm giải thích:

```
<div class="progress"></div>

<style>
  @keyframes go-left-right {        /* give it a name: "go-left-right" */
    from { left: 0px; }             /* animate from left: 0px */
    to { left: calc(100% - 50px); } /* animate to left: 100%-50px */
  }

  .progress {
    animation: go-left-right 3s infinite alternate;
    /* apply the animation "go-left-right" to the element
       duration 3 seconds
       number of times: infinite
       alternate direction every time
     */

    position: relative;
    border: 2px solid green;
    width: 50px;
    height: 20px;
    background: lime;
  }
</style>
```

Có rất nhiều bài viết về `@keyframes` và một [đặc tả chi tiết](https://drafts.csswg.org/css-animations/).

Có thể bạn không cần `@keyframes` thường xuyên, trừ khi mọi thứ trên trang web của bạn đều chuyển động liên tục.

> **Tóm gọn 1 câu:** `@keyframes` viết kịch bản animation nhiều bước, và thuộc tính `animation` gắn kịch bản đó vào element.

## [Hiệu năng](#performance)

Phần này trả lời câu hỏi quan trọng: animation nào chạy mượt, animation nào bị giật. Muốn trang web "butter" trên cả điện thoại yếu thì đừng bỏ qua.

Hầu hết các thuộc tính CSS có thể animate, vì hầu hết chúng là giá trị số. Ví dụ, `width`, `color`, `font-size` đều là số. Khi animate chúng, trình duyệt dần dần thay đổi những con số này theo từng khung hình, tạo ra hiệu ứng mượt mà.

Tuy nhiên, không phải animation nào cũng trông mượt như bạn muốn, vì các thuộc tính CSS khác nhau có chi phí thay đổi khác nhau.

Chi tiết kỹ thuật hơn, khi có thay đổi style, trình duyệt đi qua 3 bước để render ngoại hình mới. Hãy hình dung như in một tờ báo:

1. **Layout**: tính lại hình học và vị trí của mỗi element — như dàn trang, quyết định mỗi bài viết đặt ở đâu, rồi
2. **Paint**: tính lại cách mọi thứ nên trông như thế nào tại các vị trí của chúng, bao gồm cả nền, màu sắc — như đổ mực lên trang giấy,
3. **Composite**: render kết quả cuối cùng thành pixel trên màn hình, áp dụng CSS transform nếu có — như đóng sổ và đưa báo đến tay người đọc.

Trong một CSS animation, quá trình này lặp lại mỗi khung hình. Tuy nhiên, các thuộc tính CSS không bao giờ ảnh hưởng đến hình học hoặc vị trí, chẳng hạn như `color`, có thể bỏ qua bước Layout. Nếu `color` thay đổi, trình duyệt không tính bất kỳ hình học mới nào, nó chuyển sang Paint → Composite. Và có một vài thuộc tính chuyển thẳng đến Composite. Bạn có thể tìm thấy danh sách dài hơn các thuộc tính CSS và các giai đoạn chúng kích hoạt tại <https://csstriggers.com>.

Các phép tính có thể mất thời gian, đặc biệt trên các trang có nhiều element và layout phức tạp. Và các độ trễ thực sự có thể thấy được trên hầu hết các thiết bị, dẫn đến các animation "giật", kém mượt mà.

Animation của các thuộc tính bỏ qua bước Layout thì nhanh hơn. Tốt hơn nữa nếu bước Paint cũng được bỏ qua.

Thuộc tính `transform` là một lựa chọn tuyệt vời, vì:

- CSS transform ảnh hưởng đến toàn bộ box của element đích (xoay, lật, co giãn, dịch chuyển nó).
- CSS transform không bao giờ ảnh hưởng đến các element lân cận.

…Vì vậy trình duyệt áp dụng `transform` "trên" các tính toán Layout và Paint hiện có, ở giai đoạn Composite. Cứ nghĩ như dán một tấm sticker lên ảnh đã in sẵn: không cần in lại toàn bộ, chỉ gắn thêm lớp trên cùng.

Nói cách khác, trình duyệt tính Layout (kích thước, vị trí), vẽ chúng với màu sắc, nền, v.v. ở giai đoạn Paint, rồi áp dụng `transform` lên các box element cần thiết.

Các thay đổi (animation) của thuộc tính `transform` không bao giờ kích hoạt các bước Layout và Paint. Hơn thế nữa, trình duyệt tận dụng bộ tăng tốc đồ họa (một chip đặc biệt trên CPU hoặc card đồ họa) cho CSS transform, giúp chúng rất hiệu quả.

May mắn thay, thuộc tính `transform` rất mạnh mẽ. Bằng cách dùng `transform` trên một element, bạn có thể xoay và lật nó, co giãn và thu nhỏ nó, di chuyển nó khắp nơi, và [nhiều hơn nữa](https://developer.mozilla.org/docs/Web/CSS/transform#syntax). Vì vậy thay vì các thuộc tính `left/margin-left` chúng ta có thể dùng `transform: translateX(…)`, dùng `transform: scale` để tăng kích thước element, v.v.

Thuộc tính `opacity` cũng không bao giờ kích hoạt Layout (cũng bỏ qua Paint trong Mozilla Gecko). Chúng ta có thể dùng nó cho hiệu ứng show/hide hoặc fade-in/fade-out.

Kết hợp `transform` với `opacity` thường có thể đáp ứng hầu hết nhu cầu của chúng ta, cung cấp các animation mượt mà, đẹp mắt.

Ví dụ, ở đây nhấp vào element `#boat` sẽ thêm class với `transform: translateX(300px)` và `opacity: 0`, khiến nó di chuyển `300px` về bên phải và biến mất:

```
<img src="https://js.cx/clipart/boat.png" id="boat">

<style>
#boat {
  cursor: pointer;
  transition: transform 2s ease-in-out, opacity 2s ease-in-out;
}

.move {
  transform: translateX(300px);
  opacity: 0;
}
</style>
<script>
  boat.onclick = () => boat.classList.add('move');
</script>
```

Dưới đây là một ví dụ phức tạp hơn, với `@keyframes`:

```
<h2 onclick="this.classList.toggle('animated')">click me to start / stop</h2>
<style>
  .animated {
    animation: hello-goodbye 1.8s infinite;
    width: fit-content;
  }
  @keyframes hello-goodbye {
    0% {
      transform: translateY(-60px) rotateX(0.7turn);
      opacity: 0;
    }
    50% {
      transform: none;
      opacity: 1;
    }
    100% {
      transform: translateX(230px) rotateZ(90deg) scale(0.5);
      opacity: 0;
    }
  }
</style>
```

> **Tóm gọn 1 câu:** Ưu tiên animate `transform` và `opacity` để bỏ qua các bước tính toán nặng, nhờ đó animation mượt mà ngay cả trên thiết bị yếu.

## [Tóm tắt](#summary)

Chương này có thể gói lại trong vài ý ngắn. CSS animation cho phép thay đổi (trơn hoặc theo từng bước) một hoặc nhiều thuộc tính CSS một cách động.

Chúng rất tốt cho hầu hết các nhiệm vụ animation. Chúng ta cũng có thể dùng JavaScript cho animation, chương tiếp theo dành cho điều đó.

Hạn chế của CSS animation so với JavaScript animation:

Ưu điểm

- Những thứ đơn giản được thực hiện một cách đơn giản.
- Nhanh và nhẹ cho CPU.

Nhược điểm

- JavaScript animation linh hoạt hơn. Chúng có thể thực hiện bất kỳ logic animation nào, như hiệu ứng "nổ" của một element.
- Không chỉ thay đổi thuộc tính. Chúng ta có thể tạo các element mới trong JavaScript như một phần của animation.

Trong các ví dụ đầu chương này, chúng ta animate `font-size`, `left`, `width`, `height`, v.v. Trong các dự án thực tế, chúng ta nên dùng `transform: scale()` và `transform: translate()` để có hiệu năng tốt hơn.

Hầu hết các animation có thể được thực hiện bằng CSS như đã mô tả trong chương này. Và sự kiện `transitionend` cho phép JavaScript được chạy sau animation, vì vậy nó tích hợp tốt với mã.

Nhưng ở chương tiếp theo chúng ta sẽ thực hiện một số JavaScript animation để xử lý các trường hợp phức tạp hơn.

> **Tóm gọn 1 câu:** CSS animation gọn nhẹ, đủ dùng cho đa số trường hợp, nhưng muốn linh hoạt hơn thì đến lượt JavaScript animation ở chương sau.

---

---

## Bài tập

## [Bài tập](#tasks)

### [Animate máy bay (CSS)](#animate-a-plane-css)

importance: 5

Bài tập đầu tiên: hiển thị animation như trong hình bên dưới (nhấp vào máy bay):

- Hình ảnh phóng to khi nhấp từ `40x24px` đến `400x240px` (lớn gấp 10 lần).
- Animation mất 3 giây.
- Khi kết thúc in ra: "Done!".
- Trong quá trình animation, có thể có thêm các lần nhấp vào máy bay. Chúng không nên "làm hỏng" gì.

[Mở sandbox cho bài tập.](https://plnkr.co/edit/KHFIZQde023GpAh4?p=preview)

solution

CSS animate cả `width` và `height`:

```
/* original class */

#flyjet {
  transition: all 3s;
}

/* JS adds .growing */
#flyjet.growing {
  width: 400px;
  height: 240px;
}
```

Vui lòng lưu ý rằng `transitionend` kích hoạt hai lần – một lần cho mỗi thuộc tính. Vì vậy nếu chúng ta không thực hiện thêm kiểm tra, thông điệp sẽ hiển thị 2 lần.

[Mở lời giải trong sandbox.](https://plnkr.co/edit/dJPTPqcl2XV55DPu?p=preview)

Vui lòng lưu ý rằng `transitionend` kích hoạt hai lần – một lần cho mỗi thuộc tính. Nó giống như hai người cùng báo cáo hoàn thành. Vì vậy nếu chúng ta không thực hiện thêm kiểm tra, thông điệp sẽ hiển thị 2 lần.

> **Tóm gọn 1 câu:** Dùng `transition: all 3s` để phóng to ảnh, nhưng nhớ `transitionend` bắn ra 2 lần nên phải lọc bớt.

### [Animate máy bay bay (CSS)](#animate-the-flying-plane-css)

importance: 5

Bài này là bản "nâng cấp" của bài trước. Sửa đổi lời giải của bài tập trước [Animate máy bay (CSS)](/task/animate-logo-css) để máy bay phóng to vượt quá kích thước gốc 400x240px (nhảy ra ngoài), rồi quay về kích thước đó.

Nó nên trông như sau (nhấp vào máy bay):

Lấy lời giải của bài tập trước làm nguồn.

solution

Chúng ta cần chọn đúng đường cong Bézier cho animation đó. Nhớ mẹo "vượt rào" ở trên: đường cong nên có `y>1` ở đâu đó để máy bay "nhảy ra ngoài".

Ví dụ, chúng ta có thể đặt cả hai control points với `y>1`, như: `cubic-bezier(0.25, 1.5, 0.75, 1.5)`.

Đồ thị:

![](/task/animate-logo-bezier-css/bezier-up.svg)

[Mở lời giải trong sandbox.](https://plnkr.co/edit/Bg8o7SFJIh2bcZNs?p=preview)

> **Tóm gọn 1 câu:** Chọn đường cong Bézier có tọa độ `y>1` để máy bay phóng quá cỡ rồi hẫng về đúng kích thước.

### [Vòng tròn animate](#animated-circle)

importance: 5

Bài tập này luyện cách "vẽ" một vòng tròn lớn dần. Tạo một hàm `showCircle(cx, cy, radius)` hiển thị một vòng tròn lớn dần có animation.

- `cx,cy` là tọa độ của tâm vòng tròn so với cửa sổ,
- `radius` là bán kính của vòng tròn.

Nhấp vào nút bên dưới để xem nó nên trông như thế nào:

Tài liệu nguồn có một ví dụ vòng tròn với các style đúng, vì vậy nhiệm vụ chính xác là thực hiện animation đúng.

[Mở sandbox cho bài tập.](https://plnkr.co/edit/OzkTI5FREB9INJ34?p=preview)

solution

[Mở lời giải trong sandbox.](https://plnkr.co/edit/GdNDBSIAExU66SrG?p=preview)

> **Tóm gọn 1 câu:** Viết hàm `showCircle(cx, cy, radius)` với CSS transition giúp vòng tròn lớn dần mượt mà.

### [Vòng tròn animate với callback](#animated-circle-with-callback)

Trong bài tập [Vòng tròn animate](/task/animate-circle) một vòng tròn lớn dần có animation được hiển thị.

Giờ giả sử chúng ta cần không chỉ một vòng tròn, mà còn hiển thị một thông điệp bên trong nó. Thông điệp nên xuất hiện *sau* khi animation hoàn tất (vòng tròn đã lớn hoàn tất), nếu không nó sẽ trông xấu. Giống như kiêng khem bày mâm cỗ: phải chờ mâm bày xong rồi mới đặt thiệp lên.

Trong lời giải của bài tập, hàm `showCircle(cx, cy, radius)` vẽ vòng tròn, nhưng không cho cách nào để theo dõi khi nó sẵn sàng.

Thêm đối số callback: `showCircle(cx, cy, radius, callback)` để được gọi khi animation hoàn tất. `callback` nên nhận vòng tròn `<div>` làm đối số. Callback giống như để lại số điện thoại: "xong việc thì gọi cho tôi".

Đây là ví dụ:

```
showCircle(150, 150, 100, div => {
  div.classList.add('message-ball');
  div.append("Hello, world!");
});
```

Demo:

Lấy lời giải của bài tập [Vòng tròn animate](/task/animate-circle) làm nền tảng.

solution

[Mở lời giải trong sandbox.](https://plnkr.co/edit/sJbTVivu38I4jIY2?p=preview)

> **Tóm gọn 1 câu:** Thêm tham số callback vào `showCircle` để chạy hành động tiếp theo ngay khi vòng tròn lớn xong.
