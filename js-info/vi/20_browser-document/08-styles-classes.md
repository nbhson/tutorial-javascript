# Styles và classes

> Nguồn: [https://javascript.info/styles-and-classes](https://javascript.info/styles-and-classes)

<!-- fetched: 2026-09-14 -->

Trước khi vào cách JavaScript xử lý style và class, cần nhắc một quy tắc quan trọng. Nghe thì dễ, nhưng nhiều người vẫn bỏ qua.

Muốn style cho một phần tử, thường có 2 đường:

1. Tạo class trong CSS rồi gắn vào: `<div class="...">`
2. Ghi thuộc tính thẳng vào `style`: `<div style="...">`.

JavaScript sửa được cả class lẫn `style`.

Hãy luôn ưu tiên CSS class thay vì `style`. `style` chỉ dành cho lúc class "không xử lý nổi" — giống như nhà đã có phòng riêng thì đừng xếp đồ lổm ngổm ngoài hành lang.

Ví dụ, `style` hợp lệ khi ta tính tọa độ của phần tử lúc chạy rồi gán từ JavaScript, như thế này:

```
let top = /* complex calculations */;
let left = /* complex calculations */;

elem.style.left = left; // e.g '123px', calculated at run-time
elem.style.top = top; // e.g '456px'
```

Những trường hợp khác — đổi màu chữ, thêm icon nền — hãy mô tả trong CSS rồi thêm class (JavaScript làm được việc này). Vậy mới linh hoạt và dễ bảo trì.

> **Tóm gọn 1 câu:** Gắn class qua CSS là chính, `style` chỉ dùng khi giá trị phải tính lúc chạy.

## [className and classList](#classname-and-classlist)

Đổi class là một trong những việc làm thường xuyên nhất trong script, nên phần này dành riêng cho nó.

Ngày xưa JavaScript có giới hạn: từ khóa dành riêng như `"class"` không dùng được làm tên thuộc tính. Giới hạn đó giờ đã bỏ, nhưng hồi đó không thể có thuộc tính `elem.class`.

Thay vào đó, người ta tạo thuộc tính trông giống hệt: `"className"`. `elem.className` ứng với attribute `"class"`.

Ví dụ:

```
<body class="main page">
  <script>
    alert(document.body.className); // main page
  </script>
</body>
```

Gán gì vào `elem.className` thì nó thay cả chuỗi class. Đôi khi đúng ý, nhưng thường ta chỉ muốn thêm/bớt một class — như muốn mời thêm một khách mà lại đuổi mất cả bàn.

Có thuộc tính khác lo việc đó: `elem.classList`.

`elem.classList` là object đặc biệt, có sẵn method để `add/remove/toggle` từng class lẻ.

Ví dụ:

```
<body class="main page">
  <script>
    // add a class
    document.body.classList.add('article');

    alert(document.body.className); // main page article
  </script>
</body>
```

Vậy ta có thể làm việc cả với chuỗi class đầy đủ qua `className`, lẫn từng class lẻ qua `classList`. Chọn cái nào tùy nhu cầu.

Các method của `classList`:

- `elem.classList.add/remove("class")` – thêm/bớt class.
- `elem.classList.toggle("class")` – chưa có thì thêm, có rồi thì bỏ. Như công tắc đèn.
- `elem.classList.contains("class")` – kiểm tra class có tồn tại không, trả về `true/false`.

Ngoài ra, `classList` còn duyệt được (iterable), nên ta liệt kê mọi class bằng `for..of` như thế này:

```
<body class="main page">
  <script>
    for (let name of document.body.classList) {
      alert(name); // main, and then page
    }
  </script>
</body>
```

> **Tóm gọn 1 câu:** `className` thay cả chuỗi class, `classList` thêm/bớt/toggle từng class lẻ.

## [Element style](#element-style)

Phần này nói về cách đọc và ghi style trực tiếp lên phần tử — việc bạn sẽ làm mỗi khi cần chỉnh style từ JS.

Thuộc tính `elem.style` là một object, ứng với những gì ghi trong attribute `"style"`. Gán `elem.style.width="100px"` cũng như viết chuỗi `width:100px` vào attribute `style`.

Thuộc tính nhiều từ dùng camelCase:

```
background-color  => elem.style.backgroundColor
z-index           => elem.style.zIndex
border-left-width => elem.style.borderLeftWidth
```

Ví dụ:

```
document.body.style.backgroundColor = prompt('background color?', 'green');
```

Các thuộc tính có tiền tố trình duyệt như `-moz-border-radius`, `-webkit-border-radius` cũng theo đúng quy tắc đó: gạch ngang nghĩa là viết hoa.

Ví dụ:

```
button.style.MozBorderRadius = '5px';
button.style.WebkitBorderRadius = '5px';
```

> **Tóm gọn 1 câu:** `elem.style` là bản ảnh của attribute `style`; tên CSS có gạch ngang đổi thành camelCase.

## [Resetting the style property](#resetting-the-style-property)

Đôi khi ta gán một thuộc tính style, rồi sau đó muốn gỡ nó ra.

Ví dụ, để ẩn phần tử, ta gán `elem.style.display = "none"`.

Rồi sau đó muốn bỏ hẳn `style.display`, như thể chưa từng gán. Đừng dùng `delete elem.style.display`, hãy gán chuỗi rỗng: `elem.style.display = ""`.

```
 // if we run this code, the <body> will blink
document.body.style.display = "none"; // hide

setTimeout(() => document.body.style.display = "", 1000); // back to normal
```

Gán `style.display` thành chuỗi rỗng thì browser áp lại CSS class và style mặc định như bình thường, y như thể chưa có `style.display` nào cả.

Còn có method chuyên dụng: `elem.style.removeProperty('style property')`. Ta có thể xóa như thế này:

```
document.body.style.background = 'red'; //set background to red

setTimeout(() => document.body.style.removeProperty('background'), 1000); // remove background after 1 second
```

Ghi đè cả khối style bằng `style.cssText`

Bình thường ta dùng `style.*` để gán từng thuộc tính. Không gán cả khối kiểu `div.style="color: red; width: 100px"` được, vì `div.style` là object và read-only.

Muốn gán cả khối style bằng một chuỗi, dùng thuộc tính đặc biệt `style.cssText`:

```
<div id="div">Button</div>

<script>
  // we can set special style flags like "important" here
  div.style.cssText=`color: red !important;
    background-color: yellow;
    width: 100px;
    text-align: center;
  `;

  alert(div.style.cssText);
</script>
```

Thuộc tính này ít dùng, vì khi gán nó xóa sạch style cũ: không thêm vào mà thay thế cả khối. Đôi lúc xóa nhầm thứ cần thiết. Nhưng dùng an toàn cho phần tử mới, khi chắc chắn không có style cũ nào cần giữ.

Cách khác cho cùng kết quả: gán attribute — `div.setAttribute('style', 'color: red...')`.

> **Tóm gọn 1 câu:** Gán `""` hoặc gọi `removeProperty()` để gỡ style; `cssText` thay cả khối style nên phải dùng cẩn thận.

## [Mind the units](#mind-the-units)

Đừng quên thêm đơn vị CSS vào giá trị — thiếu đơn vị là lệnh bị bỏ qua im lặng, như viết thư mà quên ghi địa chỉ.

Ví dụ, đừng gán `elem.style.top` bằng `10`, mà phải là `10px`. Không thì sẽ không có tác dụng:

```
<body>
  <script>
    // doesn't work!
    document.body.style.margin = 20;
    alert(document.body.style.margin); // '' (empty string, the assignment is ignored)

    // now add the CSS unit (px) - and it works
    document.body.style.margin = '20px';
    alert(document.body.style.margin); // 20px

    alert(document.body.style.marginTop); // 20px
    alert(document.body.style.marginLeft); // 20px
  </script>
</body>
```

Chú ý: ở các dòng cuối, browser tự "mở" thuộc tính `style.margin` và suy ra `style.marginLeft` với `style.marginTop` từ nó.

> **Tóm gọn 1 câu:** Luôn kèm đơn vị (`'20px'`) khi gán giá trị vào `elem.style`, nếu không lệnh bị bỏ qua.

## [Computed styles: getComputedStyle](#computed-styles-getcomputedstyle)

Sửa style thì dễ. Nhưng làm sao *đọc* được nó?

Ví dụ, ta cần biết kích thước, margin, màu của một phần tử. Lấy từ đâu?

**Thuộc tính `style` chỉ phản ánh giá trị trong attribute `"style"`, không tính CSS cascade.**

Nên ta không đọc được gì từ CSS class qua `elem.style` — giống như chỉ đọc được tờ ghi chú dán trên cửa mà không xem được bản thiết kế cả căn nhà.

Ví dụ, ở đây `style` không thấy margin:

```
<head>
  <style> body { color: red; margin: 5px } </style>
</head>
<body>

  The red text
  <script>
    alert(document.body.style.color); // empty
    alert(document.body.style.marginTop); // empty
  </script>
</body>
```

…Nhưng nếu cần, ví dụ, tăng margin thêm `20px`? Ta phải lấy được giá trị hiện tại của nó.

Có method khác lo việc đó: `getComputedStyle`.

Cú pháp là:

```
getComputedStyle(element, [pseudo])
```

element
:   Phần tử cần đọc giá trị.

pseudo
:   Pseudo-element nếu cần, ví dụ `::before`. Truyền chuỗi rỗng hoặc không truyền nghĩa là lấy chính phần tử.

Kết quả là một object chứa style, giống `elem.style`, nhưng đã tính đủ mọi CSS class.

Ví dụ:

```
<head>
  <style> body { color: red; margin: 5px } </style>
</head>
<body>

  <script>
    let computedStyle = getComputedStyle(document.body);

    // now we can read the margin and the color from it

    alert( computedStyle.marginTop ); // 5px
    alert( computedStyle.color ); // rgb(255, 0, 0)
  </script>

</body>
```

Computed và resolved values

Có hai khái niệm trong [CSS](https://drafts.csswg.org/cssom/#resolved-values):

1. *Computed* style là giá trị sau khi mọi CSS rule và kế thừa được áp qua cascade. Nó có thể là `height:1em` hay `font-size:125%` — đơn vị còn "thô".
2. *Resolved* style là giá trị cuối cùng áp lên phần tử. `1em` hay `125%` là giá trị tương đối. Browser lấy computed value rồi quy hết về đơn vị cố định, ví dụ `height:20px` hay `font-size:16px`. Với thuộc tính hình học, resolved có thể là số lẻ, như `width:50.5px`.

Ngày xưa `getComputedStyle` sinh ra để lấy computed value. Nhưng sau đó thấy resolved value tiện hơn hẳn, và chuẩn được đổi lại theo.

Nên giờ đây `getComputedStyle` thực chất trả về resolved value, thường là `px` cho thuộc tính hình học.

`getComputedStyle` đòi hỏi tên thuộc tính đầy đủ

Ta phải hỏi đúng tên thuộc tính muốn lấy, như `paddingLeft`, `marginTop`, `borderTopWidth`. Hỏi thiếu thì kết quả không được đảm bảo.

Ví dụ, có sẵn `paddingLeft/paddingTop` thì `getComputedStyle(elem).padding` trả về gì? Không có gì, hay một giá trị "ghép" từ các padding? Chuẩn không quy định, nên đừng trông chờ.

Style áp qua `:visited` bị giấu!

Link đã truy cập có thể được tô màu bằng pseudo-class `:visited`.

Nhưng `getComputedStyle` không cho đọc màu đó. Lý do: nếu đọc được, trang bất kỳ có thể bẫy user vào link rồi dò style để biết họ từng vào trang nào — mất riêng tư.

JavaScript không thấy style do `:visited` áp. CSS còn cấm dùng các style đổi hình học trong `:visited`, chặn luôn đường vòng dò la. Đó là hàng rào bảo vệ quyền riêng tư.

> **Tóm gọn 1 câu:** `getComputedStyle` trả về style cuối cùng (resolved) tính đủ mọi class, nhưng không đọc được style `:visited`.

## [Summary](#summary)

Chốt lại toàn bài.

Để quản lý class, có hai thuộc tính DOM:

- `className` – giá trị chuỗi, tiện khi đổi cả bộ class.
- `classList` – object với các method `add/remove/toggle/contains`, tiện cho từng class lẻ.

Để đổi style:

- Thuộc tính `style` là object với tên camelCase. Đọc/ghi nó tương đương với sửa từng thuộc tính trong attribute `"style"`. Muốn biết cách dùng `important` và mấy thứ hiếm khác, xem danh sách method tại [MDN](https://developer.mozilla.org/en-US/docs/Web/API/CSSStyleDeclaration).
- Thuộc tính `style.cssText` ứng với toàn bộ attribute `"style"` — cả chuỗi style.

Để đọc resolved style (đã tính đủ class, sau khi toàn bộ CSS áp dụng và quy đổi xong):

- `getComputedStyle(elem, [pseudo])` trả về object kiểu style. Chỉ đọc được, không sửa được.

> **Tóm gọn 1 câu:** `className`/`classList` để đổi class, `style`/`cssText` để ghi style, `getComputedStyle` để đọc style cuối cùng.

---

---

## Tasks

## [Tasks](#tasks)

### [Create a notification](#create-a-notification)

importance: 5

Viết hàm `showNotification(options)` tạo một thông báo: `<div class="notification">` với nội dung cho trước. Thông báo phải tự biến mất sau 1.5 giây.

Các options gồm:

```
 // shows an element with the text "Hello" near the right-top of the window
showNotification({
  top: 10, // 10px from the top of the window (by default 0px)
  right: 10, // 10px from the right edge of the window (by default 0px)
  html: "Hello!", // the HTML of notification
  className: "welcome" // an additional class for the div (optional)
});
```

[Demo in new window](https://en.js.cx/task/create-notification/solution/)

Dùng CSS positioning để hiển thị phần tử tại tọa độ top/right cho trước. Tài liệu nguồn đã có sẵn style cần thiết.

[Open a sandbox for the task.](https://plnkr.co/edit/TYrJoVr9FomtsmT4?p=preview)

solution

[Open the solution in a sandbox.](https://plnkr.co/edit/Qo5nJ3qMmbNMvej2?p=preview)

> **Tóm gọn 1 câu:** Tạo div thông báo, gắn vị trí top/right bằng CSS, rồi `setTimeout` 1.5 giây để gỡ nó đi.