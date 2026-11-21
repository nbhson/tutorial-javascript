# Giao tiếp giữa các cửa sổ

> Source: [https://javascript.info/cross-window-communication](https://javascript.info/cross-window-communication)

<!-- fetched: 2026-09-14 -->

Chính sách "Same Origin" (cùng trang/web) hạn chế quyền truy cập giữa các cửa sổ và khung.

Hãy hình dung nó như nội quy chung cư. Cư dân tòa này không được tự tiện vào tòa kia.

Vì sao cần luật này? Tưởng tượng bạn mở hai tab: một tab `john-smith.com`, một tab `gmail.com`. Không ai muốn script của `john-smith.com` lục lọi thư trong `gmail.com`. Nên mục đích của chính sách này là bảo vệ người dùng khỏi đánh cắp thông tin.

## [Cùng origin (Same Origin)](#same-origin)

Mục này trả lời câu hỏi: hai trang web khi nào được coi là "người cùng nhà". Bạn cần biết điều đó để đoán được script nào đụng được vào script nào.

Hai URL gọi là có "cùng origin" khi chúng giống nhau ở 3 thứ: giao thức, miền và cổng.

Hãy xem origin như địa chỉ nhà. Thiếu giống một mục là coi như khác nhà.

Các URL sau đây đều có cùng origin:

- `http://site.com`
- `http://site.com/`
- `http://site.com/my/page.html`

Các URL sau đây thì không:

- `http://www.site.com` (miền khác: `www.` quan trọng)
- `http://site.org` (miền khác: `.org` quan trọng)
- `https://site.com` (giao thức khác: `https`)
- `http://site.com:8080` (cổng khác: `8080`)

Chính sách "Same Origin" quy định rằng:

- Có tham chiếu tới cửa sổ khác, ví dụ popup từ `window.open` hay cửa sổ trong `<iframe>`? Nếu cùng origin, bạn được làm mọi thứ với nó.
- Khác origin thì ngược lại. Không đụng được gì: biến, tài liệu, hết. Chỉ có một ngoại lệ là `location`: bạn được *ghi* (tức chuyển hướng người dùng), nhưng không được *đọc*. Nghĩa là không biết người dùng đang ở đâu. Không rò rỉ thông tin.

### [Trong thực tế: iframe](#in-action-iframe)

Mục này cho thấy Same Origin áp dụng vào `<iframe>` ra sao. Iframe là thứ bạn sẽ gặp rất nhiều khi nhúng trang khác vào trang của mình.

Thẻ `<iframe>` giống như một chiếc hộp kính đặt trong trang web. Bên trong là một cửa sổ riêng, có `document` và `window` riêng.

Chúng ta có thể truy cập chúng bằng các thuộc tính:

- `iframe.contentWindow` để lấy cửa sổ bên trong `<iframe>`.
- `iframe.contentDocument` để lấy tài liệu bên trong `<iframe>`, viết tắt của `iframe.contentWindow.document`.

Khi bạn đụng vào thứ gì trong hộp kính, trình duyệt sẽ "soi" xem iframe có cùng origin không. Khác origin thì từ chối (ghi `location` vẫn được phép).

Ví dụ, hãy thử đọc và ghi vào `<iframe>` từ origin khác:

```
<iframe src="https://example.com" id="iframe"></iframe>

<script>
  iframe.onload = function() {
    // chúng ta có thể lấy tham chiếu đến cửa sổ con
    let iframeWindow = iframe.contentWindow; // OK
    try {
      // ...nhưng không thể truy cập vào tài liệu bên trong nó
      let doc = iframe.contentDocument; // LỖI
    } catch(e) {
      alert(e); // Lỗi Bảo mật (origin khác)
    }

    // chúng ta cũng không thể ĐỌC URL của trang trong iframe
    try {
      // Không thể đọc URL từ đối tượng Location
      let href = iframe.contentWindow.location.href; // LỖI
    } catch(e) {
      alert(e); // Lỗi Bảo mật
    }

    // ...chúng ta có thể GHI vào location (và do đó tải thứ gì đó khác vào iframe)!
    iframe.contentWindow.location = '/'; // OK

    iframe.onload = null; // xóa trình xử lý, không chạy nó sau khi thay đổi location
  };
</script>
```

Mã ở trên hiển thị lỗi cho mọi thao tác, trừ:

- Lấy tham chiếu đến cửa sổ con `iframe.contentWindow` – được phép.
- Ghi vào `location`.

Ngược lại, nếu `<iframe>` có cùng origin, chúng ta thoải mái làm mọi thứ với nó:

```
<!-- iframe từ cùng trang web -->
<iframe src="/" id="iframe"></iframe>

<script>
  iframe.onload = function() {
    // chỉ cần làm bất cứ điều gì
    iframe.contentDocument.body.prepend("Xin chào, thế giới!");
  };
</script>
```

`iframe.onload` vs `iframe.contentWindow.onload`

Sự kiện `iframe.onload` (trên thẻ `<iframe>`) về cơ bản giống `iframe.contentWindow.onload` (trên cửa sổ nhúng). Cả hai đều kích hoạt khi iframe tải xong toàn bộ tài nguyên.

…Nhưng với iframe khác origin, chúng ta không đụng được `iframe.contentWindow.onload`. Nên cứ dùng `iframe.onload` cho an toàn.

> **Tóm gọn 1 câu:** Cùng origin thì cửa sổ với nhau như người một nhà, khác origin thì chỉ được gõ cửa qua `location` (ghi) — và origin gồm 3 thứ: giao thức, miền, cổng.

## [Cửa sổ trên các subdomain: document.domain](#windows-on-subdomains-document-domain)

Mục này chỉ cách "xích lại gần nhau" giữa các subdomain. Bạn cần nó khi vài trang con của cùng một trang lớn phải nói chuyện với nhau.

Theo định nghĩa, hai URL khác miền là khác origin.

Nhưng nếu các cửa sổ cùng miền cấp hai, ví dụ `john.site.com`, `peter.site.com` và `site.com` (miền cấp hai chung là `site.com`), chúng ta có thể bảo trình duyệt "nhắm mắt". Các cửa sổ được coi là "cùng origin" khi nói chuyện với nhau.

Cách làm: mỗi cửa sổ như vậy chạy mã:

```
document.domain = 'site.com';
```

Vậy là đủ. Giờ chúng tương tác thoải mái, không hạn chế. Chỉ áp dụng cho các trang cùng miền cấp hai thôi nhé.

Đã lỗi thời, nhưng vẫn hoạt động

Thuộc tính `document.domain` đang bị loại bỏ khỏi [specification](https://html.spec.whatwg.org/multipage/origin.html#relaxing-the-same-origin-restriction). Giao tiếp giữa các cửa sổ (postMessage, giới thiệu bên dưới) là giải pháp thay thế được khuyên dùng.

Tuy nhiên, hiện tại tất cả trình duyệt đều hỗ trợ nó. Và hỗ trợ sẽ được giữ trong tương lai, để không làm vỡ mã cũ đang dùng `document.domain`.

> **Tóm gọn 1 câu:** Các subdomain cùng miền cấp hai đặt `document.domain` giống nhau thì được coi là cùng origin — nhưng cách này đang lỗi thời.

## [Iframe: cạm bẫy document sai](#iframe-wrong-document-pitfall)

Mục này cảnh báo một bẫy kinh điển với iframe cùng origin: nhặt nhầm "tài liệu giả". Biết bẫy này sẽ cứu bạn khỏi những bug rất khó hiểu.

Khi iframe cùng origin và chúng ta đụng được `document` của nó, có một cạm bẫy. Nó không liên quan cross-origin, nhưng quan trọng cần biết.

Ngay khi vừa tạo, iframe lập tức có một tài liệu. Nhưng đó chưa phải tài liệu bạn chờ — tài liệu thật đang được nạp vào sau!

Giống như bước vào quán quá sớm: bàn đã có người ngồi, nhưng chưa phải bàn của bạn.

Vì vậy, nếu làm gì đó với tài liệu ngay lập tức, việc làm đó có thể bị mất.

Hãy xem:

```
<iframe src="/" id="iframe"></iframe>

<script>
  let oldDoc = iframe.contentDocument;
  iframe.onload = function() {
    let newDoc = iframe.contentDocument;
    // tài liệu đã tải không giống như ban đầu!
    alert(oldDoc == newDoc); // false
  };
</script>
```

Chúng ta không nên làm việc với tài liệu của iframe chưa tải. Đó là *tài liệu sai*. Gắn trình xử lý sự kiện lên nó thì bị bỏ qua hết.

Làm sao biết khoảnh khắc tài liệu đúng có mặt?

Chắc chắn nhất là khi `iframe.onload` kích hoạt. Nhưng nó chỉ chạy khi cả iframe với mọi tài nguyên tải xong.

Muốn bắt sớm hơn? Dùng `setInterval` kiểm tra:

```
<iframe src="/" id="iframe"></iframe>

<script>
  let oldDoc = iframe.contentDocument;

  // mỗi 100ms kiểm tra xem tài liệu có phải là mới không
  let timer = setInterval(() => {
    let newDoc = iframe.contentDocument;
    if (newDoc == oldDoc) return;

    alert("Tài liệu mới đã có!");

    clearInterval(timer); // hủy setInterval, không cần nó nữa
  }, 100);
</script>
```

> **Tóm gọn 1 câu:** Đừng đụng vào `document` của iframe chưa tải — đó là tài liệu giả; chờ `iframe.onload` hoặc dùng `setInterval` để bắt tài liệu thật.

## [Danh sách: window.frames](#collection-window-frames)

Mục này giới thiệu `window.frames` — danh bạ cho các khung. Nó giúp bạn tìm cửa sổ con theo số thứ tự hoặc theo tên.

Một cách khác để lấy đối tượng cửa sổ cho `<iframe>` – là lấy nó từ danh sách có tên `window.frames`:

- Theo số: `window.frames[0]` – đối tượng cửa sổ cho khung đầu tiên trong tài liệu.
- Theo tên: `window.frames.iframeName` – đối tượng cửa sổ cho khung có `name="iframeName"`.

Ví dụ:

```
<iframe src="/" style="height:80px" name="win" id="iframe"></iframe>

<script>
  alert(iframe.contentWindow == frames[0]); // true
  alert(iframe.contentWindow == frames.win); // true
</script>
```

Một iframe có thể chứa các iframe khác bên trong. Các đối tượng `window` tương ứng tạo thành một gia phả.

Các "liên hệ" trong gia phả là:

- `window.frames` – danh sách các cửa sổ "con" (đối với các khung lồng nhau).
- `window.parent` – tham chiếu đến cửa sổ "cha" (bên ngoài).
- `window.top` – tham chiếu đến cửa sổ trên cùng, "ông tổ" của tất cả.

Ví dụ:

```
window.frames[0].parent === window; // true
```

Thuộc tính `top` còn giúp kiểm tra trang có đang nằm trong khung hay không:

```
if (window == top) { // cửa sổ hiện tại == window.top?
  alert('Script đang chạy ở cửa sổ trên cùng, không phải trong khung');
} else {
  alert('Script đang chạy trong khung!');
}
```

> **Tóm gọn 1 câu:** `window.frames`, `window.parent`, `window.top` là ba "liên hệ" giúp đi lên đi xuống trong gia phả các khung.

## [Thuộc tính iframe "sandbox"](#the-sandbox-iframe-attribute)

Mục này giải thích thuộc tính `sandbox` — "phòng giam" cho iframe. Bạn cần nó khi phải nhúng mã không đáng tin cậy vào trang của mình.

Thuộc tính `sandbox` cho phép khóa bớt một số hành vi bên trong `<iframe>`, để nó không chạy mã đáng ngờ. Nó "sandbox" iframe bằng cách coi nó đến từ origin khác và/hoặc áp thêm hạn chế.

Có một "tập hợp mặc định" các hạn chế áp dụng cho `<iframe sandbox src="...">`. Muốn nới lỏng chỗ nào, liệt kê chỗ đó bằng dấu cách: `<iframe sandbox="allow-forms allow-popups">`.

Nói cách khác: `sandbox` trống là khóa chặt nhất. Danh sách sau nó là những ổ khóa ta chọn tháo.

Đây là danh sách các hạn chế:

`allow-same-origin`
:   Theo mặc định, `"sandbox"` ép iframe vào trạng thái "origin khác", kể cả khi `src` trỏ tới cùng trang web. Script trong đó dính đủ mọi hạn chế theo đó. Tùy chọn này gỡ khóa đó.

`allow-top-navigation`
:   Cho phép `iframe` thay đổi `parent.location`.

`allow-forms`
:   Cho phép gửi biểu mẫu từ `iframe`.

`allow-scripts`
:   Cho phép chạy script từ `iframe`.

`allow-popups`
:   Cho phép `window.open` popup từ `iframe`

Xem [tài liệu](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe) để biết thêm.

Ví dụ dưới đây minh họa một iframe sandboxed với tập hợp hạn chế mặc định: `<iframe sandbox src="...">`. Nó có một số JavaScript và biểu mẫu.

Xin lưu ý rằng không có gì hoạt động. Vì vậy, tập hợp mặc định thực sự nghiêm ngặt:

Kết quả

index.html

sandboxed.html

```
<!doctype html>
<html>

<head>
  <meta charset="UTF-8">
</head>

<body>

  <div>iframe bên dưới có thuộc tính <code>sandbox</code>.</div>

  <iframe sandbox src="sandboxed.html" style="height:60px;width:90%"></iframe>

</body>
</html>
```

```
<!doctype html>
<html>

<head>
  <meta charset="UTF-8">
</head>

<body>

  <button onclick="alert(123)">Nhấp để chạy script (không hoạt động)</button>

  <form action="http://google.com">
    <input type="text">
    <input type="submit" value="Gửi (không hoạt động)">
  </form>

</body>
</html>
```

Xin lưu ý:

Mục đích của `"sandbox"` chỉ là *thêm hạn chế*. Nó không thể bớt hạn chế. Đặc biệt, không thể nới lỏng same-origin nếu iframe vốn đến từ origin khác.

> **Tóm gọn 1 câu:** `sandbox` là phòng giam cho iframe: mặc định khóa chặt, muốn tháo ổ khóa nào phải liệt kê ra — và chỉ thêm khóa được, không bớt khóa được.

## [Giao tiếp giữa các cửa sổ](#cross-window-messaging)

Mục này dạy `postMessage` — "dịch vụ chuyển thư" giữa các cửa sổ. Nó hoạt động kể cả khi hai bên khác origin, miễn cả hai đồng ý.

Giao diện `postMessage` cho phép các cửa sổ trò chuyện với nhau bất kể origin.

Đây là cách đi vòng qua chính sách "Same Origin". Cửa sổ từ `john-smith.com` nói chuyện được với `gmail.com` và trao đổi thông tin. Nhưng chỉ khi cả hai đồng ý và tự gọi các hàm JavaScript tương ứng. Nhờ đó vẫn an toàn cho người dùng.

Giao diện có hai phần.

### [postMessage](#postmessage)

Cửa sổ muốn gửi thư thì gọi phương thức [postMessage](https://developer.mozilla.org/en-US/docs/Web/API/Window.postMessage) của cửa sổ nhận. Nói cách khác, muốn gửi tin nhắn tới `win`, hãy gọi `win.postMessage(data, targetOrigin)`.

Các đối số:

`data`
:   Dữ liệu để gửi. Đối tượng nào cũng được. Dữ liệu được sao chép bằng "thuật toán serialization có cấu trúc" — như photo công chứng: bên nhận được bản riêng, không dùng chung bản gốc. IE chỉ hỗ trợ chuỗi, nên với đối tượng phức tạp hãy `JSON.stringify` để hỗ trợ trình duyệt đó.

`targetOrigin`
:   Chỉ định origin mà cửa sổ nhận phải có. Nhờ đó, chỉ cửa sổ từ đúng origin mới nhận được tin nhắn.

`targetOrigin` là biện pháp an toàn. Nhớ nhé: nếu cửa sổ nhận khác origin, chúng ta không đọc được `location` của nó. Nên chúng ta không chắc trang nào đang mở trong cửa sổ đó: người dùng có thể đã lướt đi chỗ khác, và cửa sổ gửi không hề hay biết.

Chỉ định `targetOrigin` đảm bảo: thư chỉ được nhận nếu cửa sổ vẫn ở đúng trang. Quan trọng khi dữ liệu nhạy cảm.

Ví dụ, ở đây `win` sẽ chỉ nhận tin nhắn nếu nó có tài liệu từ origin `http://example.com`:

```
<iframe src="http://example.com" name="example">

<script>
  let win = window.frames.example;

  win.postMessage("message", "http://example.com");
</script>
```

Nếu không muốn kiểm tra đó, đặt `targetOrigin` thành `*`.

```
<iframe src="http://example.com" name="example">

<script>
  let win = window.frames.example;

  win.postMessage("message", "*");
</script>
```

> **Tóm gọn 1 câu:** Gửi thư bằng `win.postMessage(data, targetOrigin)` — `targetOrigin` là trạm gác kiểm tra người nhận có đúng người không.

### [onmessage](#onmessage)

Mục này nói về phía nhận thư. Cửa sổ nhận cần gắn trình xử lý cho sự kiện `message`, và nên kiểm tra người gửi trước khi tin.

Để nhận tin nhắn, cửa sổ mục tiêu cần có trình xử lý trên sự kiện `message`. Nó kích hoạt khi `postMessage` được gọi (và kiểm tra `targetOrigin` thành công).

Đối tượng sự kiện có các thuộc tính đặc biệt:

`data`
:   Dữ liệu từ `postMessage` — món quà trong thùng thư.

`origin`
:   Origin của người gửi, ví dụ `http://javascript.info`.

`source`
:   Tham chiếu đến cửa sổ người gửi. Muốn trả lời thì gọi ngay `source.postMessage(...)`.

Để gán trình xử lý đó, chúng ta phải dùng `addEventListener`. Cú pháp gọn `window.onmessage` không hoạt động.

Đây là một ví dụ:

```
window.addEventListener("message", function(event) {
  if (event.origin != 'http://javascript.info') {
    // thứ gì đó từ miền không xác định, hãy bỏ qua nó
    return;
  }

  alert( "Đã nhận: " + event.data );

  // có thể gửi tin nhắn lại bằng event.source.postMessage(...)
});
```

Ví dụ đầy đủ:

Kết quả

iframe.html

index.html

```
<!doctype html>
<html>

<head>
  <meta charset="UTF-8">
</head>

<body>

  Nhận iframe.
  <script>
    window.addEventListener('message', function(event) {
      alert(`Đã nhận ${event.data} từ ${event.origin}`);
    });
  </script>

</body>
</html>
```

```
<!doctype html>
<html>

<head>
  <meta charset="UTF-8">
</head>

<body>

  <form id="form">
    <input type="text" placeholder="Nhập tin nhắn" name="message">
    <input type="submit" value="Nhấp để gửi">
  </form>

  <iframe src="iframe.html" id="iframe" style="display:block;height:60px"></iframe>

  <script>
    form.onsubmit = function() {
      iframe.contentWindow.postMessage(this.message.value, '*');
      return false;
    };
  </script>

</body>
</html>
```

> **Tóm gọn 1 câu:** Bên nhận lắng nghe qua `addEventListener("message", ...)`, đọc `event.data`, và kiểm tra `event.origin` trước khi tin.

## [Tóm tắt](#summary)

Muốn gọi phương thức hay đụng vào nội dung của cửa sổ khác, trước hết phải có "tấm danh thiếp" — tham chiếu đến nó.

Đối với popup, chúng ta có các tham chiếu sau:

- Từ cửa sổ opener: `window.open` – mở cửa sổ mới và trả về tham chiếu đến nó,
- Từ popup: `window.opener` – là tham chiếu đến cửa sổ opener từ một popup.

Đối với iframe, chúng ta có thể truy cập cửa sổ cha/con bằng cách sử dụng:

- `window.frames` – danh sách các đối tượng cửa sổ lồng nhau,
- `window.parent`, `window.top` là các tham chiếu đến cửa sổ cha và cửa sổ trên cùng,
- `iframe.contentWindow` là cửa sổ bên trong thẻ `<iframe>`.

Nếu các cửa sổ cùng origin (host, cổng, giao thức), chúng là người một nhà. Làm gì cũng được với nhau.

Nếu không, chỉ các hành động sau là có thể:

- Thay đổi `location` của cửa sổ khác (truy cập chỉ ghi).
- Gửi tin nhắn đến nó.

Các ngoại lệ là:

- Các cửa sổ chia sẻ cùng miền cấp hai: `a.site.com` và `b.site.com`. Sau đó, đặt `document.domain='site.com'` trong cả hai đặt chúng vào trạng thái "cùng origin".
- Nếu một iframe có thuộc tính `sandbox`, nó bị buộc vào trạng thái "origin khác", trừ khi `allow-same-origin` được chỉ định trong giá trị thuộc tính. Điều đó có thể được sử dụng để chạy mã không đáng tin cậy trong iframe từ cùng trang web.

Giao diện `postMessage` cho phép hai cửa sổ với mọi origin trò chuyện với nhau:

1. Người gửi gọi `targetWin.postMessage(data, targetOrigin)`.
2. Nếu `targetOrigin` không phải là `'*'`, thì trình duyệt kiểm tra xem cửa sổ `targetWin` có origin là `targetOrigin` không.
3. Nếu đúng như vậy, thì `targetWin` kích hoạt sự kiện `message` với các thuộc tính đặc biệt:

   - `origin` – origin của cửa sổ người gửi (như `http://my.site.com`)
   - `source` – tham chiếu đến cửa sổ người gửi.
   - `data` – dữ liệu, bất kỳ đối tượng nào ở mọi nơi ngoại trừ IE chỉ hỗ trợ chuỗi.

   Chúng ta nên sử dụng `addEventListener` để đặt trình xử lý cho sự kiện này bên trong cửa sổ mục tiêu.

> **Tóm gọn 1 câu:** Có tham chiếu + cùng origin thì làm được mọi thứ; khác origin thì chỉ ghi `location` hoặc gửi thư qua `postMessage`.
