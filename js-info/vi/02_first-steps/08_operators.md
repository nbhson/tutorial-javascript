# Các toán tử cơ bản, toán học

> Nguồn: [https://javascript.info/operators](https://javascript.info/operators)

<!-- fetched: 2026-09-14 -->

Chúng ta đã quen thuộc với nhiều toán tử từ thời đi học. Đơn giản thôi: cộng `+`, trừ `-`, nhân `*`, vân vân.

Chương này sẽ ôn lại các toán tử cơ bản trước. Sau đó, ta sẽ xem xét những "thói quen kỳ lạ" riêng của JavaScript mà trường học không dạy.

> **Tóm gọn 1 câu:** Chương này ôn lại các toán tử quen thuộc và chỉ ra những điểm riêng biệt của JavaScript.

## [Thuật ngữ: “unary”, “binary”, “operand”](#terms-unary-binary-operand)

Mục này giới thiệu ba từ khóa cần nắm trước khi đi tiếp. Hiểu được ba từ này, bạn đọc tài liệu về toán tử sẽ không bị "lạc" nữa.

- *Một operand* (toán hạng) – là "nguyên liệu" mà toán tử "nấu". Ví dụ, trong phép nhân `5 * 2` có hai operand: `5` bên trái và `2` bên phải. Đôi khi, người ta còn gọi chúng là “arguments” thay vì “operands”.
- Một toán tử là *unary* (đối một) nếu nó chỉ cần một operand. Ví dụ, dấu trừ unary dùng để đảo dấu một số:

  ```
  let x = 1;

  x = -x;
  alert( x ); // -1, phép phủ định unary đã được áp dụng
  ```
- Một toán tử là *binary* (đối hai) nếu nó cần hai operand. Phép trừ cũng có ở dạng binary:

  ```
  let x = 1, y = 3;
  alert( y - x ); // 2, phép trừ binary trừ các giá trị
  ```

  Về mặt hình thức, trong các ví dụ trên ta có hai toán tử khác nhau nhưng dùng chung một ký hiệu: toán tử phủ định (unary, đảo dấu) và toán tử trừ (binary, trừ số này cho số khác).

> **Tóm gọn 1 câu:** Operand là "nguyên liệu", toán tử unary dùng 1 operand, binary dùng 2 — dù cùng ký hiệu `-`, chúng là hai toán tử khác nhau.

## [Toán học](#maths)

Mục này liệt kê các phép tính số học mà JavaScript hỗ trợ. Đây là "bộ dụng cụ" nền tảng, hầu như mọi chương trình đều dùng.

Các thao tác toán học sau được hỗ trợ:

- Cộng `+`,
- Trừ `-`,
- Nhân `*`,
- Chia `/`,
- Phần dư `%`,
- Lũy thừa `**`.

Bốn cái đầu thì quen thuộc như cơm bữa. Còn `%` và `**` thì cần vài lời giải thích.

> **Tóm gọn 1 câu:** JavaScript hỗ trợ 6 phép toán số học cơ bản, trong đó `%` (phần dư) và `**` (lũy thừa) là hai cái cần làm quen thêm.

### [Phần dư %](#remainder)

Mục này giải thích toán tử `%` — một phép tính quen thuộc trong lập trình dù ít gặp trên lớp. Nó rất hữu ích khi kiểm tra số chẵn/lẻ hay chia nhóm.

Toán tử phần dư `%`, bất kể cái tên gợi ý, không liên quan gì đến phần trăm. Nó giống như chia kẹo cho bạn: chia 5 viên kẹo cho 2 bạn, còn 1 viên — số "còn dư" đó chính là kết quả của `%`.

Kết quả của `a % b` là [phần dư](https://en.wikipedia.org/wiki/Remainder) của phép chia nguyên `a` cho `b`.

Ví dụ:

```
alert( 5 % 2 ); // 1, phần dư của 5 chia cho 2
alert( 8 % 3 ); // 2, phần dư của 8 chia cho 3
alert( 8 % 4 ); // 0, phần dư của 8 chia cho 4
```

> **Tóm gọn 1 câu:** `a % b` cho biết "còn dư" bao nhiêu sau khi chia nguyên `a` cho `b`, ví dụ `5 % 2` là `1`.

### [Lũy thừa **](#exponentiation)

Mục này nói về toán tử `**` — cách viết phép "số mũ" trong JavaScript. Thay vì nhân tay nhiều lần, một ký hiệu là xong.

Toán tử lũy thừa `a ** b` nâng `a` lên lũy thừa `b`, tức là nhân `a` với chính nó `b` lần.

Trong toán học trên lớp, ta viết dạng ab.

Ví dụ:

```
alert( 2 ** 2 ); // 2² = 4
alert( 2 ** 3 ); // 2³ = 8
alert( 2 ** 4 ); // 2⁴ = 16
```

Giống như trong toán học, toán tử lũy thừa cũng chấp nhận số không nguyên.

Ví dụ, căn bậc hai chính là lũy thừa ½:

```
alert( 4 ** (1/2) ); // 2 (lũy thừa của 1/2 là tương đương căn bậc hai)
alert( 8 ** (1/3) ); // 2 (lũy thừa của 1/3 là tương đương căn bậc ba)
```

> **Tóm gọn 1 câu:** `a ** b` là phép lũy thừa (nhân `a` với chính nó `b` lần), dùng được cả với số lẻ như `1/2` để lấy căn.

## [Nối chuỗi với binary +](#string-concatenation-with-binary)

Mục này cho thấy dấu `+` có một "tính cách đôi" trong JavaScript: với số thì cộng, với chuỗi thì ghép chữ. Biết được điều này giúp bạn tránh nhiều kết quả bất ngờ.

Thông thường, toán tử cộng `+` cộng các số với nhau.

Nhưng nếu binary `+` gặp chuỗi, nó sẽ ghép (nối) chúng lại:

```
let s = "my" + "string";
alert(s); // mystring
```

Lưu ý: chỉ cần một trong hai operand là chuỗi, operand còn lại sẽ bị "biến" thành chuỗi theo.

Ví dụ:

```
alert( '1' + 2 ); // "12"
alert( 2 + '1' ); // "21"
```

Thấy chứ, chuỗi đứng trước hay đứng sau đều không quan trọng.

Đây là ví dụ rối hơn một chút:

```
alert(2 + 2 + '1' ); // "41" và không phải "221"
```

Ở đây, các toán tử làm việc lần lượt từ trái sang. `+` đầu tiên cộng hai số nên trả về `4`. Sau đó `+` tiếp theo thêm chuỗi `1` vào, tức là `4 + '1' = '41'`.

```
alert('1' + 2 + 2); // "122" và không phải "14"
```

Ở đây, operand đầu tiên là chuỗi nên hai operand còn lại cũng bị coi là chuỗi. `2` được nối vào `'1'`, tức là `'1' + 2 = "12"` rồi `"12" + 2 = "122"`.

Binary `+` là toán tử duy nhất "chiều" chuỗi theo cách đó. Các toán tử số học khác chỉ chơi với số và luôn biến operand thành số.

Đây là minh họa cho phép trừ và chia:

```
alert( 6 - '2' ); // 4, chuyển đổi '2' sang số
alert( '6' / '2' ); // 3, chuyển đổi cả hai operand sang số
```

> **Tóm gọn 1 câu:** Dấu `+` gặp chuỗi là nối chuỗi (kéo cả operand kia thành chuỗi), còn `-`, `*`, `/` thì luôn ép mọi thứ thành số để tính.

## [Chuyển đổi số, unary +](#numeric-conversion-unary)

Mục này giới thiệu mặt thứ hai của dấu `+`: khi đứng một mình trước một giá trị, nó biến giá trị đó thành số. Đây là mẹo cực kỳ hay dùng khi xử lý dữ liệu nhập vào.

Dấu cộng `+` tồn tại ở hai dạng: dạng binary mà ta vừa dùng ở trên, và dạng unary.

Dấu cộng unary, nói cách khác, là dấu `+` áp lên một giá trị đơn. Với số thì nó chẳng làm gì cả. Nhưng nếu operand không phải số, unary plus sẽ chuyển nó thành số.

Ví dụ:

```
// Không ảnh hưởng đến số
let x = 1;
alert( +x ); // 1

let y = -2;
alert( +y ); // -2

// Chuyển đổi các giá trị không phải số
alert( +true ); // 1
alert( +"" );   // 0
```

Nó thực ra làm đúng việc mà `Number(...)` làm, chỉ ngắn gọn hơn.

Nhu cầu đổi chuỗi thành số xảy ra cực kỳ thường xuyên. Ví dụ, dữ liệu lấy từ các trường form HTML luôn là chuỗi. Nếu muốn cộng chúng thì sao?

Binary plus sẽ nối chúng như nối chuỗi:

```
let apples = "2";
let oranges = "3";

alert( apples + oranges ); // "23", binary plus nối chuỗi
```

Nếu muốn coi chúng là số, ta phải chuyển đổi trước rồi mới cộng:

```
let apples = "2";
let oranges = "3";

// cả hai giá trị được chuyển đổi sang số trước khi binary plus
alert( +apples + +oranges ); // 5

// biến thể dài hơn
// alert( Number(apples) + Number(oranges) ); // 5
```

Nhìn dưới góc độ toán học, việc dấu cộng "đảm nhiều vai" có vẻ kỳ. Nhưng với lập trình viên thì chẳng có gì lạ: unary plus chạy trước, biến chuỗi thành số, rồi binary plus mới cộng chúng lại.

Tại sao unary plus chạy trước binary? Như ta sẽ thấy ở phần sau, đó là vì nó có *độ ưu tiên cao hơn*.

> **Tóm gọn 1 câu:** Unary `+` biến giá trị thành số (như `Number(...)` nhưng ngắn hơn) — cứu cánh kinh điển cho dữ liệu form kiểu `"2" + "3" = "23"`.

## [Độ ưu tiên toán tử](#operator-precedence)

Mục này trả lời câu hỏi: khi một biểu thức có nhiều toán tử, cái nào tính trước? Hiểu "thứ tự ưu tiên" giúp bạn đoán đúng kết quả của mọi biểu thức.

Nếu một biểu thức có nhiều hơn một toán tử, thứ tự thực thi được quyết định bởi *độ ưu tiên* của chúng — tức là bảng xếp hạng mặc định của các toán tử.

Từ thời đi học, ai cũng biết phép nhân trong `1 + 2 * 2` phải tính trước phép cộng. Đó chính là độ ưu tiên. Phép nhân được nói là có *độ ưu tiên cao hơn* phép cộng.

Dấu ngoặc đơn "đè bẹp" mọi độ ưu tiên, nên nếu không thích thứ tự mặc định, cứ dùng chúng. Ví dụ: `(1 + 2) * 2`.

JavaScript có rất nhiều toán tử. Mỗi toán tử có một số độ ưu tiên. Số càng lớn thì chạy càng trước. Nếu ngang hàng, thực thi từ trái sang phải.

Đây là phần trích từ [bảng độ ưu tiên](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_Precedence) (bạn không cần thuộc, chỉ cần để ý: các toán tử unary có độ ưu tiên cao hơn bản binary của chúng):

| Độ ưu tiên | Tên | Ký hiệu |
| --- | --- | --- |
| … | … | … |
| 14 | unary plus | `+` |
| 14 | unary negation | `-` |
| 13 | exponentiation | `**` |
| 12 | multiplication | `*` |
| 12 | division | `/` |
| 11 | addition | `+` |
| 11 | subtraction | `-` |
| … | … | … |
| 2 | assignment | `=` |
| … | … | … |

> **Cách đọc bảng này:** Cột "Độ ưu tiên" càng lớn thì toán tử chạy càng sớm. So sánh dòng `14` (unary plus) với dòng `11` (addition) để hiểu vì sao unary `+` chạy trước binary `+`.

Như ta thấy, “unary plus” có độ ưu tiên `14`, cao hơn `11` của “addition” (binary plus). Vì vậy, trong biểu thức `+apples + +oranges`, unary plus chạy trước phép cộng.

> **Tóm gọn 1 câu:** Toán tử có số độ ưu tiên càng cao thì chạy càng trước, và dấu ngoặc đơn luôn thắng tất cả.

## [Gán](#assignment)

Mục này chỉ ra một chi tiết thú vị: dấu `=` cũng là một toán tử, chứ không phải phép màu gì đặc biệt. Điều đó giải thích cả tốc độ gán lẫn vài cách viết "khó đỡ" trong thư viện.

Hãy ghi nhớ: phép gán `=` cũng là một toán tử. Nó nằm trong bảng độ ưu tiên với con số rất thấp: `2`.

Vì vậy, khi gán biến như `x = 2 * 2 + 1`, mọi phép tính chạy xong trước rồi `=` mới được đánh giá, lưu kết quả vào `x`.

```
let x = 2 * 2 + 1;

alert( x ); // 5
```

> **Tóm gọn 1 câu:** `=` là một toán tử có độ ưu tiên rất thấp, nên phép tính bên phải luôn xong trước rồi mới gán.

### [Phép gán = trả về giá trị](#assignment-returns-a-value)

Mục này đi sâu hơn vào tính "toán tử" của `=`: như mọi toán tử khác, nó trả về một giá trị. Đây là nền tảng để hiểu gán nối và những dòng mã gán-nhét vào biểu thức.

Sự thật là `=` là một toán tử, chứ không phải “cấu trúc ngôn ngữ kỳ diệu” nào cả.

Tất cả toán tử trong JavaScript đều trả về một giá trị. Chuyện đó hiển nhiên với `+` và `-`, nhưng cũng đúng với `=`.

Lệnh `x = value` ghi `value` vào `x` *rồi trả về giá trị đó*.

Đây là demo dùng phép gán như một phần của biểu thức lớn hơn:

```
let a = 1;
let b = 2;

let c = 3 - (a = b + 1);

alert( a ); // 3
alert( c ); // 0
```

Trong ví dụ trên, kết quả của biểu thức `(a = b + 1)` là giá trị được gán cho `a` (là `3`). Giá trị đó sau đó được dùng để tính tiếp.

Mã vui nhộn đấy chứ? Ta nên hiểu cách nó hoạt động, vì đôi khi gặp nó trong các thư viện JavaScript.

Nhưng mà, xin đừng viết mã kiểu đó. Những trò như vậy không làm mã rõ ràng hay dễ đọc hơn chút nào.

> **Tóm gọn 1 câu:** `x = value` vừa gán vừa "trả về" giá trị vừa gán — hiểu được điều này là đọc được mã gán lồng nhau, nhưng đừng bắt chước viết thế.

### [Gán nối](#chaining-assignments)

Mục này giới thiệu "gán nối": gán một giá trị cho nhiều biến trong một dòng. Hay để biết, nhưng đọc lại sẽ dễ hiểu hơn nếu tách dòng.

Một tính năng thú vị khác là khả năng gán nối:

```
let a, b, c;

a = b = c = 2 + 2;

alert( a ); // 4
alert( b ); // 4
alert( c ); // 4
```

Gán nối được đánh giá từ phải sang trái. Trước tiên, biểu thức bên phải nhất `2 + 2` được tính, rồi gán cho các biến bên trái theo thứ tự: `c`, `b` rồi `a`. Kết cuộc: cả ba biến cùng một giá trị.

Một lần nữa, vì muốn mã dễ đọc, tốt hơn nên tách thành vài dòng:

```
c = 2 + 2;
b = c;
a = c;
```

Dễ đọc hơn nhiều, nhất là khi mắt quét mã nhanh.

> **Tóm gọn 1 câu:** Gán nối `a = b = c = giá_trị` chạy từ phải sang trái cho cả ba biến cùng giá trị, nhưng tách thành ba dòng thì dễ đọc hơn.

## [Sửa đổi tại chỗ](#modify-in-place)

Mục này dạy cách viết ngắn gọn cho thao tác rất hay gặp: thay đổi chính biến đang tính. Ví dụ cộng thêm hay nhân thêm vào một biến rồi lưu lại ngay tại đó.

Ta thường cần áp một toán tử lên một biến rồi lưu kết quả mới về chính biến đó.

Ví dụ:

```
let n = 2;
n = n + 5;
n = n * 2;
```

Kiểu viết này có thể rút gọn bằng các toán tử `+=` và `*=`:

```
let n = 2;
n += 5; // giờ n = 7 (giống như n = n + 5)
n *= 2; // giờ n = 14 (giống như n = n * 2)

alert( n ); // 14
```

Các toán tử "sửa đổi-và-gán" ngắn gọn này tồn tại cho mọi toán tử số học và bitwise: `/=`, `-=`, v.v.

Chúng có cùng độ ưu tiên với phép gán thường, nên cũng chạy sau hầu hết các phép tính khác:

```
let n = 2;

n *= 3 + 5; // phần bên phải được đánh giá trước, giống như n *= 8

alert( n ); // 16
```

> **Tóm gọn 1 câu:** `n += 5` chính là `n = n + 5` viết ngắn lại — tiện và dùng được cho mọi toán tử số học.

## [Tăng/giảm](#increment-decrement)

Mục này nói về `++` và `--` — cặp toán tử dùng để cộng hoặc trừ 1, xuất hiện liên tục trong vòng lặp. Cần phân biệt dạng prefix và postfix để không bắt kết quả sai.

Tăng hoặc giảm một số đi 1 là một trong những thao tác phổ biến nhất.

Vì vậy, JavaScript có các toán tử riêng cho việc này:

- **Tăng** `++` tăng một biến lên 1:

  ```
  let counter = 2;
  counter++;        // hoạt động giống như counter = counter + 1, nhưng ngắn hơn
  alert( counter ); // 3
  ```
- **Giảm** `--` giảm một biến đi 1:

  ```
  let counter = 2;
  counter--;        // hoạt động giống như counter = counter - 1, nhưng ngắn hơn
  alert( counter ); // 1
  ```

Quan trọng:

Tăng/giảm chỉ có thể áp dụng cho biến. Cố dùng trên một giá trị như `5++` sẽ ra lỗi.

Các toán tử `++` và `--` có thể đặt either trước hoặc sau một biến.

- Khi toán tử đi sau biến, nó ở dạng “postfix”: `counter++`.
- Dạng “prefix” là khi toán tử đi trước biến: `++counter`.

Cả hai câu lệnh này làm cùng một việc: tăng `counter` lên `1`.

Có khác gì nhau không? Có, nhưng ta chỉ thấy khác biệt khi dùng giá trị mà `++/--` trả về.

Hãy làm rõ. Như đã biết, mọi toán tử đều trả về một giá trị. Tăng/giảm cũng không ngoại lệ. Dạng prefix trả về giá trị *mới*, còn dạng postfix trả về giá trị *cũ* (trước khi tăng/giảm). Hãy hình dung như xổ số: prefix là "quay xong đưa kết quả mới", postfix là "đưa vé cũ trước, quay sau".

Để thấy sự khác biệt, đây là một ví dụ:

```
let counter = 1;
let a = ++counter; // (*)

alert(a); // 2
```

Ở dòng `(*)`, dạng *prefix* `++counter` tăng `counter` rồi trả về giá trị mới, `2`. Vì vậy, `alert` hiển thị `2`.

Bây giờ, hãy dùng dạng postfix:

```
let counter = 1;
let a = counter++; // (*) thay đổi ++counter thành counter++

alert(a); // 1
```

Ở dòng `(*)`, dạng *postfix* `counter++` cũng tăng `counter` nhưng trả về giá trị *cũ* (trước khi tăng). Vì vậy, `alert` hiển thị `1`.

Tóm tắt:

- Nếu kết quả của tăng/giảm không được dùng tới, dùng dạng nào cũng như nhau:

  ```
  let counter = 0;
  counter++;
  ++counter;
  alert( counter ); // 2, các dòng trên làm cùng một điều
  ```
- Nếu muốn tăng giá trị *và* dùng luôn kết quả mới, cần dạng prefix:

  ```
  let counter = 0;
  alert( ++counter ); // 1
  ```
- Nếu muốn tăng giá trị nhưng vẫn dùng giá trị cũ, cần dạng postfix:

  ```
  let counter = 0;
  alert( counter++ ); // 0
  ```

Tăng/giảm giữa các toán tử khác

Các toán tử `++/--` có thể nằm giữa biểu thức. Độ ưu tiên của chúng cao hơn hầu hết các phép tính số học khác.

Ví dụ:

```
let counter = 1;
alert( 2 * ++counter ); // 4
```

So sánh với:

```
let counter = 1;
alert( 2 * counter++ ); // 2, vì counter++ trả về giá trị "cũ"
```

Dù về mặt kỹ thuật là ổn, kiểu viết này thường làm mã khó đọc hơn. Một dòng làm nhiều việc — không tốt.

Khi đọc mã, mắt quét "dọc" nhanh rất dễ bỏ sót thứ gì đó như `counter++`, và khi đó sẽ không rõ biến đã tăng hay chưa.

Ta khuyên dùng style “một dòng – một hành động”:

```
let counter = 1;
alert( 2 * counter );
counter++;
```

> **Tóm gọn 1 câu:** Prefix `++counter` trả về giá trị mới, postfix `counter++` trả về giá trị cũ — và tốt nhất là đừng nhét `++/--` vào giữa biểu thức cho đỡ rối mắt.

## [Toán tử bitwise](#bitwise-operators)

Mục này giới thiệu nhóm toán tử làm việc trực tiếp trên bit — thứ bạn hiếm khi dùng trong web nhưng cần nhận diện ra.

Các toán tử bitwise coi đối số như số nguyên 32-bit và làm việc ở cấp độ biểu diễn nhị phân của chúng. Hãy tưởng tượng số như một dãy công tắc bật/tắt — các toán tử này bấm công tắc từng cái một.

Các toán tử này không riêng gì JavaScript. Hầu hết ngôn ngữ lập trình đều hỗ trợ chúng.

Danh sách các toán tử:

- AND ( `&` )
- OR ( `|` )
- XOR ( `^` )
- NOT ( `~` )
- LEFT SHIFT ( `<<` )
- RIGHT SHIFT ( `>>` )
- ZERO-FILL RIGHT SHIFT ( `>>>` )

Chúng được dùng rất hiếm, chỉ khi cần sửa số ở mức thấp nhất (bit). Ta chưa cần chúng bây giờ, vì phát triển web ít dùng lắm. Nhưng trong một số lĩnh vực đặc biệt, như mật mã, chúng rất hữu ích. Bạn có thể đọc chương [Bitwise Operators](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_Operators#bitwise_operators) trên MDN khi có nhu cầu.

> **Tóm gọn 1 câu:** Toán tử bitwise (`&`, `|`, `^`, `~`, `<<`, `>>`, `>>>`) bấm trực tiếp vào từng bit của số — hiếm dùng trong web nhưng quan trọng với các lĩnh vực như mật mã.

## [Dấu phẩy](#comma)

Mục này nói về toán tử dấu phẩy — ít gặp và kỳ quái nhất trong họ nhà toán tử. Biết nó để đọc hiểu mã của người khác, chứ không để bắt chước.

Toán tử dấu phẩy `,` là một trong những toán tử hiếm và khác thường nhất. Đôi khi nó được dùng để viết mã ngắn hơn, nên ta cần biết nó để hiểu chuyện gì đang xảy ra.

Toán tử dấu phẩy cho phép đánh giá nhiều biểu thức, ngăn cách bởi dấu phẩy `,`. Mỗi biểu thức đều được tính, nhưng chỉ kết quả của biểu thức cuối cùng được giữ lại — giống như mua cả giỏ hàng rồi chỉ mang về món cuối.

Ví dụ:

```
let a = (1 + 2, 3 + 4);

alert( a ); // 7 (kết quả của 3 + 4)
```

Ở đây, biểu thức đầu tiên `1 + 2` được tính rồi kết quả bị vứt đi. Sau đó, `3 + 4` được tính và trả về làm kết quả.

Dấu phẩy có độ ưu tiên rất thấp

Xin lưu ý: dấu phẩy có độ ưu tiên rất thấp, thấp hơn cả `=`, nên dấu ngoặc đơn mới cứu được ví dụ trên.

Không có ngoặc: `a = 1 + 2, 3 + 4` tính `+` trước, thành `a = 3, 7`, rồi phép gán `=` gán `a = 3`, phần còn lại bị bỏ qua. Nó tương đương `(a = 1 + 2), 3 + 4`.

Tại sao ta cần một toán tử mà vứt bỏ mọi thứ trừ kết quả cuối?

Đôi khi người ta dùng nó trong các cấu trúc phức tạp hơn để gói nhiều hành động vào một dòng.

Ví dụ:

```
// ba hoạt động trong một dòng
for (a = 1, b = 3, c = a * b; a < 10; a++) {
 ...
}
```

Những thủ thuật này xuất hiện trong nhiều framework JavaScript. Đó là lý do ta nhắc đến chúng. Nhưng chúng thường không giúp mã dễ đọc hơn, nên hãy nghĩ kỹ trước khi dùng.

> **Tóm gọn 1 câu:** Dấu phẩy tính hết mọi biểu thức nhưng chỉ trả về cái cuối cùng, có độ ưu tiên thấp nhất — hay gặp trong vòng lặp `for`, nhưng nên hạn chế dùng.

---

---

## Các bài tập

## [Các bài tập](#tasks)

### [Dạng postfix và prefix](#the-postfix-and-prefix-forms)

mức độ quan trọng: 5

Các giá trị cuối cùng của các biến `a`, `b`, `c` và `d` sau khi chạy mã dưới đây là gì?

```
let a = 1, b = 1;

let c = ++a; // ?
let d = b++; // ?
```

lời giải

Câu trả lời là:

- `a = 2`
- `b = 2`
- `c = 2`
- `d = 1`

```
let a = 1, b = 1;

alert( ++a ); // 2, dạng prefix trả về giá trị mới
alert( b++ ); // 1, dạng postfix trả về giá trị cũ

alert( a ); // 2, đã tăng một lần
alert( b ); // 2, đã tăng một lần
```

> **Tóm gọn 1 câu:** Cả hai biến đều tăng lên 2, nhưng prefix trả về giá trị mới (`c = 2`) còn postfix trả về giá trị cũ (`d = 1`).

### [Kết quả gán](#assignment-result)

mức độ quan trọng: 3

Các giá trị của `a` và `x` sau mã dưới đây là gì?

```
let a = 2;

let x = 1 + (a *= 2);
```

lời giải

Câu trả lời là:

- `a = 4` (nhân với 2)
- `x = 5` (tính toán như 1 + 4)

> **Tóm gọn 1 câu:** Phép gán `a *= 2` vừa sửa `a` thành `4` vừa trả về `4`, nên `x = 1 + 4 = 5`.

### [Chuyển đổi kiểu](#type-conversions)

mức độ quan trọng: 5

Kết quả của các biểu thức này là gì?

```
"" + 1 + 0
"" - 1 + 0
true + false
6 / "3"
"2" * "3"
4 + 5 + "px"
"$" + 4 + 5
"4" - 2
"4px" - 2
"  -9  " + 5
"  -9  " - 5
null + 1
undefined + 1
" \t \n" - 2
```

Hãy suy nghĩ kỹ, viết ra và sau đó so sánh với câu trả lời.

lời giải

```
"" + 1 + 0 = "10" // (1)
"" - 1 + 0 = -1 // (2)
true + false = 1
6 / "3" = 2
"2" * "3" = 6
4 + 5 + "px" = "9px"
"$" + 4 + 5 = "$45"
"4" - 2 = 2
"4px" - 2 = NaN
"  -9  " + 5 = "  -9  5" // (3)
"  -9  " - 5 = -14 // (4)
null + 1 = 1 // (5)
undefined + 1 = NaN // (6)
" \t \n" - 2 = -2 // (7)
```

1. Phép cộng với chuỗi `"" + 1` biến `1` thành chuỗi: `"" + 1 = "1"`, rồi đến `"1" + 0` cũng áp dụng đúng quy tắc đó.
2. Phép trừ `-` (giống hầu hết phép tính số học) chỉ làm việc với số, nó biến chuỗi rỗng `""` thành `0`.
3. Phép cộng với chuỗi nối số `5` vào chuỗi.
4. Phép trừ luôn chuyển đổi sang số, nên `" -9 "` thành số `-9` (bỏ hết khoảng trắng hai đầu).
5. `null` trở thành `0` sau khi chuyển đổi số.
6. `undefined` trở thành `NaN` sau khi chuyển đổi số.
7. Các ký tự khoảng trắng bị cắt bỏ khỏi đầu và cuối chuỗi khi chuỗi được chuyển thành số. Ở đây cả chuỗi toàn khoảng trắng, gồm `\t`, `\n` và một dấu cách "thông thường" xen giữa. Nên giống chuỗi rỗng, nó thành `0`.

> **Tóm gọn 1 câu:** Quy tắc vàng của bài này: `+` gặp chuỗi là nối chuỗi, còn các phép tính khác luôn ép mọi thứ về số trước khi tính.

### [Sửa phép cộng](#fix-the-addition)

mức độ quan trọng: 5

Đây là mã hỏi người dùng hai số và hiển thị tổng của chúng.

Nó chạy sai. Output trong ví dụ dưới đây là `12` (với các giá trị prompt mặc định).

Tại sao? Sửa nó. Kết quả đúng phải là `3`.

```
let a = prompt("Số đầu tiên?", 1);
let b = prompt("Số thứ hai?", 2);

alert(a + b); // 12
```

lời giải

Thủ phạm là `prompt` luôn trả về input của người dùng dưới dạng chuỗi.

Vì vậy hai biến có giá trị `"1"` và `"2"` tương ứng.

```
let a = "1"; // prompt("Số đầu tiên?", 1);
let b = "2"; // prompt("Số thứ hai?", 2);

alert(a + b); // 12
```

Việc cần làm là chuyển chuỗi thành số trước khi dùng `+`. Ví dụ, dùng `Number()` hoặc thêm `+` phía trước.

Ví dụ, ngay trước `prompt`:

```
let a = +prompt("Số đầu tiên?", 1);
let b = +prompt("Số thứ hai?", 2);

alert(a + b); // 3
```

Hoặc ngay trong `alert`:

```
let a = prompt("Số đầu tiên?", 1);
let b = prompt("Số thứ hai?", 2);

alert(+a + +b); // 3
```

Dùng cả unary và binary `+` trong mã mới nhất. Trông vui nhộn đấy chứ?
