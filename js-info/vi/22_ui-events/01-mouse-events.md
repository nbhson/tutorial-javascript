# Sự kiện chuột

> Source: [https://javascript.info/mouse-events-basics](https://javascript.info/mouse-events-basics)

<!-- fetched: 2026-09-14 -->

Mục này là "cuốn cẩm nang cầm tay" về sự kiện chuột: có những sự kiện nào, chúng xảy ra theo thứ tự ra sao, và những thông tin kèm theo (nút bấm, phím điều khiển, tọa độ) nằm ở đâu. Nắm được phần này, bạn xử lý được gần như mọi tương tác bằng chuột.

Trong chương này, chúng ta sẽ tìm hiểu chi tiết hơn về các sự kiện chuột và thuộc tính của chúng.

Lưu ý: các sự kiện này không chỉ đến từ "thiết bị chuột", mà còn từ các thiết bị khác như điện thoại và máy tính bảng, nơi chúng được mô phỏng để tương thích.

## [Các loại sự kiện chuột](#mouse-event-types)

Mục này giới thiệu "danh bạ" các sự kiện chuột cơ bản — biết tên từng sự kiện là bước đầu để chọn đúng sự kiện cho đúng việc.

Chúng ta đã thấy một số sự kiện trong danh sách sau:

`mousedown/mouseup`
:   Nút chuột được nhấn xuống/thả ra trên một phần tử.

`mouseover/mouseout`
:   Con trỏ chuột di chuyển vào/ra khỏi một phần tử.

`mousemove`
:   Mọi chuyển động chuột trên phần tử đều kích hoạt sự kiện đó.

`click`
:   Kích hoạt sau `mousedown` và sau đó là `mouseup` trên cùng một phần tử, nếu dùng nút trái chuột.

`dblclick`
:   Kích hoạt sau hai lần nhấp vào cùng một phần tử trong khoảng thời gian ngắn. Hiếm khi được dùng ngày nay.

`contextmenu`
:   Kích hoạt khi nhấn nút phải chuột. Nhưng cũng có cách khác để mở menu ngữ cảnh, ví dụ phím đặc biệt trên bàn phím — trường hợp đó nó vẫn kích hoạt, nên đây không hẳn là sự kiện chuột "thuần".

…Còn một số sự kiện khác nữa, chúng ta sẽ đề cập sau.

## [Thứ tự sự kiện](#events-order)

Mục này giải thích vì sao một cú click lại "gây nổ" nhiều sự kiện một lúc, và thứ tự của chúng luôn cố định — quan trọng khi bạn gán handler cho nhiều sự kiện cùng lúc.

Như bạn có thể thấy từ danh sách trên, một hành động của người dùng có thể kích hoạt nhiều sự kiện.

Ví dụ, một cú click nút trái trước tiên kích hoạt `mousedown` (lúc nhấn), sau đó là `mouseup` và `click` (lúc thả).

Khi một hành động đơn khởi tạo nhiều sự kiện, thứ tự của chúng được cố định. Tức là, các handler được gọi theo thứ tự `mousedown` → `mouseup` → `click`.

Hãy nhấp vào nút bên dưới để thấy các sự kiện. Thử click đúp luôn nhé.

Tại teststand bên dưới, tất cả sự kiện mouse được ghi lại, và nếu có khoảng trễ hơn 1 giây giữa chúng, chúng được phân cách bằng đường ngang.

Ngoài ra, ta có thể thấy thuộc tính `button` cho phép phát hiện nút chuột nào được dùng; nó được giải thích ngay bên dưới.

## [Nút chuột](#mouse-button)

Mục này cho biết cách biết chính xác người dùng bấm nút nào: trái, phải hay nút cuộn — nhờ thuộc tính `event.button`.

Các sự kiện liên quan đến click luôn có thuộc tính `button`, cho phép lấy chính xác nút chuột.

Ta thường không dùng nó cho `click` và `contextmenu`, vì `click` chỉ xảy ra trên click trái, còn `contextmenu` — chỉ trên click phải.

Ngược lại, các handler `mousedown` và `mouseup` có thể cần `event.button`, vì hai sự kiện này kích hoạt trên bất kỳ nút nào, nên `button` giúp phân biệt "right-mousedown" với "left-mousedown".

Các giá trị có thể có của `event.button` là:

| Trạng thái nút | `event.button` |
| --- | --- |
| Nút trái (primary) | 0 |
| Nút giữa (auxiliary) | 1 |
| Nút phải (secondary) | 2 |
| Nút X1 (back) | 3 |
| Nút X2 (forward) | 4 |

> **Cách đọc bảng này:** Mỗi dòng là một nút vật lý trên chuột và con số `event.button` trả về khi bấm nó — thuộc lòng số 0 (trái) và 2 (phải) là đủ dùng phần lớn thời gian.

Hầu hết các thiết bị chuột chỉ có nút trái và nút phải, vì vậy các giá trị thường gặp là `0` hoặc `2`. Các thiết bị cảm ứng cũng tạo ra các sự kiện tương tự khi người dùng chạm vào chúng.

Ngoài ra còn có thuộc tính `event.buttons` (số nhiều) chứa tất cả các nút đang được nhấn dưới dạng số nguyên, mỗi nút là một bit. Trong thực tế thuộc tính này rất hiếm khi được dùng, bạn có thể đọc chi tiết tại [MDN](https://developer.mozilla.org/en-US/docs/Web/api/MouseEvent/buttons) nếu cần.

`event.which` lỗi thời

Mã cũ có thể dùng thuộc tính `event.which` — cách cũ không chuẩn để lấy nút, với các giá trị:

- `event.which == 1` – nút trái,
- `event.which == 2` – nút giữa,
- `event.which == 3` – nút phải.

Hiện tại, `event.which` đã bị khai tử, ta không nên dùng nó nữa.

> **Tóm gọn 1 câu:** Dùng `event.button` để biết nút nào được bấm (0 trái, 2 phải), bỏ qua `event.which` đã lỗi thời.

## [Các phím điều khiển: shift, alt, ctrl và meta](#modifiers-shift-alt-ctrl-and-meta)

Mục này về các phím "phụ họa" (Shift, Alt, Ctrl, Cmd) bấm kèm chuột — biết cách đọc chúng, bạn làm được tính năng kiểu "Ctrl+click để chọn nhiều".

Tất cả các sự kiện chuột bao gồm thông tin về các phím điều khiển đang được nhấn.

Các thuộc tính sự kiện:

- `shiftKey`: `Shift`
- `altKey`: `Alt` (hoặc `Opt` đối với Mac)
- `ctrlKey`: `Ctrl`
- `metaKey`: `Cmd` đối với Mac

Chúng là `true` nếu phím tương ứng được nhấn trong suốt sự kiện.

Ví dụ, nút bên dưới chỉ hoạt động trên `Alt+Shift`+click:

```
<button id="button">Alt+Shift+Click on me!</button>

<script>
  button.onclick = function(event) {
    if (event.altKey && event.shiftKey) {
      alert('Hooray!');
    }
  };
</script>
```

Chú ý: trên Mac thường là `Cmd` thay vì `Ctrl`

Trên Windows và Linux có các phím điều khiển `Alt`, `Shift` và `Ctrl`. Trên Mac có thêm một phím nữa: `Cmd`, tương ứng với thuộc tính `metaKey`.

Trong hầu hết các ứng dụng, chỗ nào Windows/Linux dùng `Ctrl` thì trên Mac sẽ dùng `Cmd`.

Tức là: nơi người dùng Windows nhấn `Ctrl+Enter` hoặc `Ctrl+A`, người dùng Mac sẽ nhấn `Cmd+Enter` hoặc `Cmd+A`, và cứ thế.

Vì vậy, nếu ta muốn hỗ trợ các tổ hợp như `Ctrl`+click, thì trên Mac nên dùng `Cmd`+click — thuận tiện hơn cho người Mac.

Ngay cả khi ta muốn bắt người dùng Mac dùng `Ctrl`+click, điều đó cũng khá khó. Vấn đề là: click trái kèm `Ctrl` bị MacOS hiểu là *click phải*, và nó tạo ra sự kiện `contextmenu`, chứ không phải `click` như Windows/Linux.

Vì vậy, nếu muốn người dùng mọi hệ điều hành đều thoải mái, thì ngoài `ctrlKey` ta nên kiểm tra cả `metaKey`.

Với mã JS, điều đó nghĩa là ta nên kiểm tra `if (event.ctrlKey || event.metaKey)`.

Cũng có các thiết bị di động

Các tổ hợp phím tốt như một phần bổ trợ cho quy trình làm việc. Nếu người truy cập có bàn phím — chúng hoạt động.

Nhưng nếu thiết bị của họ không có bàn phím — thì phải có cách hoạt động mà không cần các phím điều khiển.

> **Tóm gọn 1 câu:** Đọc phím kèm chuột qua `shiftKey/altKey/ctrlKey/metaKey`, và luôn kiểm tra cả `ctrlKey || metaKey` để "nuôi" được người dùng Mac.

## [Tọa độ: clientX/Y, pageX/Y](#coordinates-clientx-y-pagex-y)

Mục này về vị trí con trỏ chuột — và điểm mấu chốt là có hai "hệ quy chiếu" khác nhau: tính theo cửa sổ hay theo cả tài liệu. Chọn nhầm hệ là vị trí tính sai khi trang được cuộn.

Tất cả các sự kiện chuột cung cấp tọa độ theo hai kiểu:

1. Tương đối cửa sổ: `clientX` và `clientY`.
2. Tương đối tài liệu: `pageX` và `pageY`.

Ta đã đề cập sự khác biệt giữa chúng trong chương [Coordinates](/coordinates).

Nói ngắn gọn: tọa độ tương đối tài liệu `pageX/Y` tính từ góc trên bên trái của tài liệu và không đổi khi trang cuộn; còn `clientX/Y` tính từ góc trên bên trái của cửa sổ hiện tại, nên sẽ đổi khi trang cuộn. Hãy nghĩ `pageX/Y` như cột mốc cây số trên quốc lộ, còn `clientX/Y` là vị trí bạn đang đứng trong xe.

Ví dụ, nếu cửa sổ kích thước 500x500 và chuột ở góc trên bên trái, thì `clientX` và `clientY` là `0`, bất kể trang cuộn thế nào.

Còn nếu chuột ở giữa, thì `clientX` và `clientY` là `250`, bất kể vị trí nào trong tài liệu. Về khía cạnh này, chúng giống `position:fixed`.

Di chuyển chuột qua ô nhập liệu để xem `clientX/clientY` (ví dụ nằm trong `iframe`, nên tọa độ tính theo `iframe` đó):

```
<input onmousemove="this.value=event.clientX+':'+event.clientY" value="Mouse over me">
```

> **Tóm gọn 1 câu:** `pageX/Y` neo vào tài liệu (không đổi khi cuộn), `clientX/Y` neo vào cửa sổ (đổi khi cuộn) — chọn hệ nào tùy việc bạn cần "neo" vào đâu.

## [Ngăn chặn chọn văn bản trên mousedown](#preventing-selection-on-mousedown)

Mục này xử lý một "tác dụng phụ" gây khó chịu: bạn đang làm giao diện kéo-thả hay click đúp, mà trình duyệt cứ bôi đen văn bản. Đây là cách tắt hành vi đó.

Click đúp có một tác dụng phụ có thể gây khó chịu trong một số giao diện: nó chọn (bôi đen) văn bản.

Ví dụ, click đúp vào văn bản bên dưới sẽ chọn nó ngoài handler của ta:

```
<span ondblclick="alert('dblclick')">Double-click me</span>
```

Nếu người dùng nhấn nút trái chuột và, chưa nhả ra, kéo chuột đi — cũng tạo ra lựa chọn, thường là không mong muốn.

Có nhiều cách để ngăn việc chọn, bạn có thể đọc trong chương [Selection and Range](/selection-range).

Riêng trường hợp này, cách hợp lý nhất là ngăn hành động mặc định của trình duyệt trên `mousedown`. Nó chặn được cả hai kiểu chọn trên:

```
Before...
<b ondblclick="alert('Click!')" onmousedown="return false">
  Double-click me
</b>
...After
```

Bây giờ phần tử in đậm không bị chọn khi click đúp, và nhấn nút trái trên nó cũng không bắt đầu việc chọn.

Xin lưu ý: văn bản bên trong vẫn có thể được chọn. Tuy nhiên, việc chọn phải bắt đầu không phải trên chính văn bản, mà trước hoặc sau nó. Thường thì điều đó ổn với người dùng.

Ngăn chặn sao chép

Nếu ta muốn vô hiệu hóa việc chọn để bảo vệ nội dung trang khỏi copy-paste, có thể dùng một sự kiện khác: `oncopy`.

```
<div oncopy="alert('Copying forbidden!');return false">
  Dear user,
  The copying is forbidden for you.
  If you know JS or HTML, then you can get everything from the page source though.
</div>
```

Nếu bạn thử sao chép một đoạn văn bản trong `<div>`, điều đó sẽ không thành công, vì hành động mặc định của `oncopy` đã bị chặn.

Tất nhiên người dùng vẫn có quyền truy cập vào mã HTML của trang và lấy nội dung từ đó — nhưng không phải ai cũng biết cách làm.

> **Tóm gọn 1 câu:** Muốn không bôi đen văn bản, chặn hành vi mặc định ngay trên `mousedown`; muốn chặn copy thì dùng `oncopy`.

## [Tổng kết](#summary)

Mục này gom lại toàn bộ kiến thức chương thành một trang "phao ôn thi" — đọc lại đây trước khi làm bài tập là đủ.

Các sự kiện chuột có các thuộc tính sau:

- Nút: `button`.
- Các phím điều khiển (`true` nếu được nhấn): `altKey`, `ctrlKey`, `shiftKey` và `metaKey` (Mac).

  - Nếu bạn muốn xử lý `Ctrl`, thì đừng quên người dùng Mac, họ thường sử dụng `Cmd`, vì vậy tốt hơn là kiểm tra `if (e.metaKey || e.ctrlKey)`.
- Tọa độ tương đối cửa sổ: `clientX/clientY`.
- Tọa độ tương đối tài liệu: `pageX/pageY`.

Hành động mặc định của trình duyệt đối với `mousedown` là chọn văn bản, nếu điều đó không tốt cho giao diện, thì nên ngăn chặn.

Trong chương tiếp theo, ta sẽ xem chi tiết các sự kiện theo sau chuyển động của con trỏ và cách theo dõi sự thay đổi của phần tử dưới nó.

> **Tóm gọn 1 câu:** Sự kiện chuột cung cấp: nút bấm (`button`), phím điều khiển (`*Key`), và tọa độ hai kiểu (`clientX/Y` theo cửa sổ, `pageX/Y` theo tài liệu).

---

---

## Bài tập

## [Bài tập](#tasks)

### [Danh sách có thể chọn](#selectable-list)

mức độ khó: 5

Bài tập cuối áp dụng cả chương vào một giao diện thật: danh sách chọn nhiều mục như trong trình quản lý tệp.

Tạo một danh sách mà các phần tử có thể được chọn, giống như trong các trình quản lý tệp.

- Một click lên một phần tử danh sách sẽ chọn duy nhất phần tử đó (thêm class `.selected`), bỏ chọn tất cả các phần tử khác.
- Nếu click kèm `Ctrl` (`Cmd` đối với Mac), thì việc chọn được chuyển đổi trên phần tử đó, nhưng các phần tử khác không bị thay đổi.

Bản demo:

P.S. Với bài tập này, có thể giả định các mục danh sách chỉ là văn bản thuần. Không có thẻ lồng nhau.

P.P.S. Hãy ngăn việc chọn văn bản mặc định của trình duyệt trên các lần click.

[Mở sandbox cho bài tập.](https://plnkr.co/edit/ui9gDeFAivtUxeQy?p=preview)

lời giải

[Mở lời giải trong sandbox.](https://plnkr.co/edit/uZH8Kfizo0xwn7Cb?p=preview)

> **Tóm gọn 1 câu:** Áp dụng cả chương: click chọn một, Ctrl/Cmd+click bật-tắt từng mục, và nhớ chặn chọn văn bản bằng `mousedown`.
