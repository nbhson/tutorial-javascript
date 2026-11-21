# Số (Numbers)

> Nguồn: [https://javascript.info/number](https://javascript.info/number)

<!-- fetched: 2026-09-14 -->

Mục này là điểm khởi đầu của chương số học. Trong JavaScript hiện đại, chỉ có hai loại số:

1. **Số thường** — được lưu theo định dạng 64-bit [IEEE-754](https://en.wikipedia.org/wiki/IEEE_754), còn gọi là "số thực chính xác kép". Hãy hình dung nó như một cái thùng nước có dung tích cố định: chứa được dải số rất rộng, nhưng dung tích luôn là thế. Đây là loại số bạn dùng gần như mọi lúc, và cả chương này sẽ nói về nó.
2. **BigInt** — đại diện cho các số nguyên dài tùy ý. Giống như bạn chuyển từ ghi số trên giấy nhớ sang một cuốn sổ dày: muốn ghi dài bao nhiêu cũng được. Nó cần thiết vì số nguyên thường không vượt quá `(2^53-1)` hay thấp hơn `-(2^53-1)` một cách an toàn, như đã nhắc ở chương [Data types](/types). Vì bigint chỉ dùng trong vài lĩnh vực đặc biệt nên có một chương riêng dành cho nó: [BigInt](/bigint).

Ở đây chúng ta sẽ nói về số thường. Hãy cùng mở rộng hiểu biết về chúng.

> **Tóm gọn 1 câu:** JavaScript có hai loại số — số thường 64-bit dùng hằng ngày và BigInt cho số nguyên dài đặc biệt.

## [Nhiều ways to write a number](#more-ways-to-write-a-number)

Hãy tưởng tượng bạn cần viết số 1 tỷ. Cách "nguyên xi" nhất là:

```
let billion = 1000000000;
```

Chúng ta cũng có thể chèn dấu gạch dưới `_` vào làm dấu ngăn cách:

```
let billion = 1_000_000_000;
```

Dấu `_` ở đây là một loại "[syntactic sugar](https://en.wikipedia.org/wiki/Syntactic_sugar)" — nghĩa là "đường" thêm vào cho dễ chịu, giống như phủ kem lên bánh: bản chất vẫn vậy nhưng dễ dùng hơn. JavaScript bỏ qua hoàn toàn `_` giữa các chữ số, nên giá trị vẫn đúng một tỷ như trên.

Trong đời thực, người ta lười gõ những dãy số không dài thẳng thun. Thay vào đó, ta nói "1 tỷ" cho một tỷ, hay "7.3 tỷ" cho 7 tỷ 300 triệu. Số lớn nói chung cũng hay được viết kiểu đó.

Trong JavaScript, bạn có thể rút gọn số bằng cách nối chữ `"e"` vào đuôi, kèm số lượng số không:

```
let billion = 1e9;  // 1 tỷ, literally: 1 và 9 zeroes

alert( 7.3e9 );  // 7.3 tỷ (giống như 7300000000 hoặc 7_300_000_000)
```

Nói cách khác, `e` nhân số gốc với `1` kèm theo số lượng số không đã cho. Giống như nói "1 nhân với một tỷ" — chỉ ngắn hơn cách gõ cả dãy số không.

```
1e3 === 1 * 1000; // e3 means *1000
1.23e6 === 1.23 * 1000000; // e6 means *1000000
```

Giờ thử viết một số rất nhỏ. Ví dụ, 1 microsecond — tức một phần triệu giây, nhỏ hơn một chớp mắt hàng nghìn lần:

```
let mсs = 0.000001;
```

Giống như lúc nãy, chữ `"e"` lại giúp ích. Thay vì gõ đủ các số không, ta có thể viết:

```
let mcs = 1e-6; // năm zeroes ở bên trái từ 1
```

Nếu đếm các số không trong `0.000001`, ta thấy có 6 cái. Nên tự nhiên nó chính là `1e-6`.

Nói cách khác, số âm đứng sau `"e"` nghĩa là lấy 1 chia cho số lượng số không đó. Ví dụ như chia một cái bánh cho 10 người: mỗi phần là `1e-1`, tức `0.1`.

```
// -3 divides by 1 với 3 zeroes
1e-3 === 1 / 1000; // 0.001

// -6 divides by 1 với 6 zeroes
1.23e-6 === 1.23 / 1000000; // 0.00000123

// một ví例 với một bigger number
1234e-2 === 1234 / 100; // 12.34, decimal point moves 2 times
```

> **Tóm gọn 1 câu:** Thêm dấu gạch dưới cho dễ đọc, dùng chữ `e` để rút gọn số không và số nhỏ, còn `0x`/`0b`/`0o` để viết hex, nhị phân và bát phân.

### [Hex, binary and octal numbers](#hex-binary-and-octal-numbers)

Mục này giới thiệu ba cách viết số theo hệ đếm khác hệ thập phân — bạn sẽ gặp chúng khi làm việc với màu sắc và mã ký tự. [Hexadecimal](https://en.wikipedia.org/wiki/Hexadecimal) (hệ 16) được dùng rất phổ biến trong JavaScript để diễn tả màu sắc, mã hóa ký tự và nhiều việc khác. Vì thế có cách viết ngắn gọn: `0x` đứng trước, số đứng sau.

Ví dụ:

```
alert( 0xff ); // 255
alert( 0xFF ); // 255 (same, case không matters)
```

Hệ nhị phân (binary) và hệ bát phân (octal) thì hiếm khi dùng, nhưng JavaScript vẫn hỗ trợ qua tiền tố `0b` và `0o`:

```
let a = 0b11111111; // binary form của 255
let b = 0o377; // octal form của 255

alert( a == b ); // true, cùng một number 255 ở cả two sides
```

Chỉ có đúng 3 hệ đếm được ưu đãi như vậy. Muốn dùng hệ đếm khác, bạn phải nhờ đến hàm `parseInt` — ta sẽ gặp nó ở phần sau của chương.

> **Tóm gọn 1 câu:** Dùng `0x`, `0b`, `0o` cho ba hệ đếm quen thuộc, còn hệ nào khác thì đợi `parseInt` ở phần sau.

## [toString(base)](#tostring-base)

Mục này trả lời câu hỏi: làm sao đổi một số sang hệ đếm khác? Method `num.toString(base)` trả về một chuỗi thể hiện `num` trong hệ đếm với cơ số `base`. Hãy tưởng tượng bạn dịch số 255 sang "tiếng" khác — cùng một giá trị, nhưng cách viết khác đi.

Ví dụ:

```
let num = 255;

alert( num.toString(16) );  // ff
alert( num.toString(2) );   // 11111111
```

`base` có thể dao động từ `2` đến `36`. Nếu không nói gì, mặc định là `10` — hệ thập phân quen thuộc.

Các trường hợp hay dùng nhất là:

- **base=16**: dùng cho màu hex, mã hóa ký tự v.v. Chữ số có thể là `0..9` hoặc `A..F`.
- **base=2**: chủ yếu để debug các phép toán trên bit. Chữ số chỉ là `0` hoặc `1`.
- **base=36**: mức tối đa. Chữ số có thể là `0..9` hoặc `A..Z` — cả bảng chữ Latin đều được huy động để diễn tả số. Một trường hợp vui nhưng hữu ích: khi bạn có một mã số dài và muốn biến nó thành thứ ngắn gọn hơn, ví dụ để tạo đường dẫn ngắn. Chỉ cần viết nó ở hệ cơ số `36`:

  ```
  alert( 123456..toString(36) ); // 2n9c
  ```

Hai dots để call một method

Xin lưu ý: hai dấu chấm trong `123456..toString(36)` không phải lỗi đánh máy. Khi muốn gọi method trực tiếp lên một số, bạn phải đặt hai dấu chấm `..` sau số đó.

Tại sao vậy? Nếu chỉ đặt một dấu chấm, `123456.toString(36)` sẽ báo lỗi. Vì JavaScript hiểu dấu chấm đầu tiên là phần thập phân của số — giống như trong `3.14`. Thêm một dấu chấm nữa, JavaScript mới biết phần thập phân là rỗng và phần sau là tên method.

Cách khác cũng được: bọc số trong ngoặc `(123456).toString(36)`.

> **Tóm gọn 1 câu:** `toString(base)` đổi một số sang hệ đếm khác, và nhớ dùng hai dấu chấm khi gọi method trực tiếp trên số.

## [Rounding](#rounding)

Làm tròn là một trong những việc bạn gặp thường xuyên nhất khi làm việc với số. Ví dụ: tính tổng tiền rồi làm tròn thành số nguyên, hay làm tròn điểm trung bình.

JavaScript có sẵn vài hàm để làm tròn:

`Math.floor`
:   Làm tròn **xuống**: `3.1` thành `3`, còn `-1.1` thành `-2`. Như trượt xuống dưới cùng của thang tầng hầm — đi về phía âm vô cực.

`Math.ceil`
:   Làm tròn **lên**: `3.1` thành `4`, còn `-1.1` thành `-1`. Ngược lại với floor: như trượt lên trên cùng.

`Math.round`
:   Làm tròn **số gần nhất**: `3.1` thành `3`, `3.6` thành `4`. Số `.5` thì đi lên: `3.5` thành `4`, và `-3.5` thành `-3`. Cách này giống cách người ta "làm tròn tiền" ngoài đời.

`Math.trunc` (không được hỗ trợ bởi Internet Explorer)
:   **Cắt bỏ** phần sau dấu chấm, không làm tròn gì cả: `3.1` thành `3`, `-1.1` thành `-1`. Như cắt phăng phần lẻ đi.

Bảng dưới đây tổng hợp khác biệt giữa bốn hàm:

|  | `Math.floor` | `Math.ceil` | `Math.round` | `Math.trunc` |
| --- | --- | --- | --- | --- |
| `3.1` | `3` | `4` | `3` | `3` |
| `3.5` | `3` | `4` | `4` | `3` |
| `3.6` | `3` | `4` | `4` | `3` |
| `-1.1` | `-2` | `-1` | `-1` | `-1` |
| `-1.5` | `-2` | `-1` | `-1` | `-1` |
| `-1.6` | `-2` | `-1` | `-2` | `-1` |

> **Cách đọc bảng này:** Cột là bốn hàm làm tròn, dòng là số gốc đưa vào. Ô bên trong là kết quả sau khi làm tròn.

Bốn hàm trên đã phủ hết các cách xử lý phần thập phân của một số. Nhưng nếu bạn muốn làm tròn đến chữ số thập phân thứ `n` thì sao? Ví dụ, có `1.2345` và chỉ muốn giữ `1.23`.

Có hai cách để làm điều đó:

1. Nhân rồi chia.

   Ví dụ, để làm tròn đến chữ số thập phân thứ 2, ta nhân số với `100`, gọi hàm làm tròn, rồi chia lại cho `100`. Như dịch dấu phẩy sang phải để làm tròn phần nguyên, rồi dịch dấu phẩy trả về chỗ cũ.

   ```
   let num = 1.23456;

   alert( Math.round(num * 100) / 100 ); // 1.23456 -> 123.456 -> 123 -> 1.23
   ```
2. Method [toFixed(n)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toFixed) làm tròn số đến `n` chữ số sau dấu chấm và trả về một chuỗi.

   ```
   let num = 12.34;
   alert( num.toFixed(1) ); // "12.3"
   ```

   Cách làm tròn của nó cũng lên hoặc xuống theo số gần nhất, tương tự `Math.round`:

   ```
   let num = 12.36;
   alert( num.toFixed(1) ); // "12.4"
   ```

   Lưu ý quan trọng: kết quả của `toFixed` là một **chuỗi**, không phải số. Nếu phần thập phân ngắn hơn yêu cầu, các số không sẽ được nối vào đuôi cho đủ chỗ:

   ```
   let num = 12.34;
   alert( num.toFixed(5) ); // "12.34000", added zeroes để make exactly 5 digits
   ```

   Muốn biến chuỗi đó trở lại thành số, dùng toán tử cộng đơn (unary plus) hoặc gọi `Number()`, ví dụ viết `+num.toFixed(5)`.

> **Tóm gọn 1 câu:** Có bốn hàm làm tròn khác nhau: floor trượt xuống, ceil trượt lên, round lấy số gần nhất, trunc cắt phăng phần lẻ.

## [Imprecise calculations](#imprecise-calculations)

Mục này giải thích vì sao máy tính thỉnh thoảng tính sai số lẻ — một cái bẫy rất hay gặp. Trong bộ nhớ, một số được lưu theo định dạng 64-bit [IEEE-754](https://en.wikipedia.org/wiki/IEEE_754). Có đúng 64 bits cho mỗi số: 52 bits chứa chữ số, 11 bits chứa vị trí dấu chấm thập phân, và 1 bit chứa dấu dương/âm.

Nếu một số quá khổng lồ, nó tràn cả "thùng" 64-bit và trở thành một giá trị đặc biệt là `Infinity`:

```
alert( 1e500 ); // Infinity
```

Ít lộ rõ hơn, nhưng xảy ra thường xuyên hơn nhiều, là mất độ chính xác.

Hãy xem một phép so sánh (sai!) này:

```
alert( 0.1 + 0.2 == 0.3 ); // false
```

Đúng vậy, nếu bạn hỏi tổng của `0.1` và `0.2` có bằng `0.3` không, câu trả lời là `false`.

Kỳ lạ! Vậy kết quả là gì nếu không phải `0.3`?

```
alert( 0.1 + 0.2 ); // 0.30000000000000004
```

Úi chao! Hãy tưởng tượng bạn mở một trang bán hàng online, khách cho vào giỏ món `$0.10` và món `$0.20`. Tổng tiền hiện lên `$0.30000000000000004`. Khách hàng nào thấy cũng giật mình.

Nhưng tại sao chuyện này xảy ra?

Máy tính lưu số dưới dạng nhị phân — một dãy bit gồm toàn số 0 và số 1. Nhưng các phân số như `0.1`, `0.2` nhìn thì đơn giản trong hệ thập phân, thực chất lại là những phân số vô tận khi viết bằng nhị phân.

```
alert(0.1.toString(2)); // 0.0001100110011001100110011001100110011001100110011001101
alert(0.2.toString(2)); // 0.001100110011001100110011001100110011001100110011001101
alert((0.1 + 0.2).toString(2)); // 0.0100110011001100110011001100110011001100110011001101
```

`0.1` là gì? Là `1/10`, tức một phần mười. Trong hệ thập phân, loại số này rất dễ viết. Hãy so sánh nó với một phần ba: `1/3`. Ta phải viết `0.33333(3)` — lặp mãi không thôi.

Vì thế, chia cho các lũy thừa của `10` luôn suôn sẻ trong hệ thập phân, nhưng chia cho `3` thì không. Cùng một lý do: trong hệ nhị phân, chia cho lũy thừa của `2` luôn được bảo đảm, còn `1/10` lại thành phân số nhị phân vô tận.

Không có cách nào lưu *chính xác 0.1* hay *chính xác 0.2* bằng hệ nhị phân — giống như không thể viết hết phân số một phần ba bằng số thập phân.

Định dạng IEEE-754 xử lý việc này bằng cách làm tròn về số khả dĩ gần nhất. Luật làm tròn thường giấu đi phần "mất độ chính xác tí xíu" đó, nhưng nó vẫn tồn tại.

Ta có thể thấy nó lộ diện thế này:

```
alert( 0.1.toFixed(20) ); // 0.10000000000000000555
```

Và khi cộng hai số, phần "mất độ chính xác" của mỗi số cộng dồn vào nhau.

Đó là lý do `0.1 + 0.2` không bằng chính xác `0.3`. Giống như hai sai số nhỏ mỗi cái một chút, cộng lại vẫn là sai.

Không chỉ JavaScript

Vấn đề này không riêng gì JavaScript.

PHP, Java, C, Perl, và Ruby cho kết quả y hệt, vì chúng đều dùng chung định dạng số như trên.

Có cách nào để né vấn đề này không? Có chứ. Đáng tin nhất là làm tròn kết quả bằng method [toFixed(n)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toFixed):

```
let sum = 0.1 + 0.2;
alert( sum.toFixed(2) ); // "0.30"
```

Lưu ý rằng `toFixed` luôn trả về một chuỗi. Nó bảo đảm có đủ 2 chữ số sau dấu chấm — chẳng hạn `$0.30`. Với trang bán hàng thì lại tiện đấy. Với các trường hợp khác, dùng unary plus để ép chuỗi về thành số:

```
let sum = 0.1 + 0.2;
alert( +sum.toFixed(2) ); // 0.3
```

Ta cũng có thể tạm nhân các số với 100 (hoặc lớn hơn nữa) để biến chúng thành số nguyên, tính toán xong rồi chia lại. Vì lúc đó ta làm việc với số nguyên nên lỗi giảm bớt — nhưng vẫn còn sót lại khi chia:

```
alert( (0.1 * 10 + 0.2 * 10) / 10 ); // 0.3
alert( (0.28 * 100 + 0.14 * 100) / 100); // 0.4200000000000001
```

Nói cách khác, cách nhân/chia làm giảm lỗi, nhưng không xóa sạch được.

Đôi khi ta có thể né hoàn toàn phân số. Ví dụ với cửa hàng: lưu giá tiền bằng xu thay vì đô-la. Nhưng nếu áp giảm giá 30% thì sao? Phân số lại nhảy vào ngay. Trên thực tế, né hoàn toàn phân số gần như bất khả thi. Cứ làm tròn để "cắt đuôi" khi cần là được.

Funny thing

Hãy thử chạy cái này mà xem:

```
// Hello! Tôi là một self-increasing number!
alert( 9999999999999999 ); // shows 10000000000000000
```

Đây cũng chính là bệnh mất độ chính xác. Có 64 bits cho một số, trong đó 52 bits chứa chữ số — mà 16 chữ số liên tiếp là quá nhiều rồi. Nên những chữ số ít quan trọng nhất bị "rơi mất".

JavaScript không báo lỗi trong những trường hợp như thế. Nó cố hết sức nhét số vào định dạng, nhưng tiếc là định dạng không đủ chỗ chứa.

Hai zeroes

Một hệ quả hài hước khác của cách máy tính lưu số là tồn tại hai số không: `0` và `-0`. Giống như hai tờ hóa đơn có cùng số tiền 0 đồng, nhưng một tờ ghi "+0", một tờ ghi "-0".

Lý do là dấu được lưu bằng đúng một bit, nên bit đó có thể bật hoặc tắt với bất kỳ số nào — kể cả số không.

Trên thực tế, sự khác nhau này gần như không bao giờ lộ ra, vì các toán tử được thiết kế để coi chúng như một.

> **Tóm gọn 1 câu:** Máy tính lưu số theo IEEE-754 nên `0.1 + 0.2` không bằng `0.3` — cứ làm tròn bằng `toFixed` khi cần hiện kết quả.

## [Tests: isFinite và isNaN](#tests-isfinite-and-isnan)

Mục này trang bị cho bạn các công cụ kiểm tra "số có ổn không" — thứ bạn sẽ dùng rất nhiều khi nhận dữ liệu từ người dùng. Hãy nhớ hai giá trị số đặc biệt này?

- `Infinity` (và `-Infinity`) là giá trị đặc biệt, lớn hơn (hoặc nhỏ hơn) bất cứ thứ gì. Giống như nhiệt kế chỉ ra "trên 45 độ" mà vạch không có giới hạn.
- `NaN` đại diện cho một lỗi tính toán, tạm hiểu là "không phải số".

Cả hai đều thuộc kiểu `number`, nhưng không phải số "bình thường". Vì vậy có các hàm riêng để kiểm tra chúng:

- `isNaN(value)` đổi tham số của nó thành số, rồi kiểm tra xem có phải `NaN` hay không:

  ```
  alert( isNaN(NaN) ); // true
  alert( isNaN("str") ); // true
  ```

  Nhưng có cần hàm này không? So sánh trực tiếp `=== NaN` không được sao? Tiếc là không. `NaN` là một giá trị lập dị: nó không bằng bất cứ thứ gì, kể cả chính nó. Như một người từ chối bắt tay cả với chính mình:

  ```
  alert( NaN === NaN ); // false
  ```
- `isFinite(value)` đổi tham số của nó thành số và trả về `true` nếu đó là số thường — không phải `NaN/Infinity/-Infinity`. Hãy nghĩ như kiểm tra vé: vé hợp lệ (số thường) thì vào cửa, vé giả (`NaN`) hay vé vô hạn thì bị từ chối:

  ```
  alert( isFinite("15") ); // true
  alert( isFinite("str") ); // false, vì một special value: NaN
  alert( isFinite(Infinity) ); // false, vì một special value: Infinity
  ```

Đôi khi `isFinite` được dùng để kiểm tra xem một chuỗi có phải số hợp lệ hay không:

```
let num = +prompt("Nhập một số", '');

// sẽ là true trừ khi bạn enter Infinity, -Infinity hoặc not a number
alert( isFinite(num) );
```

Lưu ý: chuỗi rỗng hoặc chỉ toàn dấu cách được coi là `0` trong mọi hàm số học, kể cả `isFinite`. Đây là "phép lịch sự" mặc định của JavaScript.

`Number.isNaN` và `Number.isFinite`

[Number.isNaN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isNaN) và [Number.isFinite](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isFinite) là hai bản "nghiêm khắc" hơn của `isNaN` và `isFinite`. Chúng không tự động đổi tham số thành số, mà chỉ kiểm tra xem giá trị có thuộc kiểu `number` hay không. Giống như bảo vệ không đổi trang phục cho khách nữa — khách mặc gì thì kiểm tra cái đó.

- `Number.isNaN(value)` trả về `true` chỉ khi tham số thuộc kiểu `number` và là `NaN`. Trường hợp khác thì trả về `false`.

  ```
  alert( Number.isNaN(NaN) ); // true
  alert( Number.isNaN("str" / 2) ); // true

  // Note sự difference:
  alert( Number.isNaN("str") ); // false, vì "str" thuộc về string type, không phải number type
  alert( isNaN("str") ); // true, vì isNaN converts string "str" vào một number và gets NaN như là result của conversion này
  ```
- `Number.isFinite(value)` trả về `true` chỉ khi tham số thuộc kiểu `number` và không phải `NaN/Infinity/-Infinity`. Trường hợp khác thì trả về `false`.

  ```
  alert( Number.isFinite(123) ); // true
  alert( Number.isFinite(Infinity) ); // false
  alert( Number.isFinite(2 / 0) ); // false

  // Note sự difference:
  alert( Number.isFinite("123") ); // false, vì "123" thuộc về string type, không phải number type
  alert( isFinite("123") ); // true, vì isFinite converts string "123" vào một number 123
  ```

Nói cách nào đó, `Number.isNaN` và `Number.isFinite` đơn giản và dễ đoán hơn các hàm cùng tên không có tiền tố. Nhưng thực tế, `isNaN` và `isFinite` lại được dùng phổ biến hơn, vì chúng gọn nhẹ hơn để viết.

Comparison với `Object.is`

Có một method sẵn có đặc biệt là `Object.is`, so sánh giá trị giống `===`, nhưng đáng tin hơn ở hai trường hợp biên:

1. Nó xử lý được `NaN`: `Object.is(NaN, NaN) === true` — một điều tốt, vì `===` làm không được.
2. Giá trị `0` và `-0` bị coi là khác nhau: `Object.is(0, -0) === false`. Về kỹ thuật, điều này chuẩn, vì trong bộ nhớ số có một bit dấu, và bit đó có thể khác nhau dù mọi bit còn lại đều là số không.

Ngoài hai trường hợp trên, `Object.is(a, b)` hoạt động y như `a === b`.

Ta nhắc đến `Object.is` ở đây vì nó hay được dùng trong đặc tả JavaScript. Khi một thuật toán bên trong cần so sánh hai giá trị có "giống hệt nhau" không, nó dùng `Object.is` (tên nội bộ là [SameValue](https://tc39.github.io/ecma262/#sec-samevalue)).

> **Tóm gọn 1 câu:** Dùng `isNaN`/`isFinite` để kiểm tra số sau khi tự đổi kiểu, dùng `Number.isNaN`/`Number.isFinite` khi muốn kiểm tra nghiêm ngặt kiểu `number`.

## [parseInt và parseFloat](#parseint-and-parsefloat)

Mục này dạy bạn cách "bóc" số ra từ chuỗi có kèm chữ — một tình huống cực kỳ đời thường. Chuyển đổi số bằng dấu cộng `+` hoặc `Number()` rất khắt khe. Giá trị mà không thuần túy là số là fail ngay:

```
alert( +"100px" ); // NaN
```

 Ngoại lệ duy nhất là dấu cách ở đầu hoặc cuối chuỗi, vì chúng bị bỏ qua.

Nhưng đời thực không đẹp thế. Ta thường gặp giá trị kèm đơn vị, như `"100px"` hay `"12pt"` trong CSS. Ở nhiều nước, ký hiệu tiền tệ còn đứng sau số, như `"19€"`, và ta muốn rút phần số ra khỏi chuỗi đó.

`parseInt` và `parseFloat` sinh ra là để làm việc đó.

Hai hàm này "đọc" số từ một chuỗi cho đến khi đọc tiếp không nổi nữa thì dừng. Phần đọc được sẽ được trả về. `parseInt` trả về số nguyên, còn `parseFloat` trả về số thực (có phần lẻ). Giống như đọc bảng số xe buýt: đọc được bao nhiêu số thì lấy bấy nhiêu.

```
alert( parseInt('100px') ); // 100
alert( parseFloat('12.5em') ); // 12.5

alert( parseInt('12.3') ); // 12, only integer part được returned
alert( parseFloat('12.3.4') ); // 12.3, second point stops reading
```

Có tình huống `parseInt/parseFloat` trả về `NaN`. Điều đó xảy ra khi không đọc nổi một chữ số nào:

```
alert( parseInt('a123') ); // NaN, first symbol stops process
```

Second argument của `parseInt(str, radix)`

`parseInt()` còn có một tham số thứ hai không bắt buộc. Nó chỉ định hệ đếm cần dùng, nên `parseInt` có thể phân tích cả chuỗi hex, chuỗi nhị phân vân vân:

```
alert( parseInt('0xff', 16) ); // 255
alert( parseInt('ff', 16) ); // 255, without 0x cũng work

alert( parseInt('2n9c', 36) ); // 123456
```

> **Tóm gọn 1 câu:** `parseInt`/`parseFloat` đọc số từ chuỗi có kèm chữ như `"100px"` cho đến khi đọc không nổi nữa.

## [Other math functions](#other-math-functions)

Mục này điểm nhanh mấy hàm toán học tiện dụng khác trong JavaScript. Object [Math](https://developer.mozilla.org/en/docs/Web/JavaScript/Reference/Global_Objects/Math) sẵn có, chứa một thư viện nhỏ gồm các hàm và hằng số toán học. Coi nó như hộp dụng cụ bỏ túi: không đầy đủ mọi thứ, nhưng thứ hay dùng thì có.

Một vài ví dụ:

`Math.random()`
:   Trả về một số ngẫu nhiên từ 0 đến 1 (không gồm 1). Giống như quay xổ số vi mô: lúc nào cũng ra số lẻ, và không bao giờ trúng "trọn vẹn 1".

    ```
    alert( Math.random() ); // 0.1234567894322
    alert( Math.random() ); // 0.5435252343232
    alert( Math.random() ); // ... (any random numbers)
    ```

`Math.max(a, b, c...)` và `Math.min(a, b, c...)`
:   Trả về số lớn nhất và nhỏ nhất trong danh sách tham số bất kỳ.

    ```
    alert( Math.max(3, 5, -10, 0, 1) ); // 5
    alert( Math.min(1, 2) ); // 1
    ```

`Math.pow(n, power)`
:   Trả về `n` mũ với số mũ đã cho.

    ```
    alert( Math.pow(2, 10) ); // 2 trong power 10 = 1024
    ```

Trong object `Math` còn nhiều hàm và hằng số khác, gồm cả lượng giác, mà bạn có thể tra trong [docs cho Math object](https://developer.mozilla.org/en/docs/Web/JavaScript/Reference/Global_Objects/Math).

> **Tóm gọn 1 câu:** Object `Math` là hộp dụng cụ toán học bỏ túi: `Math.random()` quay số, `Math.max/min` tìm lớn nhỏ, `Math.pow` tính lũy thừa.

## [Tổng kết](#summary)

Muốn viết số có nhiều số không:

- Thêm `"e"` kèm số lượng số không vào đuôi số. Ví dụ: `123e6` cũng là `123` với 6 số không, tức `123000000`.
- Số âm đứng sau `"e"` thì lấy 1 chia cho số lượng số không đó. Ví dụ: `123e-6` là `0.000123` (`123` phần triệu).

Muốn dùng các hệ đếm khác nhau:

- Có thể viết số trực tiếp ở hệ hex (`0x`), octal (`0o`) và binary (`0b`).
- `parseInt(str, base)` phân tích chuỗi `str` thành số nguyên theo hệ đếm có cơ số `base`, với `2 ≤ base ≤ 36`.
- `num.toString(base)` đổi một số thành chuỗi theo hệ đếm có cơ số `base`.

Muốn kiểm tra số thường:

- `isNaN(value)` đổi tham số thành số rồi kiểm tra có phải `NaN` không
- `Number.isNaN(value)` kiểm tra tham số có thuộc kiểu `number` không, nếu có thì kiểm tra có phải `NaN` không
- `isFinite(value)` đổi tham số thành số rồi kiểm tra có khác `NaN/Infinity/-Infinity` không
- `Number.isFinite(value)` kiểm tra tham số có thuộc kiểu `number` không, nếu có thì kiểm tra có khác `NaN/Infinity/-Infinity` không

Muốn chuyển giá trị như `12pt`, `100px` thành số:

- Dùng `parseInt/parseFloat` để chuyển "mềm": đọc số từ chuỗi và trả về phần đọc được trước khi gặp lỗi.

Muốn làm tròn phân số:

- Dùng `Math.floor`, `Math.ceil`, `Math.trunc`, `Math.round` hoặc `num.toFixed(precision)`.
- Nhớ rằng luôn có mất độ chính xác khi tính toán với phân số.

Muốn thêm hàm toán học:

- Xem object [Math](https://developer.mozilla.org/en/docs/Web/JavaScript/Reference/Global_Objects/Math) khi cần. Thư viện tuy nhỏ nhưng đủ cho nhu cầu cơ bản.

---

---

## Các bài tập

## [Các bài tập](#tasks)

### [Sum numbers từ visitor](#sum-numbers-from-the-visitor)

mức độ quan trọng: 5

Bài tập đầu tiên luyện cách lấy số từ người dùng. Hãy tạo một script hỏi khách gõ vào hai con số, rồi hiện tổng của chúng.

[Chạy demo](#)

P.S. Có một cái bẫy về kiểu dữ liệu ẩn ở đây.

lời giải

```
let a = +prompt("Số đầu tiên?", "");
let b = +prompt("Số thứ hai?", "");

alert( a + b );
```

Để ý dấu cộng đơn `+` đứng trước `prompt`. Nó lập tức đổi giá trị gõ vào thành số.

Không có nó, `a` và `b` sẽ là chuỗi, và "tổng" thành việc ghép chuỗi: `"1" + "2" = "12"`. Giống như dán hai mảnh giấy lại với nhau chứ không cộng hai số.

### [Tại sao 6.35.toFixed(1) == 6.3?](#why-6-35-tofixed-1-6-3)

mức độ quan trọng: 4

Bài này gỡ một tình huống khiến nhiều người ngạc nhiên. Theo tài liệu, `Math.round` và `toFixed` đều làm tròn theo số gần nhất: `0..4` thì đi xuống, `5..9` thì đi lên.

Ví dụ:

```
alert( 1.35.toFixed(1) ); // 1.4
```

Nhưng trong ví dụ dưới đây, tại sao `6.35` lại bị làm tròn thành `6.3`, chứ không phải `6.4`?

```
alert( 6.35.toFixed(1) ); // 6.3
```

Làm thế nào để làm tròn `6.35` đúng như mong đợi?

lời giải

Bên trong bộ nhớ, phân số thập phân `6.35` là một phân số nhị phân vô tận. Như thường lệ, nó bị lưu với một chút mất độ chính xác.

Xem thử:

```
alert( 6.35.toFixed(20) ); // 6.34999999999999964473
```

Mất độ chính xác có thể làm số tăng hoặc giảm. Ở trường hợp này, `6.35` trở thành tí xíu nhỏ hơn — nên nó bị làm tròn xuống.

Còn `1.35` thì sao?

```
alert( 1.35.toFixed(20) ); // 1.35000000000000008882
```

Ở đây mất độ chính xác làm số trở nên tí xíu lớn hơn, nên nó được làm tròn lên.

**Vậy làm sao sửa vấn đề với `6.35` nếu ta muốn nó được làm tròn đúng?**

Ta nên đưa nó về gần số nguyên hơn trước khi làm tròn:

```
alert( (6.35 * 10).toFixed(20) ); // 63.50000000000000000000
```

Để ý `63.5` không hề mất độ chính xác. Vì phần thập phân `0.5` thực ra là `1/2`. Phân số có mẫu là lũy thừa của `2` luôn được lưu chính xác trong hệ nhị phân. Giờ ta có thể làm tròn thoải mái:

```
alert( Math.round(6.35 * 10) / 10 ); // 6.35 -> 63.5 -> 64(rounded) -> 6.4
```

### [Repeat until input là một number](#repeat-until-the-input-is-a-number)

mức độ quan trọng: 5

Bài này luyện vòng lặp và kiểm tra dữ liệu vào. Hãy viết hàm `readNumber` cứ hỏi mãi cho tới khi khách gõ một số hợp lệ.

Giá trị nhận được phải được trả về dưới dạng số.

Khách cũng có thể dừng cuộc chơi bằng cách gõ dòng rỗng hoặc bấm "CANCEL". Khi đó hàm trả về `null`.

[Chạy demo](#)

[Mở một sandbox với tests.](https://plnkr.co/edit/NokU6dmDQg618eEo?p=preview)

lời giải

```
function readNumber() {
  let num;

  do {
    num = prompt("Nhập một number please?", 0);
  } while ( !isFinite(num) );

  if (num === null || num === '') return null;

  return +num;
}

alert(`Read: ${readNumber()}`);
```

Lời giải rắc rối hơn bạn tưởng một chút, vì ta phải xử lý `null` và dòng rỗng.

Thật ra ta chấp nhận dữ liệu vào cho đến khi nó là "số thường". Cả `null` (cancel) lẫn dòng rỗng đều lọt qua điều kiện đó, vì đổi sang dạng số chúng đều là `0`.

Sau khi dừng, ta phải xử lý riêng `null` và dòng rỗng (trả về `null`), vì nếu đổi chúng thành số thì kết quả sẽ là `0` — không đúng ý bài toán.

[Mở solution với tests trong một sandbox.](https://plnkr.co/edit/pUfTpGVg7d4H0bvC?p=preview)

### [Một occasional infinite loop](#an-occasional-infinite-loop)

mức độ quan trọng: 4

Vòng lặp này chạy mãi không dứt. Nó không bao giờ kết thúc. Tại sao?

```
let i = 0;
while (i != 10) {
  i += 0.2;
}
```

lời giải

Vì `i` sẽ không bao giờ đúng bằng `10`. Cộng `0.2` nhiều lần như xếp các viên sỏi có kích thước "lệch" tí xíu — tổng chỉ gần 10 chứ không chạm đúng 10.

Chạy thử để xem giá trị *thật* của `i`:

```
let i = 0;
while (i < 11) {
  i += 0.2;
  if (i > 9.8 && i < 10.2) alert( i );
}
```

Không giá trị nào trong số chúng đúng bằng `10`.

Chuyện đó xảy ra vì mất độ chính xác khi cộng các phân số như `0.2`.

Bài học: tránh so sánh bằng tuyệt đối khi làm việc với phân số thập phân.

### [Một random number từ min đến max](#a-random-number-from-min-to-max)

mức độ quan trọng: 2

Bài này luyện biến đổi khoảng giá trị. Hàm sẵn có `Math.random()` tạo giá trị ngẫu nhiên từ `0` đến `1` (không gồm `1`).

Hãy viết hàm `random(min, max)` để tạo một số ngẫu nhiên có phần lẻ, từ `min` đến `max` (không gồm `max`).

Vài ví dụ về kết quả:

```
alert( random(1, 5) ); // 1.2345623452
alert( random(1, 5) ); // 3.7894332423
alert( random(1, 5) ); // 4.3435234525
```

lời giải

Ta cần "co giãn" toàn bộ các giá trị từ khoảng 0…1 sang khoảng từ `min` đến `max`. Như co giãn một chiếc thun: căng ra cho đúng chiều dài, rồi dịch sang vị trí mong muốn.

Có thể làm trong hai bước:

1. Nhân một số ngẫu nhiên từ 0…1 với `max-min`, khoảng giá trị sẽ phình từ `0..1` thành `0..max-min`.
2. Cộng thêm `min`, khoảng giá trị chuyển hẳn thành từ `min` đến `max`.

Function:

```
function random(min, max) {
  return min + Math.random() * (max - min);
}

alert( random(1, 5) );
alert( random(1, 5) );
alert( random(1, 5) );
```

### [Một random integer từ min đến max](#a-random-integer-from-min-to-max)

mức độ quan trọng: 2

Bài cuối cùng khó hơn một chút: làm sao để các số nguyên xuất hiện đều nhau. Hãy tạo hàm `randomInteger(min, max)` sinh một số *nguyên* ngẫu nhiên từ `min` đến `max`, gồm cả hai đầu `min` và `max`.

Mọi số trong khoảng `min..max` phải có xác suất xuất hiện như nhau.

Vài ví dụ về kết quả:

```
alert( randomInteger(1, 5) ); // 1
alert( randomInteger(1, 5) ); // 3
alert( randomInteger(1, 5) ); // 5
```

Bạn có thể dùng lời giải của [previous task](/task/random-min-max) làm nền.

lời giải

Simple nhưng wrong solution

#### Simple nhưng wrong solution

Cách đơn giản nhất — nhưng sai — là sinh một giá trị từ `min` đến `max` rồi làm tròn:

```
function randomInteger(min, max) {
  let rand = min + Math.random() * (max - min);
  return Math.round(rand);
}

alert( randomInteger(1, 3) );
```

Hàm chạy được, nhưng kết quả không đều. Xác suất trúng hai số biên `min` và `max` chỉ bằng một nửa so với các số khác.

Nếu chạy ví dụ trên nhiều lần, bạn dễ nhận ra `2` xuất hiện thường nhất. Giống như quay số mà dải của số 2 dài gấp đôi dải của số 1 và số 3.

Điều đó xảy ra vì `Math.round()` nhận các số ngẫu nhiên từ khoảng `1..3` rồi làm tròn như sau:

```
values từ 1    ... đến 1.4999999999  become 1
values từ 1.5  ... đến 2.4999999999  become 2
values từ 2.5  ... đến 2.9999999999  become 3
```

Giờ thấy rõ: dải giá trị để ra `1` ngắn bằng một nửa dải của `2`. Số `3` cũng chịu cảnh tương tự.

Correct solution

#### Correct solution

Có nhiều lời giải đúng cho bài này. Một trong số đó là nới rộng hai biên của khoảng. Để các dải giá trị được đều nhau, ta sinh số từ `0.5` đến `3.5` — coi như "bù" phần xác suất bị thiếu vào hai đầu:

```
function randomInteger(min, max) {
  // giờ rand là từ (min-0.5) đến (max+0.5)
  let rand = min - 0.5 + Math.random() * (max - min + 1);
  return Math.round(rand);
}

alert( randomInteger(1, 3) );
```

Một cách khác là dùng `Math.floor` cho một số ngẫu nhiên từ `min` đến `max+1`:

```
function randomInteger(min, max) {
  // giờ rand là từ min đến (max+1)
  let rand = min + Math.random() * (max + 1 - min);
  return Math.floor(rand);
}

alert( randomInteger(1, 3) );
```

Giờ mọi dải giá trị được gán như sau:

```
values từ 1  ... đến 1.9999999999  become 1
values từ 2  ... đến 2.9999999999  become 2
values từ 3  ... đến 3.9999999999  become 3
```

Mọi dải giờ có chiều dài như nhau, nên phân phối cuối cùng đều tăm tắp. Mỗi số có cùng "lượng vé" như các số khác.

> **Tóm gọn 1 câu:** Để sinh số nguyên ngẫu nhiên đều xác suất, hãy nới rộng khoảng rồi làm tròn — hoặc dùng `Math.floor` trên khoảng `min..max+1`.
