# Xử lý lỗi, "try...catch"

> Nguồn: [https://javascript.info/try-catch](https://javascript.info/try-catch)

<!-- fetched: 2026-09-14 -->

Dù bạn giỏi đến đâu, code vẫn có lúc lỗi. Lỗi có thể do mình viết sai, do user nhập dữ liệu lạ, do server trả kết quả lung tung — lý do thì vô vàn.

Bình thường, khi gặp lỗi, script "chết" ngay tức khắc. Giống như bạn đang nấu ăn mà làm rơi nồi canh — mọi việc dừng lại luôn, không dọn dẹp gì cả.

May mắn là JavaScript có cặp thẻ `try...catch`. Nó giống như trải tấm bạt dưới sàn trước khi nấu: nồi canh rơi thì cũng bẩn, nhưng mình bắt được và xử lý được, thay vì ôi thôi luôn tay.

## [Cú pháp "try…catch"]( #cu-phap-try-catch)

Phần này giải thích cách viết và cách chạy của `try...catch` — nền tảng để mọi phần sau.

`try...catch` gồm hai khối chính: `try` và `catch`:

```
try {

  // code...

} catch (err) {

  // error handling

}
```

Cách nó chạy như thế này:

1. Trước tiên, code trong `try {...}` được chạy.
2. Nếu chạy mà không lỗi, khối `catch (err)` bị bỏ qua luôn: máy chạy hết `try` rồi đi tiếp, chẳng ghé qua `catch`.
3. Nếu có lỗi, phần còn lại của `try` bị bỏ dở ngay, và máy nhảy xuống `catch (err)`. Biến `err` (đặt tên gì cũng được) là "túi đựng bằng chứng" — chứa thông tin chi tiết về vụ lỗi vừa xảy ra.

![](/article/try-catch/try-catch-flow.svg)

Vậy là lỗi bên trong `try {...}` không giết được script — mình còn cơ hội "vớt" nó trong `catch`.

Hãy xem vài ví dụ.

- Một ví dụ không có lỗi: hiển thị `alert` `(1)` và `(2)`:

  ```
  try {

    alert('Start of try runs');  // (1) <--

    // ...no errors here

    alert('End of try runs');   // (2) <--

  } catch (err) {

    alert('Catch is ignored, because there are no errors'); // (3)

  }
  ```
- Một ví dụ có lỗi: hiển thị `(1)` và `(3)`:

  ```
  try {

    alert('Start of try runs');  // (1) <--

    lalala; // error, variable is not defined!

    alert('End of try (never reached)');  // (2)

  } catch (err) {

    alert(`Error has occurred!`); // (3) <--

  }
  ```

`try...catch` chỉ bắt được lỗi lúc chạy code

Để `try...catch` có việc làm, code phải chạy được đã. Tức là phải là JavaScript hợp lệ.

Code sai cú pháp thì không được. Ví dụ, thiếu dấu ngoặc nhọn như bên dưới:

```
try {
  {{{{{{{{{{{{
} catch (err) {
  alert("The engine can't understand this code, it's invalid");
}
```

Vì sao vậy? JavaScript engine đọc code trước, rồi mới chạy. Lỗi phát hiện lúc đọc gọi là "parse-time error" — như người giao hàng chưa đọc nổi địa chỉ thì đã trả lại hàng, chẳng tới nơi để bạn ký nhận. Lỗi này không thể xử lý từ bên trong code.

Vậy nên `try...catch` chỉ xử lý được lỗi xảy ra khi code hợp lệ và đang chạy. Loại lỗi này gọi là "runtime error", hay còn gọi là "exception".

`try...catch` chỉ chạy theo kiểu đồng bộ (synchronous)

Nếu lỗi xảy ra trong code "hẹn giờ chạy sau", như bên trong `setTimeout`, thì `try...catch` ở ngoài không bắt được:

```
try {
  setTimeout(function() {
    noSuchVariable; // script will die here
  }, 1000);
} catch (err) {
  alert( "won't work" );
}
```

Lý do: hàm bên trong `setTimeout` chạy sau 1 giây. Lúc đó máy đã đi qua hết `try...catch` rồi, như bạn khóa cửa ra khỏi nhà rồi thì đứa trẻ trong nhà kêu cũng không nghe được.

Muốn bắt lỗi bên trong hàm hẹn giờ, phải đặt `try...catch` ngay bên trong hàm đó:

```
setTimeout(function() {
  try {
    noSuchVariable; // try...catch handles the error!
  } catch {
    alert( "error is caught here!" );
  }
}, 1000);
```

> **Tóm gọn 1 câu:** `try...catch` gồm khối `try` chạy code và khối `catch` bắt lỗi lúc chạy — nhưng chỉ với code hợp lệ, chạy đồng bộ ngay tại chỗ.

## [Error object](#error-object)

Phần này cho bạn biết khi bắt được lỗi, thông tin lỗi nằm ở đâu và đọc gì trong đó.

Khi lỗi xảy ra, JavaScript tạo một object mô tả vụ lỗi. Object đó được truyền vào `catch` như một tham số:

```
try {
  // ...
} catch (err) { // <-- "error object", có thể dùng từ khác thay vì err
  // ...
}
```

Error object của mọi loại lỗi có sẵn đều có hai properties chính:

`name`
:   Tên loại lỗi. Ví dụ, truy cập một biến chưa định nghĩa thì tên là `"ReferenceError"` — giống như bảng tên của "thủ phạm".

`message`
:   Thông điệp dạng text mô tả chi tiết lỗi — giống như lời khai của thủ phạm.

Ngoài ra còn một số properties không nằm trong chuẩn, nhưng hầu hết môi trường (browser, Node.js) đều có. Dùng phổ biến nhất là:

`stack`
:   Current call stack: một string ghi lại chuỗi các hàm gọi lồng nhau dẫn tới lỗi. Giống như nhật ký camera an ninh: ai đi ngang qua đâu trước khi sự cố xảy ra. Rất hữu ích khi debug.

Ví dụ:

```
try {
  lalala; // error, variable is not defined!
} catch (err) {
  alert(err.name); // ReferenceError
  alert(err.message); // lalala is not defined
  alert(err.stack); // ReferenceError: lalala is not defined at (...call stack)

  // Can also show an error as a whole
  // Error được convert thành string như "name: message"
  alert(err); // ReferenceError: lalala is not defined
}
```

> **Tóm gọn 1 câu:** Lỗi xảy ra thì JavaScript tạo error object (có `name`, `message`, `stack`) đưa thẳng vào biến của `catch` cho mình xử lý.

## [Optional "catch" binding](#optional-catch-binding)

Phần này nói về cách viết `catch` gọn hơn khi mình chẳng cần biết chi tiết lỗi.

Một bổ sung gần đây

Đây là một bổ sung gần đây cho ngôn ngữ.
Các browser cũ có thể cần [polyfills](https://javascript.info/polyfills).

Nếu chẳng cần chi tiết lỗi, `catch` có thể bỏ hẳn biến:

```
try {
  // ...
} catch { // <-- không có (err)
  // ...
}
```

> **Tóm gọn 1 câu:** Không cần biết lỗi là gì thì viết `catch {}` không biến cho gọn.

## [Sử dụng "try…catch"]( #su-dung-try-catch)

Giờ xem một tình huống đời thực: bắt lỗi khi đọc dữ liệu JSON từ server.

JavaScript có sẵn phương thức [JSON.parse(str)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse) để đọc giá trị được encode bằng JSON.

Việc dùng phổ biến nhất là decode data nhận qua network, từ server hoặc nguồn khác.

Quy trình quen thuộc là nhận chuỗi rồi gọi `JSON.parse`:

```
let json = '{"name":"John", "age": 30}'; // data from the server

let user = JSON.parse(json); // convert the text representation to JS object

// now user is an object with properties from the string
alert( user.name ); // John
alert( user.age );  // 30
```

Bạn có thể tìm thấy thông tin chi tiết hơn về JSON trong chương [JSON methods, toJSON](/json).

**Nhưng nếu chuỗi `json` bị hỏng (sai định dạng), `JSON.parse` ném lỗi ra — và script "chết".**

Chấp nhận được không? Tất nhiên là không!

Vì nếu data có vấn đề, visitor sẽ không hề hay biết (trừ khi họ mở developer console). Mà ai cũng khó chịu khi trang web "tắt ngóm" không một lời giải thích.

Giờ dùng `try...catch` để xử lý lỗi cho đàng hoàng:

```
let json = "{ bad json }";

try {

  let user = JSON.parse(json); // <-- khi lỗi xảy ra...
  alert( user.name ); // doesn't work

} catch (err) {
  // ...execution nhảy đến đây
  alert( "Our apologies, the data has errors, we'll try to request it one more time." );
  alert( err.name );
  alert( err.message );
}
```

Ở đây khối `catch` chỉ hiển thị message, nhưng mình có thể làm nhiều hơn thế: gửi lại request, đưa phương án thay thế cho visitor, ghi log lỗi về server,... Cách nào cũng tốt hơn nhiều so với việc chết im lặng.

> **Tóm gọn 1 câu:** `try...catch` giúp trang web không "chết lặng" khi data từ server hỏng — mình bắt lỗi và thông báo, thử lại hoặc ghi log.

## [Ném lỗi của chính chúng ta](#nem-loi-cua-chinh-chung-ta)

Phần này trả lời câu hỏi: lỗi thì mình đã biết bắt, còn khi nào và làm sao để mình chủ động "báo động" một lỗi?

Câu chuyện thế này: nếu `json` đúng cú pháp nhưng thiếu property bắt buộc `name` thì sao?

Như thế này:

```
let json = '{ "age": 30 }'; // incomplete data

try {

  let user = JSON.parse(json); // <-- no errors
  alert( user.name ); // no name!

} catch (err) {
  alert( "doesn't execute" );
}
```

Ở đây `JSON.parse` chạy êm ru. Nhưng thiếu `name`, theo nghiệp vụ của mình, thì coi như dữ liệu hỏng.

Muốn mọi lỗi về chung một mối để xử lý, mình dùng toán tử `throw`.

### [Toán tử "Throw"]( #toan-tu-throw)

Toán tử `throw` giống như bấm chuông báo động: nó chủ động tạo ra một lỗi.

Cú pháp là:

```
throw <error object>
```

Về kỹ thuật, cái ném ra có thể là bất cứ thứ gì: number, string,... đều được. Nhưng tốt nhất là dùng objects, ưu tiên loại có `name` và `message` (để giống với các lỗi có sẵn, dễ xử lý về sau).

JavaScript có sẵn nhiều constructors cho các lỗi chuẩn: `Error`, `SyntaxError`, `ReferenceError`, `TypeError`... Mình có thể dùng chúng để tạo error objects.

Cú pháp của chúng là:

```
let error = new Error(message);
// or
let error = new SyntaxError(message);
let error = new ReferenceError(message);
// ...
```

Riêng với các lỗi có sẵn (chỉ áp dụng cho errors, không phải mọi object), property `name` đúng bằng tên constructor. Còn `message` lấy từ tham số truyền vào.

Ví dụ:

```
let error = new Error("Things happen o_O");

alert(error.name); // Error
alert(error.message); // Things happen o_O
```

Hãy xem `JSON.parse` tạo ra loại lỗi gì:

```
try {
  JSON.parse("{ bad json o_O }");
} catch (err) {
  alert(err.name); // SyntaxError
  alert(err.message); // Unexpected token b in JSON at position 2
}
```

Như vậy, đó là `SyntaxError`.

Trong trường hợp của mình, thiếu `name` là một lỗi, vì user nào cũng phải có `name`.

Vì vậy hãy ném nó:

```
let json = '{ "age": 30 }'; // incomplete data

try {

  let user = JSON.parse(json); // <-- no errors

  if (!user.name) {
    throw new SyntaxError("Incomplete data: no name"); // (*)
  }

  alert( user.name );

} catch (err) {
  alert( "JSON Error: " + err.message ); // JSON Error: Incomplete data: no name
}
```

Ở dòng `(*)`, toán tử `throw` tạo ra một `SyntaxError` với `message` đã cho, giống như JavaScript tự tạo nó. Execution của `try` dừng ngay lập tức và control flow nhảy vào `catch`.

Bây giờ `catch` là nơi duy nhất xử lý tất cả lỗi: từ `JSON.parse` lẫn các lỗi mình tự ném ra.

> **Tóm gọn 1 câu:** `throw` cho phép mình chủ động ném lỗi khi dữ liệu "đúng cú pháp nhưng sai nghiệp vụ", để mọi lỗi về chung một mối xử lý trong `catch`.

## [Rethrowing](#rethrowing)

Phần này giải quyết một lỗ hổng tinh vi: `catch` bắt sạch mọi lỗi, kể cả những lỗi nó không biết xử lý. Làm sao để "bắt nhầm thì trả lại"?

Trong ví dụ trên, `try...catch` được đặt ra để xử lý data sai. Nhưng nếu một lỗi khác hoàn toàn ngoài dự tính xảy ra trong `try {...}` thì sao? Ví dụ một lỗi code (gọi biến chưa định nghĩa), chứ không phải "data sai".

Ví dụ:

```
let json = '{ "age": 30 }'; // incomplete data

try {
  user = JSON.parse(json); // <-- quên đặt "let" trước user

  // ...
} catch (err) {
  alert("JSON Error: " + err); // JSON Error: ReferenceError: user is not defined
  // (no JSON Error actually)
}
```

Tất nhiên mọi thứ đều có thể xảy ra! Lập trình viên nào cũng có lúc sai. Ngay cả trong các thư viện open-source được hàng triệu người dùng nhiều thập kỷ, thỉnh thoảng vẫn lộ ra bug.

Vấn đề là: `catch` theo bản chất bắt *tất cả* lỗi từ `try`. Đến lượt lỗi ngoài dự tính rơi vào, nó vẫn hiển thị message `"JSON Error"` như thường. Báo sai bệnh rồi, và code cũng khó debug hơn.

Muốn tránh chuyện đó, dùng kỹ thuật "rethrowing" — ném trả lại. Quy tắc đơn giản:

**`catch` chỉ nên xử lý những lỗi nó biết, còn lỗi nào khác thì "ném trả" ra ngoài.**

Kỹ thuật "rethrowing" diễn giải kỹ hơn như sau:

1. `catch` bắt tất cả các lỗi.
2. Trong `catch (err) {...}`, mình soi kỹ error object `err`.
3. Nếu không biết cách xử lý, mình `throw err` — ném trả ra ngoài.

Thường thì mình kiểm tra loại lỗi bằng toán tử `instanceof` (toán tử hỏi "đây có phải loại X không?"):

```
try {
  user = { /*...*/ };
} catch (err) {
  if (err instanceof ReferenceError) {
    alert('ReferenceError'); // "ReferenceError" cho việc truy cập undefined variable
  }
}
```

Còn một cách khác là đọc tên error class từ `err.name` — mọi lỗi gốc đều có property này. Hoặc đọc `err.constructor.name`.

Trong mã dưới đây, mình dùng rethrowing để `catch` chỉ xử lý `SyntaxError`:

```
let json = '{ "age": 30 }'; // incomplete data
try {

  let user = JSON.parse(json);

  if (!user.name) {
    throw new SyntaxError("Incomplete data: no name");
  }

  blabla(); // unexpected error

  alert( user.name );

} catch (err) {

  if (err instanceof SyntaxError) {
    alert( "JSON Error: " + err.message );
  } else {
    throw err; // rethrow (*)
  }

}
```

Lệnh `throw` ở dòng `(*)` bên trong `catch` sẽ "rơi ra" khỏi `try...catch` này. Nó có thể bị một `try...catch` bên ngoài bắt (nếu có), hoặc làm chết script.

Vậy nên khối `catch` thực chất chỉ xử lý những lỗi mình biết cách xử lý, còn lại thì "đẩy ngược lên cấp trên".

Ví dụ dưới đây minh họa cách lỗi bị đẩy lên một cấp `try...catch` khác:

```
function readData() {
  let json = '{ "age": 30 }';

  try {
    // ...
    blabla(); // error!
  } catch (err) {
    // ...
    if (!(err instanceof SyntaxError)) {
      throw err; // rethrow (don't know how to deal with it)
    }
  }
}

try {
  readData();
} catch (err) {
  alert( "External catch got: " + err ); // caught it!
}
```

Ở đây `readData` chỉ biết xử lý `SyntaxError`, còn `try...catch` bên ngoài thì "ôm" được mọi thứ.

> **Tóm gọn 1 câu:** Rethrowing là thói quen tốt: `catch` chỉ giữ lại lỗi nó hiểu, lỗi lạ thì `throw err` ném lên tầng trên xử lý.

## [try…catch…finally]( #try-catch-finally)

Phần này thêm mảnh ghép cuối cùng: khối `finally` — việc gì cần làm dứt điểm thì nhét vào đó, dù có lỗi hay không.

Construct `try...catch` có thể kèm thêm một khối nữa: `finally`.

Nếu có `finally`, nó luôn chạy, trong mọi trường hợp:

- sau `try`, nếu không có lỗi,
- sau `catch`, nếu có lỗi.

Nó giống việc bạn luôn tắt bếp sau khi nấu — dù món thành công hay cháy khét.

Cú pháp mở rộng trông như thế này:

```
try {
   ... try to execute the code ...
} catch (err) {
   ... handle errors ...
} finally {
   ... execute always ...
}
```

Thử chạy mã này:

```
try {
  alert( 'try' );
  if (confirm('Make an error?')) BAD_CODE();
} catch (err) {
  alert( 'catch' );
} finally {
  alert( 'finally' );
}
```

Mã có hai cách execution:

1. Nếu bạn trả lời "Yes" cho "Make an error?", thì `try -> catch -> finally`.
2. Nếu bạn nói "Không", thì `try -> finally`.

Khối `finally` thường dùng khi mình bắt đầu một việc và muốn kết thúc nó cho ra hồn, bất kể kết cục ra sao.

Ví dụ: mình muốn bấm giờ xem hàm tính số Fibonacci `fib(n)` chạy mất bao lâu. Chuẩn bị sẵn đồng hồ trước khi chạy, rồi dừng sau đó. Nhưng nếu giữa chừng hàm ném lỗi thì sao? Cụ thể, bản `fib(n)` dưới đây ném lỗi nếu nhận số âm hoặc số lẻ.

Đó chính là lúc `finally` phát huy tác dụng: kết thúc việc bấm giờ dù xảy ra bất cứ điều gì.

Với `finally`, thời gian được đo đúng trong cả hai trường hợp — `fib` chạy thành công lẫn gặp lỗi:

```
let num = +prompt("Enter a positive integer number?", 35)

let diff, result;

function fib(n) {
  if (n < 0 || Math.trunc(n) != n) {
    throw new Error("Must not be negative, and also an integer.");
  }
  return n <= 1 ? n : fib(n - 1) + fib(n - 2);
}

let start = Date.now();

try {
  result = fib(num);
} catch (err) {
  result = 0;
} finally {
  diff = Date.now() - start;
}

alert(result || "error occurred");

alert( `execution took ${diff}ms` );
```

Bạn có thể tự kiểm tra: nhập `35` vào `prompt` — code chạy bình thường, `finally` chạy sau `try`. Rồi nhập `-1` — lỗi lập tức, và thời gian đo được là `0ms`. Cả hai lần đều đo chuẩn.

Nói cách khác: hàm có thể kết thúc bằng `return` hoặc `throw`, gì cũng được. `finally` vẫn chạy trong cả hai trường hợp.

Variables là local bên trong `try...catch...finally`

Lưu ý nhỏ: biến `result` và `diff` trong mã trên được khai báo *trước* `try...catch`.

Nếu khai báo `let` ngay trong khối `try`, biến đó chỉ nhìn thấy bên trong khối thôi — như chìa khóa để trong phòng khách thì ngoài sân không cầm được.

`finally` và `return`

`finally` chạy trước *mọi* lối ra khỏi `try...catch`, kể cả lối ra "chính danh" là `return`.

Trong ví dụ dưới đây, có `return` trong `try`. Lúc này `finally` vẫn được chạy trước khi control trả về code bên ngoài.

```
function func() {

  try {
    return 1;

  } catch (err) {
    /* ... */
  } finally {
    alert( 'finally' );
  }
}

alert( func() ); // first works alert from finally, and then this one
```

`try...finally`

Cặp `try...finally` không có `catch` cũng hữu ích. Dùng nó khi mình không muốn xử lý lỗi tại đây (cứ để lỗi bay qua), nhưng vẫn muốn chắc chắn các việc đang dở được hoàn tất.

```
function func() {
  // start doing something that needs completion (like measurements)
  try {
    // ...
  } finally {
    // complete that thing even if all dies
  }
}
```

Trong mã trên, một lỗi bên trong `try` luôn fall out, vì không có `catch`. Nhưng `finally` hoạt động trước khi execution flow rời khỏi function.

Trong mã trên, lỗi bên trong `try` luôn bay ra ngoài, vì không có `catch`. Nhưng `finally` vẫn chạy trước khi luồng thực thi rời khỏi hàm.

> **Tóm gọn 1 câu:** `finally` là khối "chạy chắc chắn luôn" — dù thành công, lỗi, hay `return`, nó đều được thực thi trước khi đi tiếp.

## [Global catch]( #global-catch)

Phần này nói về "lưới bắt lỗi cuối cùng" cho những lỗi lọt lưới ngoài mọi `try...catch`. Lưu ý: đây là tính năng riêng của từng môi trường, không nằm trong chuẩn JavaScript.

Hãy tưởng tượng một lỗi nặng xảy ra ngoài `try...catch`, và script chết. Ví dụ một lỗi code, hoặc chuyện gì khủng khiếp khác.

Có cách nào để phản ứng với các lỗi lọt lưới như vậy không? Mình có thể muốn ghi log, hoặc hiển thị thông báo cho user (thường họ không thấy error messages), v.v.

Chuẩn JavaScript không có, nhưng các môi trường thường tự trang bị, vì nó quá hữu ích. Ví dụ Node.js có [`process.on("uncaughtException")`](https://nodejs.org/api/process.html#process_event_uncaughtexception). Còn trong browser, mình gán một function cho property đặc biệt [window.onerror](https://developer.mozilla.org/en-US/docs/Web/API/GlobalEventHandlers/onerror) — nó sẽ chạy mỗi khi có lỗi không được bắt.

Cú pháp:

```
window.onerror = function(message, url, line, col, error) {
  // ...
};
```

`message`
:   Error message — nội dung lỗi.

`url`
:   URL của script nơi lỗi xảy ra.

`line`, `col`
:   Số dòng và số cột nơi lỗi xảy ra.

`error`
:   Error object.

Ví dụ:

```
<script>
  window.onerror = function(message, url, line, col, error) {
    alert(`${message}\n At ${line}:${col} of ${url}`);
  };

  function readData() {
    badFunc(); // Whoops, something went wrong!
  }

  readData();
</script>
```

Vai trò chính của `window.onerror` không phải là "hồi sinh" script — với lỗi code thì gần như bất khả thi — mà là gửi error message về cho đội phát triển.

Ngoài ra có các web-services chuyên cung cấp error-logging cho các trường hợp này, như <https://muscula.com> hoặc <https://www.sentry.io>.

Quy trình làm việc như sau:

1. Mình đăng ký tài khoản và nhận một đoạn JS (hoặc script URL) từ họ để chèn vào pages.
2. Đoạn JS đó tự thiết lập một `window.onerror` tùy chỉnh.
3. Khi lỗi xảy ra, nó gửi một network request mô tả lỗi về service.
4. Mình đăng nhập vào web interface của service và xem các lỗi đã ghi.

> **Tóm gọn 1 câu:** `window.onerror` (và tương tự ở Node.js) là lưới an toàn cuối cùng: không "chữa" được script, nhưng ghi nhận và báo lỗi về cho developer.

## [Summary](#summary)

Vòng cuối cùng: nhìn lại toàn bộ những gì đã học về `try...catch`.

Construct `try...catch` dùng để xử lý runtime errors. Nó cho phép mình "thử" chạy code trong `try` và "bắt" lỗi trong `catch` nếu có chuyện xảy ra.

Cú pháp là:

```
try {
  // run this code
} catch (err) {
  // if an error happened, then jump here
  // err is the error object
} finally {
  // do in any case after try/catch
}
```

Có thể bỏ hẳn khối `catch` hoặc khối `finally` — nên các phiên bản ngắn hơn `try...catch` và `try...finally` đều hợp lệ.

Error objects có các properties sau:

- `message` – error message dạng text dễ đọc.
- `name` – string là tên lỗi (tên constructor của lỗi).
- `stack` (không chuẩn, nhưng được hỗ trợ rộng rãi) – call stack tại thời điểm tạo lỗi.

Nếu không cần error object, bỏ hẳn biến bằng cách viết `catch {` thay vì `catch (err) {`.

Mình cũng có thể tự tạo lỗi bằng toán tử `throw`. Về kỹ thuật, tham số của `throw` có thể là bất cứ thứ gì, nhưng thường là một error object kế thừa từ class `Error` có sẵn. Xem thêm về extending errors trong chương tiếp theo.

*Rethrowing* là một pattern rất quan trọng: khối `catch` thường chỉ "rành" một số loại lỗi nhất định, nên những lỗi lạ cần ném trả ra ngoài.

Dù không đặt `try...catch`, hầu hết môi trường vẫn cho mình gắn một "global" error handler để bắt các lỗi "rơi ra". Trong browser, đó là `window.onerror`.

> **Tóm gọn 1 câu:** `try...catch` (tùy chọn kèm `finally`) bắt và xử lý lỗi lúc chạy; `throw` tự ném lỗi; rethrow trả lỗi lạ lên cấp trên; `window.onerror` là lưới an toàn toàn cục.

---

---

## Bài tập

## [Các bài tập](#tasks)

### [Finally or just the code?](#finally-or-just-the-code)

importance: 5

So sánh hai đoạn code sau.

1. Đoạn đầu dùng `finally` để chạy code dọn dẹp sau `try...catch`:

   ```
   try {
     work work
   } catch (err) {
     handle errors
   } finally {
     cleanup the working space
   }
   ```
2. Đoạn thứ hai đặt việc dọn dẹp ngay sau `try...catch`, không dùng `finally`:

   ```
   try {
     work work
   } catch (err) {
     handle errors
   }

   cleanup the working space
   ```

Chắc chắn là mình cần dọn dẹp sau khi làm việc, bất kể có lỗi hay không.

Vậy dùng `finally` có lợi gì hơn không, hay hai đoạn code như nhau? Nếu có lợi, hãy cho ví dụ khi sự khác biệt đó lộ ra.

solution

Sự khác biệt lộ ra khi code nằm bên trong một hàm.

Hành vi đổi khác khi có "cú nhảy" ra khỏi `try...catch`.

Ví dụ, khi có `return` bên trong `try...catch`. `finally` chạy trước *mọi* lối ra khỏi `try...catch`, kể cả qua `return`: ngay sau khi `try...catch` kết thúc, nhưng trước khi code gọi hàm nhận lại quyền điều khiển.

```
function f() {
  try {
    alert('start');
    return "result";
  } catch (err) {
    /// ...
  } finally {
    alert('cleanup!');
  }
}

f(); // cleanup!
```

…Hoặc khi có `throw`, như ở đây:

```
function f() {
  try {
    alert('start');
    throw new Error("an error");
  } catch (err) {
    // ...
    if("can't handle the error") {
      throw err;
    }

  } finally {
    alert('cleanup!')
  }
}

f(); // cleanup!
```

Đó là nhờ `finally` mà việc dọn dẹp vẫn được đảm bảo trong các tình huống trên. Nếu chỉ đặt code ở cuối hàm `f`, nó sẽ không chạy trong những trường hợp này.

> **Tóm gọn 1 câu:** Đáp án: có khác — `finally` chạy cả khi có `return`/`throw` nhảy ra khỏi `try...catch`, còn code đặt sau khối thì không.