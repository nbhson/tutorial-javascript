# Bàn phím (Keyboard): keydown và keyup

> Source: [https://javascript.info/keyboard-events](https://javascript.info/keyboard-events)

<!-- fetched: 2026-09-14 -->

Trước khi đến với bàn phím, xin lưu ý: trên các thiết bị hiện đại có nhiều cách khác để "nhập dữ liệu". Ví dụ, mọi người dùng nhận dạng giọng nói (đặc biệt trên thiết bị di động) hoặc copy/paste bằng chuột.

Vì vậy, nếu chúng ta muốn theo dõi mọi kiểu nhập liệu vào một ô `<input>`, chỉ dựa vào keyboard events là không đủ. Có một sự kiện tên là `input` để theo dõi mọi thay đổi của ô `<input>`, bằng mọi cách nhập. Với việc đó thì nó là lựa chọn tốt hơn. Chúng ta sẽ đề cập đến nó sau trong chương [Events: change, input, cut, copy, paste](/events-change-input).

Keyboard events nên được dùng khi chúng ta muốn xử lý hành động bàn phím (bàn phím ảo cũng tính). Ví dụ: phản ứng với các phím mũi tên `Up`, `Down` hoặc các hotkey (bao gồm tổ hợp phím). Nói cách khác: dùng keyboard events khi bạn quan tâm "người dùng bấm phím nào", không phải "họ nhập nội dung gì".

## [Teststand](#keyboard-test-stand)

Mục này cung cấp một "bàn thử phím" để bạn tự bấm và xem sự kiện phát ra như thế nào. Dùng nó trước khi đọc tiếp sẽ dễ hiểu hơn nhiều.

Để hiểu rõ hơn về các keyboard events, bạn có thể sử dụng teststand bên dưới.

Thử các tổ hợp phím khác nhau trong ô văn bản.

Result

script.js

style.css

index.html

```
kinput.onkeydown = kinput.onkeyup = kinput.onkeypress = handle;

let lastTime = Date.now();

function handle(e) {
  if (form.elements[e.type + 'Ignore'].checked) return;

  area.scrollTop = 1e6;

  let text = e.type +
    ' key=' + e.key +
    ' code=' + e.code +
    (e.shiftKey ? ' shiftKey' : '') +
    (e.ctrlKey ? ' ctrlKey' : '') +
    (e.altKey ? ' altKey' : '') +
    (e.metaKey ? ' metaKey' : '') +
    (e.repeat ? ' (repeat)' : '') +
    "\n";

  if (area.value && Date.now() - lastTime > 250) {
    area.value += new Array(81).join('-') + '\n';
  }
  lastTime = Date.now();

  area.value += text;

  if (form.elements[e.type + 'Stop'].checked) {
    e.preventDefault();
  }
}
```

```
#kinput {
  font-size: 150%;
  box-sizing: border-box;
  width: 95%;
}

#area {
  width: 95%;
  box-sizing: border-box;
  height: 250px;
  border: 1px solid black;
  display: block;
}

form label {
  display: inline;
  white-space: nowrap;
}
```

```
<!DOCTYPE HTML>
<html>

<head>
  <meta charset="utf-8">
  <link rel="stylesheet" href="style.css">
</head>

<body>

  <form id="form" onsubmit="return false">

    Prevent default for:
    <label>
      <input type="checkbox" name="keydownStop" value="1"> keydown</label>
    <label>
      <input type="checkbox" name="keyupStop" value="1"> keyup</label>

    <p>
      Ignore:
      <label>
        <input type="checkbox" name="keydownIgnore" value="1"> keydown</label>
      <label>
        <input type="checkbox" name="keyupIgnore" value="1"> keyup</label>
    </p>

    <p>Focus on the input field and press a key.</p>

    <input type="text" placeholder="Press keys here" id="kinput">

    <textarea id="area" readonly></textarea>
    <input type="button" value="Clear" onclick="area.value = ''" />
  </form>
  <script src="script.js"></script>

</body>
</html>
```

> **Tóm gọn 1 câu:** Teststand ghi lại mọi sự kiện keydown/keyup kèm `key`, `code` và các phím bổ trợ — dùng nó để thí nghiệm trước khi đọc lý thuyết.

## [Keydown và keyup](#keydown-and-keyup)

Mục này giới thiệu hai sự kiện cốt lõi của bàn phím: một khi bấm xuống, một khi nhả ra. Mọi logic bàn phím đều xoay quanh cặp sự kiện này.

Các sự kiện `keydown` xảy ra khi một phím được nhấn xuống, và sau đó `keyup` – khi nó được nhả ra. Giống như bấm chuông cửa: lúc bấm là `keydown`, lúc buông là `keyup`.

### [event.code và event.key](#event-code-and-event-key)

Mục này phân biệt hai thuộc tính quan trọng nhất của sự kiện bàn phím: một cho biết "ký tự gì", một cho biết "phím vật lý nào". Chọn sai thuộc tính là hotkey hỏng cho người dùng khác ngôn ngữ.

Thuộc tính `key` của đối tượng sự kiện cho phép lấy ký tự, trong khi thuộc tính `code` cho phép lấy "mã phím vật lý". Ví von: `key` là "lời người dùng muốn nói", còn `code` là "công tắc vật lý họ vừa bấm".

Ví dụ, cùng một phím `Z` có thể được nhấn với hoặc không có `Shift`. Điều đó cho chúng ta hai ký tự khác nhau: lowercase `z` và uppercase `Z`.

`event.key` chính xác là ký tự, và nó sẽ khác. Nhưng `event.code` thì giống nhau:

| Key | `event.key` | `event.code` |
| --- | --- | --- |
| `Z` | `z` (lowercase) | `KeyZ` |
| `Shift+Z` | `Z` (uppercase) | `KeyZ` |

> **Cách đọc bảng này:** Hai dòng là cùng một phím Z bấm với và không có Shift; cột `key` đổi theo ký tự in hoa/thường, còn cột `code` giữ nguyên vì phím vật lý không đổi.

Nếu người dùng làm việc với nhiều ngôn ngữ, thì chuyển sang ngôn ngữ khác sẽ tạo ra một ký tự hoàn toàn khác thay vì `"Z"`. Điều đó sẽ trở thành giá trị của `event.key`, trong khi `event.code` luôn giống nhau: `"KeyZ"`.

"KeyZ" và các key codes khác

Mỗi key có một code phụ thuộc vào vị trí của nó trên bàn phím. Các key codes được mô tả trong [UI Events code specification](https://www.w3.org/TR/uievents-code/).

Ví dụ:

- Letter keys có codes `"Key<letter>"`: `"KeyA"`, `"KeyB"` v.v.
- Digit keys có codes: `"Digit<number>"`: `"Digit0"`, `"Digit1"` v.v.
- Special keys được mã hóa theo tên của chúng: `"Enter"`, `"Backspace"`, `"Tab"` v.v.

Có nhiều keyboard layouts phổ biến, và specification đưa ra key codes cho mỗi layout.

Đọc [alphanumeric section of the spec](https://www.w3.org/TR/uievents-code/#key-alphanumeric-section) để biết thêm codes, hoặc đơn giản là bấm thử một phím trên [teststand](#keyboard-test-stand) bên trên.

Case matters: `"KeyZ"`, không phải `"keyZ"`

Có vẻ hiển nhiên, nhưng mọi người vẫn mắc lỗi. Code giống tên riêng: viết sai chữ hoa là "người lạ" ngay.

Hãy tránh các lỗi đánh máy: đó là `KeyZ`, không phải `keyZ`. Phép kiểm tra như `event.code=="keyZ"` sẽ không hoạt động: chữ cái đầu tiên của `"Key"` phải viết hoa.

Nếu một key không tạo ra bất kỳ ký tự nào? Ví dụ, `Shift` hoặc `F1`. Đối với những key đó, `event.key` thường bằng với `event.code`:

| Key | `event.key` | `event.code` |
| --- | --- | --- |
| `F1` | `F1` | `F1` |
| `Backspace` | `Backspace` | `Backspace` |
| `Shift` | `Shift` | `ShiftRight` hoặc `ShiftLeft` |

> **Cách đọc bảng này:** Đây là các phím "không sinh ký tự" — `key` và `code` trùng nhau, riêng Shift có hai bản trái/phải nên `code` phân biệt được bấm phím nào.

Xin lưu ý rằng `event.code` chỉ định chính xác phím nào được nhấn. Ví dụ, hầu hết các bàn phím có hai phím `Shift`: một bên trái và một bên phải. `event.code` cho biết chính xác phím nào đã được bấm, còn `event.key` chịu trách nhiệm cho "nghĩa" của phím: nó là gì (một "Shift").

Hãy nói chúng ta muốn xử lý một hotkey: `Ctrl+Z` (hoặc `Cmd+Z` trên Mac). Hầu hết các text editors gắn hành động "Undo" vào nó. Chúng ta có thể đặt một listener vào `keydown` và kiểm tra phím nào được bấm.

Có một dilemma ở đây: trong listener như vậy, chúng ta nên kiểm tra `event.key` hay `event.code`? Câu trả lời không có một bên đúng tuyệt đối — đọc tiếp hai góc nhìn dưới đây.

Một mặt, giá trị của `event.key` là một ký tự, nó thay đổi tùy theo ngôn ngữ. Nếu người truy cập có nhiều ngôn ngữ trong OS và chuyển đổi giữa chúng, cùng một phím tạo ra các ký tự khác nhau. Vì vậy kiểm tra `event.code` là hợp lý, nó luôn giống nhau.

Như sau:

```
document.addEventListener('keydown', function(event) {
  if (event.code == 'KeyZ' && (event.ctrlKey || event.metaKey)) {
    alert('Undo!')
  }
});
```

Mặt khác, có một vấn đề với `event.code`. Đối với các keyboard layouts khác nhau, cùng một phím vật lý có thể mang ký tự khác nhau.

Ví dụ, đây là US layout ("QWERTY") và German layout ("QWERTZ") bên dưới (từ Wikipedia):

![](/article/keyboard-events/us-layout.svg)

![](/article/keyboard-events/german-layout.svg)

Đối với cùng một key, US layout có "Z", trong khi German layout có "Y" (các chữ cái bị hoán đổi).

Theo đúng nghĩa, `event.code` sẽ bằng `KeyZ` đối với những người có German layout khi họ nhấn `Y`.

Nếu chúng ta kiểm tra `event.code == 'KeyZ'` trong mã của chúng ta, thì đối với những người có German layout, bài kiểm tra đó sẽ vượt qua khi họ nhấn `Y`.

Điều đó nghe có vẻ thực sự kỳ lạ, nhưng đúng như vậy. [Specification](https://www.w3.org/TR/uievents-code/#table-key-code-alphanumeric-writing-system) nêu rõ hành vi như vậy.

Vì vậy, `event.code` có thể khớp với một ký tự sai cho layout không mong muốn. Cùng các chữ cái ở các layouts khác nhau có thể ánh xạ đến các phím vật lý khác nhau, dẫn đến các codes khác nhau. May mắn thay, điều đó chỉ xảy ra với một vài codes, ví dụ `keyA`, `keyQ`, `keyZ` (như chúng ta đã thấy), và không xảy ra với các special keys như `Shift`. Bạn có thể tìm danh sách trong [specification](https://www.w3.org/TR/uievents-code/#table-key-code-alphanumeric-writing-system).

Để theo dõi đáng tin cậy các ký tự phụ thuộc vào layout, `event.key` có thể là cách tốt hơn.

Mặt khác, `event.code` có lợi thế luôn giống nhau, liên kết với vị trí phím vật lý. Vì vậy, các hotkeys dựa vào nó hoạt động tốt ngay cả khi chuyển đổi ngôn ngữ.

Chúng ta muốn xử lý các phím phụ thuộc vào layout? Thì `event.key` là cách để đi.

Hoặc chúng ta muốn một hotkey hoạt động ngay cả sau khi chuyển đổi ngôn ngữ? Thì `event.code` có thể tốt hơn.

> **Tóm gọn 1 câu:** `key` là ký tự (đổi theo ngôn ngữ/layout), `code` là phím vật lý (ổn định khi đổi ngôn ngữ nhưng có thể lệch ký tự trên layout lạ) — chọn theo mục đích của hotkey.

## [Auto-repeat](#auto-repeat)

Mục này giải thích hiện tượng "giữ phím": tại sao bạn nhận được hàng loạt `keydown` mà chỉ một `keyup`.

Nếu một phím được giữ đủ lâu, nó bắt đầu "auto-repeat": `keydown` kích hoạt lại và lại, và sau đó khi được nhả ra, chúng ta cuối cùng nhận được `keyup`. Giống như giữ chuông cửa: tiếng chuông kêu liên tục cho đến khi buông tay. Vì vậy, rất bình thường khi có nhiều `keydown` và một `keyup` duy nhất.

Đối với các sự kiện do auto-repeat tạo ra, đối tượng sự kiện có thuộc tính `event.repeat` được đặt thành `true` — dùng nó để bỏ qua các lần lặp nếu cần.

> **Tóm gọn 1 câu:** Giữ phím gây ra nhiều `keydown` liên tiếp với `event.repeat == true`, cuối cùng chỉ có một `keyup` khi nhả.

## [Default actions](#default-actions)

Mục này cho biết bàn phím mặc định "làm sẵn" những gì, và làm sao chặn hành vi đó khi cần.

Default actions khác nhau, vì có nhiều thứ có thể được khởi tạo bởi bàn phím:

Ví dụ:

- Một ký tự xuất hiện trên màn hình (kết quả rõ ràng nhất).
- Một ký tự bị xóa (phím `Delete`).
- Trang được scroll (`PageDown` key).
- Browser mở dialog "Save Page" (`Ctrl+S`)
- …và cứ thế.

Ngăn chặn default action trên `keydown` có thể hủy bỏ hầu hết chúng, ngoại trừ các special keys dựa trên OS. Ví dụ, trên Windows `Alt+F4` đóng cửa sổ browser hiện tại. Và không có cách nào để dừng nó bằng cách ngăn chặn default action trong JavaScript — phím này nằm "trên luật" của hệ điều hành.

Ví dụ, `<input>` bên dưới mong đợi một số điện thoại, vì vậy nó không chấp nhận các key ngoại trừ digits, `+`, `()` hoặc `-`:

```
<script>
function checkPhoneKey(key) {
  return (key >= '0' && key <= '9') || ['+','(',')','-'].includes(key);
}
</script>
<input onkeydown="return checkPhoneKey(event.key)" placeholder="Phone, please" type="tel">
```

Handler `onkeydown` ở đây sử dụng `checkPhoneKey` để kiểm tra key được nhấn. Nếu nó hợp lệ (từ `0..9` hoặc một trong `+-()`), thì nó trả về `true`, ngược lại `false`.

Như chúng ta biết, giá trị `false` được trả về từ handler sự kiện gán bằng DOM property hoặc attribute, chẳng hạn như trên, ngăn chặn default action, vì vậy không có gì xuất hiện trong `<input>` đối với các key không vượt qua bài kiểm tra. (Giá trị `true` được trả về không ảnh hưởng gì, chỉ `false` mới có tác dụng.)

Xin lưu ý rằng các special keys, chẳng hạn như `Backspace`, `Left`, `Right`, không hoạt động trong input. Đó là tác dụng phụ của bộ lọc nghiêm ngặt `checkPhoneKey` — cửa hàng kiểm tra quá gắt thì cả khách tử tế cũng bị đuổi. Các key này khiến nó trả về `false`.

Hãy nới lỏng bộ lọc một chút bằng cách cho phép các phím mũi tên `Left`, `Right` và `Delete`, `Backspace`:

```
<script>
function checkPhoneKey(key) {
  return (key >= '0' && key <= '9') ||
    ['+','(',')','-','ArrowLeft','ArrowRight','Delete','Backspace'].includes(key);
}
</script>
<input onkeydown="return checkPhoneKey(event.key)" placeholder="Phone, please" type="tel">
```

Bây giờ arrows và deletion hoạt động tốt.

Mặc dù chúng ta có bộ lọc key, người dùng vẫn có thể nhập bất kỳ thứ gì bằng chuột với right-click + Paste. Các thiết bị di động cung cấp các cách nhập khác. Vì vậy, bộ lọc keyboard không 100% đáng tin cậy — như kiểm tra hành lý bằng mắt thường mà bỏ quên túi xách.

Cách tiếp cận thay thế là theo dõi sự kiện `oninput` – nó kích hoạt *sau khi* có bất kỳ sửa đổi nào. Ở đó chúng ta có thể kiểm tra `input.value` mới và sửa nó/làm nổi bật `<input>` khi không hợp lệ. Hoặc dùng cả hai event handlers cùng nhau.

> **Tóm gọn 1 câu:** Lọc key trên `keydown` chỉ là lớp surface: paste và mobile vẫn vượt qua — kiểm tra lại bằng `oninput` để chắc chắn.

## [Legacy](#legacy)

Mục này về các sự kiện và thuộc tính thời trước, chỉ cần nhận ra để không dùng nhầm khi đọc code cũ.

Trong quá khứ, có một sự kiện `keypress`, và cũng có các thuộc tính `keyCode`, `charCode`, `which` của đối tượng sự kiện.

Có quá nhiều sự không tương thích giữa các browser khi làm việc với chúng, đến nỗi các nhà phát triển specification không còn cách nào khác ngoài việc deprecated tất cả và tạo ra các sự kiện mới, hiện đại (được mô tả ở trên trong chương này). Mã cũ vẫn chạy, vì các browser tiếp tục hỗ trợ, nhưng không cần thiết phải dùng chúng nữa.

> **Tóm gọn 1 câu:** `keypress`, `keyCode`, `charCode`, `which` là cổ vật đã deprecated — gặp trong code cũ thì hiểu, code mới thì dùng `key`/`code`.

## [Mobile Keyboards](#mobile-keyboards)

Mục này cảnh báo về bàn phím ảo trên điện thoại: sự kiện bàn phím ở đó không đáng tin, nên đừng xây logic quan trọng dựa trên nó.

Khi sử dụng virtual/mobile keyboards (tên chính thức là IME — Input-Method Editor), tiêu chuẩn W3C tuyên bố rằng [`e.keyCode` của KeyboardEvent nên là `229`](https://www.w3.org/TR/uievents/#determine-keydown-keyup-keyCode) và [`e.key` nên là `"Unidentified"`](https://www.w3.org/TR/uievents-key/#key-attr-values).

Trong khi một số keyboards như vậy có thể vẫn dùng giá trị đúng cho `e.key`, `e.code`, `e.keyCode`… khi bấm các phím nhất định như arrows hoặc backspace, không có bảo đảm gì. Vì vậy, logic keyboard của bạn có thể không luôn hoạt động trên thiết bị di động.

> **Tóm gọn 1 câu:** Trên bàn phím ảo (IME), `keyCode` thường là `229` và `key` là `"Unidentified"` — theo dõi input bằng sự kiện `input` thay vì keyboard events.

## [Tổng kết](#summary)

Phần này gom lại mọi thứ đã học thành vài dòng cần nhớ trước khi làm bài tập.

Nhấn một phím luôn tạo ra một keyboard event, bất kể đó là phím ký tự hay special keys như `Shift`, `Ctrl` v.v. Ngoại lệ duy nhất là phím `Fn` đôi khi xuất hiện trên laptop — không có keyboard event nào cho nó, vì nó thường được xử lý ở mức thấp hơn OS.

Các keyboard events:

- `keydown` – khi nhấn key (auto-repeats nếu key được nhấn trong thời gian dài),
- `keyup` – khi nhả key.

Các thuộc tính keyboard event chính:

- `code` – "key code" (`"KeyA"`, `"ArrowLeft"` và v.v.), đặc thù cho vị trí physical của key trên keyboard.
- `key` – ký tự (`"A"`, `"a"` và v.v.), đối với các non-character keys, chẳng hạn như `Esc`, thường có cùng giá trị với `code`.

Trong quá khứ, các keyboard events đôi khi được sử dụng để theo dõi user input trong các form fields. Điều đó không đáng tin cậy, vì input có thể đến từ nhiều nguồn khác nhau. Chúng ta có các sự kiện `input` và `change` để xử lý bất kỳ input nào (được đề cập sau trong chương [Events: change, input, cut, copy, paste](/events-change-input)). Chúng kích hoạt sau bất kỳ loại input nào, bao gồm cả copy-pasting hoặc speech recognition.

Chúng ta nên sử dụng các keyboard events khi chúng ta thực sự muốn bàn phím. Ví dụ, để phản ứng với hotkeys hoặc special keys.

> **Tóm gọn 1 câu:** `keydown`/`keyup` cho mọi phím, `key` là ký tự còn `code` là phím vật lý — nhưng để theo dõi nội dung nhập thì dùng sự kiện `input`/`change`.

---

---

## Bài tập

## [Bài tập](#tasks)

### [Extended hotkeys](#extended-hotkeys)

mức độ khó: 5

Bài tập này luyện việc theo dõi nhiều phím cùng lúc — nền tảng của mọi tổ hợp hotkey.

Tạo một hàm `runOnKeys(func, code1, code2, ... code_n)` chạy `func` khi các phím có codes `code1`, `code2`, …, `code_n` được bấm đồng thời.

Ví dụ, mã bên dưới hiển thị `alert` khi `"Q"` và `"W"` được nhấn cùng nhau (bất kỳ ngôn ngữ nào, với hoặc không có CapsLock)

```
runOnKeys(
  () => alert("Hello!"),
  "KeyQ",
  "KeyW"
);
```

[Demo trong cửa sổ mới](https://en.js.cx/task/check-sync-keydown/solution/)

lời giải

Chúng ta nên sử dụng hai handlers: `document.onkeydown` và `document.onkeyup`. Hãy tưởng tượng `pressed` như cuốn danh sách khách đang ở trong phòng: check-in thì thêm tên, check-out thì xóa tên.

Hãy tạo một set `pressed = new Set()` để giữ các phím đang được nhấn hiện tại.

Handler đầu tiên thêm vào nó, trong khi handler thứ hai xóa khỏi nó. Mỗi lần trên `keydown` chúng ta kiểm tra xem đã có đủ các phím cần thiết hay chưa, và chạy function nếu đúng như vậy.

> **Tóm gọn 1 câu:** Giữ danh sách phím đang bấm trong một `Set` — thêm ở `keydown`, xóa ở `keyup`, và chạy `func` khi set chứa đủ các code yêu cầu.

[Mở solution trong sandbox.](https://plnkr.co/edit/hEVU2vpjFxTqkowk?p=preview)
