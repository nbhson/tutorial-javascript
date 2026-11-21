# Hàm

> Nguồn: [https://javascript.info/function-basics](https://javascript.info/function-basics)

<!-- fetched: 2026-09-14 -->

Rất nhiều việc trong script lặp đi lặp lại. Bạn làm ở chỗ này, rồi lại phải làm ở chỗ kia.

Ví dụ: bạn muốn hiện một thông điệp thật đẹp mỗi khi người dùng đăng nhập, đăng xuất, và cả ở vài chỗ khác nữa.

Hàm là "viên gạch" chính để xây chương trình. Viết một lần, gọi dùng bao nhiêu lần tùy thích. Giống như bạn đun một nồi nước sôi để pha trà — thay vì đun từng chén một, bạn đun một nồi rồi rót ra dùng dần.

Chúng ta đã dùng vài hàm có sẵn như `alert(message)`, `prompt(message, default)` và `confirm(question)`. Giờ đến lượt mình tự tạo hàm riêng.

> **Tóm gọn 1 câu:** Hàm là đoạn mã được đặt tên, viết một lần rồi gọi đi gọi lại ở nhiều chỗ mà không cần chép lại.

## [Khai báo hàm](#function-declaration)

Mục này nói về cách tạo ra một hàm — bước đầu tiên để đóng gói mã dùng lại.

Cách tạo hàm phổ biến nhất là dùng *khai báo hàm* (function declaration).

Nó trông như thế này:

```
function showMessage() {
  alert( 'Xin chào mọi người!' );
}
```

Đọc từ trái sang phải: chữ `function` báo hiệu "đây là hàm", tiếp theo là *tên hàm* để mình gọi nó sau này, rồi đến *danh sách tham số* nằm trong ngoặc đơn (phân cách bằng dấu phẩy; trong ví dụ trên thì trống, ta sẽ gặp ví dụ có tham số sau), cuối cùng là "thân hàm" — phần mã làm việc thật sự — nằm trong ngoặc nhọn.

```
function name(parameter1, parameter2, ... parameterN) {
  // body
}
```

Hãy hình dung hàm như một chiếc máy xay sinh tố: tên hàm là cái nút bấm, tham số là nguyên liệu bạn bỏ vào, thân hàm là bộ máy quay bên trong.

Hàm mới tạo xong, mình gọi bằng tên của nó: `showMessage()`.

Ví dụ:

```
function showMessage() {
  alert( 'Xin chào mọi người!' );
}

showMessage();
showMessage();
```

Lệnh gọi `showMessage()` chạy toàn bộ mã trong thân hàm. Ở đây thông điệp hiện lên hai lần.

Ví dụ này cho thấy mục đích lớn nhất của hàm: khỏi phải chép lại mã. Cần đổi thông điệp hay cách hiển thị? Chỉ sửa một chỗ duy nhất — chính là thân hàm.

> **Tóm gọn 1 câu:** Khai báo hàm gồm `function` + tên + tham số trong ngoặc đơn + thân hàm trong ngoặc nhọn; gọi bằng `tênHàm()` bao nhiêu lần cũng được.

## [Biến cục bộ](#local-variables)

Mục này nói về "phạm vi sống" của biến khai báo trong hàm — hiểu được nó sẽ tránh được nhiều lỗi khó hiểu sau này.

Một biến khai báo bên trong hàm chỉ sống và chỉ nhìn thấy trong hàm đó. Ra ngoài hàm thì nó biến mất, giống như tiền để trong túi quần của bạn — người khác không túm được.

Ví dụ:

```
function showMessage() {
  let message = "Xin chào, tôi là JavaScript!"; // biến cục bộ

  alert( message );
}

showMessage(); // Xin chào, tôi là JavaScript!

alert( message ); // <-- Lỗi! Biến này là cục bộ của hàm
```

> **Tóm gọn 1 câu:** Biến khai báo trong hàm là "túi riêng" của hàm — dùng được bên trong, mà nhòm thấy từ ngoài là bị lỗi ngay.

## [Biến ngoài](#outer-variables)

Mục này trả lời câu hỏi: hàm có "nhìn ra ngoài" được không? Có — và đây là cách nó lấy dữ liệu từ thế giới bên ngoài.

Một hàm có thể truy cập biến ngoài, ví dụ:

```
let userName = 'John';

function showMessage() {
  let message = 'Xin chào, ' + userName;
  alert(message);
}

showMessage(); // Xin chào, John
```

Hàm có quyền đọc và thậm chí sửa luôn biến ngoài.

Ví dụ:

```
let userName = 'John';

function showMessage() {
  userName = "Bob"; // (1) thay đổi biến ngoài

  let message = 'Xin chào, ' + userName;
  alert(message);
}

alert( userName ); // John trước khi gọi hàm

showMessage();

alert( userName ); // Bob, giá trị đã được sửa đổi bởi hàm
```

Tuy nhiên, biến ngoài chỉ được dùng khi trong hàm không có biến cục bộ trùng tên.

Nếu trong hàm khai báo biến cùng tên thì biến cục bộ sẽ *che khuất* biến ngoài. Ví dụ, trong mã dưới đây, hàm dùng `userName` cục bộ. Biến ngoài bị bỏ qua:

```
let userName = 'John';

function showMessage() {
  let userName = "Bob"; // khai báo một biến cục bộ

  let message = 'Xin chào, ' + userName; // Bob
  alert(message);
}

// hàm sẽ tạo và sử dụng userName của riêng nó
showMessage();

alert( userName ); // John, không thay đổi, hàm không truy cập biến ngoài
```

Biến toàn cục

Các biến khai báo ngoài mọi hàm, như `userName` ở trên, được gọi là biến *toàn cục* (global). Chúng giống loa phường của khu: hàm nào cũng nghe thấy, trừ khi hàm đó có "loa riêng" trùng tên.

Biến toàn cục hiển thị từ bất kỳ hàm nào (trừ khi bị che khuất bởi biến cục bộ).

Thực hành tốt là hạn chế dùng biến toàn cục. Mã hiện đại có ít hoặc không có global — hầu hết biến nằm gọn trong hàm của nó. Đôi khi global vẫn hữu ích để lưu dữ liệu cấp dự án.

> **Tóm gọn 1 câu:** Hàm đọc và sửa được biến ngoài, nhưng biến cục bộ trùng tên sẽ "đè" biến ngoài — và nên hạn chế dùng biến toàn cục.

## [Các tham số](#parameters)

Mục này nói về cách "đưa nguyên liệu" vào hàm — nhờ đó một hàm dùng được cho nhiều tình huống khác nhau.

Ta có thể truyền dữ liệu tùy ý vào hàm qua các tham số.

Trong ví dụ dưới đây, hàm có hai tham số: `from` và `text`.

```
function showMessage(from, text) { // parameters: from, text
  alert(from + ': ' + text);
}

showMessage('Ann', 'Xin chào!'); // Ann: Xin chào! (*)
showMessage('Ann', "Có chuyện gì?"); // Ann: Có chuyện gì? (**)
```

Khi hàm được gọi ở các dòng `(*)` và `(**)`, các giá trị truyền vào được *sao chép* vào các biến cục bộ `from` và `text`. Sau đó hàm dùng bản sao đó.

Đây là ví dụ khác: ta có biến `from` bên ngoài và truyền nó vào hàm. Lưu ý: hàm có đổi `from` đi nữa thì bên ngoài không hề hay biết, vì hàm chỉ nhận một bản sao giá trị — như bạn đưa cho hàng xóm bản photo của giấy tờ, họ ghi chép trên bản photo chứ giấy gốc của bạn vẫn nguyên:

```
function showMessage(from, text) {

  from = '*' + from + '*'; // làm cho "from" trông đẹp hơn

  alert( from + ': ' + text );
}

let from = "Ann";

showMessage(from, "Xin chào"); // *Ann*: Xin chào

// giá trị của "from" vẫn giống nhau, hàm đã sửa đổi bản sao cục bộ
alert( from ); // Ann
```

Khi một giá trị được truyền vào như tham số hàm, người ta cũng gọi nó là *đối số* (argument).

Nói rõ hơn để khỏi nhầm lẫn:

- *Tham số* (parameter) là biến nằm trong ngoặc đơn khi khai báo hàm. Nó giống cái khuôn bánh — dùng lúc "thiết kế" hàm.
- *Đối số* (argument) là giá trị truyền vào lúc gọi hàm. Nó giống từng mẻ bánh bạn đổ vào khuôn — dùng lúc "vận hành".

Ta khai báo hàm với các tham số, rồi gọi hàm bằng cách truyền các đối số.

Với ví dụ trên, có thể nói: "hàm `showMessage` được khai báo với hai tham số, sau đó được gọi với hai đối số: `from` và `"Hello"`".

> **Tóm gọn 1 câu:** Tham số là biến trong ngoặc lúc khai báo, đối số là giá trị thật lúc gọi — và hàm chỉ nhận bản sao giá trị, đổi trong hàm không ảnh hưởng biến ngoài.

## [Giá trị mặc định](#default-values)

Mục này nói về cách xử lý khi người gọi hàm "bỏ quên" một đối số — hàm sẽ tự dùng giá trị dự phòng thay vì báo lỗi.

Nếu hàm được gọi mà thiếu một đối số, giá trị tương ứng trở thành `undefined`.

Ví dụ, hàm `showMessage(from, text)` nói ở trên có thể được gọi với một đối số duy nhất:

```
showMessage("Ann");
```

Điều đó không phải lỗi. Lệnh gọi này sẽ xuất ra `"*Ann*: undefined". Vì `text` không được truyền, nó thành `undefined`.

Ta có thể chỉ định "giá trị mặc định" cho tham số ngay trong khai báo hàm, bằng cách dùng `=`. Giống như quán cơm có món mặc định: bạn không gọi món kèm thì phục vụ tự bưng cơm trắng ra.

```
function showMessage(from, text = "không có text") {
  alert( from + ": " + text );
}

showMessage("Ann"); // Ann: không có text
```

Bây giờ nếu tham số `text` không được truyền, nó nhận giá trị `"không có text"`.

Giá trị mặc định cũng nhảy vào nếu tham số được truyền nhưng đúng bằng `undefined`, như thế này:

```
showMessage("Ann", undefined); // Ann: không có text
```

Ở đây `"không có text"` là một chuỗi, nhưng nó có thể là biểu thức phức tạp hơn, chỉ được tính toán và gán khi tham số bị thiếu. Vì vậy, điều này cũng hợp lệ:

```
function showMessage(from, text = anotherFunction()) {
  // anotherFunction() chỉ được thực thi nếu không có text
  // kết quả của nó trở thành giá trị của text
}
```

Đánh giá các tham số mặc định

Trong JavaScript, tham số mặc định được đánh giá mỗi khi hàm được gọi mà thiếu tham số tương ứng.

Trong ví dụ trên, `anotherFunction()` không được gọi nếu tham số `text` được cung cấp.

Ngược lại, nó được gọi mỗi khi `text` bị thiếu.

Tham số mặc định trong mã JavaScript cũ

Vài năm trước, JavaScript chưa có cú pháp cho tham số mặc định. Người ta phải dùng các mẹo khác.

Ngày nay, ta vẫn gặp các mẹo đó trong các script cũ.

Ví dụ, kiểm tra rõ ràng với `undefined`:

```
function showMessage(from, text) {
  if (text === undefined) {
    text = 'không có text';
  }

  alert( from + ": " + text );
}
```

…Hoặc dùng toán tử `||`:

```
function showMessage(from, text) {
  // Nếu giá trị của text là falsy, gán giá trị mặc định
  // điều này giả định rằng text == "" giống như không có text
  text = text || 'không có text';
  ...
}
```

> **Tóm gọn 1 câu:** Thiếu đối số thì tham số thành `undefined`; dùng `thamSố = giáTrị` trong khai báo để đặt giá trị dự phòng, hoặc gặp mã cũ thì thấy người ta kiểm tra `undefined` hay dùng `||`.

### [Tham số mặc định thay thế](#alternative-default-parameters)

Mục này nói về cách đặt giá trị dự phòng ở thời điểm muộn hơn — ngay giữa thân hàm — thay vì khai báo sẵn từ đầu.

Thỉnh thoảng có lý do để gán giá trị mặc định sau khi hàm bắt đầu chạy.

Ta có thể kiểm tra xem tham số có được truyền hay không, bằng cách so nó với `undefined`:

```
function showMessage(text) {
  // ...

  if (text === undefined) { // nếu tham số bị thiếu
    text = 'thông điệp trống';
  }

  alert(text);
}

showMessage(); // thông điệp trống
```

…Hoặc dùng toán tử `||`:

```
function showMessage(text) {
  // nếu text là undefined hoặc nói chung là falsy, đặt nó thành 'empty'
  text = text || 'empty';
  ...
}
```

JavaScript hiện đại hỗ trợ [toán tử ghép không rỗng](/nullish-coalescing-operator) `??`. Nó tốt hơn khi hầu hết các giá trị falsy, như `0`, nên được coi là "bình thường" thay vì "rỗng":

```
function showCount(count) {
  // nếu count là undefined hoặc null, hiển thị "unknown"
  alert(count ?? "unknown");
}

showCount(0); // 0
showCount(null); // unknown
showCount(); // unknown
```

> **Tóm gọn 1 câu:** Có thể gán giá trị mặc định ngay trong thân hàm bằng `=== undefined`, `||`, hoặc tốt nhất là `??` khi muốn giữ lại cả `0` và chuỗi rỗng.

## [Trả về giá trị](#returning-a-value)

Mục này nói về cách hàm "đưa kết quả về" cho nơi đã gọi nó — gần như mọi hàm hữu ích đều cần việc này.

Một hàm có thể trả về một giá trị cho mã gọi nó, như thể hàm "bóp cái là nhả ra kết quả" — giống máy bán nước: bỏ tiền vào (đối số), nước ra (giá trị trả về).

Ví dụ đơn giản nhất là hàm cộng hai giá trị:

```
function sum(a, b) {
  return a + b;
}

let result = sum(1, 2);
alert( result ); // 3
```

Chỉ thị `return` có thể nằm ở bất kỳ đâu trong hàm. Khi luồng chạy chạm tới nó, hàm dừng ngay và giá trị được trả về cho mã gọi (được gán cho `result` ở trên).

Trong một hàm có thể có nhiều lần `return`. Ví dụ:

```
function checkAge(age) {
  if (age >= 18) {
    return true;
  } else {
    return confirm('Bạn có được phép của cha mẹ không?');
  }
}

let age = prompt('Bạn bao nhiêu tuổi?', 18);

if ( checkAge(age) ) {
  alert( 'Được truy cập' );
} else {
  alert( 'Bị từ chối' );
}
```

Có thể dùng `return` mà không kèm giá trị. Khi đó hàm thoát ngay lập tức, như nói "dừng ở đây, không làm gì nữa".

Ví dụ:

```
function showMovie(age) {
  if ( !checkAge(age) ) {
    return;
  }

  alert( "Hiển thị phim cho bạn" ); // (*)
  // ...
}
```

Trong mã ở trên, nếu `checkAge(age)` trả về `false`, thì `showMovie` sẽ không tiến tới `alert`.

Hàm với `return` trống hoặc không có nó trả về `undefined`

Nếu hàm không trả về giá trị nào, thì coi như nó trả về `undefined`:

```
function doNothing() { /* trống */ }

alert( doNothing() === undefined ); // true
```

`return` trống cũng giống như `return undefined`:

```
function doNothing() {
  return;
}

alert( doNothing() === undefined ); // true
```

Không thêm newline giữa `return` và giá trị

Với một biểu thức dài sau `return`, ai cũng dễ bị cám dỗ bẻ nó xuống dòng riêng, như thế này:

```
return
 (some + long + expression + or + whatever * f(a) + f(b))
```

Cách đó không hoạt động, vì JavaScript tự hiểu có dấu chấm phẩy ngay sau `return`. Thực chất nó chạy như sau:

```
return;
 (some + long + expression + or + whatever * f(a) + f(b))
```

Vậy là nó thành một `return` trống — hàm bỏ về mà không mang theo gì.

Nếu muốn biểu thức trả về nằm trên nhiều dòng, hãy bắt đầu nó ngay trên cùng dòng với `return`. Hoặc ít nhất đặt dấu ngoặc đơn mở ở đó như sau:

```
return (
  some + long + expression
  + or +
  whatever * f(a) + f(b)
  )
```

Và nó sẽ chạy đúng như ta mong đợi.

> **Tóm gọn 1 câu:** `return` trả kết quả về và dừng hàm ngay; không có `return` thì kết quả là `undefined`, và nhớ đừng bẻ dòng ngay sau chữ `return`.

## [Đặt tên hàm](#function-naming)

Mục này nói về cách đặt tên hàm sao cho chỉ cần nhìn tên là biết ngay nó làm gì.

Hàm là các hành động. Vì vậy, tên của chúng thường là động từ. Tên nên ngắn gọn, chính xác và mô tả hàm làm gì, để ai đọc mã cũng hình dung ngay được.

Thực hành phổ biến là bắt đầu tên hàm bằng một tiền tố động từ mô tả hành động. Cả đội phải thống nhất với nhau về ý nghĩa của các tiền tố.

Ví dụ, các hàm bắt đầu với "show" thường hiển thị cái gì đó.

Hàm bắt đầu với…

- `"get…"` – trả về một giá trị,
- `"calc…"` – tính toán cái gì đó,
- `"create…"` – tạo ra cái gì đó,
- `"check…"` – kiểm tra cái gì đó và trả về boolean, v.v.

Ví dụ về các tên như vậy:

```
showMessage(..)     // hiển thị một thông điệp
getAge(..)          // trả về tuổi (lấy nó bằng cách nào đó)
calcSum(..)         // tính toán một tổng và trả về kết quả
createForm(..)      // tạo một form (và thường trả về nó)
checkPermission(..) // kiểm tra một quyền, trả về true/false
```

Có các tiền tố này, chỉ liếc qua tên hàm là biết ngay nó làm loại việc gì và trả về loại giá trị gì — giống nhìn biển hiệu quán là biết quán bán phở hay bán bánh mì.

Một hàm – một hành động

Một hàm nên làm đúng những gì tên nó hứa, không hơn.

Hai hành động độc lập thường xứng đáng hai hàm, ngay cả khi chúng thường được gọi cùng nhau (lúc đó ta có thể tạo hàm thứ 3 gọi hai hàm đó).

Vài ví dụ vi phạm quy tắc này:

- `getAge` – sẽ xấu nếu nó hiển thị `alert` với tuổi (chỉ nên lấy).
- `createForm` – sẽ xấu nếu nó sửa đổi document, thêm một form vào đó (chỉ nên tạo nó và trả về).
- `checkPermission` – sẽ xấu nếu nó hiển thị thông điệp `truy cập được cho phép/từ chối` (chỉ nên thực hiện kiểm tra và trả về kết quả).

Các ví dụ này dựa trên ý nghĩa phổ biến của các tiền tố. Bạn và đội của bạn có thể thống nhất ý nghĩa khác, nhưng thường cũng không khác nhiều. Quan trọng là cả đội hiểu thống nhất: hàm mang tiền tố đó được và không được làm gì. Tất cả hàm cùng tiền tố nên tuân theo cùng quy tắc.

Tên hàm siêu ngắn

Các hàm được dùng *rất thường xuyên* đôi khi có tên siêu ngắn.

Ví dụ, framework [jQuery](https://jquery.com/) định nghĩa một hàm với `$`. Thư viện [Lodash](https://lodash.com/) có hàm cốt lõi của nó được đặt tên là `_`.

Đây là các ngoại lệ. Nói chung, tên hàm nên ngắn gọn và mô tả.

> **Tóm gọn 1 câu:** Tên hàm là động từ mô tả đúng một hành động — dùng tiền tố như `get…`, `calc…`, `create…`, `check…` để người đọc đoán ngay hàm làm gì và trả về gì.

## [Hàm == Comment](#functions-comments)

Mục này nói về cách dùng hàm như "chú thích sống" — tách mã thành hàm nhỏ để chính mã đó tự giải thích mình.

Hàm nên ngắn và làm đúng một việc. Việc đó mà lớn thì nên tách thành vài hàm nhỏ hơn. Đôi khi làm vậy không dễ, nhưng chắc chắn là điều tốt.

Một hàm riêng không chỉ dễ kiểm tra và debug hơn — sự tồn tại của nó còn là một comment tuyệt vời!

Ví dụ, hãy so sánh hai hàm `showPrimes(n)` dưới đây. Mỗi cái hiển thị [các số nguyên tố](https://en.wikipedia.org/wiki/Prime_number) lên đến `n`.

Biến thể đầu tiên sử dụng một label:

```
function showPrimes(n) {
  nextPrime: for (let i = 2; i < n; i++) {

    for (let j = 2; j < i; j++) {
      if (i % j == 0) continue nextPrime;
    }

    alert( i ); // một số nguyên tố
  }
}
```

Biến thể thứ hai sử dụng một hàm bổ sung `isPrime(n)` để kiểm tra tính nguyên tố:

```
function showPrimes(n) {

  for (let i = 2; i < n; i++) {
    if (!isPrime(i)) continue;

    alert(i);  // một số nguyên tố
  }
}

function isPrime(n) {
  for (let i = 2; i < n; i++) {
    if ( n % i == 0) return false;
  }
  return true;
}
```

Biến thể thứ hai dễ hiểu hơn, phải không? Thay vì đọc cả đoạn mã, ta chỉ cần thấy tên hành động (`isPrime`). Người ta gọi mã như vậy là *tự mô tả* — giống như dán nhãn lên từng hộp trong kho, mở trúng hộp nào cũng biết trong đó có gì.

Vì vậy, hàm nên được tạo ngay cả khi ta không định tái sử dụng chúng. Chúng cấu trúc mã và làm cho nó dễ đọc.

> **Tóm gọn 1 câu:** Hàm ngắn, mỗi hàm một việc — khi đó chính tên hàm đóng vai trò comment giải thích mã.

## [Tổng kết](#summary)

Mục này gom lại toàn bộ kiến thức trọng tâm của bài để bạn mang đi dùng.

Một khai báo hàm trông như thế này:

```
function name(parameters, delimited, by, comma) {
  /* code */
}
```

- Giá trị truyền vào hàm qua các tham số được sao chép thành biến cục bộ của hàm.
- Hàm đọc được biến ngoài, nhưng chỉ theo chiều "từ trong nhìn ra". Mã ngoài hàm không nhìn thấy biến cục bộ của hàm.
- Hàm có thể trả về một giá trị. Nếu không trả về, kết quả là `undefined`.

Để mã sạch và dễ hiểu, hãy ưu tiên biến cục bộ và tham số trong hàm, đừng lạm dụng biến ngoài.

Một hàm nhận tham số, xử lý rồi trả kết quả luôn dễ hiểu hơn một hàm không nhận gì nhưng lén lút sửa biến ngoài như tác dụng phụ.

Đặt tên hàm:

- Tên nên mô tả rõ ràng hàm làm gì. Nhìn lệnh gọi hàm trong mã, một cái tên tốt giúp bạn hiểu ngay nó làm gì và trả về gì.
- Hàm là một hành động, nên tên hàm thường là động từ.
- Có nhiều tiền tố hàm nổi tiếng như `create…`, `show…`, `get…`, `check…` và vân vân. Dùng chúng để gợi ý hàm làm gì.

Hàm là các khối xây dựng chính của scripts. Ta đã nắm phần cơ bản, đủ để bắt tay tạo và dùng hàm thật. Nhưng đó mới là bước đầu — ta sẽ quay lại hàm nhiều lần để đi sâu vào các tính năng nâng cao.

> **Tóm gọn 1 câu:** Khai báo hàm, truyền tham số (nhận bản sao), hạn chế biến ngoài, trả về giá trị, và đặt tên động từ rõ nghĩa — đó là 5 điều cần nhớ.

---

---

## Các bài tập

## [Các bài tập](#tasks)

### [Có cần "else" không?](#is-else-required)

mức độ quan trọng: 4

Bài tập này luyện suy nghĩ về `return` và `else` — khi nào chúng thật sự cần nhau.

Hàm sau đây trả về `true` nếu tham số `age` lớn hơn `18`.

Nếu không, nó hỏi xác nhận và trả về kết quả đó:

```
function checkAge(age) {
  if (age > 18) {
    return true;
  } else {
    // ...
    return confirm('Bạn có được phép của cha mẹ không?');
  }
}
```

Hàm sẽ chạy khác đi nếu bỏ `else` đi không?

```
function checkAge(age) {
  if (age > 18) {
    return true;
  }
  // ...
  return confirm('Bạn có được phép của cha mẹ không?');
}
```

Hai biến thể này có khác nhau về hành vi không?

lời giải

Không có sự khác biệt!

Trong cả hai trường hợp, `return confirm('Bạn có được phép của cha mẹ không?')` chỉ chạy khi điều kiện `if` là falsy. Lý do: `return` dừng hàm ngay, nên dòng nào nằm sau `if` chỉ được tới khi `if` không "bắt" được.

> **Tóm gọn 1 câu:** Vì `return` kết thúc hàm ngay, bỏ `else` đi hàm vẫn chạy y hệt.

### [Viết lại hàm bằng '?' hoặc '||'](#rewrite-the-function-using-or)

mức độ quan trọng: 4

Bài tập này luyện cách gom `if/else` về một dòng bằng toán tử điều kiện — mã gọn hơn, vẫn giữ nguyên hành vi.

Hàm sau đây trả về `true` nếu tham số `age` lớn hơn `18`.

Nếu không, nó hỏi xác nhận và trả về kết quả đó.

```
function checkAge(age) {
  if (age > 18) {
    return true;
  } else {
    return confirm('Bạn có được phép của cha mẹ không?');
  }
}
```

Hãy viết lại nó cho chạy giống hệt, nhưng không có `if` và chỉ trong một dòng.

Tạo hai biến thể của `checkAge`:

1. Sử dụng toán tử dấu chấm hỏi `?`
2. Sử dụng HOẶC `||`

lời giải

Sử dụng toán tử dấu chấm hỏi `'?'`:

```
function checkAge(age) {
  return (age > 18) ? true : confirm('Bạn có được phép của cha mẹ không?');
}
```

Sử dụng HOẶC `||` (biến thể ngắn nhất):

```
function checkAge(age) {
  return (age > 18) || confirm('Bạn có được phép của cha mẹ không?');
}
```

Lưu ý: dấu ngoặc đơn quanh `age > 18` không bắt buộc. Chúng chỉ để đọc dễ hơn.

> **Tóm gọn 1 câu:** Cả `? :` lẫn `||` đều thay được `if/else` trong một dòng — `||` ngắn nhất vì trả `true` khi vế trái đúng, còn không thì chạy vế phải.

### [Hàm min(a, b)](#function-min-a-b)

mức độ quan trọng: 1

Bài tập này luyện viết hàm có tham số và giá trị trả về — dạng bài kinh điển để tập "đưa vào hai thứ, trả ra một thứ".

Viết hàm `min(a,b)` trả về số nhỏ hơn trong hai số `a` và `b`.

Ví dụ:

```
min(2, 5) == 2
min(3, -1) == -1
min(1, 1) == 1
```

lời giải

Một lời giải sử dụng `if`:

```
function min(a, b) {
  if (a < b) {
    return a;
  } else {
    return b;
  }
}
```

Một lời giải với toán tử dấu chấm hỏi `'?'`:

```
function min(a, b) {
  return a < b ? a : b;
}
```

P.S. Trong trường hợp bằng nhau `a == b`, trả về cái nào cũng được.

> **Tóm gọn 1 câu:** So sánh `a` với `b` rồi `return` số nhỏ hơn — viết bằng `if` hay `? :` đều được.

### [Hàm pow(x,n)](#function-pow-x-n)

mức độ quan trọng: 4

Bài tập cuối luyện vòng lặp kết hợp hàm — tính lũy thừa rồi gắn vào một trang web thật.

Viết hàm `pow(x,n)` trả về `x` mũ `n`. Nói cách khác, nhân `x` với chính nó `n` lần rồi trả về kết quả.

```
pow(3, 2) = 3 * 3 = 9
pow(3, 3) = 3 * 3 * 3 = 27
pow(1, 100) = 1 * 1 * ...* 1 = 1
```

Tạo một trang web hỏi người dùng nhập `x` và `n`, sau đó hiển thị kết quả của `pow(x,n)`.

[Chạy demo](#)

P.S. Trong bài tập này, hàm chỉ hỗ trợ giá trị tự nhiên của `n`: các số nguyên từ `1` trở lên.

lời giải

```
function pow(x, n) {
  let result = x;

  for (let i = 1; i < n; i++) {
    result *= x;
  }

  return result;
}

let x = +prompt("x?", '');
let n = +prompt("n?", '');

if (n < 1) {
  alert(`Lũy thừa ${n} không được hỗ trợ, sử dụng số nguyên dương`);
} else {
  alert( pow(x, n) );
}
```

> **Tóm gọn 1 câu:** Bắt đầu với `result = x`, nhân thêm `x` thêm `n-1` lần bằng vòng lặp, rồi `return` kết quả — nhớ kiểm tra `n` phải từ 1 trở lên.
