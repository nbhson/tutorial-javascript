# Duyệt DOM

> Nguồn: [https://javascript.info/dom-navigation](https://javascript.info/dom-navigation)

<!-- fetched: 2026-09-14 -->

DOM cho phép ta làm mọi thứ với các phần tử và nội dung của chúng. Nhưng trước tiên, phải truy cập được vào DOM đã.

Mọi thao tác trên DOM đều bắt đầu từ đối tượng `document`. Đó là "cổng vào" chính của DOM — giống cửa chính của tòa nhà vậy. Từ đó, ta có thể đi tới mọi nút.

Đây là hình ảnh về các liên kết cho phép di chuyển giữa các nút DOM:

![](/article/dom-navigation/dom-links.svg)

Hãy cùng đi qua từng con đường một.

## [Trên cùng: documentElement và body](#on-top-documentelement-and-body)

Mục này chỉ ra lối vào nhanh nhất của cây DOM: ba "cửa ra vào" ngay trên đối tượng `document`.

Các nút cao nhất của cây có sẵn trực tiếp như các thuộc tính của `document`:

`<html>` = `document.documentElement`
:   Nút cao nhất là `document.documentElement`. Đó chính là nút DOM của thẻ `<html>`.

`<body>` = `document.body`
:   Nút được dùng nhiều nhất là phần tử `<body>` – `document.body`.

`<head>` = `document.head`
:   Thẻ `<head>` có sẵn dưới dạng `document.head`.

Có một điểm cần lưu ý: `document.body` có thể là `null`

Script không thể truy cập một phần tử chưa tồn tại tại thời điểm nó chạy. Cũng như bạn không thể mở cửa nhà chưa xây xong.

Cụ thể, nếu script nằm trong `<head>`, thì `document.body` chưa tồn tại, vì trình duyệt chưa đọc tới.

Vì vậy, trong ví dụ dưới đây, `alert` đầu tiên hiển thị `null`:

```
<html>

<head>
  <script>
    alert( "From HEAD: " + document.body ); // null, chưa có <body>
  </script>
</head>

<body>

  <script>
    alert( "From BODY: " + document.body ); // HTMLBodyElement, bây giờ nó đã tồn tại
  </script>

</body>
</html>
```

Trong thế giới DOM, `null` có nghĩa là "không tồn tại"

Trong DOM, giá trị `null` có nghĩa là "không tồn tại" hoặc "không có nút như vậy". Hãy nhớ điều này: `null` ở đây không phải "giá trị rỗng", mà là "không có gì cả".

> **Tóm gọn 1 câu:** Ba nút cao nhất `documentElement`, `body`, `head` truy cập trực tiếp qua `document` — nhưng phải chờ chúng tồn tại đã, nếu chưa thì nhận về `null`.

## [Con: childNodes, firstChild, lastChild](#children-childnodes-firstchild-lastchild)

Mục này dạy cách đi xuống cây DOM: lấy con trực tiếp của một nút. Đây là bước đầu tiên của mọi thao tác với phần tử con.

Có hai thuật ngữ mà ta sẽ dùng từ giờ trở đi:

- **Nút con (hoặc con)** – các phần tử là con trực tiếp. Nói cách khác, chúng được lồng chính xác một cấp trong phần tử đã cho. Ví dụ: `<head>` và `<body>` là con của phần tử `<html>`.
- **Hậu duệ** – tất cả các phần tử được lồng trong phần tử đã cho, sâu bao nhiêu cấp cũng tính: con, cháu, chắt... Giống "người thân" gồm cả con, cháu trong gia đình vậy.

Ví dụ, ở đây `<body>` có con là `<div>` và `<ul>` (và một vài nút văn bản trống):

```
<html>
<body>
  <div>Begin</div>

  <ul>
    <li>
      <b>Information</b>
    </li>
  </ul>
</body>
</html>
```

…Và hậu duệ của `<body>` không chỉ là con trực tiếp `<div>`, `<ul>` mà còn các phần tử lồng sâu hơn, chẳng hạn `<li>` (con của `<ul>`) và `<b>` (con của `<li>`) – toàn bộ cây con.

**Bộ sưu tập `childNodes` liệt kê tất cả các nút con, bao gồm cả nút văn bản.** "Nút văn bản" là gì? Là những khoảng trắng, xuống dòng giữa các thẻ — chúng cũng được tính là nút đấy.

Ví dụ dưới đây cho thấy các con của `document.body`:

```
<html>
<body>
  <div>Begin</div>

  <ul>
    <li>Information</li>
  </ul>

  <div>End</div>

  <script>
    for (let i = 0; i < document.body.childNodes.length; i++) {
      alert( document.body.childNodes[i] ); // Text, DIV, Text, UL, ..., SCRIPT
    }
  </script>
  ...thêm nội dung...
</body>
</html>
```

Xin lưu ý một chi tiết thú vị: nếu chạy ví dụ trên, phần tử cuối cùng hiển thị là `<script>`. Thực tế tài liệu còn nhiều nội dung bên dưới, nhưng tại thời điểm script chạy, trình duyệt chưa đọc tới, nên script không nhìn thấy được.

**Thuộc tính `firstChild` và `lastChild` cho phép truy cập nhanh vào con đầu tiên và cuối cùng.**

Chúng chỉ là tên viết tắt cho tiện. Nếu có nút con, thì hai dòng sau luôn đúng:

```
elem.childNodes[0] === elem.firstChild
elem.childNodes[elem.childNodes.length - 1] === elem.lastChild
```

Cũng có hàm đặc biệt `elem.hasChildNodes()` để kiểm tra xem có nút con nào không.

### [Bộ sưu tập DOM](#dom-collections)

Mục này giải thích bản chất của `childNodes`: trông như mảng nhưng không phải mảng. Biết điều này giúp bạn tránh những lỗi rất khó hiểu sau này.

`childNodes` trông giống mảng. Nhưng thực ra nó là *bộ sưu tập* — một đối tượng giống mảng đặc biệt, có thể lặp qua được.

Có hai hệ quả quan trọng:

1. Ta có thể dùng `for..of` để lặp qua nó:

```
for (let node of document.body.childNodes) {
  alert(node); // hiển thị tất cả các nút trong bộ sưu tập
}
```

Điều đó là vì nó iterable — tức là "có thể lặp qua được", giống cách ta lần lượt gọi tên từng người trong hàng xếp hàng vậy.

2. Các phương thức mảng sẽ không hoạt động, vì nó không phải mảng:

```
alert(document.body.childNodes.filter); // undefined (không có phương thức filter!)
```

Điều đầu tiên thì tốt. Điều thứ hai vẫn chấp nhận được, vì ta có thể dùng `Array.from` để tạo một mảng "thực" từ bộ sưu tập khi cần phương thức mảng:

```
alert( Array.from(document.body.childNodes).filter ); // function
```

Bộ sưu tập DOM chỉ đọc

Bộ sưu tập DOM, và thậm chí *tất cả* các thuộc tính điều hướng trong chương này, đều chỉ đọc. Tưởng như bản đồ: xem được, nhưng không vẽ thêm đường lên bản đồ được.

Ta không thể thay thế một con bằng cách gán `childNodes[i] = ...`.

Thay đổi DOM cần các phương thức khác. Ta sẽ gặp chúng trong chương tiếp theo.

Bộ sưu tập DOM sống

Hầu hết các bộ sưu tập DOM là *sống* ("live"), trừ vài ngoại lệ nhỏ. Nghĩa là chúng phản ánh trạng thái hiện tại của DOM, giống gương phản chiếu tức thì vậy.

Nếu ta giữ một tham chiếu đến `elem.childNodes`, rồi thêm/xóa nút trong DOM, các thay đổi sẽ tự động xuất hiện trong bộ sưu tập.

Không sử dụng `for..in` để lặp qua bộ sưu tập

Bộ sưu tập lặp được bằng `for..of`. Đôi khi mọi người cố dùng `for..in`.

Đừng làm vậy nhé. `for..in` lặp qua tất cả các thuộc tính có thể liệt kê, bao gồm cả những thuộc tính "thêm" hiếm khi cần:

```
<body>
<script>
  // hiển thị 0, 1, length, item, values và nhiều hơn nữa.
  for (let prop in document.body.childNodes) alert(prop);
</script>
</body>
```

> **Tóm gọn 1 câu:** `childNodes` là bộ sưu tập "sống" và chỉ đọc — lặp bằng `for..of`, không phải `for..in`, và dùng `Array.from` nếu cần phương thức mảng.

## [Anh em và cha](#siblings-and-the-parent)

Mục này dạy cách đi ngang trong cây DOM: tìm nút kề trước, kề sau, và nút cha. Cần nó khi muốn di chuyển giữa các phần tử "ngang hàng" nhau.

*Anh em* là các nút là con của cùng một cha. Giống anh em ruột: cùng một bố mẹ.

Ví dụ, ở đây `<head>` và `<body>` là anh em:

```
<html>
  <head>...</head><body>...</body>
</html>
```

- `<body>` được gọi là "anh em sau" hoặc "anh em phải" của `<head>`,
- `<head>` được gọi là "anh em trước" hoặc "anh em trái" của `<body>`.

Anh em sau nằm trong thuộc tính `nextSibling`, và anh em trước – trong `previousSibling`.

Phần tử cha có sẵn dưới dạng `parentNode`.

Ví dụ:

```
// cha của <body> là <html>
alert( document.body.parentNode === document.documentElement ); // true

// sau <head> là <body>
alert( document.head.nextSibling ); // HTMLBodyElement

// trước <body> là <head>
alert( document.body.previousSibling ); // HTMLHeadElement
```

> **Tóm gọn 1 câu:** Dùng `nextSibling`/`previousSibling` để đi ngang giữa các nút anh em, và `parentNode` để đi lên nút cha.

## [Điều hướng chỉ phần tử](#element-only-navigation)

Mục này giải quyết một phiền toái lớn: các thuộc tính vừa học tính cả nút văn bản và chú thích. Ở đây ta có bộ thuộc tính "lọc sạch", chỉ tính phần tử thôi.

Các thuộc tính điều hướng vừa rồi tham chiếu đến *tất cả* các nút. Ví dụ trong `childNodes`, ta có thể thấy nút văn bản, nút phần tử, thậm chí nút chú thích nếu chúng tồn tại.

Nhưng với nhiều tác vụ, ta không muốn mấy nút văn bản hay chú thích. Ta chỉ muốn thao tác với các nút phần tử — những nút đại diện cho thẻ và tạo nên cấu trúc trang.

Vì vậy, hãy xem bộ liên kết điều hướng "nâng cấp", chỉ tính đến *nút phần tử*:

![](/article/dom-navigation/dom-links-elements.svg)

Tên giống hệt như trên, chỉ có thêm từ `Element`:

- `children` – chỉ những con là nút phần tử.
- `firstElementChild`, `lastElementChild` – con phần tử đầu tiên và cuối cùng.
- `previousElementSibling`, `nextElementSibling` – phần tử lân cận.
- `parentElement` – phần tử cha.

Tại sao `parentElement`? Cha có thể *không phải* là phần tử không?

Thuộc tính `parentElement` trả về cha nếu cha là "phần tử", còn `parentNode` trả về cha bất kể là loại nút nào. Hai thuộc tính này thường cho cùng kết quả: đều lấy được phần tử cha.

Chỉ có một ngoại lệ duy nhất: `document.documentElement`:

```
alert( document.documentElement.parentNode ); // document
alert( document.documentElement.parentElement ); // null
```

Lý do: nút gốc `document.documentElement` (`<html>`) có `document` là cha. Nhưng `document` không phải nút phần tử, nên `parentNode` trả về nó còn `parentElement` thì không.

Chi tiết này hữu ích khi ta muốn đi lên từ một phần tử tùy ý `elem` đến `<html>`, nhưng không vượt quá `document`:

```
while(elem = elem.parentElement) { // di chuyển lên đến <html>
  alert( elem );
}
```

Hãy sửa lại một ví dụ ở trên: thay `childNodes` bằng `children`. Giờ đây nó chỉ hiển thị các phần tử:

```
<html>
<body>
  <div>Begin</div>

  <ul>
    <li>Information</li>
  </ul>

  <div>End</div>

  <script>
    for (let elem of document.body.children) {
      alert(elem); // DIV, UL, DIV, SCRIPT
    }
  </script>
  ...
</body>
</html>
```

> **Tóm gọn 1 câu:** Muốn bỏ qua nút văn bản và chú thích, hãy dùng bộ thuộc tính có đuôi `Element`: `children`, `firstElementChild`, `nextElementSibling`...

## [Thêm liên kết: bảng](#dom-navigation-tables)

Mục này giới thiệu "đường tắt" riêng cho từng loại phần tử đặc biệt, tiêu biểu là bảng. Nếu bạn hay xử lý bảng trong HTML, phần này rất đáng đọc.

Cho đến nay ta đã mô tả các thuộc tính điều hướng cơ bản.

Một số loại phần tử DOM cung cấp thêm các thuộc tính riêng, đặc thù cho loại của chúng, để tiện lợi.

Bảng là ví dụ tuyệt vời, và cũng là trường hợp đặc biệt quan trọng:

**Phần tử `<table>` hỗ trợ (ngoài những gì đã nêu ở trên) các thuộc tính sau:**

- `table.rows` – bộ sưu tập các phần tử `<tr>` của bảng.
- `table.caption/tHead/tFoot` – tham chiếu đến các phần tử `<caption>`, `<thead>`, `<tfoot>`.
- `table.tBodies` – bộ sưu tập các phần tử `<tbody>` (có thể có nhiều theo tiêu chuẩn, nhưng sẽ luôn có ít nhất một – ngay cả khi nó không có trong HTML nguồn, trình duyệt sẽ đưa nó vào DOM).

**`<thead>`, `<tfoot>`, `<tbody>`** cung cấp thuộc tính `rows`:

- `tbody.rows` – bộ sưu tập các `<tr>` bên trong.

**`<tr>`:**

- `tr.cells` – bộ sưu tập các ô `<td>` và `<th>` bên trong `<tr>` đã cho.
- `tr.sectionRowIndex` – vị trí (chỉ mục) của `<tr>` đã cho bên trong `<thead>/<tbody>/<tfoot>` bao quanh.
- `tr.rowIndex` – số của `<tr>` trong toàn bộ bảng (bao gồm tất cả các hàng bảng).

**`<td>` và `<th>`:**

- `td.cellIndex` – số của ô bên trong `<tr>` bao quanh.

Một ví dụ về cách sử dụng:

```
<table id="table">
  <tr>
    <td>one</td><td>two</td>
  </tr>
  <tr>
    <td>three</td><td>four</td>
  </tr>
</table>

<script>
  // lấy td có "two" (hàng đầu tiên, cột thứ hai)
  let td = table.rows[0].cells[1];
  td.style.backgroundColor = "red"; // đánh dấu nó
</script>
```

Đặc tả: [dữ liệu dạng bảng](https://html.spec.whatwg.org/multipage/tables.html).

Ngoài bảng, các biểu mẫu HTML cũng có những thuộc tính điều hướng riêng. Ta sẽ gặp chúng khi bắt đầu làm việc với biểu mẫu.

> **Tóm gọn 1 câu:** Bảng có "đường tắt" riêng — `table.rows`, `tr.cells`, `td.cellIndex` giúp lấy ô bất kỳ mà không cần đi từng cấp.

## [Tóm tắt](#summary)

Với một nút DOM, ta có thể nhảy ngay đến các nút lân cận bằng thuộc tính điều hướng — như đi thang bộ giữa các tầng của một tòa nhà.

Có hai bộ chính:

- Cho tất cả các nút: `parentNode`, `childNodes`, `firstChild`, `lastChild`, `previousSibling`, `nextSibling`.
- Chỉ cho các nút phần tử: `parentElement`, `children`, `firstElementChild`, `lastElementChild`, `previousElementSibling`, `nextElementSibling`.

Một số loại phần tử DOM, ví dụ bảng, cung cấp thêm thuộc tính và bộ sưu tập riêng để truy cập nội dung của chúng.

> **Tóm gọn 1 câu:** Hai bộ thuộc tính điều hướng — một cho mọi nút, một chỉ cho phần tử — cộng thêm đường tắt riêng của bảng, là toàn bộ "bản đồ" để đi lại trong DOM.

---

---

## Bài tập

## [Bài tập](#tasks)

### [Con DOM](#dom-children)

độ khó: 5

Xem trang này:

```
<html>
<body>
  <div>Users:</div>
  <ul>
    <li>John</li>
    <li>Pete</li>
  </ul>
</body>
</html>
```

Đối với mỗi thứ sau đây, đưa ra ít nhất một cách để truy cập chúng:

- Nút DOM `<div>`?
- Nút DOM `<ul>`?
- `<li>` thứ hai (với Pete)?

lời giải

Có nhiều cách, ví dụ:

Nút DOM `<div>`:

```
document.body.firstElementChild
// hoặc
document.body.children[0]
// hoặc (nút đầu tiên là khoảng trắng, nên chúng ta lấy thứ 2)
document.body.childNodes[1]
```

Nút DOM `<ul>`:

```
document.body.lastElementChild
// hoặc
document.body.children[1]
```

`<li>` thứ hai (với Pete):

```
// lấy <ul>, sau đó lấy con phần tử cuối cùng của nó
document.body.lastElementChild.lastElementChild
```

> **Tóm gọn 1 câu:** Có nhiều đường đi — dùng `children`/`firstElementChild` để bỏ qua nút văn bản là cách gọn nhất.

### [Câu hỏi về anh em](#the-sibling-question)

độ khó: 5

Nếu `elem` – là một nút phần tử DOM tùy ý…

- Có đúng không khi `elem.lastChild.nextSibling` luôn là `null`?
- Có đúng không khi `elem.children[0].previousSibling` luôn là `null`?

lời giải

1. Đúng. `elem.lastChild` luôn là nút cuối cùng, nên nó không có `nextSibling` phía sau.
2. Không, sai. `elem.children[0]` là con đầu tiên *trong các phần tử*, nhưng trước nó vẫn có thể tồn tại nút không phải phần tử. Vì vậy `previousSibling` có thể là một nút văn bản.

Xin lưu ý: với cả hai trường hợp, nếu không có con nào thì sẽ có lỗi.

Nếu không có con, `elem.lastChild` là `null`, nên không thể truy cập tiếp `elem.lastChild.nextSibling`. Còn `elem.children` là bộ sưu tập rỗng (giống mảng trống `[]`).

> **Tóm gọn 1 câu:** "Cuối cùng" của mọi nút thì chắc chắn không có anh em sau, nhưng "đầu tiên trong các phần tử" vẫn có thể có nút văn bản đứng trước.

### [Chọn tất cả các ô đường chéo](#select-all-diagonal-cells)

độ khó: 5

Viết mã để tô màu tất cả các ô đường chéo của bảng thành màu đỏ.

Bạn sẽ cần lấy tất cả `<td>` đường chéo từ `<table>` và tô màu chúng bằng mã:

```
// td nên là tham chiếu đến ô bảng
td.style.backgroundColor = 'red';
```

Kết quả sẽ là:

[Mở sandbox cho bài tập.](https://plnkr.co/edit/2AOS4aj5TiW1oD5J?p=preview)

lời giải

Chúng ta sẽ dùng các thuộc tính `rows` và `cells` để truy cập các ô bảng đường chéo.

> **Tóm gọn 1 câu:** Duyệt từng hàng bằng `table.rows`, rồi tô ô thứ trùng số hàng bằng `row.cells[i]` là ra đường chéo.

[Mở lời giải trong sandbox.](https://plnkr.co/edit/z8AeflcSowLaF4WF?p=preview)
