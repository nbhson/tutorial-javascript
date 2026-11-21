# Tìm kiếm: getElement*, querySelector*

> Nguồn: [https://javascript.info/searching-elements-dom](https://javascript.info/searching-elements-dom)

<!-- fetched: 2026-09-14 -->

Hãy hình dung DOM như một cây gia phả lớn. Các thuộc tính điều hướng giống như bước từ phòng này sang phòng kế bên. Chúng chỉ tiện khi các phần tử là hàng xóm. Còn nếu phần tử bạn cần nằm ở đầu bên kia ngôi nhà thì sao? Bạn cần cách gọi tên nó và nhảy thẳng đến chỗ nó.

Có các phương thức tìm kiếm bổ sung cho mục đích đó.

## [document.getElementById hoặc chỉ id](#document-getelementbyid-or-just-id)

Thuộc tính `id` giống như cái thẻ tên đeo trên ngực: mỗi phần tử có thể đeo một cái. Với `document.getElementById(id)`, bạn gọi tên đó và trình duyệt đưa phần tử cho bạn — bất kể nó trốn sâu thế nào trong trang.

Ví dụ:

```
<div id="elem">
  <div id="elem-content">Element</div>
</div>

<script>
  // lấy phần tử
  let elem = document.getElementById('elem');

  // làm cho nền của nó có màu đỏ
  elem.style.background = 'red';
</script>
```

Có một đường tắt: trình duyệt còn tự tạo biến toàn cục trùng tên với mỗi `id`. Biến đó trỏ thẳng tới phần tử:

```
<div id="elem">
  <div id="elem-content">Element</div>
</div>

<script>
  // elem là tham chiếu đến DOM-element với id="elem"
  elem.style.background = 'red';

  // id="elem-content" có dấu gạch ngang bên trong, nên không thể là tên biến
  // ...nhưng chúng ta có thể truy cập nó bằng dấu ngoặc vuông: window['elem-content']
</script>
```

…Trừ khi bạn tự khai báo một biến JavaScript trùng tên. Biến của bạn thắng, và biến tự động phải nhường bước:

```
<div id="elem"></div>

<script>
  let elem = 5; // bây giờ elem là 5, không phải tham chiếu đến <div id="elem">
  alert(elem); // 5
</script>
```

Xin đừng sử dụng biến toàn cục đặt tên theo id để truy cập phần tử

Hành vi này được mô tả [trong đặc tả](https://html.spec.whatwg.org/multipage/window-object.html#named-access-on-the-window-object), nhưng trình duyệt giữ nó chủ yếu để tương thích với mã cũ.

Hãy tưởng tượng một người hàng xóm tốt bụng tự nhiên bước vào nhà bạn để "giúp việc". Lời mời không có, rủi ro thì nhiều. Trình duyệt trộn không gian tên của JS và DOM, nên tên có thể va chạm. Và khi ai đó đọc biến `elem` trong mã, không nhìn thấy HTML, sẽ không biết nó từ đâu ra.

Trong hướng dẫn này, chúng ta dùng `id` để tham chiếu trực tiếp đến phần tử cho ngắn gọn, khi rõ ràng phần tử đến từ đâu.

Trong thực tế, `document.getElementById` là phương thức được ưu tiên.

`id` phải duy nhất

`id` phải duy nhất. Chỉ một phần tử trong tài liệu được mang một `id` nào đó.

Hai phần tử cùng `id` sẽ làm trình duyệt bối rối. Giống như hai ngôi nhà trên cùng một con phố dùng chung một địa chỉ — thư đưa đi đâu cũng được. Các phương thức như `document.getElementById` có thể trả về phần tử bất kỳ trong số đó một cách ngẫu nhiên. Vì vậy, hãy giữ mọi `id` duy nhất.

Chỉ `document.getElementById`, không phải `anyElem.getElementById`

Phương thức `getElementById` chỉ chạy trên đối tượng `document`. Nó tìm trong toàn bộ tài liệu, không tìm trong một nhánh nhỏ.

> **Tóm gọn 1 câu:** `getElementById` lấy đúng một phần tử theo `id` duy nhất, còn biến toàn cục trùng tên `id` là đường tắt tiện nhưng rủi ro.

## [querySelectorAll](#querySelectorAll)

Đây là công cụ đa dụng nhất: `elem.querySelectorAll(css)` nhận bất kỳ bộ chọn CSS nào và trả về tất cả phần tử khớp bên trong `elem` — giống như nhờ thủ thư lấy hết mọi cuốn sách có bìa đỏ.

Ở đây chúng ta tìm tất cả các phần tử `<li>` là con cuối cùng:

```
<ul>
  <li>The</li>
  <li>test</li>
</ul>
<ul>
  <li>has</li>
  <li>passed</li>
</ul>
<script>
  let elements = document.querySelectorAll('ul > li:last-child');

  for (let elem of elements) {
    alert(elem.innerHTML); // "test", "passed"
  }
</script>
```

Phương thức này mạnh vì mọi bộ chọn CSS đều dùng được.

Có thể sử dụng pseudo-classes

Pseudo-class là các "gia vị" của bộ chọn CSS như `:hover`, `:active`, và chúng cũng dùng được ở đây. Ví dụ, `document.querySelectorAll(':hover')` trả về các phần tử mà con trỏ đang nằm trên (theo thứ tự lồng nhau: từ `<html>` ngoài cùng đến phần tử lồng sâu nhất).

> **Tóm gọn 1 câu:** `querySelectorAll` gom về mọi phần tử khớp với bộ chọn CSS bạn đưa ra.

## [querySelector](#querySelector)

Lời gọi `elem.querySelector(css)` trả về phần tử đầu tiên khớp với bộ chọn CSS đã cho.

Nói cách khác, kết quả giống `elem.querySelectorAll(css)[0]`. Khác biệt nằm ở công sức: `querySelectorAll` gom *tất cả* rồi bạn chọn một, còn `querySelector` dừng ngay ở phần tử đầu tiên. Nó nhanh hơn, và viết cũng ngắn hơn.

> **Tóm gọn 1 câu:** `querySelector` chỉ lấy phần tử đầu tiên khớp, thay vì gom cả đám.

## [matches](#matches)

Các phương thức trước đó đi tìm kiếm trong DOM.

[elem.matches(css)](https://dom.spec.whatwg.org/#dom-element-matches) không tìm gì cả. Nó chỉ kiểm tra xem `elem` có vừa với bộ chọn CSS đã cho hay không — giống như thử chiếc chìa khóa vào ổ khóa. Kết quả là `true` hoặc `false`.

Phương thức này tiện khi bạn duyệt qua một đống phần tử và muốn lọc ra những cái mình cần.

Ví dụ:

```
<a href="http://example.com/file.zip">...</a>
<a href="http://ya.ru">...</a>

<script>
  // có thể là bất kỳ bộ sưu tập nào thay thế cho document.body.children
  for (let elem of document.body.children) {
    if (elem.matches('a[href$="zip"]')) {
      alert("The archive reference: " + elem.href );
    }
  }
</script>
```

> **Tóm gọn 1 câu:** `matches` không đi tìm — nó chỉ trả lời có hoặc không khi bạn thử một phần tử với bộ chọn.

## [closest](#closest)

*Tổ tiên* của một phần tử là cha, cha của cha, và tiếp tục lên trên. Chúng tạo thành chuỗi bậ tiền bối từ phần tử lên đỉnh — giống như dòng họ của một người.

`elem.closest(css)` đi men theo chuỗi này và trả về tổ tiên đầu tiên vừa với bộ chọn CSS. Nó hỏi lần lượt từng bậc: "Phải bạn không?". Bản thân `elem` cũng được kiểm tra trước. Gặp phần tử khớp thì việc tìm kiếm dừng lại.

Ví dụ:

```
<h1>Contents</h1>

<div class="contents">
  <ul class="book">
    <li class="chapter">Chapter 1</li>
    <li class="chapter">Chapter 2</li>
  </ul>
</div>

<script>
  let chapter = document.querySelector('.chapter'); // LI

  alert(chapter.closest('.book')); // UL
  alert(chapter.closest('.contents')); // DIV

  alert(chapter.closest('h1')); // null (vì h1 không phải là tổ tiên)
</script>
```

> **Tóm gọn 1 câu:** `closest` men theo chuỗi tổ tiên và trả về phần tử đầu tiên (kể cả chính nó) vừa với bộ chọn.

## [getElementsBy\*](#getelementsby)

Còn có các phương thức cũ tìm theo thẻ, lớp, hoặc tên.

Ngày nay chúng gần như là lịch sử, vì `querySelector` mạnh hơn và viết ngắn hơn. Tuy vậy, bạn sẽ gặp chúng trong các tập lệnh cũ, nên đây là phần giới thiệu nhanh:

- `elem.getElementsByTagName(tag)` gom các phần tử theo thẻ đã cho. Tham số `tag` cũng có thể là dấu sao `"*"` nghĩa là "bất kỳ thẻ nào".
- `elem.getElementsByClassName(className)` gom các phần tử có lớp CSS đã cho.
- `document.getElementsByName(name)` gom các phần tử có thuộc tính `name` đã cho, trong toàn bộ tài liệu. Rất hiếm khi dùng.

Ví dụ:

```
// lấy tất cả div trong tài liệu
let divs = document.getElementsByTagName('div');
```

Hãy tìm tất cả thẻ `input` bên trong bảng:

```
<table id="table">
  <tr>
    <td>Your age:</td>

    <td>
      <label>
        <input type="radio" name="age" value="young" checked> less than 18
      </label>
      <label>
        <input type="radio" name="age" value="mature"> from 18 to 50
      </label>
      <label>
        <input type="radio" name="age" value="senior"> more than 60
      </label>
    </td>
  </tr>
</table>

<script>
  let inputs = table.getElementsByTagName('input');

  for (let input of inputs) {
    alert( input.value + ': ' + input.checked );
  }
</script>
```

Đừng quên chữ `"s"`!

Người mới học đôi khi đánh rơi chữ `"s"`: họ gọi `getElementByTagName` thay vì `getElementsByTagName`.

Mẹo nhớ đơn giản: `getElementById` trả về một phần tử duy nhất, nên không có `"s"`. `getElementsByTagName` trả về cả một đám phần tử, nên có `"s"` bên trong.

Nó trả về một bộ sưu tập, không phải một phần tử!

Một lỗi kinh điển khác của người mới học là viết:

```
// không hoạt động
document.getElementsByTagName('input').value = 5;
```

Điều đó sẽ không chạy, vì nó gán giá trị cho *bộ sưu tập* thay vì các phần tử bên trong. Giống như cố đưa một ly nước cho cả đám đông thay vì cho một người.

Chúng ta nên lặp qua bộ sưu tập, hoặc chọn một phần tử theo chỉ mục trước, rồi mới gán:

```
// nên hoạt động (nếu có input)
document.getElementsByTagName('input')[0].value = 5;
```

Tìm kiếm các phần tử `.article`:

```
<form name="my-form">
  <div class="article">Article</div>
  <div class="long article">Long article</div>
</form>

<script>
  // tìm theo thuộc tính name
  let form = document.getElementsByName('my-form')[0];

  // tìm theo lớp bên trong form
  let articles = form.getElementsByClassName('article');
  alert(articles.length); // 2, tìm thấy hai phần tử với class "article"
</script>
```

> **Tóm gọn 1 câu:** họ nhà `getElementsBy*` tìm theo thẻ, lớp hoặc tên — nhớ chữ `"s"` và nhớ rằng bạn nhận về một bộ sưu tập, không phải một phần tử.

## [Bộ sưu tập sống](#live-collections)

Tất cả các phương thức `"getElementsBy*"` trả về một *bộ sưu tập sống*. Nó hoạt động như tấm gương soi tài liệu: tài liệu đổi, bộ sưu tập tự đổi theo.

Trong ví dụ dưới đây, có hai tập lệnh.

1. Tập lệnh đầu tiên lưu tham chiếu đến bộ sưu tập `<div>`. Tại thời điểm đó, độ dài của nó là `1`.
2. Tập lệnh thứ hai chạy sau khi trình duyệt gặp thêm một `<div>` nữa, vì vậy độ dài của nó là `2`.

```
<div>First div</div>

<script>
  let divs = document.getElementsByTagName('div');
  alert(divs.length); // 1
</script>

<div>Second div</div>

<script>
  alert(divs.length); // 2
</script>
```

Ngược lại, `querySelectorAll` trả về một *bộ sưu tập tĩnh*. Nó giống một bức ảnh: chụp một lần, mãi mãi thế.

Nếu chúng ta sử dụng nó thay thế, thì cả hai tập lệnh đều xuất `1`:

```
<div>First div</div>

<script>
  let divs = document.querySelectorAll('div');
  alert(divs.length); // 1
</script>

<div>Second div</div>

<script>
  alert(divs.length); // 1
</script>
```

Bây giờ sự khác biệt hiện ra rõ mùi mè. Bộ sưu tập tĩnh không hề lớn lên sau khi `div` mới xuất hiện trong tài liệu.

> **Tóm gọn 1 câu:** bộ sưu tập sống tự cập nhật theo tài liệu, còn `querySelectorAll` trả về một bản "chụp đứng thời gian".

## [Tóm tắt](#summary)

Có 6 phương thức chính để tìm kiếm nút trong DOM:

| Phương thức | Tìm kiếm theo... | Có thể gọi trên phần tử? | Sống? |
| --- | --- | --- | --- |
| `querySelector` | CSS-selector | ✔ | - |
| `querySelectorAll` | CSS-selector | ✔ | - |
| `getElementById` | `id` | - | - |
| `getElementsByName` | `name` | - | ✔ |
| `getElementsByTagName` | thẻ hoặc `'*'` | ✔ | ✔ |
| `getElementsByClassName` | class | ✔ | ✔ |

> **Cách đọc bảng này:** mỗi dòng là một phương thức tìm kiếm. Cột thứ hai cho biết nó tìm theo gì, cột thứ ba cho biết có gọi được trên mọi phần tử (không chỉ `document`) hay không, và cột cuối cho biết kết quả có tự cập nhật hay không.

Cho đến nay, `querySelector` và `querySelectorAll` được dùng nhiều nhất, nhưng `getElement(s)By*` vẫn hữu ích đôi lúc, và bạn sẽ gặp chúng trong các tập lệnh cũ.

Ngoài ra:

- Có `elem.matches(css)` để kiểm tra xem `elem` có vừa với bộ chọn CSS đã cho không.
- Có `elem.closest(css)` để tìm tổ tiên gần nhất vừa với bộ chọn CSS đã cho. Bản thân `elem` cũng được kiểm tra.

Còn một phương thức kiểm tra quan hệ cha-con, đôi khi rất có ích:

- `elemA.contains(elemB)` trả về true nếu `elemB` nằm bên trong `elemA` (hậu duệ của `elemA`) hoặc khi `elemA==elemB`.

> **Tóm gọn 1 câu:** việc hàng ngày thuộc về `querySelector`/`querySelectorAll`, còn `matches`, `closest`, `contains` là những món đồ bổ trợ trong túi đồ nghề.

---

---

## Bài tập

## [Bài tập](#tasks)

### [Tìm kiếm phần tử](#search-for-elements)

độ khó: 4

Đây là tài liệu với bảng và biểu mẫu.

Làm thế nào để tìm?...

1. Bảng với `id="age-table"`.
2. Tất cả các phần tử `label` bên trong bảng đó (phải có 3 cái).
3. `td` đầu tiên trong bảng đó (với chữ "Age").
4. `form` với `name="search"`.
5. `input` đầu tiên trong form đó.
6. `input` cuối cùng trong form đó.

Mở trang [table.html](/task/find-elements/table.html) trong một cửa sổ riêng và sử dụng công cụ trình duyệt để làm điều đó.

lời giải

Có nhiều cách để làm điều đó.

Dưới đây là một số cách:

```
// 1. Bảng với `id="age-table"`.
let table = document.getElementById('age-table')

// 2. Tất cả các phần tử label bên trong bảng đó
table.getElementsByTagName('label')
// hoặc
document.querySelectorAll('#age-table label')

// 3. td đầu tiên trong bảng đó (với chữ "Age")
table.rows[0].cells[0]
// hoặc
table.getElementsByTagName('td')[0]
// hoặc
table.querySelector('td')

// 4. Form với tên "search"
// giả sử chỉ có một phần tử với name="search" trong tài liệu
let form = document.getElementsByName('search')[0]
// hoặc, form cụ thể
document.querySelector('form[name="search"]')

// 5. Input đầu tiên trong form đó.
form.getElementsByTagName('input')[0]
// hoặc
form.querySelector('input')

// 6. Input cuối cùng trong form đó
let inputs = form.querySelectorAll('input') // tìm tất cả input
inputs[inputs.length-1] // lấy cái cuối cùng
```

> **Tóm gọn 1 câu:** mọi phần tử đều với tới được bằng cách kết hợp `getElementById`, `querySelector*` và `getElementsBy*` — chọn cách nào đọc dễ thì dùng.
