# Ủy quyền sự kiện

> Source: [https://javascript.info/event-delegation](https://javascript.info/event-delegation)

<!-- fetched: 2026-09-14 -->

Mục này nói về một kỹ thuật xử lý sự kiện cực mạnh: *event delegation* (ủy quyền sự kiện). Nó giúp bạn gắn một trình xử lý duy nhất thay vì hàng trăm.

"Bắt giữ" (capturing) và "tràn" (bubbling) cho phép chúng ta triển khai mẫu xử lý sự kiện mạnh mẽ đó.

Ý tưởng rất đời thường, giống một tổng đài tiếp nhận: thay vì mỗi nhân viên một đường dây nóng, cả công ty chỉ cần một số tổng đài. Nếu chúng ta có nhiều phần tử được xử lý theo cách tương tự, thay vì gán trình xử lý cho từng cái, chúng ta đặt một trình xử lý duy nhất trên phần tử tổ tiên chung.

Trong trình xử lý, chúng ta lấy `event.target` — chỗ sự kiện thực sự xảy ra — rồi xử lý.

Hãy xem ví dụ: [Sơ đồ Ba-Gua](http://en.wikipedia.org/wiki/Ba_gua), biểu đồ phản ánh triết học Trung Hoa cổ đại.

Đây là nó:

HTML như sau:

```
<table>
  <tr>
    <th colspan="3"><em>Bagua</em> Chart: Direction, Element, Color, Meaning</th>
  </tr>
  <tr>
    <td class="nw"><strong>Northwest</strong><br>Metal<br>Silver<br>Elders</td>
    <td class="n">...</td>
    <td class="ne">...</td>
  </tr>
  <tr>...2 more lines of this kind...</tr>
  <tr>...2 more lines of this kind...</tr>
</table>
```

Bảng có 9 ô, nhưng có thể là 99 hay 9999 ô — không quan trọng.

**Nhiệm vụ: làm nổi bật một ô `<td>` khi nhấp chuột.**

Thay vì gán trình xử lý `onclick` cho mỗi `<td>` (có thể rất nhiều), chúng ta đặt trình xử lý "bắt khắp" trên `<table>`. Giống bảo vệ tòa nhà: thay vì canh từng phòng, đứng một chỗ ở sảnh và hỏi khách muốn vào đâu.

Trình xử lý sẽ dùng `event.target` để lấy phần tử được nhấp và làm nổi bật nó.

Mã:

```
let selectedTd;

table.onclick = function(event) {
  let target = event.target; // ở đâu đã nhấp?

  if (target.tagName != 'TD') return; // không phải TD? Vậy chúng ta không quan tâm

  highlight(target); // làm nổi bật nó
};

function highlight(td) {
  if (selectedTd) { // xóa highlight hiện có nếu có
    selectedTd.classList.remove('highlight');
  }
  selectedTd = td;
  selectedTd.classList.add('highlight'); // làm nổi bật td mới
}
```

Mã như vậy không quan tâm bảng có bao nhiêu ô. Chúng ta có thể thêm/xóa `<td>` động bất cứ lúc nào, việc làm nổi bật vẫn hoạt động.

Nhưng vẫn còn một nhược điểm.

Nhấp chuột có thể xảy ra không phải trên `<td>`, mà bên trong nó.

Trong trường hợp này, nhìn HTML ta thấy có thẻ lồng nhau bên trong `<td>`, như `<strong>`:

```
<td>
  <strong>Northwest</strong>
  ...
</td>
```

Đương nhiên, nếu nhấp vào `<strong>` đó thì nó trở thành giá trị của `event.target`.

![](/article/event-delegation/bagua-bubble.svg)

Trong trình xử lý `table.onclick`, chúng ta nên lấy `event.target` đó và tìm hiểu xem lần nhấp có nằm trong `<td>` hay không.

Đây là mã cải tiến:

```
table.onclick = function(event) {
  let td = event.target.closest('td'); // (1)

  if (!td) return; // (2)

  if (!table.contains(td)) return; // (3)

  highlight(td); // (4)
};
```

Giải thích:

1. Phương thức `elem.closest(selector)` trả về phần tử tổ tiên gần nhất khớp selector. Ở đây ta tìm `<td>` trên đường đi lên từ phần tử nguồn — giống hỏi "anh ngồi chung bàn với ai?" để tìm đúng nhóm.
2. Nếu `event.target` không nằm trong bất kỳ `<td>` nào, gọi return ngay, vì không có gì phải làm.
3. Với bảng lồng nhau, `event.target` có thể là `<td>` nhưng thuộc bảng khác. Nên ta kiểm tra xem đó có thật là `<td>` của *bảng chúng ta* không.
4. Nếu đúng vậy, làm nổi bật nó.

Kết quả: mã làm nổi bật nhanh, gọn, không quan tâm tổng số `<td>` trong bảng.

> **Tóm gọn 1 câu:** Đặt một trình xử lý ở tổ tiên chung, dùng `event.target` (kèm `closest`) tìm đúng phần tử bên trong rồi xử lý.

## [Ví dụ ủy quyền: hành động trong markup](#delegation-example-actions-in-markup)

Mục này cho thấy một cách dùng khác của delegation: gắn "hành động" vào markup bằng thuộc tính, thay vì gán handler cho từng nút.

Có các cách dùng khác cho event delegation.

Giả sử chúng ta muốn tạo menu với các nút "Save", "Load", "Search". Và có một đối tượng với các phương thức `save`, `load`, `search`… Làm sao khớp chúng?

Ý nghĩ đầu tiên có thể là gán trình xử lý riêng cho mỗi nút. Nhưng có giải pháp thanh lịch hơn: thêm trình xử lý cho toàn bộ menu, và thêm thuộc tính `data-action` cho các nút để nói rõ gọi phương thức nào:

```
<button data-action="save">Click to Save</button>
```

Trình xử lý đọc thuộc tính rồi thực thi phương thức. Hãy xem ví dụ hoạt động:

```
<div id="menu">
  <button data-action="save">Save</button>
  <button data-action="load">Load</button>
  <button data-action="search">Search</button>
</div>

<script>
  class Menu {
    constructor(elem) {
      this._elem = elem;
      elem.onclick = this.onClick.bind(this); // (*)
    }

    save() {
      alert('saving');
    }

    load() {
      alert('loading');
    }

    search() {
      alert('searching');
    }

    onClick(event) {
      let action = event.target.dataset.action;
      if (action) {
        this[action]();
      }
    };
  }

  new Menu(menu);
</script>
```

Lưu ý: `this.onClick` được bind với `this` tại `(*)`. Điều này quan trọng: nếu không, `this` bên trong sẽ là phần tử DOM (`elem`), không phải đối tượng `Menu`, và `this[action]` sẽ không hoạt động như mong muốn.

Vậy ủy quyền mang lại lợi ích gì ở đây?

- Không cần viết mã gán trình xử lý cho mỗi nút. Chỉ cần tạo phương thức và đặt nó trong markup.
- Cấu trúc HTML linh hoạt: thêm/xóa nút bất cứ lúc nào.

Chúng ta cũng có thể dùng các class `.action-save`, `.action-load`, nhưng thuộc tính `data-action` tốt hơn về ngữ nghĩa. Và có thể dùng nó trong quy tắc CSS.

> **Tóm gọn 1 câu:** Gắn tên hành động vào `data-action` trong markup, một trình xử lý duy nhất đọc và gọi đúng phương thức.

## [Mẫu "hành vi"](#the-behavior-pattern)

Mục này giới thiệu "behavior pattern": viết hành vi vào thuộc tính HTML, để cả trang dùng chung không cần viết JS riêng.

Chúng ta cũng có thể dùng event delegation để thêm "hành vi" vào các phần tử theo kiểu *khai báo*, với các thuộc tính và class đặc biệt.

Mẫu có hai phần:

1. Thêm một thuộc tính tùy chỉnh cho phần tử để mô tả hành vi của nó.
2. Một trình xử lý toàn tài liệu theo dõi sự kiện; nếu sự kiện xảy ra trên phần tử có thuộc tính đó, thực hiện hành động.

> **Tóm gọn 1 câu:** Mẫu "hành vi" = mô tả hành vi bằng thuộc tính HTML + một trình xử lý toàn trang thực thi nó.

### [Hành vi: Bộ đếm](#behavior-counter)

Ví dụ đầu tiên: thuộc tính `data-counter` thêm hành vi "tăng giá trị khi nhấp" cho các nút. Xem nó như dán nhãn "bấm để cộng" lên nút — ai dán nhãn thì nút tự biết việc.

```
Counter: <input type="button" value="1" data-counter>
One more counter: <input type="button" value="2" data-counter>

<script>
  document.addEventListener('click', function(event) {

    if (event.target.dataset.counter != undefined) { // nếu thuộc tính tồn tại...
      event.target.value++;
    }

  });
</script>
```

Nếu nhấp vào nút, giá trị của nó tăng. Điều quan trọng không phải các nút, mà phương pháp tổng quát.

Có thể đặt bao nhiêu thuộc tính `data-counter` tùy thích. Có thể thêm mới vào HTML bất cứ lúc nào. Với event delegation, chúng ta đã "mở rộng" HTML: thêm một thuộc tính mô tả hành vi mới.

Đối với trình xử lý cấp tài liệu – luôn luôn `addEventListener`

Khi gán trình xử lý sự kiện cho đối tượng `document`, luôn dùng `addEventListener`, không dùng `document.on<event>`. Vì cách sau gây xung đột: trình xử lý mới ghi đè trình xử lý cũ.

Trong dự án thực tế, việc có nhiều trình xử lý trên `document` — đặt bởi các phần code khác nhau — là bình thường.

> **Tóm gọn 1 câu:** Thuộc tính `data-counter` + một listener trên `document` = bất kỳ nút nào dán nhãn này đều tự đếm khi bấm.

### [Hành vi: Bộ chuyển đổi](#behavior-toggler)

Một ví dụ nữa về hành vi: nhấp vào phần tử có thuộc tính `data-toggle-id` sẽ hiện/ẩn phần tử có `id` đã cho. Giống công tắc đèn gắn nhãn tên phòng.

```
<button data-toggle-id="subscribe-mail">
  Show the subscription form
</button>

<form id="subscribe-mail" hidden>
  Your mail: <input type="email">
</form>

<script>
  document.addEventListener('click', function(event) {
    let id = event.target.dataset.toggleId;
    if (!id) return;

    let elem = document.getElementById(id);

    elem.hidden = !elem.hidden;
  });
</script>
```

Hãy lưu lại những gì chúng ta vừa làm. Giờ đây, để thêm chức năng chuyển đổi cho một phần tử, không cần biết JavaScript — chỉ cần dùng thuộc tính `data-toggle-id`.

Điều đó rất tiện: không cần viết JavaScript cho mọi phần tử như vậy. Chỉ cần dùng hành vi. Trình xử lý cấp tài liệu làm nó hoạt động cho mọi phần tử trên trang.

Chúng ta cũng có thể kết hợp nhiều hành vi trên một phần tử.

Mẫu "hành vi" có thể thay thế cho các đoạn JavaScript nhỏ lẻ.

> **Tóm gọn 1 câu:** Với `data-toggle-id` và một listener chung, bất kỳ nút nào cũng hiện/ẩn được phần tử mà không cần viết thêm JS.

## [Tóm tắt](#summary)

Phần này chốt lại event delegation thành thuật toán 3 bước và danh sách lợi thế/hạn chế.

Event delegation thực sự tuyệt! Đó là một trong những mẫu hữu ích nhất cho sự kiện DOM.

Nó thường được dùng để thêm xử lý giống nhau cho nhiều phần tử tương tự, nhưng không chỉ vậy.

Thuật toán:

1. Đặt một trình xử lý duy nhất trên vùng chứa.
2. Trong trình xử lý, kiểm tra phần tử nguồn `event.target`.
3. Nếu sự kiện xảy ra bên trong phần tử chúng ta quan tâm, xử lý sự kiện.

Lợi ích:

- Đơn giản hóa khởi tạo và tiết kiệm bộ nhớ: không cần thêm nhiều trình xử lý.
- Ít mã hơn: thêm/xóa phần tử không cần thêm/xóa trình xử lý.
- Thay đổi DOM: có thể thêm/xóa hàng loạt phần tử bằng `innerHTML` và tương tự.

Ủy quyền cũng có giới hạn, dĩ nhiên:

- Thứ nhất, sự kiện phải tràn (bubble). Một số sự kiện không tràn. Cũng nên tránh `event.stopPropagation()` trong trình xử lý cấp thấp.
- Thứ hai, ủy quyền có thể tăng tải CPU: trình xử lý cấp vùng chứa phản ứng với sự kiện ở bất kỳ đâu trong vùng chứa, dù có quan tâm hay không. Thường tải này không đáng kể.

> **Tóm gọn 1 câu:** Event delegation = 1 handler ở cha + kiểm tra `event.target`: ít mã, tự thích ứng DOM, đổi lại cần sự kiện bubble và chút tải CPU.

---

---

## Các bài tập

## [Tasks](#tasks)

### [Ẩn tin nhắn với ủy quyền](#hide-messages-with-delegation)

importance: 5

Mục này luyện delegation qua bài thực tế: nút xóa tin nhắn dùng chung một listener.

Có một danh sách tin nhắn với nút xóa `[x]`. Hãy làm cho các nút hoạt động.

Như sau:

P.S. Chỉ nên có một trình lắng nghe sự kiện trên vùng chứa, dùng event delegation.

[Open a sandbox for the task.](https://plnkr.co/edit/DAtj1Sf3roead0td?p=preview)

solution

[Open the solution in a sandbox.](https://plnkr.co/edit/4lxsl5ZY8rW2kT0s?p=preview)

> **Tóm gọn 1 câu:** Một listener trên vùng chứa, kiểm tra `event.target` có phải nút `[x]` không rồi ẩn tin nhắn cha.

### [Menu cây](#tree-menu)

importance: 5

Bài này xây menu cây đóng/mở bằng đúng một handler delegation.

Tạo cây hiển thị/ẩn các phần tử con khi nhấp:

Yêu cầu:

- Chỉ một trình xử lý sự kiện (dùng ủy quyền).
- Nhấp ra ngoài tiêu đề phần tử (trên khoảng trống) không nên làm gì.

[Open a sandbox for the task.](https://plnkr.co/edit/w3HHOacWRFRmWmfD?p=preview)

solution

Giải pháp có hai phần.

1. Bọc mọi tiêu đề nút cây trong `<span>`. Nhờ đó có thể CSS-style khi `:hover` và xử lý nhấp chính xác trên văn bản, vì chiều rộng `<span>` đúng bằng chiều rộng văn bản (khác với không có nó).
2. Đặt trình xử lý cho nút gốc `tree` và xử lý nhấp trên các tiêu đề `<span>` đó.

[Open the solution in a sandbox.](https://plnkr.co/edit/YoJ5i6rY45o7oaXk?p=preview)

> **Tóm gọn 1 câu:** Bọc tiêu đề bằng `<span>` để biết chính xác chỗ bấm, rồi một handler trên gốc cây đóng/mở nhánh con.

### [Bảng có thể sắp xếp](#sortable-table)

importance: 4

Bài này luyện kết hợp `data-*` với delegation: bấm tiêu đề cột là sắp xếp.

Làm cho bảng có thể sắp xếp: nhấp vào `<th>` nên sắp xếp theo cột tương ứng.

Mỗi `<th>` có loại trong thuộc tính, như sau:

```
<table id="grid">
  <thead>
    <tr>
      <th data-type="number">Age</th>
      <th data-type="string">Name</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>5</td>
      <td>John</td>
    </tr>
    <tr>
      <td>10</td>
      <td>Ann</td>
    </tr>
    ...
  </tbody>
</table>
```

Trong ví dụ trên, cột đầu là số, cột thứ hai là chuỗi. Hàm sắp xếp nên xử lý theo loại.

Chỉ cần hỗ trợ hai loại `"string"` và `"number"`.

Ví dụ hoạt động:

P.S. Bảng có thể lớn, với số dòng và cột bất kỳ.

[Open a sandbox for the task.](https://plnkr.co/edit/pfEuFs8BE2Sw3Iw9?p=preview)

solution

[Open the solution in a sandbox.](https://plnkr.co/edit/QRZyAxlQ8rEy1YMn?p=preview)

> **Tóm gọn 1 câu:** Đọc `data-type` của `<th>` bị bấm, rồi sort `tbody` theo số hoặc chuỗi tương ứng.

### [Hành vi Tooltip](#tooltip-behavior)

importance: 5

Bài cuối tổng hợp mọi thứ: làm tooltip bằng delegation với hai sự kiện `mouseover`/`mouseout`.

Tạo JS-code cho hành vi tooltip.

Khi chuột vào phần tử có `data-tooltip`, tooltip hiện lên trên nó; khi chuột rời đi, tooltip ẩn.

Ví dụ HTML chú thích:

```
<button data-tooltip="the tooltip is longer than the element">Short button</button>
<button data-tooltip="HTML<br>tooltip">One more button</button>
```

Nên hoạt động như sau:

Trong bài này, giả định mọi phần tử có `data-tooltip` chỉ chứa văn bản bên trong. Không có thẻ lồng nhau (chưa cần).

Chi tiết:

- Khoảng cách giữa phần tử và tooltip là `5px`.
- Tooltip được căn giữa so với phần tử, nếu có thể.
- Tooltip không được tràn ra ngoài cửa sổ. Bình thường nó nằm trên phần tử; nếu phần tử ở đầu trang và không còn chỗ, thì nằm dưới.
- Nội dung tooltip nằm trong thuộc tính `data-tooltip`, có thể là HTML tùy ý.

Bạn sẽ cần hai sự kiện:

- `mouseover` kích hoạt khi con trỏ vào phần tử.
- `mouseout` kích hoạt khi con trỏ rời phần tử.

Hãy dùng event delegation: đặt hai trình xử lý trên `document` để theo dõi mọi lần "vào"/"ra" của các phần tử có `data-tooltip` và quản lý tooltip từ đó.

Sau khi triển khai xong, kể cả người không biết JavaScript cũng có thể thêm phần tử chú thích.

P.S. Cùng lúc chỉ có một tooltip hiện.

[Open a sandbox for the task.](https://plnkr.co/edit/h6G2YUWOGQHhcHVO?p=preview)

solution

[Open the solution in a sandbox.](https://plnkr.co/edit/s8bChzqdT2cphbpW?p=preview)

> **Tóm gọn 1 câu:** Hai listener `mouseover`/`mouseout` trên `document` + đọc `data-tooltip` là đủ làm tooltip cho cả trang.