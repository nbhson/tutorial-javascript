# Điều kiện rẽ nhánh: if, '?'

> Nguồn: [https://javascript.info/ifelse](https://javascript.info/ifelse)

<!-- fetched: 2026-09-14 -->

Đôi khi chương trình phải đi những con đường khác nhau tùy tình huống. Giống như gặp ngã ba đường: trời mưa thì đi đường này, nắng thì đi đường kia.

Để làm điều đó, chúng ta có thể sử dụng câu lệnh `if` và toán tử có điều kiện `?`, còn được gọi là toán tử "dấu chấm hỏi".

## [Câu lệnh “if”](#the-if-statement)

Câu lệnh `if(...)` kiểm tra một điều kiện đặt trong ngoặc đơn. Nếu phép kiểm tra cho ra `true`, nó chạy khối mã bên trong.

Ví dụ:

```
let year = prompt('Năm nào ECMAScript-2015 specification được publish?', '');

if (year == 2015) alert( 'Bạn đúng!' );
```

Trong ví dụ trên, điều kiện là một phép so sánh đơn giản (`year == 2015`), nhưng nó có thể phức tạp hơn nhiều.

Muốn chạy nhiều hơn một câu lệnh, hãy bọc khối mã trong ngoặc nhọn. Không có ngoặc nhọn, chỉ câu lệnh đầu tiên thuộc về `if`:

```
if (year == 2015) {
  alert( "Đúng rồi!" );
  alert( "Bạn thông minh quá!" );
}
```

Mẹo: hãy bọc khối mã trong ngoặc nhọn `{}` mỗi lần dùng `if`, dù chỉ có một câu lệnh. Không tốn gì mà mã dễ đọc hơn hẳn.

> **Tóm gọn 1 câu:** `if` chỉ chạy khối mã khi điều kiện là `true`, và ngoặc nhọn giúp khối đó rõ ràng.

## [Chuyển đổi Boolean](#boolean-conversion)

Câu lệnh `if (…)` lấy biểu thức trong ngoặc đơn và chuyển kết quả thành boolean — tức một lời trả lời có/không thuần túy.

Hãy nhớ lại các quy tắc chuyển đổi từ chương [Chuyển đổi kiểu](/type-conversions):

- Số `0`, chuỗi rỗng `""`, `null`, `undefined`, và `NaN` đều trở thành `false`. Chúng được gọi là các giá trị "falsy" — hãy nghĩ như "túi rỗng không".
- Mọi giá trị khác trở thành `true`, được gọi là "truthy".

Vì vậy, mã bên dưới điều kiện này sẽ không bao giờ thực thi:

```
if (0) { // 0 là falsy
  ...
}
```

…và bên trong điều kiện này – nó luôn luôn:

```
if (1) { // 1 là truthy
  ...
}
```

Chúng ta cũng có thể chuyển một giá trị boolean đã được đánh giá trước đến `if`, như thế này:

```
let cond = (year == 2015); // equality evaluates to true or false

if (cond) {
  ...
}
```

> **Tóm gọn 1 câu:** `if` coi `0`, `""`, `null`, `undefined`, `NaN` là false ("falsy") và mọi thứ khác là true ("truthy").

## [Clause “else”](#the-else-clause)

Câu lệnh `if` có thể kèm một khối `else` tùy chọn. Nó chạy khi điều kiện là falsy — đây chính là "nhánh phòng hờ" tại ngã ba đường.

Ví dụ:

```
let year = prompt('Năm nào ECMAScript-2015 specification được publish?', '');

if (year == 2015) {
  alert( 'Bạn đoán đúng!' );
} else {
  alert( 'Làm sao bạn có thể sai được?' ); // bất kỳ giá trị nào trừ 2015
}
```

> **Tóm gọn 1 câu:** `else` là đường dự phòng, chạy mỗi khi điều kiện của `if` thất bại.

## [Nhiều điều kiện: “else if”](#several-conditions-else-if)

Đôi khi một ngã ba chưa đủ — bạn muốn thử lần lượt nhiều biến thể của điều kiện. Clause `else if` xích các phép kiểm tra lại với nhau, như lần lượt mở từng cánh cửa một.

Ví dụ:

```
let year = prompt('Năm nào ECMAScript-2015 specification được publish?', '');

if (year < 2015) {
  alert( 'Sớm quá...' );
} else if (year > 2015) {
  alert( 'Muộn quá' );
} else {
  alert( 'Chính xác!' );
}
```

Trong mã ở trên, JavaScript kiểm tra `year < 2015` trước. Nếu thất bại, nó chuyển sang `year > 2015`. Nếu cái đó cũng thất bại, `alert` cuối cùng chạy.

Có thể xếp bao nhiêu khối `else if` tùy thích. Khối `else` cuối là tùy chọn.

## [Toán tử có điều kiện ‘?’](#conditional-operator)

Đôi khi chúng ta cần gán cho biến một giá trị này hoặc giá trị khác, tùy theo điều kiện.

Ví dụ:

```
let accessAllowed;
let age = prompt('Bạn bao nhiêu tuổi?', '');

if (age > 18) {
  accessAllowed = true;
} else {
  accessAllowed = false;
}

alert(accessAllowed);
```

Toán tử "conditional" hay "question mark" làm cùng một việc trong một dòng ngắn gọn. Hãy nghĩ nó như chiếc cân nhỏ: điều kiện nghiêng về bên nào thì bên đó thắng.

Toán tử được viết bằng dấu chấm hỏi `?`. Nó còn được gọi là "ternary", vì có ba toán hạng. Nó thực sự là toán tử duy nhất trong JavaScript có nhiều đến thế.

Cú pháp là:

```
let result = condition ? value1 : value2;
```

`condition` được đánh giá: nếu truthy thì trả về `value1`, ngược lại trả về `value2`.

Ví dụ:

```
let accessAllowed = (age > 18) ? true : false;
```

Về mặt kỹ thuật, có thể bỏ ngoặc đơn quanh `age > 18`. Toán tử dấu chấm hỏi có độ ưu tiên thấp, nên phép so sánh `>` vẫn chạy trước.

Ví dụ này sẽ làm cùng một điều như cái trước:

```
// toán tử so sánh "age > 18" thực thi trước bất kể
// (không cần bao quanh nó trong dấu ngoặc đơn)
let accessAllowed = age > 18 ? true : false;
```

Nhưng dấu ngoặc đơn giúp mã dễ đọc hơn, nên chúng ta khuyến nghị giữ chúng.

Xin lưu ý:

Trong ví dụ trên, thậm chí không cần toán tử dấu chấm hỏi. Phép so sánh tự nó đã trả về `true/false`:

```
// giống nhau
let accessAllowed = age > 18;
```

> **Tóm gọn 1 câu:** `condition ? value1 : value2` chọn một trong hai giá trị chỉ trong một dòng — như bản `if..else` bỏ túi.

## [Nhiều ‘?’](#multiple)

Một chuỗi các toán tử dấu chấm hỏi có thể trả về giá trị phụ thuộc vào nhiều điều kiện — giống như một hàng lính gác, người này hỏi xong chuyền người kế tiếp cho tới khi ai đó "cho qua".

Ví dụ:

```
let age = prompt('tuổi?', 18);

let message = (age < 3) ? 'Chào bé!' :
  (age < 18) ? 'Xin chào!' :
  (age < 100) ? ' greetings!' :
  'Tuổi thật lạ!'

alert( message );
```

Có thể khó hiểu những gì đang xảy ra ban đầu. Nhưng nhìn kỹ, đó chỉ là một chuỗi phép kiểm tra bình thường:

1. Dấu chấm hỏi đầu tiên kiểm tra xem `age < 3`.
2. Nếu true – nó trả về `'Chào bé!'`. Ngược lại, nó tiếp tục đến biểu thức sau dấu hai chấm “:”, kiểm tra `age < 18`.
3. Nếu đó là true – nó trả về `'Xin chào!'`. Ngược lại, nó tiếp tục đến biểu thức sau dấu hai chấm tiếp theo “:”, kiểm tra `age < 100`.
4. Nếu đó là true – nó trả về `'Greetings!'`. Ngược lại, nó tiếp tục đến biểu thức sau dấu hai chấm cuối cùng “:”, trả về `'Tuổi thật lạ!'`.

Đây là cách nó trông bằng cách sử dụng `if..else`:

```
if (age < 3) {
  message = 'Chào bé!';
} else if (age < 18) {
  message = 'Xin chào!';
} else if (age < 100) {
  message = 'Greetings!';
} else {
  message = 'Tuổi thật lạ!';
}
```

## [Sử dụng không truyền thống của ‘?’](#non-traditional-use-of)

Đôi khi dấu chấm hỏi `?` bị dùng như một sự thay thế cho `if`:

```
let company = prompt('Công ty nào tạo ra JavaScript?', '');

(company == 'Netscape') ?
   alert('Đúng!') : alert('Sai.');
```

Tùy thuộc vào điều kiện `company == 'Netscape'`, một trong hai biểu thức sau `?` sẽ chạy và hiển thị alert.

Ở đây chúng ta không gán kết quả cho biến nào. Thay vào đó, mã khác nhau chạy tùy điều kiện.

**Không nên sử dụng toán tử dấu chấm hỏi theo cách này.**

Cách viết ngắn hơn câu lệnh `if` tương đương, điều này hấp dẫn một số lập trình viên. Nhưng nó khó đọc hơn.

Đây là cùng mã sử dụng `if` để so sánh:

```
let company = prompt('Công ty nào tạo ra JavaScript?', '');

if (company == 'Netscape') {
  alert('Đúng!');
} else {
  alert('Sai.');
}
```

Mắt chúng ta quét mã theo chiều dọc. Các khối mã trải qua nhiều dòng dễ hiểu hơn một dòng ngang dài.

Mục đích của toán tử dấu chấm hỏi `?` là trả về một giá trị hoặc giá trị khác tùy điều kiện. Hãy dùng nó cho đúng việc đó. Khi cần chạy các nhánh mã khác nhau, hãy dùng `if`.

> **Tóm gọn 1 câu:** `?` sinh ra để chọn giữa hai giá trị, không phải để thay thế `if` — muốn rẽ nhánh mã thì dùng `if`.

---

---

## Các bài tập

## [Các bài tập](#tasks)

### [if (một chuỗi với không)](#if-a-string-with-zero)

mức độ quan trọng: 5

`alert` có được hiển thị không?

```
if ("0") {
  alert( 'Xin chào' );
}
```

lời giải

**Có, nó sẽ.**

Bất kỳ chuỗi nào không rỗng đều trở thành `true` trong ngữ cảnh logic. Chuỗi `"0"` không rỗng, nên nó vượt qua — dù trông rất giống số không.

Chúng ta có thể chạy và kiểm tra:

```
if ("0") {
  alert( 'Xin chào' );
}
```

> **Tóm gọn 1 câu:** `"0"` là chuỗi không rỗng, nên nó truthy và `alert` vẫn hiển thị.

### [Tên của JavaScript](#the-name-of-javascript)

mức độ quan trọng: 2

Sử dụng cấu trúc `if..else`, viết mã yêu cầu: ‘Tên “chính thức” của JavaScript là gì?’

Nếu người truy cập nhập “ECMAScript”, thì output “Đúng!”, ngược lại – output: “Bạn không biết? ECMAScript!”

![](/task/check-standard/ifelse_task2.svg)

[Demo trong cửa sổ mới](https://en.js.cx/task/check-standard/ifelse_task2/)

lời giải

```
<!DOCTYPE html>
<html>

<body>
  <script>
    'use strict';

    let value = prompt('Tên "chính thức" của JavaScript là gì?', '');

    if (value == 'ECMAScript') {
      alert('Đúng!');
    } else {
      alert("Bạn không biết? ECMAScript!");
    }
  </script>

</body>

</html>
```

> **Tóm gọn 1 câu:** một `if..else` bình thường xử lý hai khả năng trả lời — một nhánh cho tên đúng, một nhánh cho mọi thứ khác.

### [Hiển thị dấu](#show-the-sign)

mức độ quan trọng: 2

Sử dụng `if..else`, viết mã nhận một số thông qua `prompt` và sau đó hiển thị trong `alert`:

- `1`, nếu giá trị lớn hơn không,
- `-1`, nếu nhỏ hơn không,
- `0`, nếu bằng không.

Trong task này chúng ta giả sử rằng input luôn là một số.

[Demo trong cửa sổ mới](https://en.js.cx/task/sign/if_sign/)

lời giải

```
let value = prompt('Nhập một số', 0);

if (value > 0) {
  alert( 1 );
} else if (value < 0) {
  alert( -1 );
} else {
  alert( 0 );
}
```

> **Tóm gọn 1 câu:** ba khả năng khớp gọn vào `if` / `else if` / `else`.

### [Viết lại 'if' thành '?'](#rewrite-if-into)

mức độ quan trọng: 5

Viết lại `if` này bằng toán tử có điều kiện `'?'`:

```
let result;

if (a + b < 4) {
  result = 'Dưới';
} else {
  result = 'Trên';
}
```

lời giải

```
let result = (a + b < 4) ? 'Dưới' : 'Trên';
```

> **Tóm gọn 1 câu:** khi cả hai nhánh gán cho cùng một biến, một dòng ternary thay thế được cả khối `if..else`.

### [Viết lại 'if..else' thành '?'](#rewrite-if-else-into)

mức độ quan trọng: 5

Viết lại `if..else` bằng cách sử dụng nhiều toán tử ternary `'?'`.

Để dễ đọc, nên chia mã thành nhiều dòng.

```
let message;

if (login == 'Employee') {
  message = 'Xin chào';
} else if (login == 'Director') {
  message = 'Greetings';
} else if (login == '') {
  message = 'Không có login';
} else {
  message = '';
}
```

lời giải

```
let message = (login == 'Employee') ? 'Xin chào' :
  (login == 'Director') ? 'Greetings' :
  (login == '') ? 'Không có login' :
  '';
```

> **Tóm gọn 1 câu:** chuỗi ternary biến `if..else` nhiều nhánh thành một biểu thức — chỉ dễ đọc khi mỗi nhánh nằm trên một dòng.
