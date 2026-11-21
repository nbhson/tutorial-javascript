# Biến

> Nguồn: [https://javascript.info/variables](https://javascript.info/variables)

<!-- fetched: 2026-09-14 -->

Phần lớn ứng dụng JavaScript đều phải làm việc với thông tin. Ví dụ thế này:

1. Một cửa hàng trực tuyến – thông tin là danh sách hàng hóa đang bán và giỏ hàng của khách.
2. Một ứng dụng chat – thông tin là danh sách người dùng, tin nhắn, và còn nhiều thứ khác.

Vậy làm sao để "cất" những thông tin đó trong code? Ta dùng biến. Hãy hình dung biến như cái hộp đựng đồ: nhãn dán là tên, còn đồ bên trong là giá trị.

## [Một biến](#a-variable)

Mục này dạy cách tạo ra "cái hộp" chứa dữ liệu. Đây là kỹ năng bạn sẽ dùng trong gần như mọi dòng code sau này.

Một [biến](https://en.wikipedia.org/wiki/Variable_(computer_science)) là "chỗ chứa dữ liệu có gắn tên". Ta có thể dùng biến để chứa bất cứ thứ gì: số, chữ, danh sách khách truy cập...

Để tạo một biến trong JavaScript, dùng từ khóa `let`. Từ khóa là từ "đặc biệt" mà ngôn ngữ dành sẵn từ trước, giống biển báo giao thông vậy.

Câu lệnh dưới đây tạo ra (nói cách khác: *khai báo*) một biến với tên “message”:

```
let message;
```

Bây giờ, ta bỏ dữ liệu vào hộp bằng toán tử gán `=`. Lưu ý: dấu `=` ở đây không phải "bằng nhau" như trong toán, mà nghĩa là "bỏ vào hộp":

```
let message;

message = 'Hello'; // lưu trữ chuỗi 'Hello' trong biến có tên message
```

Chuỗi giờ nằm trong vùng nhớ gắn với biến. Muốn lấy ra, chỉ cần gọi tên biến:

```
let message;
message = 'Hello!';

alert(message); // hiển thị nội dung biến
```

Để gọn, ta có thể khai báo và gán giá trị trong cùng một dòng:

```
let message = 'Hello!'; // định nghĩa biến và gán giá trị

alert(message); // Hello!
```

Ta cũng có thể khai báo nhiều biến trên một dòng:

```
let user = 'John', age = 25, message = 'Hello';
```

Trông ngắn hơn đấy, nhưng đừng làm vậy. Mỗi biến một dòng thì dễ đọc hơn nhiều.

Viết nhiều dòng thì dài hơn chút, nhưng dễ đọc:

```
let user = 'John';
let age = 25;
let message = 'Hello';
```

Một số người cũng định nghĩa nhiều biến theo kiểu nhiều dòng này:

```
let user = 'John',
  age = 25,
  message = 'Hello';
```

…Hoặc thậm chí theo kiểu “comma-first”:

```
let user = 'John'
  , age = 25
  , message = 'Hello';
```

Về mặt kỹ thuật, các kiểu trên đều làm cùng một việc. Chọn kiểu nào là chuyện thẩm mỹ và sở thích cá nhân thôi.

`var` thay vì `let`

Trong các script cũ, bạn có thể gặp một từ khóa khác: `var` thay vì `let`:

```
var message = 'Hello';
```

`var` *gần như* giống `let`. Nó cũng khai báo biến, nhưng theo kiểu "cổ điển" hơn một chút.

Hai từ này có vài khác biệt nhỏ, nhưng lúc này chưa cần quan tâm. Ta sẽ nói kỹ trong chương [Cũ "var"](/var).

> **Tóm gọn 1 câu:** Biến là "hộp có nhãn" chứa dữ liệu — tạo bằng `let`, bỏ dữ liệu vào bằng `=`, và nên mỗi biến một dòng cho dễ đọc.

## [Một phép tương tự thực tế](#a-real-life-analogy)

Mục này giải thích rõ hơn ý nghĩa "biến" bằng một ví dụ đời thường. Hiểu được phép so sánh này, bạn sẽ không bao giờ nhầm lẫn về nó nữa.

Ta dễ hình dung "biến" nếu tưởng tượng nó là một "hộp" đựng dữ liệu, với nhãn dán có tên riêng trên đó.

Ví dụ, biến `message` là một hộp dán nhãn `"message"`, bên trong chứa giá trị `"Hello!"`:

![](/article/variables/variable.svg)

Ta có thể bỏ bất kỳ giá trị nào vào hộp.

Và thay đổi bao nhiêu lần tùy thích:

```
let message;

message = 'Hello!';

message = 'World!'; // giá trị thay đổi

alert(message);
```

Khi giá trị thay đổi, dữ liệu cũ bị vứt ra khỏi hộp:

![](/article/variables/variable-change.svg)

Ta cũng có thể khai báo hai biến và chép dữ liệu từ biến này sang biến khác. Giống như đổ nước từ ly này sang ly vậy: nước ở cả hai nơi không mất đi, chỉ là có thêm bản sao.

```
let hello = 'Hello world!';

let message;

// sao chép 'Hello world' từ hello vào message
message = hello;

// giờ hai biến giữ cùng data
alert(hello); // Hello world!
alert(message); // Hello world!
```

Khai báo hai lần gây lỗi

Một biến chỉ được khai báo một lần. Giống như mỗi nhà chỉ gắn một biển số — gắn thêm biển nữa là "tranh chấp" ngay.

Khai báo lại cùng một biến là một lỗi:

```
let message = "This";

// 'let' lặp lại dẫn đến lỗi
let message = "That"; // SyntaxError: 'message' đã được khai báo
```

Vì vậy, hãy khai báo biến một lần, rồi sau đó dùng tên nó trực tiếp, không cần `let` nữa.

> **Tóm gọn 1 câu:** Mỗi biến chỉ khai báo một lần — khai báo lại là lỗi ngay.

Ngôn ngữ hàm

Thú vị là có những ngôn ngữ được gọi là [thuần hàm](https://en.wikipedia.org/wiki/Purely_functional_programming) như [Haskell](https://en.wikipedia.org/wiki/Haskell), cấm thay đổi giá trị biến.

"Thuần hàm" nghĩa là sao? Đơn giản: một khi đồ đã bỏ vào hộp thì khóa hộp vĩnh viễn. Muốn chứa thứ khác? Phải lấy hộp mới (khai báo biến mới), không được tái sử dụng hộp cũ.

Nghe kỳ kỳ nhưng các ngôn ngữ này phát triển nghiêm túc đấy. Thậm chí trong lĩnh vực tính toán song song, giới hạn này còn có lợi.

> **Tóm gọn 1 câu:** Một số ngôn ngữ "thuần hàm" cấm đổi giá trị biến — hộp đã khóa thì phải lấy hộp mới.

## [Đặt tên biến](#variable-naming)

Mục này nói về cách đặt tên biến sao cho hợp lệ và dễ hiểu. Đặt tên sai là lỗi ngay, còn đặt tên dở thì khổ cả team.

JavaScript có hai giới hạn về tên biến:

1. Tên chỉ được chứa chữ cái, chữ số, hoặc ký hiệu `$` và `_`.
2. Ký tự đầu tiên không được là chữ số.

Ví dụ về tên hợp lệ:

```
let userName;
let test123;
```

Khi tên chứa nhiều từ, [camelCase](https://en.wikipedia.org/wiki/CamelCase) được dùng phổ biến. Cách gọi vui nhé: giống bướu lạc đà — các từ nối nhau, mỗi từ (trừ từ đầu) viết hoa chữ đầu: `myVeryLongName`.

Điều thú vị: ký hiệu dollar `'$'` và underscore `'_'` cũng dùng được trong tên. Chúng là ký tự bình thường như chữ cái, không có ý nghĩa gì đặc biệt.

Các tên này hợp lệ:

```
let $ = 1; // khai báo một biến với tên "$"
let _ = 2; // và giờ một biến với tên "_"

alert($ + _); // 3
```

Ví dụ về tên biến không đúng:

```
let 1a; // không thể bắt đầu bằng chữ số

let my-name; // dấu gạch ngang '-' không được phép trong tên
```

Phân biệt chữ hoa/thường

Các biến tên `apple` và `APPLE` là hai biến khác nhau. Giống như "Nam" và "NAM" là hai cách viết khác nhau vậy — máy tính phân biệt rất kỹ.

Các ký tự không Latin được phép, nhưng không nên dùng

Có thể dùng chữ của bất kỳ ngôn ngữ nào: chữ Cyrillic, chữ Hán, thậm chí tiếng Việt, như thế này:

```
let имя = '...';
let 我 = '...';
```

Về mặt kỹ thuật, không có lỗi ở đây. Nhưng giới lập trình có quy ước quốc tế: dùng tiếng Anh cho tên biến. Script nhỏ cũng có thể sống lâu. Biết đâu một ngày ai đó ở nước khác phải đọc nó.

Tên dành riêng

Có một [danh sách các từ dành riêng](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#Keywords), không thể dùng làm tên biến vì ngôn ngữ đã "đặt chỗ" trước. Giống như ghế ưu tiên trên xe buýt: dù trống cũng không được ngồi.

Ví dụ: `let`, `class`, `return`, và `function` là reserved.

Mã dưới đây cho lỗi cú pháp:

```
let let = 5; // không thể đặt tên biến là "let", lỗi!
let return = 5; // cũng không thể đặt tên là "return", lỗi!
```

Một phép gán mà không có `use strict`

Bình thường, ta phải khai báo biến trước khi dùng. Nhưng thời xưa, kỹ thuật có thể tạo biến chỉ bằng cách gán giá trị, không cần `let`. Cách này vẫn chạy được ngày nay nếu script không bật `use strict` — một "chế độ nghiêm khắc" để giữ tương thích với code cũ.

```
// lưu ý: không có "use strict" trong ví dụ này

num = 5; // biến "num" được tạo nếu nó chưa tồn tại

alert(num); // 5
```

Đây là thói quen xấu và sẽ gây lỗi trong chế độ strict:

```
"use strict";

num = 5; // lỗi: num không được định nghĩa
```

> **Tóm gọn 1 câu:** Tên biến chỉ gồm chữ, số, `$`, `_`; không bắt đầu bằng số; phân biệt hoa/thường; và không được trùng từ dành riêng như `let`, `return`.

## [Hằng số](#constants)

Mục này giới thiệu `const` — cách tạo biến mà giá trị không bao giờ đổi. Dùng khi bạn muốn "niêm phong" một giá trị.

Để khai báo một biến hằng số (không đổi), dùng `const` thay vì `let`:

```
const myBirthday = '18.04.1982';
```

Biến khai báo bằng `const` được gọi là "constants" (hằng số). Không thể gán lại giá trị cho nó. Cố tình gán lại sẽ gây lỗi:

```
const myBirthday = '18.04.1982';

myBirthday = '01.01.2001'; // lỗi, không thể gán lại constant!
```

Khi lập trình viên chắc chắn một biến sẽ không bao giờ đổi, họ dùng `const`. Vừa để "niêm phong" cho chắc, vừa để người đọc code hiểu ý ngay.

> **Tóm gọn 1 câu:** `const` giống `let` nhưng giá trị bị "niêm phong" — gán lại là lỗi.

### [Constants viết hoa](#uppercase-constants)

Mục này giải thích quy ước viết HOA các hằng số, và quan trọng hơn: khi nào thì nên viết hoa.

Có một thói quen phổ biến: dùng constants làm bí danh (alias) cho những giá trị khó nhớ, đã biết trước trước khi chương trình chạy.

Các constants như vậy được đặt tên bằng chữ IN HOA và dấu gạch dưới.

Ví dụ, tạo constants cho màu sắc theo định dạng "web" (hex):

```
const COLOR_RED = "#F00";
const COLOR_GREEN = "#0F0";
const COLOR_BLUE = "#00F";
const COLOR_ORANGE = "#FF7F00";

// ...khi cần chọn màu
let color = COLOR_ORANGE;
alert(color); // #FF7F00
```

Lợi ích:

- `COLOR_ORANGE` dễ nhớ hơn nhiều so với `"#FF7F00"`.
- Rất dễ đánh nhầm `"#FF7F00"` hơn là `COLOR_ORANGE`.
- Khi đọc mã, `COLOR_ORANGE` có ý nghĩa hơn nhiều so với `#FF7F00`.

Vậy khi nào thì viết hoa một constant, khi nào đặt tên bình thường?

Là "constant" chỉ có nghĩa là giá trị không bao giờ đổi. Nhưng có hai loại: loại được biết trước khi chạy (như mã hex màu đỏ), và loại được *tính toán* trong lúc chạy nhưng không đổi sau lần gán đầu.

Ví dụ:

```
const pageLoadTime = /* thời gian trang web tải */;
```

Giá trị của `pageLoadTime` không ai biết trước khi trang tải xong, nên đặt tên bình thường. Nhưng nó vẫn là constant vì không đổi sau khi gán.

Nói cách khác: constants viết hoa chỉ dùng làm bí danh cho các giá trị "hard-coded" — tức giá trị viết cứng ngay trong code.

> **Tóm gọn 1 câu:** Viết HOA chỉ dành cho hằng số biết trước khi chạy (hard-coded); hằng tính toán lúc chạy thì đặt tên thường.

## [Đặt tên đúng](#name-things-right)

Mục này nói về kỹ năng "mềm" nhưng quan trọng bậc nhất: đặt tên biến có ý nghĩa. Tên tốt giúp bạn (và đồng nghiệp) đọc code như đọc tiếng mẹ đẻ.

Tên biến nên rõ nghĩa, mô tả đúng dữ liệu mà nó chứa.

Đặt tên biến là một trong những kỹ năng quan trọng và khó nhất trong lập trình. Nhìn tên biến thôi là biết code do người mới hay người có kinh nghiệm viết.

Trong dự án thực tế, phần lớn thời gian dành để sửa và mở rộng code có sẵn, chứ không phải viết mới từ đầu. Khi quay lại một đoạn code sau thời gian dài, code có nhãn dán rõ ràng sẽ dễ tìm thông tin hơn nhiều. Nói cách khác: khi các biến có tên tốt.

Hãy dành thời gian nghĩ tên đúng cho biến trước khi khai báo. Công sức bỏ ra sẽ được đền đáp xứng đáng.

Một số quy tắc nên tuân theo:

- Dùng tên dễ đọc như `userName` hoặc `shoppingCart`.
- Tránh viết tắt hoặc tên ngắn như `a`, `b`, `c`, trừ khi bạn biết mình đang làm gì.
- Tên nên mô tả và gọn gàng nhất có thể. Tên xấu điển hình là `data` và `value` — chúng không nói lên điều gì cả. Chỉ chấp nhận được khi ngữ cảnh code khiến điều đó quá hiển nhiên.
- Thống nhất thuật ngữ trong team và trong đầu bạn. Nếu khách truy cập trang được gọi là "user" thì đặt tên biến là `currentUser` hoặc `newUser`, đừng đặt `currentVisitor` hay `newManInTown`.

Nghe đơn giản? Đúng vậy, nhưng đặt tên biến vừa mô tả vừa gọn trong thực tế lại không dễ chút nào. Hãy thử sức.

Tái sử dụng hay tạo mới?

Và lưu ý cuối cùng. Có những lập trình viên lười: thay vì khai báo biến mới, họ tái sử dụng biến cũ sẵn có.

Hậu quả: biến của họ giống những chiếc hộp mà ai cũng ném đồ vào mà không đổi nhãn dán. Bên trong giờ có gì? Ai biết? Phải đến gần mà lục lọi.

Những lập trình viên này tiết kiệm được tí chút khi khai báo, nhưng mất gấp mười lần khi debug.

Một biến thừa là tốt, không phải xấu.

Các minifier và trình duyệt hiện đại tối ưu code rất tốt, nên không lo hiệu suất. Thậm chí dùng biến khác nhau cho giá trị khác nhau còn giúp engine tối ưu code của bạn tốt hơn.

> **Tóm gọn 1 câu:** Đặt tên biến rõ nghĩa, đừng tái sử dụng lung tung — biến thừa rẻ hơn bug nhiều.

## [Tổng kết](#summary)

Ta có thể khai báo biến để chứa dữ liệu bằng các từ khóa `var`, `let`, hoặc `const`.

- `let` – là cách khai báo biến hiện đại.
- `var` – là cách khai báo biến cổ điển. Thường ta không dùng nó, nhưng ta sẽ nói các điểm khác nhau tinh tế với `let` trong chương [Cũ "var"](/var), phòng khi bạn cần.
- `const` – giống như `let`, nhưng giá trị của biến không thể thay đổi.

Biến nên được đặt tên sao cho nhìn vào là hiểu ngay bên trong chứa gì.

> **Tóm gọn 1 câu:** Dùng `let` cho biến thường, `const` cho giá trị không đổi, `var` chỉ gặp trong code cũ — và hãy đặt tên rõ nghĩa.

---

---

## Các bài tập

## [Các bài tập](#tasks)

### [Làm việc với biến](#working-with-variables)

mức độ quan trọng: 2

1. Khai báo hai biến: `admin` và `name`.
2. Gán giá trị `"John"` cho `name`.
3. Sao chép giá trị từ `name` sang `admin`.
4. Hiển thị giá trị của `admin` bằng cách sử dụng `alert` (phải xuất ra “John”).

lời giải

Trong mã dưới đây, mỗi dòng tương ứng với mục trong danh sách bài tập.

```
let admin, name; // có thể khai báo hai biến cùng lúc

name = "John";

admin = name;

alert( admin ); // "John"
```

> **Tóm gọn 1 câu:** Khai báo hai biến, gán `"John"` cho `name`, rồi chép `name` sang `admin` — sao chép giá trị chứ không phải "liên kết" hai biến.

### [Đặt tên đúng](#giving-the-right-name)

mức độ quan trọng: 3

1. Tạo một biến với tên của hành tinh chúng ta. Bạn sẽ đặt tên biến như vậy thế nào?
2. Tạo một biến để lưu trữ tên của người truy cập hiện tại của một trang web. Bạn sẽ đặt tên biến đó thế nào?

lời giải

Biến cho hành tinh của chúng ta

#### Biến cho hành tinh của chúng ta

Rất đơn giản:

```
let ourPlanetName = "Earth";
```

Lưu ý: ta có thể dùng tên ngắn hơn là `planet`, nhưng sẽ không rõ hành tinh nào. Nên diễn đạt rõ ràng, ít nhất là cho đến khi tên quá dài.

> **Tóm gọn 1 câu:** Đặt tên đầy đủ `ourPlanetName` cho khỏi mơ hồ, dù hơi dài.

Tên của người truy cập hiện tại

#### Tên của người truy cập hiện tại

```
let currentUserName = "John";
```

Một lần nữa, ta có thể rút ngắn thành `userName` nếu chắc chắn rằng người dùng là "hiện tại".

Trình soạn thảo hiện đại và autocomplete giúp viết tên biến dài rất dễ. Đừng tiếc chúng. Tên có 3 từ là ổn.

Còn nếu trình soạn thảo của bạn không có autocompletion tử tế, hãy lấy [một trình mới](/code-editors).

> **Tóm gọn 1 câu:** `currentUserName` nói rõ "người dùng hiện tại" — rõ nghĩa hơn hẳn `userName` chung chung.

### [Const viết hoa?](#uppercase-const)

mức độ quan trọng: 4

Hãy xem xét mã sau:

```
const birthday = '18.04.1982';

const age = someCode(birthday);
```

Ở đây ta có constant `birthday` cho ngày sinh, và constant `age`.

`age` được tính từ `birthday` bằng `someCode()` — tức một lệnh gọi hàm mà ta chưa giải thích (sớm thôi!). Chi tiết không quan trọng, điểm mấu chốt là `age` được tính từ `birthday` theo cách nào đó.

Có nên viết hoa `birthday` không? Còn `age`? Hay cả hai?

```
const BIRTHDAY = '18.04.1982'; // viết hoa birthday?

const AGE = someCode(BIRTHDAY); // viết hoa age?
```

lời giải

Ta thường viết hoa cho các constants "hard-coded". Nói cách khác: khi giá trị đã biết trước khi chạy và được viết cứng ngay vào code.

Trong mã này, `birthday` chính là như vậy. Nên có thể viết hoa nó.

Ngược lại, `age` được tính lúc chạy. Hôm nay một age, năm sau một age khác. Nó vẫn là constant theo nghĩa không đổi trong lúc chạy code. Nhưng nó "ít constant hơn" `birthday`: nó phải tính toán, nên giữ chữ thường.

> **Tóm gọn 1 câu:** `BIRTHDAY` viết hoa vì là giá trị cứng; `age` tính lúc chạy nên giữ chữ thường.
