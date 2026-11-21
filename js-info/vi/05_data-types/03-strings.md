# Chuỗi (Strings)

> Nguồn: [https://javascript.info/string](https://javascript.info/string)

<!-- fetched: 2026-09-14 -->

Trong JavaScript, chữ nghĩa (văn bản) được lưu dưới dạng strings — tạm hiểu là "chuỗi ký tự". Hãy nghĩ như một sợi dây chuyền: mỗi ký tự là một hạt cài trên dây. JavaScript không có kiểu riêng cho một ký tự đơn lẻ; một ký tự cũng chỉ là chuỗi dài 1.

Bên trong, strings luôn được lưu theo chuẩn [UTF-16](https://en.wikipedia.org/wiki/UTF-16). Cái chuẩn này "đi theo" chuỗi, không phụ thuộc encoding của trang web. Giống như bạn viết thư bằng tiếng Việt thì nội dung vẫn tiếng Việt, dù gửi bằng phong bì nào.

## [Quotes](#quotes)

Mục này nhắc lại 3 kiểu dấu ngoặc kép để bọc chuỗi — vì chọn kiểu nào ảnh hưởng tới việc bạn viết chuỗi nhiều dòng hay chèn biến.

Strings có thể được bọc trong single quotes, double quotes hoặc backticks:

```
let single = 'single-quoted';
let double = "double-quoted";

let backticks = `backticks`;
```

Single và double quotes thì giống nhau về cơ bản. Backticks thì "chiếc dao đa năng" hơn: nó cho phép nhét bất kỳ biểu thức nào vào giữa chuỗi, chỉ cần bọc trong `${…}`. Cứ coi `${…}` như một ô trống trong mẫu dữ liệu, JavaScript sẽ tự điền kết quả vào:

```
function sum(a, b) {
  return a + b;
}

alert(`1 + 2 = ${sum(1, 2)}.`); // 1 + 2 = 3.
```

Backticks còn một lợi thế nữa: một chuỗi có thể trải dài nhiều dòng mà không cần mẹo gì. Giống như viết thơ trong ô word — xuống dòng thoải mái:

```
let guestList = `Guests:
 * John
 * Pete
 * Mary
`;

alert(guestList); // a list của guests, multiple lines
```

Nhìn tự nhiên, đúng không? Nhưng single hoặc double quotes không chịu làm vậy.

Nếu dùng chúng mà cố viết nhiều dòng, sẽ bị lỗi ngay:

```
let guestList = "Guests: // Error: Unexpected token ILLEGAL
  * John";
```

Single và double quotes ra đời từ thuở sơ khai của JavaScript, khi nhu cầu chuỗi nhiều dòng chưa được ai nghĩ tới. Backticks xuất hiện muộn hơn nên tiện dụng hơn.

Backticks còn cho phép đặt một "hàm mẫu" ngay trước cặp backtick đầu tiên. Cú pháp: `` func`string` ``. Hàm `func` được gọi tự động, nhận chuỗi và các biểu thức nhúng vào để xử lý. Tính năng này gọi là "tagged templates". Nó hiếm gặp, nhưng bạn có thể đọc thêm trên MDN: [Template literals](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals#Tagged_templates).

> **Tóm gọn 1 câu:** Backticks là kiểu quote mạnh nhất — cho phép chuỗi nhiều dòng và nhúng biểu thức `${…}` vào giữa chuỗi.

## [Special characters](#special-characters)

Mục này nói về các ký tự "đặc biệt" như `\n` — những ký tự không thể gõ trực tiếp mà phải dùng ký hiệu thay thế.

Vẫn có thể tạo chuỗi nhiều dòng với single và double quotes bằng cách dùng "newline character", viết là `\n`. Nó chính là lệnh "xuống dòng", giống như bạn nhấn phím Enter:

```
let guestList = "Guests:\n * John\n * Pete\n * Mary";

alert(guestList); // a multiline list của guests, same như ở trên
```

Một ví dụ đơn giản hơn: hai dòng code dưới đây cho kết quả như nhau, chỉ khác cách viết.

```
let str1 = "Hello\nWorld"; // hai dòng sử dụng một "newline symbol"

// hai dòng sử dụng một normal newline và backticks
let str2 = `Hello
World`;

alert(str1 == str2); // true
```

Ngoài `\n` còn một vài ký tự đặc biệt khác, ít gặp hơn:

| Character | Description |
| --- | --- |
| `\n` | Xuống dòng (new line) |
| `\r` | Trong file text Windows, cặp ký tự `\r\n` mới là xuống dòng; còn trên hệ điều hành khác chỉ cần `\n`. Là di tích lịch sử — phần mềm Windows hiện nay đa số vẫn hiểu `\n`. |
| `\'`, `\"`, `` \` `` | Dấu quote (bọc trong chuỗi) |
| `\\` | Dấu backslash `\` |
| `\t` | Tab |
| `\b`, `\f`, `\v` | Backspace, Form Feed, Vertical Tab – chỉ nhắc cho đủ, đã lỗi thời, hiện không ai dùng nữa (bạn có thể quên luôn). |

> **Cách đọc bảng này:** Cột trái là ký tự bạn gõ trong chuỗi, cột phải là ý nghĩa thực tế của nó. Hai dòng đầu về xuống dòng là hay gặp nhất; các dòng cuối chỉ để tham khảo.

Như bạn thấy, mọi ký tự đặc biệt đều bắt đầu bằng dấu backslash `\`. Vì nó làm "mở đường" cho ký tự sau, nó còn được gọi là "escape character".

Vì backslash quá đặc biệt, nếu muốn hiển thị hẳn một dấu `\` trong chuỗi, bạn phải viết nó hai lần — giống như muốn nói chữ "dấu nháy" thì phải dùng thêm từ để tránh nhầm:

```
alert( `Backslash: \\` ); // Backslash: \
```

Những "escaped quotes" `\'`, `\"`, `` \` `` dùng để chèn dấu quote vào chuỗi đang được bọc bởi cùng loại dấu đó.

Ví dụ:

```
alert( 'I\'m the Walrus!' ); // I'm the Walrus!
```

Như bạn thấy, ta phải đặt backslash `\'` trước dấu nháy bên trong. Nếu không, JavaScript sẽ tưởng chuỗi kết thúc ở đó.

Tất nhiên, chỉ dấu quote nào cùng loại với dấu bọc chuỗi mới cần escape. Nên cách đẹp hơn là đổi sang double quotes hoặc backticks:

```
alert( "I'm the Walrus!" ); // I'm the Walrus!
```

Ngoài những ký tự trên, còn có cú pháp đặc biệt cho mã Unicode `\u…`. Nó hiếm khi dùng đến, được trình bày trong chương tùy chọn về [Unicode](/unicode).

> **Tóm gọn 1 câu:** Ký tự đặc biệt bắt đầu bằng `\` (như `\n` để xuống dòng), và nếu muốn hiện chính dấu `\` thì phải viết `\\`.

## [String length](#string-length)

Mục này trả lời câu hỏi hay gặp: làm sao biết chuỗi dài bao nhiêu ký tự?

Property `length` cho biết độ dài của chuỗi:

```
alert( `My\n`.length ); // 3
```

Lưu ý: `\n` chỉ là MỘT ký tự đặc biệt, dù viết bằng hai vệt trên màn hình. Vì vậy độ dài là `3`, không phải `4`. Hãy tưởng tượng `\n` như một "chữ ghép" — hai nét, nhưng đếm là một chữ.

`length` là một property

Người từng học ngôn ngữ khác đôi khi gõ nhầm thành `str.length()` thay vì `str.length`. Như vậy là không chạy được.

Hãy nhớ: `str.length` là một property dạng số, không phải hàm. Không cần thêm cặp ngoặc phía sau. Phải là `.length`, không phải `.length()`. Giống như hỏi chiều cao của bạn bè — đó là một thông số, không phải một hành động.

> **Tóm gọn 1 câu:** Dùng `str.length` (không có ngoặc) để lấy độ dài chuỗi, và nhớ `\n` tính là đúng một ký tự.

## [Accessing characters](#accessing-characters)

Mục này chỉ cách "lôi" ra đúng một ký tự ở vị trí bất kỳ trong chuỗi — việc bạn sẽ làm rất thường xuyên.

Để lấy ký tự tại vị trí `pos`, dùng ngoặc vuông `[pos]` hoặc gọi method [str.at(pos)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/at). Vị trí bắt đầu đếm từ số 0, giống như số nhà — nhà đầu tiên là số 0 chứ không phải 1:

```
let str = `Xin chào`;

// character đầu tiên
alert( str[0] ); // X
alert( str.at(0) ); // X

// character cuối cùng
alert( str[str.length - 1] ); // o
alert( str.at(-1) );
```

Như bạn thấy, `.at(pos)` có ưu thế riêng: cho phép vị trí âm. Nếu `pos` âm, nó được đếm ngược từ cuối chuỗi — như đếm người từ cuối hàng đoàn.

Vậy `.at(-1)` là ký tự cuối cùng, `.at(-2)` là ký tự kế cuối, cứ thế tiếp tục.

Ngoặc vuông thì không: nó luôn trả về `undefined` với chỉ số âm, ví dụ:

```
let str = `Xin chào`;

alert( str[-2] ); // undefined
alert( str.at(-2) ); // l
```

Chúng ta cũng có thể duyệt lần lượt từng ký tự bằng `for..of`:

```
for (let char of "Xin chào") {
  alert(char); // X,i,n, ,c,hà,o (char becomes "X", then "i", then "n" etc)
}
```

> **Tóm gọn 1 câu:** Dùng `str[pos]` hoặc `str.at(pos)` để lấy ký tự; `.at()` còn nhận số âm để đếm từ cuối chuỗi.

## [Strings là immutable](#strings-are-immutable)

Mục này giải thích một luật bất thành văn của JavaScript: chuỗi đã tạo thì không sửa được.

Strings không thể bị thay đổi sau khi tạo. Không thể đổi một ký tự trong chuỗi.

Thử ngay để thấy nó không chạy:

```
let str = 'Xin chào';

str[0] = 'h'; // error
alert( str[0] ); // không work
```

Hãy hình dung chuỗi như tấm thiệp in sẵn: bạn không thể tẩy chữ trên tấm thiệp cũ, chỉ có thể in một tấm mới.

Cách làm quen thuộc là tạo một chuỗi hoàn toàn mới rồi gán vào `str`, thay cho chuỗi cũ.

Ví dụ:

```
let str = 'Xin chào';

str = 'h' + str[1]; // replace string

alert( str ); // xin chào
```

Trong các section sau, bạn sẽ gặp thêm nhiều ví dụ kiểu này.

> **Tóm gọn 1 câu:** Chuỗi không sửa được tại chỗ — muốn thay đổi thì phải tạo chuỗi mới rồi gán lại.

## [Changing case](#changing-the-case)

Mục này ngắn nhưng hữu ích: đổi chữ hoa, chữ thường của chuỗi.

Methods [toLowerCase()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toLowerCase) và [toUpperCase()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toUpperCase) đổi chữ thường ↔ chữ hoa:

```
alert( 'Interface'.toUpperCase() ); // INTERFACE
alert( 'Interface'.toLowerCase() ); // interface
```

Hoặc, nếu chỉ muốn viết thường một ký tự duy nhất:

```
alert( 'Interface'[0].toLowerCase() ); // 'i'
```

> **Tóm gọn 1 câu:** `toUpperCase()` biến thành CHỮ HOA, `toLowerCase()` biến thành chữ thường — cả hai trả về chuỗi mới.

## [Searching cho substring](#searching-for-a-substring)

Mục này trình bày các cách tìm một đoạn chữ nhỏ bên trong một chuỗi lớn — ví dụ tìm từ "id" trong một câu.

Có nhiều cách để tìm một substring (đoạn chữ con) bên trong một string.

### [str.indexOf](#str-indexof)

Mục này giới thiệu method "tìm vị trí" kinh điển: `indexOf`.

Method đầu tiên là [str.indexOf(substr, pos)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/indexOf).

Nó tìm `substr` trong `str`, bắt đầu từ vị trí `pos` (nếu đưa vào), và trả về vị trí tìm thấy. Nếu không thấy gì, nó trả về `-1`. Hãy coi `-1` như câu trả lời "không có trong kho".

Ví dụ:

```
let str = 'Widget với id';

alert( str.indexOf('Widget') ); // 0, vì 'Widget' được found ở beginning
alert( str.indexOf('widget') ); // -1, không found, search là case-sensitive

alert( str.indexOf("id") ); // 1, "id" được found tại position 1 (..idget với id)
```

Tham số thứ hai (không bắt buộc) cho phép bắt đầu tìm từ một vị trí chỉ định.

Ví dụ, lần xuất hiện đầu của `"id"` là ở vị trí `1`. Muốn tìm lần tiếp theo, hãy bắt đầu tìm từ vị trí `2`:

```
let str = 'Widget với id';

alert( str.indexOf('id', 2) ) // 12
```

Nếu muốn tìm TẤT CẢ các lần xuất hiện, ta có thể chạy `indexOf` trong một vòng lặp. Mỗi lần gọi với vị trí ngay sau lần tìm thấy trước:

```
let str = 'As sly như một fox, as strong như một ox';

let target = 'as'; // hãy look cho nó

let pos = 0;
while (true) {
  let foundPos = str.indexOf(target, pos);
  if (foundPos == -1) break;

  alert( `Found at ${foundPos}` );
  pos = foundPos + 1; // continue search từ next position
}
```

Cùng algorithm có thể được layed out shorter:

```
let str = "As sly như một fox, as strong như một ox";
let target = "as";

let pos = -1;
while ((pos = str.indexOf(target, pos + 1)) != -1) {
  alert( pos );
}
```

`str.lastIndexOf(substr, position)`

Cũng có một similar method [str.lastIndexOf(substr, position)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/lastIndexOf) mà searches từ end của một string đến beginning của nó.

Nó sẽ liệt kê các lần xuất hiện theo thứ tự ngược lại.

Có một chút bất tiện khi dùng `indexOf` trong câu lệnh `if`. Ta không thể đưa nó vào `if` kiểu này:

```
let str = "Widget với id";

if (str.indexOf("Widget")) {
    alert("We found it"); // không work!
}
```

`alert` trong ví dụ trên không hiện ra, vì `str.indexOf("Widget")` trả về `0` — nghĩa là tìm thấy ngay ở vị trí đầu tiên. Kết quả đúng đấy, nhưng `if` coi `0` là `false`. Đây là cái bẫy kinh điển.

Vì vậy, hãy so sánh hẳn với `-1`, như thế này:

```
let str = "Widget với id";

if (str.indexOf("Widget") != -1) {
    alert("We found it"); // work giờ!
}
```

> **Tóm gọn 1 câu:** `indexOf` trả về vị trí của đoạn chữ (hoặc `-1` nếu không thấy) — và khi test trong `if`, luôn so sánh với `-1` thay vì dùng kết quả trần.

### [includes, startsWith, endsWith](#includes-startswith-endswith)

Mục này giới thiệu bộ ba method hiện đại: chỉ cần biết "có hay không", không cần vị trí.

Method hiện đại [str.includes(substr, pos)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/includes) trả về `true/false`, tùy theo `str` có chứa `substr` hay không. Nó như câu hỏi "kho có hàng này không?" — chỉ cần đáp Có/Không.

Đây là lựa chọn đúng khi ta chỉ cần kiểm tra có khớp hay không, không cần biết vị trí:

```
alert( "Widget với id".includes("Widget") ); // true

alert( "Hello".includes("Bye") ); // false
```

Tham số thứ hai (không bắt buộc) của `str.includes` là vị trí bắt đầu tìm:

```
alert( "Widget".includes("id") ); // true
alert( "Widget".includes("id", 3) ); // false, từ position 3 không có "id"
```

Các methods [str.startsWith](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/startsWith) và [str.endsWith](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/endsWith) làm đúng y như tên gọi: kiểm tra "bắt đầu bằng" và "kết thúc bằng":

```
alert( "Widget".startsWith("Wid") ); // true, "Widget" starts với "Wid"
alert( "Widget".endsWith("get") ); // true, "Widget" ends với "get"
```

> **Tóm gọn 1 câu:** Chỉ cần biết có/không thì dùng `includes`, còn `startsWith`/`endsWith` kiểm tra đầu và cuối chuỗi — bộ ba này đều trả về `true/false` rất dễ đọc.

## [Getting substring](#getting-a-substring)

Mục này so sánh 3 method dùng để "cắt" một phần của chuỗi — như cắt bánh, cần biết cắt từ đâu và cắt đến đâu.

Có 3 methods trong JavaScript để lấy một substring: `substring`, `substr` và `slice`.

`str.slice(start [, end])`
:   Trả về phần của chuỗi từ `start` đến (nhưng không bao gồm) `end`.

   Ví dụ:

   ```
   let str = "stringify";
   alert( str.slice(0, 5) ); // 'strin', substring từ 0 đến 5 (không including 5)
   alert( str.slice(0, 1) ); // 's', từ 0 đến 1, nhưng không including 1, vì vậy chỉ character tại 0
   ```

   Nếu không truyền tham số thứ hai, `slice` sẽ cắt tới tận cuối chuỗi:

   ```
   let str = "stringify";
   alert( str.slice(2) ); // 'ringify', từ 2nd position till end
   ```

   Giá trị âm cho `start/end` cũng được chấp nhận. Số âm nghĩa là đếm ngược từ cuối chuỗi — như nói "lấy từ câu thứ 4 tính từ dưới lên":

   ```
   let str = "stringify";

   // start tại 4th position từ bên phải, end tại 1st từ bên phải
   alert( str.slice(-4, -1) ); // 'gif'
   ```

`str.substring(start [, end])`
:   Trả về phần chuỗi *nằm giữa* `start` và `end` (không bao gồm `end`).

   Cái này gần giống `slice`, nhưng nó cho phép `start` lớn hơn `end` (khi đó nó đơn giản đổi chỗ hai giá trị cho nhau, như tự sắp xếp lại).

   Ví dụ:

   ```
   let str = "stringify";

   // these are same cho substring
   alert( str.substring(2, 6) ); // "ring"
   alert( str.substring(6, 2) ); // "ring"

   // ...but not cho slice:
   alert( str.slice(2, 6) ); // "ring" (same)
   alert( str.slice(6, 2) ); // "" (một empty string)
   ```

   Giá trị âm thì (khác `slice`) không được hỗ trợ — chúng bị coi là `0`.

`str.substr(start [, length])`
:   Trả về phần CỦA chuỗi bắt đầu từ `start`, với độ dài `length` cho trước.

   Khác với hai methods trên, cái này cho phép chỉ định độ dài thay vì vị trí kết thúc. Như cắt bánh: không nói "cắt đến lát thứ 6" mà nói "cắt 4 lát":

   ```
   let str = "stringify";
   alert( str.substr(2, 4) ); // 'ring', từ 2nd position get 4 characters
   ```

   First argument có thể là negative, để counted từ end:

   ```
   let str = "stringify";
   alert( str.substr(-4, 2) ); // 'gi', từ 4th position get 2 characters
   ```

   Method này nằm trong [Annex B](https://tc39.es/ecma262/#sec-string.prototype.substr) của bản đặc tả ngôn ngữ. Nghĩa là chỉ các JavaScript engine chạy trong trình duyệt mới bắt buộc hỗ trợ nó, và người ta không khuyến khích dùng. Trên thực tế, nó chạy được ở khắp nơi.

Hãy tổng hợp lại các methods trên để khỏi nhầm lẫn:

| method | selects… | negatives |
| --- | --- | --- |
| `slice(start, end)` | from `start` đến `end` (không including `end`) | allows negatives |
| `substring(start, end)` | between `start` và `end` (không including `end`) | negative values mean `0` |
| `substr(start, length)` | from `start` get `length` characters | allows negative `start` |

> **Cách đọc bảng này:** Mỗi dòng là một method, cột giữa nhắc cách cắt (điểm đầu–điểm cuối hay điểm đầu–độ dài), cột phải cho biết method có chơi được với số âm hay không.

Nên chọn cái nào?

Cả ba đều làm được việc. Nói cho đúng thì `substr` có một nhược điểm nhỏ: nó không nằm trong phần đặc tả chính của JavaScript, mà trong Annex B — phần dành cho tính năng "chỉ trình duyệt" tồn tại vì lý do lịch sử. Nên các môi trường ngoài trình duyệt có thể không hỗ trợ nó. Nhưng trên thực tế thì nó chạy được khắp nơi.

Trong hai method còn lại, `slice` linh hoạt hơn một chút: nó cho phép tham số âm và viết cũng gọn hơn.

Vì vậy, cho nhu cầu thực tế, chỉ cần nhớ `slice` là đủ.

> **Tóm gọn 1 câu:** Có 3 cách cắt chuỗi, nhưng dùng `slice` cho lành — linh hoạt nhất và hỗ trợ số âm.

## [Comparing strings](#comparing-strings)

Mục này giải thích vì sao so sánh chuỗi đôi khi cho kết quả "ngược đời", và cách so sánh đúng theo ngôn ngữ.

Như chúng ta biết từ chương [Comparisons](/comparison), strings được so sánh từng ký tự theo thứ tự bảng chữ cái.

Tuy vậy, có vài điều kỳ quặc.

1. Chữ thường luôn "lớn hơn" chữ hoa:

   ```
   alert( 'a' > 'Z' ); // true
   ```
2. Các chữ có dấu (kiểu `Ö`, `Ệ`) bị "xếp lộn xộn" khỏi thứ tự:

   ```
   alert( 'Österreich' > 'Zealand' ); // true
   ```

   Điều đó có thể dẫn tới kết quả lạ nếu ta sắp xếp tên các nước này. Thông thường người ta kỳ vọng `Zealand` đứng sau `Österreich` trong danh sách.

Để hiểu chuyện gì xảy ra, cần biết strings trong JavaScript được mã hoá bằng [UTF-16](https://en.wikipedia.org/wiki/UTF-16). Tức là: mỗi ký tự có một con số tương ứng. Hãy nghĩ như bảng chữ cái số hoá: A là 65, B là 66... So sánh chuỗi thực chất là so số.

Có các methods đặc biệt giúp lấy số từ ký tự và ngược lại:

`str.codePointAt(pos)`
:   Trả về một số thập phân là mã của ký tự tại vị trí `pos`:

   ```
   // different case letters có different codes
   alert( "Z".codePointAt(0) ); // 90
   alert( "z".codePointAt(0) ); // 122
   alert( "z".codePointAt(0).toString(16) ); // 7a (nếu chúng ta cần một hexadecimal value)
   ```

`String.fromCodePoint(code)`
:   Tạo một ký tự từ mã số `code` của nó

   ```
   alert( String.fromCodePoint(90) ); // Z
   alert( String.fromCodePoint(0x5a) ); // Z (chúng ta cũng có thể sử dụng một hex value như là một argument)
   ```

Giờ hãy xem các ký tự có mã từ `65..220` (bảng chữ cái latin và một chút ngoài lề) bằng cách ghép chúng thành một chuỗi:

```
let str = '';

for (let i = 65; i <= 220; i++) {
  str += String.fromCodePoint(i);
}
alert( str );
// Output:
// ABCDEFGHIJKLMNOPQRSTUVWXYZ[\]^_`abcdefghijklmnopqrstuvwxyz{|}~
// ¡¢£¤¥¦§¨©ª«¬­®¯°±²³´µ¶·¸¹º»¼½¾¿ÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÐÑÒÓÔÕÖ×ØÙÚÛÜ
```

Thấy chưa? Chữ HOA đứng trước, rồi đến vài ký tự đặc biệt, sau đó là chữ thường, và `Ö` nằm gần cuối output.

Giờ chuyện `a > Z` trở nên hiển nhiên.

Các ký tự được so sánh theo mã số của chúng. Mã lớn hơn nghĩa là ký tự "lớn hơn". Mã của `a` (97) lớn hơn mã của `Z` (90).

- Chữ thường đứng sau chữ hoa vì mã của chúng lớn hơn.
- Một số chữ như `Ö` đứng tách biệt khỏi bảng chữ cái chính. Mã của nó lớn hơn mọi ký tự từ `a` đến `z`.

### [Correct comparisons](#correct-comparisons)

Mục này cho bạn giải pháp "chuẩn" khi so sánh chuỗi theo đúng quy tắc ngôn ngữ — thứ mà so sánh theo mã ký tự không làm được.

Thuật toán "đúng đắn" để so sánh chuỗi phức tạp hơn vẻ ngoài của nó, vì mỗi ngôn ngữ có bảng chữ cái khác nhau.

Vì vậy, trình duyệt cần biết đó là ngôn ngữ nào.

May mắn là các trình duyệt hiện đại hỗ trợ chuẩn quốc tế [ECMA-402](https://www.ecma-international.org/publications-and-standards/standards/ecma-402/).

Nó cung cấp một method đặc biệt để so sánh chuỗi theo đúng quy tắc của từng ngôn ngữ.

Gọi [str.localeCompare(str2)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/localeCompare) trả về một số nguyên, cho biết `str` nhỏ hơn, bằng hay lớn hơn `str2` theo luật ngôn ngữ:

- Trả về số âm nếu `str` nhỏ hơn `str2`.
- Trả về số dương nếu `str` lớn hơn `str2`.
- Trả về `0` nếu hai chuỗi ngang nhau.

Ví dụ:

```
alert( 'Österreich'.localeCompare('Zealand') ); // -1
```

Method này thật ra còn có hai tham số bổ sung, được ghi rõ trong [documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/localeCompare). Chúng cho phép chỉ định ngôn ngữ (mặc định lấy từ môi trường, thứ tự chữ phụ thuộc ngôn ngữ) và cấu hình thêm các luật như phân biệt hoa/thường hay có coi `"a"` và `"á"` là một, v.v.

> **Tóm gọn 1 câu:** So sánh trần theo mã ký tự dễ sai với chữ có dấu và chữ hoa/thường — muốn đúng theo ngôn ngữ thì dùng `localeCompare`.

## [Tổng kết](#summary)

Mục này gói lại toàn bộ kiến thức về chuỗi thành một danh sách ngắn để bạn tra nhanh.

- Có 3 types của quotes. Backticks cho phép một string span multiple lines và embed expressions `${…}`.
- Chúng ta có thể sử dụng special characters, như một line break `\n`.
- Để get một character, sử dụng: `[]` hoặc `at` method.
- Để get một substring, sử dụng: `slice` hoặc `substring`.
- Để lowercase/uppercase một string, sử dụng: `toLowerCase/toUpperCase`.
- Để look cho một substring, sử dụng: `indexOf`, hoặc `includes/startsWith/endsWith` cho simple checks.
- Để so sánh chuỗi theo ngôn ngữ, dùng `localeCompare`; không thì chúng được so theo mã ký tự.

Còn một vài methods hữu ích khác của strings:

- `str.trim()` – cắt ("trim") khoảng trắng ở đầu và cuối chuỗi.
- `str.repeat(n)` – lặp lại chuỗi `n` lần.
- …và nhiều nữa, được tìm thấy trong [manual](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String).

Strings cũng có các methods để tìm/thay bằng regular expressions. Nhưng đó là chủ đề lớn, nên nó được trình bày trong một phần riêng [Regular expressions](/regular-expressions).

Cuối cùng, cần nhớ strings dựa trên bảng mã Unicode, nên việc so sánh có vài lắt nhắt. Đọc thêm về Unicode trong chương [Unicode, String internals](/unicode).

> **Tóm gọn 1 câu:** Nhớ bộ công cụ cốt lõi: quotes + backticks, `length`, `[]`/`at`, `slice`, `toLowerCase/toUpperCase`, `indexOf`/`includes`, và `localeCompare` khi cần so sánh đúng ngôn ngữ.

---

---

## Các bài tập

## [Các bài tập](#tasks)

### [Uppercase first character](#uppercase-the-first-character)

mức độ quan trọng: 5

Mục này tập cho bạn thói quen làm bài với chuỗi: viết hàm nhỏ, kiểm tra case hy hữu.

Viết một function `ucFirst(str)` trả về chuỗi `str` với ký tự đầu viết hoa, ví dụ:

```
ucFirst("john") == "John";
```

[Mở một sandbox với tests.](https://plnkr.co/edit/O8isa6qN6mtA8Ah1?p=preview)

lời giải

Ta không thể "thay thế" ký tự đầu, vì strings trong JavaScript không sửa được.

Nhưng ta có thể tạo một chuỗi mới dựa trên chuỗi cũ, với ký tự đầu viết hoa:

```
let newStr = str[0].toUpperCase() + str.slice(1);
```

Có một vấn đề nhỏ. Nếu `str` là chuỗi rỗng, `str[0]` sẽ là `undefined`. Mà `undefined` không có method `toUpperCase()`, nên ta sẽ gặp lỗi ngay.

Cách xử lý đơn giản là thêm một bước kiểm tra chuỗi rỗng, như thế này:

```
function ucFirst(str) {
  if (!str) return str;

  return str[0].toUpperCase() + str.slice(1);
}

alert( ucFirst("john") ); // John
```

[Mở solution với tests trong một sandbox.](https://plnkr.co/edit/FxVLnrCBpNYl7pzy?p=preview)

> **Tóm gọn 1 câu:** Lấy ký tự đầu viết hoa rồi nối với phần còn lại cắt bằng `slice(1)` — và đừng quên xử lý chuỗi rỗng.

### [Check cho spam](#check-for-spam)

mức độ quan trọng: 5

Bài này luyện cách tìm chữ không phân biệt hoa/thường — skill rất hay gặp khi lọc nội dung.

Viết một function `checkSpam(str)` trả về `true` nếu `str` chứa 'viagra' hoặc 'XXX', ngược lại `false`.

Function phải là case-insensitive:

```
checkSpam('buy ViAgRA now') == true
checkSpam('free xxxxx') == true
checkSpam("innocent rabbit") == false
```

[Mở một sandbox với tests.](https://plnkr.co/edit/AVyO0colH2sbXF9o?p=preview)

lời giải

Để tìm không phân biệt hoa/thường, hãy đưa chuỗi về chữ thường trước, rồi tìm:

```
function checkSpam(str) {
  let lowerStr = str.toLowerCase();

  return lowerStr.includes('viagra') || lowerStr.includes('xxx');
}

alert( checkSpam('buy ViAgRA now') );
alert( checkSpam('free xxxxx') );
alert( checkSpam("innocent rabbit") );
```

[Mở solution với tests trong một sandbox.](https://plnkr.co/edit/WnJrxb6EyqVP8v3e?p=preview)

> **Tóm gọn 1 câu:** Mẹo case-insensitive kinh điển: `toLowerCase()` chuỗi trước, rồi dùng `includes` để dò từ khóa.

### [Truncate text](#truncate-the-text)

mức độ quan trọng: 5

Bài này luyện cách "cắt bớt" chuỗi dài — y như bài tóm tắt văn bản: đủ ý nhưng không vượt giới hạn.

Tạo một function `truncate(str, maxlength)` kiểm tra độ dài của `str` và, nếu vượt `maxlength` – thay phần cuối của `str` bằng ký tự ba chấm `"…"`, để độ dài mới đúng bằng `maxlength`.

Result của function nên là truncated (nếu needed) string.

Ví dụ:

```
truncate("Những gì tôi muốn nói trên chủ đề này là:", 20) == "Những gì tôi muốn nói trê…"

truncate("Hi everyone!", 20) == "Hi everyone!"
```

[Mở một sandbox với tests.](https://plnkr.co/edit/44bL5nMqGyAqKb5u?p=preview)

lời giải

Độ dài tối đa phải là `maxlength`, nên ta cần cắt ngắn lại một chút, để chừa chỗ cho ba chấm.

Lưu ý: thật ra `"…"` là MỘT ký tự Unicode duy nhất. Nó không phải ba dấu chấm.

```
function truncate(str, maxlength) {
  return (str.length > maxlength) ?
    str.slice(0, maxlength - 1) + '…' : str;
}
```

[Mở solution với tests trong một sandbox.](https://plnkr.co/edit/gGuuxcl1laKFOyTI?p=preview)

> **Tóm gọn 1 câu:** Dùng `slice(0, maxlength - 1)` để chừa đúng một ô cho ký tự `…` rồi nối vào.

### [Extract money](#extract-the-money)

mức độ quan trọng: 4

Bài này luyện kết hợp "cắt chuỗi" với "đổi thành số" — thao tác rất phổ biến khi xử lý dữ liệu.

Chúng ta có một giá tiền dạng `"$120"`. Tức là: dấu dollar đứng trước, sau đó là số.

Tạo một function `extractCurrencyValue(str)` trích ra giá trị số từ chuỗi như vậy.

Ví dụ:

```
alert( extractCurrencyValue('$120') === 120 ); // true
```

[Mở một sandbox với tests.](https://plnkr.co/edit/LCTiYS8qoKZaiQbF?p=preview)

lời giải

Ý tưởng: bỏ ký tự đầu tiên (dấu `$`) bằng `slice(1)`, rồi đổi phần còn lại thành số bằng dấu `+`.

```
function extractCurrencyValue(str) {
  return +str.slice(1);
}
```

[Mở solution với tests trong một sandbox.](https://plnkr.co/edit/AtmDbb9HlGcErvbk?p=preview)

> **Tóm gọn 1 câu:** `slice(1)` bỏ ký tự tiền tệ, dấu `+` phía trước đổi phần còn lại thành số.
