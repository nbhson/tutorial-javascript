# Animation JavaScript

> Source: [https://javascript.info/js-animation](https://javascript.info/js-animation)

<!-- fetched: 2026-09-14 -->

Animation bằng JavaScript làm được những việc mà CSS chịu thua.

Ví dụ: di chuyển theo một đường phức tạp với tốc độ không theo đường cong Bézier, hoặc vẽ animation trên canvas.

## [Sử dụng setInterval](#using-setinterval)

Animation nói cho cùng chỉ là một loạt khung hình chạy liên tiếp. Mỗi khung hình thay đổi một chút thuộc tính HTML/CSS.

Hiểu nôm na: giống lật quyển sổ tay vẽ phác. Mỗi trang hơi khác trang trước. Lật nhanh lên là hình có vẻ đang chạy.

Ví dụ, đổi `style.left` từ `0px` thành `100px` thì element sẽ nhích sang phải. Muốn chạy mượt, ta tăng giá trị bằng `setInterval`: mỗi lần thêm `2px`, nghỉ một chút, lặp khoảng 50 lần mỗi giây. Đây cũng là nguyên lý của điện ảnh: 24 khung hình mỗi giây là mắt người thấy đã mượt rồi.

Mã giả — tức code "chỉ để đọc hiểu", chưa chạy thật — trông như thế này:

```
let timer = setInterval(function() {
  if (animation complete) clearInterval(timer);
  else increase style.left by 2px
}, 20); // change by 2px every 20ms, about 50 frames per second
```

Giờ xem một ví dụ hoàn chỉnh hơn:

```
let start = Date.now(); // remember start time

let timer = setInterval(function() {
  // how much time passed from the start?
  let timePassed = Date.now() - start;

  if (timePassed >= 2000) {
    clearInterval(timer); // finish the animation after 2 seconds
    return;
  }

  // draw the animation at the moment timePassed
  draw(timePassed);

}, 20);

// as timePassed goes from 0 to 2000
// left gets values from 0px to 400px
function draw(timePassed) {
  train.style.left = timePassed / 5 + 'px';
}
```

Nhấp vào để xem demo:

Result

index.html

```
<!DOCTYPE HTML>
<html>

<head>
  <style>
    #train {
      position: relative;
      cursor: pointer;
    }
  </style>
</head>

<body>

  <img id="train" src="https://js.cx/clipart/train.gif">

  <script>
    train.onclick = function() {
      let start = Date.now();

      let timer = setInterval(function() {
        let timePassed = Date.now() - start;

        train.style.left = timePassed / 5 + 'px';

        if (timePassed > 2000) clearInterval(timer);

      }, 20);
    }
  </script>

</body>

</html>
```

> **Tóm gọn 1 câu:** Animation là thay đổi style từng chút một rồi lặp liên tục bằng `setInterval`; chạy đủ nhanh thì mắt người thấy là mượt.

## [Sử dụng requestAnimationFrame](#using-requestanimationframe)

Mục này nói về `requestAnimationFrame` — công cụ chuẩn để chạy animation mượt hơn và đỡ tốn tài nguyên hơn `setInterval`.

Hãy tưởng tượng trang web có nhiều animation chạy cùng lúc.

Nếu mỗi cái tự lo bằng `setInterval(..., 20)`, trình duyệt sẽ phải vẽ lại dồn dập hơn cả "20ms một lần".

Sao lại thế? Vì mỗi cái bắt đầu ở thời điểm khác nhau. "Mỗi 20ms" của cái này lệch với cái kia. Trong 20ms, trình duyệt phải vẽ lại nhiều lần rời rạc.

Nói cách khác, gộp chung một lịch thì nhẹ hơn:

```
setInterval(function() {
  animate1();
  animate2();
  animate3();
}, 20)
```

…Vẫn nhẹ hơn là ba lịch chạy rời nhau:

```
setInterval(animate1, 20); // independent animations
setInterval(animate2, 20); // in different places of the script
setInterval(animate3, 20);
```

Vậy nên ta nên gom các lần vẽ lại rời rạc lại thành một. Trình duyệt đỡ vất vả, CPU đỡ nóng, animation nhìn cũng mượt hơn.

Còn một chuyện nữa cần nhớ. Có lúc CPU đang bận, hoặc tab trình duyệt đang bị ẩn. Lúc đó vẽ liên tục mỗi `20ms` là lãng phí. Chúng ta cần cách để trình duyệt tự quyết định lúc nào nên vẽ.

Cách đó nằm trong đặc tả [Animation timing](https://www.w3.org/TR/animation-timing/), vốn cung cấp hàm `requestAnimationFrame`. Nó lo hết các chuyện trên, còn cả những việc khác nữa.

Cú pháp:

```
let requestId = requestAnimationFrame(callback)
```

Dòng này nghĩa là: "Trình duyệt ơi, sắp vẽ thì gọi giúp mình hàm `callback`." Tức là callback được xếp chạy vào đúng lúc trình duyệt chuẩn bị vẽ animation.

Mọi thay đổi element trong `callback` sẽ được gộp chung với các callback `requestAnimationFrame` khác và với CSS animation. Kết quả: chỉ tính toán hình học và vẽ lại một lần, thay vì nhiều lần.

Hàm trả về một `requestId`. Muốn hủy lần chạy đã xếp lịch, dùng nó:

```
// cancel the scheduled execution of callback
cancelAnimationFrame(requestId);
```

Khi chạy, `callback` nhận một đối số: số mili-giây trôi qua kể từ lúc trang bắt đầu tải. Con số này cũng lấy được bằng cách gọi [performance.now()](https://developer.mozilla.org/en-US/docs/Web/API/Performance/now).

Thường `callback` chạy rất nhanh. Chỉ khi CPU quá tải, pin laptop sắp cạn, hoặc vì lý do khác, nó mới bị trì hoãn.

Đoạn mã dưới đây in ra khoảng cách giữa 10 lần chạy đầu của `requestAnimationFrame`. Thường rơi vào khoảng 10-20ms:

```
<script>
  let prev = performance.now();
  let times = 0;

  requestAnimationFrame(function measure(time) {
    document.body.insertAdjacentHTML("beforeEnd", Math.floor(time - prev) + " ");
    prev = time;

    if (times++ < 10) requestAnimationFrame(measure);
  })
</script>
```

> **Tóm gọn 1 câu:** `requestAnimationFrame` xếp callback chạy đúng lúc trình duyệt chuẩn bị vẽ, gom các lần vẽ lại làm một — nên mượt hơn, đỡ CPU hơn.

## [Animation có cấu trúc](#structured-animation)

Giờ ta gói `requestAnimationFrame` lại thành một hàm animation dùng được cho mọi trường hợp:

```
function animate({timing, draw, duration}) {

  let start = performance.now();

  requestAnimationFrame(function animate(time) {
    // timeFraction goes from 0 to 1
    let timeFraction = (time - start) / duration;
    if (timeFraction > 1) timeFraction = 1;

    // calculate the current animation state
    let progress = timing(timeFraction)

    draw(progress); // draw it

    if (timeFraction < 1) {
      requestAnimationFrame(animate);
    }

  });
}
```

Hàm `animate` nhận 3 tham số, mỗi tham số lo một việc — như một ban tổ chức có ba nhân sự:

`duration`
:   Animation kéo dài bao lâu. Ví dụ: `1000` (tức 1 giây).

`timing(timeFraction)`
:   Timing function — "nghệ sĩ điều tốc" của animation, giống thuộc tính CSS `transition-timing-function`. Nó nhận phần thời gian đã trôi qua (`0` lúc đầu, `1` lúc cuối) và trả về mức hoàn thành của animation (giống tọa độ `y` trên đường cong Bézier). Hãy nghĩ như một vận động viên: báo "đã chạy được nửa thời gian", hàm trả lời "đã về đích được bao nhiêu phần trăm".

    Ví dụ, hàm tuyến tính nghĩa là animation chạy đều, không nhanh không chậm:

    ```
    function linear(timeFraction) {
      return timeFraction;
    }
    ```

    Đồ thị của nó:
    ![](/article/js-animation/linear.svg)

    Giống hệt CSS `transition-timing-function: linear`. Bên dưới còn nhiều biến thể thú vị hơn.

`draw(progress)`
:   Hàm "họa sĩ": nhận mức hoàn thành của animation rồi vẽ ra màn hình. `progress=0` là trạng thái bắt đầu, `progress=1` là trạng thái kết thúc.

    Đây là nơi thật sự vẽ animation ra.

    Nó có thể nhích element đi:

    ```
    function draw(progress) {
      train.style.left = progress + 'px';
    }
    ```

    …Hoặc làm bất cứ việc gì khác. Muốn animate gì cũng được, cách nào cũng được.

Hãy animate thuộc tính `width` của element từ `0` đến `100%` bằng hàm vừa viết.

Nhấp vào element để xem demo:

Result

animate.js

index.html

```
function animate({duration, draw, timing}) {

  let start = performance.now();

  requestAnimationFrame(function animate(time) {
    let timeFraction = (time - start) / duration;
    if (timeFraction > 1) timeFraction = 1;

    let progress = timing(timeFraction)

    draw(progress);

    if (timeFraction < 1) {
      requestAnimationFrame(animate);
    }

  });
}
```

```
<!DOCTYPE HTML>
<html>

<head>
  <meta charset="utf-8">
  <style>
    progress {
      width: 5%;
    }
  </style>
  <script src="animate.js"></script>
</head>

<body>

  <progress id="elem"></progress>

  <script>
    elem.onclick = function() {
      animate({
        duration: 1000,
        timing: function(timeFraction) {
          return timeFraction;
        },
        draw: function(progress) {
          elem.style.width = progress * 100 + '%';
        }
      });
    };
  </script>

</body>

</html>
```

Mã cho nó:

```
animate({
  duration: 1000,
  timing(timeFraction) {
    return timeFraction;
  },
  draw(progress) {
    elem.style.width = progress * 100 + '%';
  }
});
```

Khác với CSS animation, ở đây ta tự tạo bất kỳ timing function nào, bất kỳ hàm vẽ nào. Timing function không bị khống chế bởi đường cong Bézier. Còn `draw` thoải mái vượt ra ngoài thuộc tính: có thể tạo element mới kiểu pháo hoa, hoặc bất cứ gì.

> **Tóm gọn 1 câu:** Hàm `animate` tách animation thành 3 vai — `duration`, `timing` (điều tốc), `draw` (vẽ) — nên tái dùng được cho mọi tình huống.

## [Timing functions](#timing-functions)

Mục này sưu tầm các timing function hay dùng. Xem chúng sẽ giúp bạn chọn đúng "tốc độ" cho animation của mình.

Ở trên ta đã thấy timing function đơn giản nhất: hàm tuyến tính.

Giờ thử thêm một số hàm khác. Ta sẽ cho các element di chuyển với timing function khác nhau để soi cách chúng hoạt động.

### [Lũy thừa n](#power-of-n)

Muốn animation tăng tốc dần, ta lấy `progress` lũy thừa bậc `n`. Lũy thừa càng cao, element càng "phi" như xe máy tăng ga.

Ví dụ, đường cong parabolic (đường cong bậc hai, như quỹ đạo ném bóng):

```
function quad(timeFraction) {
  return Math.pow(timeFraction, 2)
}
```

Đồ thị:

![](/article/js-animation/quad.svg)

Xem trong thực tế (nhấp để kích hoạt):

…Hoặc đường cong bậc ba hoặc bậc `n` lớn hơn. Lũy thừa càng cao, animation tăng tốc càng dữ.

Đây là đồ thị cho `progress` với lũy thừa `5`:

![](/article/js-animation/quint.svg)

Trong thực tế:

> **Tóm gọn 1 câu:** Đưa `progress` lên lũy thừa `n` là cách đơn giản nhất để animation tăng tốc dần; `n` càng lớn, lúc cuối càng phi nhanh.

### [Cung tròn](#the-arc)

Tiếp theo là hàm "cung tròn": animation chạy nhanh ở giữa, chậm dần ở hai đầu — như xe chạy qua đỉnh cầu vậy.

Hàm:

```
function circ(timeFraction) {
  return 1 - Math.sin(Math.acos(timeFraction));
}
```

Đồ thị:

![](/article/js-animation/circ.svg)

> **Tóm gọn 1 câu:** Hàm `circ` cho chuyển động nhanh ở giữa chừng rồi chậm dần về đích, như xe leo đỉnh cầu vậy.

### [Back: bắn cung](#back-bow-shooting)

Hàm này mô phỏng "bắn cung": trước hết "kéo dây cung" lùi lại một chút, rồi "phóng" vọt về trước.

Khác các hàm trước, nó nhận thêm tham số `x` — "hệ số đàn hồi". Tham số này quyết định khoảng "kéo dây cung" lùi lại bao xa.

Mã:

```
function back(x, timeFraction) {
  return Math.pow(timeFraction, 2) * ((x + 1) * timeFraction - x)
}
```

**Đồ thị cho `x = 1.5`:**

![](/article/js-animation/back.svg)

Để animate, ta gọi hàm với một giá trị `x` cụ thể. Ví dụ với `x = 1.5`:

> **Tóm gọn 1 câu:** Hàm `back` cho element "giật lùi" như kéo cung rồi phóng tới; tham số `x` chỉnh mức giật lùi.

### [Bounce](#bounce)

Mục này giới thiệu hàm `bounce` — mô phỏng quả bóng nảy. Rất hợp cho các hiệu ứng "đáp xuống đất".

Hãy tưởng tượng ta thả một quả bóng. Nó rơi xuống, nảy vài cái rồi nằm yên.

Hàm `bounce` làm y vậy, nhưng ngược thứ tự: "nảy" xảy ra ngay từ đầu. Công thức dùng vài hệ số đặc biệt để tính từng cú nảy:

```
function bounce(timeFraction) {
  for (let a = 0, b = 1; 1; a += b, b /= 2) {
    if (timeFraction >= (7 - 4 * a) / 11) {
      return -Math.pow((11 - 6 * a - 11 * timeFraction) / 4, 2) + Math.pow(b, 2)
    }
  }
}
```

Trong thực tế:

> **Tóm gọn 1 câu:** Hàm `bounce` tái hiện các cú nảy của quả bóng ngay từ đầu animation, sẵn dùng làm timing function.

### [Animation đàn hồi](#elastic-animation)

Cuối cùng là hàm "đàn hồi" — element rung như sợi dây cao su rồi mới ổn định. Nó nhận thêm tham số `x` để chỉnh "phạm vi rung ban đầu".

```
function elastic(x, timeFraction) {
  return Math.pow(2, 10 * (timeFraction - 1)) * Math.cos(20 * Math.PI * x / 3 * timeFraction)
}
```

**Đồ thị cho `x=1.5`:**
![](/article/js-animation/elastic.svg)

Trong thực tế với `x=1.5`:

> **Tóm gọn 1 câu:** Hàm `elastic` làm element rung lắc như dây cao su trước khi đứng yên; tham số `x` chỉnh biên độ rung.

## [Đảo ngược: ease*](#reversal-ease)

Mục này chỉ cách "lật ngược" một timing function bất kỳ, để hiệu ứng xảy ra ở cuối animation thay vì đầu.

Hiện ta có sẵn một bộ timing functions. Dùng thẳng chúng thì gọi là "easeIn".

Thỉnh thoảng ta cần hiệu ứng ngược lại: xảy ra ở cuối thay vì ở đầu. Cách làm gọi là biến đổi "easeOut".

### [easeOut](#easeout)

Ở chế độ "easeOut", hàm `timing` được bọc trong một lớp vỏ gọi là `timingEaseOut`:

```
timingEaseOut(timeFraction) = 1 - timing(1 - timeFraction)
```

Hiểu đơn giản: lấy thời gian "còn lại" (1 - timeFraction) chạy qua timing function gốc, rồi lật ngược kết quả.

Nói cách khác, ta có hàm "biến hình" `makeEaseOut`: đưa cho nó một timing function thường, nó trả lại bản đã lật ngược:

```
// accepts a timing function, returns the transformed variant
function makeEaseOut(timing) {
  return function(timeFraction) {
    return 1 - timing(1 - timeFraction);
  }
}
```

Ví dụ, lấy hàm `bounce` ở trên đưa vào `makeEaseOut`:

```
let bounceEaseOut = makeEaseOut(bounce);
```

Rồi cú nảy không còn nằm ở đầu mà chuyển xuống cuối animation. Nhìn tự nhiên hơn nhiều:

Result

style.css

index.html

```
#brick {
  width: 40px;
  height: 20px;
  background: #EE6B47;
  position: relative;
  cursor: pointer;
}

#path {
  outline: 1px solid #E8C48E;
  width: 540px;
  height: 20px;
}
```

```
<!DOCTYPE HTML>
<html>

<head>
  <meta charset="utf-8">
  <link rel="stylesheet" href="style.css">
  <script src="https://js.cx/libs/animate.js"></script>
</head>

<body>

  <div id="path">
    <div id="brick"></div>
  </div>

  <script>
    function makeEaseOut(timing) {
      return function(timeFraction) {
        return 1 - timing(1 - timeFraction);
      }
    }

    function bounce(timeFraction) {
      for (let a = 0, b = 1; 1; a += b, b /= 2) {
        if (timeFraction >= (7 - 4 * a) / 11) {
          return -Math.pow((11 - 6 * a - 11 * timeFraction) / 4, 2) + Math.pow(b, 2)
        }
      }
    }

    let bounceEaseOut = makeEaseOut(bounce);

    brick.onclick = function() {
      animate({
        duration: 3000,
        timing: bounceEaseOut,
        draw: function(progress) {
          brick.style.left = progress * 500 + 'px';
        }
      });
    };
  </script>

</body>

</html>
```

Ở đây ta thấy rõ biến đổi đã thay đổi hành vi của hàm thế nào:

![](/article/js-animation/bounce-inout.svg)

Nếu có hiệu ứng animation ở đầu, như bounce – nó sẽ được hiển thị ở cuối.

Trong đồ thị ở trên, bounce thường có màu đỏ, và bounce easeOut có màu xanh dương.

- Bounce thường – object nảy ở phía dưới, rồi ở cuối nhảy vọt lên phía trên.
- Sau `easeOut` – nó trước tiên nhảy lên phía trên, rồi nảy ở đó.

> **Tóm gọn 1 câu:** `makeEaseOut` bọc timing function gốc để dời hiệu ứng từ đầu xuống cuối animation.

### [easeInOut](#easeinout)

Còn "easeInOut" là biến thể "hai đầu": hiệu ứng xuất hiện cả ở đầu lẫn cuối animation.

Với timing function cho trước, ta tính trạng thái animation như sau:

```
if (timeFraction <= 0.5) { // first half of the animation
  return timing(2 * timeFraction) / 2;
} else { // second half of the animation
  return (2 - timing(2 * (1 - timeFraction))) / 2;
}
```

Mã wrapper — tức "lớp vỏ bọc" timing function gốc:

```
function makeEaseInOut(timing) {
  return function(timeFraction) {
    if (timeFraction < .5)
      return timing(2 * timeFraction) / 2;
    else
      return (2 - timing(2 * (1 - timeFraction))) / 2;
  }
}

bounceEaseInOut = makeEaseInOut(bounce);
```

Trong thực tế, `bounceEaseInOut`:

Result

style.css

index.html

```
#brick {
  width: 40px;
  height: 20px;
  background: #EE6B47;
  position: relative;
  cursor: pointer;
}

#path {
  outline: 1px solid #E8C48E;
  width: 540px;
  height: 20px;
}
```

```
<!DOCTYPE HTML>
<html>

<head>
  <meta charset="utf-8">
  <link rel="stylesheet" href="style.css">
  <script src="https://js.cx/libs/animate.js"></script>
</head>

<body>

  <div id="path">
    <div id="brick"></div>
  </div>

  <script>
    function makeEaseInOut(timing) {
      return function(timeFraction) {
        if (timeFraction < .5)
          return timing(2 * timeFraction) / 2;
        else
          return (2 - timing(2 * (1 - timeFraction))) / 2;
      }
    }

    function bounce(timeFraction) {
      for (let a = 0, b = 1; 1; a += b, b /= 2) {
        if (timeFraction >= (7 - 4 * a) / 11) {
          return -Math.pow((11 - 6 * a - 11 * timeFraction) / 4, 2) + Math.pow(b, 2)
        }
      }
    }

    let bounceEaseInOut = makeEaseInOut(bounce);

    brick.onclick = function() {
      animate({
        duration: 3000,
        timing: bounceEaseInOut,
        draw: function(progress) {
          brick.style.left = progress * 500 + 'px';
        }
      });
    };
  </script>

</body>

</html>
```

Biến đổi "easeInOut" ghép hai đồ thị thành một: `easeIn` (bản thường) cho nửa đầu animation, và `easeOut` (bản đảo ngược) cho nửa sau.

So sánh ba đồ thị của timing function `circ` là thấy rõ nhất:

![](/article/js-animation/circ-ease.svg)

- Màu đỏ là bản thường của `circ` (`easeIn`).
- Xanh lá – `easeOut`.
- Xanh dương – `easeInOut`.

Nhìn đồ thị sẽ thấy: nửa đầu là `easeIn` thu nhỏ, nửa sau là `easeOut` thu nhỏ. Vì vậy animation mở màn và kết thúc bằng cùng một kiểu hiệu ứng.

> **Tóm gọn 1 câu:** `makeEaseInOut` ghép easeIn cho nửa đầu và easeOut cho nửa sau, nên animation có hiệu ứng ở cả hai đầu.

## ["draw" thú vị hơn](#more-interesting-draw)

Mục này cho thấy `draw` không chỉ biết di chuyển element — viết `draw` khác là có hiệu ứng khác.

Ví dụ, đây là hiệu ứng gõ chữ "nảy" có animation:

Result

style.css

index.html

```
textarea {
  display: block;
  border: 1px solid #BBB;
  color: #444;
  font-size: 110%;
}

button {
  margin-top: 10px;
}
```

```
<!DOCTYPE HTML>
<html>

<head>
  <meta charset="utf-8">
  <link rel="stylesheet" href="style.css">
  <script src="https://js.cx/libs/animate.js"></script>
</head>

<body>

  <textarea id="textExample" rows="5" cols="60">He took his vorpal sword in hand:
Long time the manxome foe he sought—
So rested he by the Tumtum tree,
And stood awhile in thought.
  </textarea>

  <button onclick="animateText(textExample)">Run the animated typing!</button>

  <script>
    function animateText(textArea) {
      let text = textArea.value;
      let to = text.length,
        from = 0;

      animate({
        duration: 5000,
        timing: bounce,
        draw: function(progress) {
          let result = (to - from) * progress + from;
          textArea.value = text.slice(0, Math.ceil(result))
        }
      });
    }

    function bounce(timeFraction) {
      for (let a = 0, b = 1; 1; a += b, b /= 2) {
        if (timeFraction >= (7 - 4 * a) / 11) {
          return -Math.pow((11 - 6 * a - 11 * timeFraction) / 4, 2) + Math.pow(b, 2)
        }
      }
    }
  </script>

</body>

</html>
```

> **Tóm gọn 1 câu:** `draw` quyết định "vẽ cái gì" — đổi một hàm `draw` là có hiệu ứng hoàn toàn mới, từ di chuyển đến gõ chữ.

## [Tóm tắt](#summary)

Có những animation mà CSS chịu không nổi, hoặc những thứ cần điều khiển sát từng chi tiết. Lúc đó JavaScript vào việc.

Công cụ chuẩn là `requestAnimationFrame`. Ta dùng nó để hẹn một callback chạy mỗi khi trình duyệt chuẩn bị vẽ lại. Thường là rất nhanh, nhưng chính xác lúc nào thì do trình duyệt quyết.

Khi tab đang nằm ở nền, trình duyệt không vẽ lại gì cả. Callback vì thế cũng không chạy: animation tự tạm dừng, không ngốn tài nguyên. Đúng là tiện.

Dưới đây là hàm hỗ trợ `animate` dùng được cho hầu hết các animation:

```
function animate({timing, draw, duration}) {

  let start = performance.now();

  requestAnimationFrame(function animate(time) {
    // timeFraction goes from 0 to 1
    let timeFraction = (time - start) / duration;
    if (timeFraction > 1) timeFraction = 1;

    // calculate the current animation state
    let progress = timing(timeFraction);

    draw(progress); // draw it

    if (timeFraction < 1) {
      requestAnimationFrame(animate);
    }

  });
}
```

Các tùy chọn — nhớ ba vai chính:

- `duration` – tổng thời gian animation, tính bằng ms.
- `timing` – hàm tính tiến độ. Nhận phần thời gian từ 0 đến 1, trả về mức hoàn thành, thường từ 0 đến 1.
- `draw` – hàm vẽ animation.

Tất nhiên ta có thể nâng cấp hàm này, thêm đủ thứ tính năng. Nhưng JavaScript animation vốn không phải dùng hằng ngày. Nó dành cho mấy việc vui và khác thường. Nên cứ cần gì thì thêm lúc đó.

JavaScript animation cho phép dùng bất kỳ timing function nào. Ta đã đi qua nhiều ví dụ và các biến đổi để làm chúng linh hoạt hơn. Khác CSS, ở đây không bị chặn bởi đường cong Bézier.

`draw` cũng vậy: animate được mọi thứ, không chỉ các thuộc tính CSS.

> **Tóm gọn 1 câu:** Animation bằng JavaScript dùng `requestAnimationFrame` cộng hàm `animate` ba vai `duration`/`timing`/`draw` — tự do hơn CSS cả về tốc độ lẫn thứ được vẽ.

---

---

## Bài tập

## [Bài tập](#tasks)

### [Animate quả bóng nảy](#animate-the-bouncing-ball)

importance: 5

Bài này tập làm quả bóng nảy. Nhấp để xem kết quả cần đạt:

[Mở sandbox cho bài tập.](https://plnkr.co/edit/nw27ZhXcuriGDSno?p=preview)

solution

Muốn bóng nảy theo chiều dọc, dùng thuộc tính CSS `top` với `position:absolute` cho quả bóng, đặt bên trong ô có `position:relative`.

Cạnh dưới của ô là `field.clientHeight`. Nhưng `top` tính từ cạnh trên của quả bóng. Nên `top` chạy từ `0` đến `field.clientHeight - ball.clientHeight` — đó là chỗ thấp nhất mà cạnh trên bóng chạm được.

Còn hiệu ứng "nảy" thì nhờ timing function `bounce` ở chế độ `easeOut`.

Mã cuối cùng cho animation:

```
let to = field.clientHeight - ball.clientHeight;

animate({
  duration: 2000,
  timing: makeEaseOut(bounce),
  draw(progress) {
    ball.style.top = to * progress + 'px'
  }
});
```

[Mở lời giải trong sandbox.](https://plnkr.co/edit/gB6N1nIPQ2kzEf9m?p=preview)

> **Tóm gọn 1 câu:** Dùng `top` kết hợp `makeEaseOut(bounce)` là có quả bóng nảy xuống và nảy lên tự nhiên.

### [Animate quả bóng nảy sang phải](#animate-the-ball-bouncing-to-the-right)

importance: 5

Giờ làm bóng nảy chéo sang phải. Đích đến trông như thế này:

Viết mã animation. Khoảng cách sang trái là `100px`.

Lấy lời giải của bài tập trước [Animate quả bóng nảy](/task/animate-ball) làm nguồn.

solution

Trong bài tập [Animate quả bóng nảy](/task/animate-ball) ta mới animate một thuộc tính. Giờ cần thêm một thuộc tính nữa: `elem.style.left`.

Chiều ngang đi theo luật khác: không "nảy", mà dịch đều dần sang phải.

Vậy ta viết thêm một `animate` riêng cho nó.

Hàm thời gian dùng `linear` cũng được, nhưng `makeEaseOut(quad)` thì nhìn mượt hơn hẳn.

Mã:

```
let height = field.clientHeight - ball.clientHeight;
let width = 100;

// animate top (bouncing)
animate({
  duration: 2000,
  timing: makeEaseOut(bounce),
  draw: function(progress) {
    ball.style.top = height * progress + 'px'
  }
});

// animate left (moving to the right)
animate({
  duration: 2000,
  timing: makeEaseOut(quad),
  draw: function(progress) {
    ball.style.left = width * progress + "px"
  }
});
```

[Mở lời giải trong sandbox.](https://plnkr.co/edit/VugcOOgDCJVnGr8p?p=preview)

> **Tóm gọn 1 câu:** Chạy hai animation song song — chiều dọc dùng `makeEaseOut(bounce)`, chiều ngang dùng `makeEaseOut(quad)` — là bóng nảy chéo đúng ý.
