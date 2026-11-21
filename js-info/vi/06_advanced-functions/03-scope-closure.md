# Phạm vi biến, closure

> Nguồn: [https://javascript.info/closure](https://javascript.info/closure)

<!-- fetched: 2026-09-14 -->

JavaScript cho bạn rất nhiều tự do với hàm. Hãy coi hàm như một chiếc hộp phép thuật: bạn tạo nó bất cứ lúc nào, đem đi cho hàm khác như đưa một món đồ, rồi gọi nó ở một chỗ hoàn toàn khác trong mã.

Chúng ta đã biết một hàm có thể dùng các biến bên ngoài nó ("biến ngoài").

Nhưng nếu các biến ngoài thay đổi sau khi hàm được tạo thì sao? Hàm sẽ lấy giá trị mới hay giá trị cũ?

Còn nếu hàm được đem đi xa, gọi ở một vị trí khác, nó còn "nhớ" được các biến ngoài ở chỗ cũ không?

Hãy mở rộng kiến thức để trả lời những câu hỏi này. Hiểu được chúng là nền tảng để hiểu closure sau này.

Chúng ta sẽ nói về các biến `let/const` ở đây

Trong JavaScript, có 3 cách khai báo biến: `let`, `const` (cách hiện đại), và `var` (di sản của quá khứ).

- Trong bài này, các ví dụ dùng biến `let`.
- Biến khai báo với `const` hoạt động giống hệt, nên mọi điều dưới đây cũng đúng với `const`.
- `var` cũ có vài khác biệt đáng chú ý, sẽ nói riêng trong bài [Var cũ](/var).

## [Khối mã](#code-blocks)

Mục này trả lời câu hỏi: biến khai báo trong cặp ngoặc nhọn `{...}` sống được ở đâu? Biết điều này giúp bạn không nhầm biến "trong phòng" với biến "ngoài nhà".

Nếu một biến được khai báo bên trong một khối mã `{...}`, nó chỉ hiển thị trong khối đó. Hãy coi khối `{...}` như một phòng riêng: đồ đạc (biến) trong phòng chỉ dùng được trong phòng, bước ra ngoài là không thấy nữa.

Ví dụ:

```
{
  // thực hiện một số công việc với các biến cục bộ không nên hiển thị ra ngoài

  let message = "Hello"; // chỉ hiển thị trong khối này

  alert(message); // Hello
}

alert(message); // Error: message is not defined
```

Chúng ta dùng mẹo này để "nhốt" một đoạn mã có nhiệm vụ riêng, cùng các biến riêng của nó, khỏi lo trùng tên với bên ngoài:

```
{
  // hiển thị thông điệp
  let message = "Hello";
  alert(message);
}

{
  // hiển thị một thông điệp khác
  let message = "Goodbye";
  alert(message);
}
```
Sẽ có lỗi nếu không có các khối

Xin lưu ý: nếu bỏ các khối riêng biệt đi mà vẫn khai báo `let` với tên biến đã có, sẽ bị lỗi ngay:

```
// hiển thị thông điệp
let message = "Hello";
alert(message);

// hiển thị một thông điệp khác
let message = "Goodbye"; // Lỗi: biến đã được khai báo
alert(message);
```

Đối với `if`, `for`, `while` và tương tự, biến khai báo trong `{...}` cũng chỉ sống bên trong:

```
if (true) {
  let phrase = "Hello!";

  alert(phrase); // Hello!
}

alert(phrase); // Lỗi, không có biến đó!
```

Ở đây, sau khi `if` kết thúc, `alert` bên dưới không còn nhìn thấy `phrase`, nên báo lỗi.

Điều này rất tiện: bạn tạo được biến cục bộ riêng cho từng nhánh `if`, không sợ đụng biến ở chỗ khác.

Điều tương tự cũng đúng với vòng lặp `for` và `while`:

```
for (let i = 0; i < 3; i++) {
  // biến i chỉ hiển thị bên trong vòng for này
  alert(i); // 0, sau đó 1, sau đó 2
}

alert(i); // Lỗi, không có biến đó
```

Theo trực quan, `let i` nằm ngoài `{...}`. Nhưng cấu trúc `for` ở đây đặc biệt: biến được khai báo bên trong nó được coi là một phần của khối.

> **Tóm gọn 1 câu:** Biến khai báo trong khối `{...}` chỉ sống trong khối đó, giúp bạn viết biến cục bộ riêng cho từng đoạn mã mà không lo trùng tên.

## [Hàm lồng nhau](#nested-functions)

Mục này nói về hàm nằm trong hàm — nền móng để hiểu closure ở phía sau. Bạn cần nó vì đây là cách JavaScript "gói" biến lại cho hàm dùng.

Một hàm được gọi là "hàm lồng nhau" khi nó được tạo bên trong một hàm khác. Hãy tưởng tượng như một món đồ được gói sẵn bên trong hộp to: hộp con thấy được mọi thứ trong hộp to.

Chúng ta có thể dùng nó để sắp xếp mã gọn gàng, như thế này:

```
function sayHiBye(firstName, lastName) {

  // hàm helper lồng nhau để sử dụng bên dưới
  function getFullName() {
    return firstName + " " + lastName;
  }

  alert( "Hello, " + getFullName() );
  alert( "Bye, " + getFullName() );

}
```

Hàm *lồng nhau* `getFullName()` được tạo ra cho tiện. Nó truy cập được các biến ngoài, nên trả về được tên đầy đủ. Hàm lồng nhau khá phổ biến trong JavaScript.

Thú vị hơn nữa: một hàm lồng nhau có thể được trả về — như một thuộc tính của đối tượng mới hoặc là kết quả trực tiếp. Sau đó nó được dùng ở chỗ khác. Và dù ở đâu, nó vẫn giữ quyền truy cập vào các biến ngoài của nó. Giống như bạn mang theo chìa khóa nhà cũ: chuyển đi xa rồi mà vẫn mở được cửa nhà đó.

Bên dưới, `makeCounter` tạo ra hàm "đếm" trả về số tiếp theo sau mỗi lần gọi:

```
function makeCounter() {
  let count = 0;

  return function() {
    return count++;
  };
}

let counter = makeCounter();

alert( counter() ); // 0
alert( counter() ); // 1
alert( counter() ); // 2
```

Mã này nhìn đơn giản, nhưng các biến thể của nó dùng được ngoài đời thật, chẳng hạn như một [máy tạo số ngẫu nhiên](https://en.wikipedia.org/wiki/Pseudorandom_number_generator) để tạo giá trị ngẫu nhiên cho bài kiểm tra tự động.

Nó hoạt động thế nào? Nếu tạo nhiều bộ đếm, chúng có độc lập với nhau không? Biến ở đây đang bị gì?

Hiểu được những điều này rất tốt cho kiến thức nền của JavaScript và hữu ích cho các tình huống phức tạp hơn. Vì vậy, hãy đi sâu một chút.

> **Tóm gọn 1 câu:** Hàm lồng nhau có thể được trả ra ngoài và vẫn "nhớ" được biến của hàm mẹ — đó chính là mầm mống của closure.

## [Môi trường từ vựng](#lexical-environment)

Đây là phần chuyên sâu!

Phía trước là những giải thích kỹ thuật chi tiết.

Dù tôi muốn tránh các chi tiết ngôn ngữ cấp thấp, nhưng thiếu chúng thì hiểu biết sẽ không đầy đủ, vậy hãy chuẩn bị tinh thần.

Muốn dễ thở, phần giải thích được chia thành nhiều bước. Giống như học nấu ăn: làm từng bước một, không nhồi tất cả cùng lúc.

> **Tóm gọn 1 câu:** Phần này giải thích cơ chế bên trong của biến và hàm bằng khái niệm "Môi trường từ vựng", chia làm 4 bước tăng dần.

### [Bước 1. Biến](#step-1-variables)

Mục này trả lời câu hỏi nền tảng: biến thực chất là gì bên trong JavaScript? Hiểu được nó, mọi hành vi "lạ" của biến sau này đều có lý.

Trong JavaScript, mọi hàm đang chạy, khối mã `{...}`, và toàn bộ kịch bản đều có một đối tượng nội bộ (ẩn) được gọi là *Môi trường từ vựng* (Lexical Environment). Hãy hình dung nó như một cuốn sổ tay ghi chép biến của mỗi "phòng" đang làm việc.

Đối tượng Môi trường từ vựng gồm hai phần:

1. *Environment Record* – đối tượng lưu trữ tất cả các biến cục bộ như các thuộc tính của nó (và một số thông tin khác như giá trị của `this`).
2. Một tham chiếu đến *môi trường từ vựng ngoài*, là môi trường được liên kết với mã bên ngoài.

**"Biến" chỉ là một thuộc tính của đối tượng nội bộ đặc biệt `Environment Record`. "Lấy hoặc thay đổi biến" có nghĩa là "lấy hoặc thay đổi thuộc tính của đối tượng đó".**

Nói đời thường: biến không phải "đồ vật" bay lơ lửng, mà là một dòng ghi trong cuốn sổ. Đọc và sửa biến tức là đọc và sửa dòng ghi đó.

Trong mã đơn giản không có hàm, chỉ có một Môi trường từ vựng:

![](/article/closure/lexical-environment-global.svg)

Đây là Môi trường từ vựng *toàn cục*, gắn với toàn bộ kịch bản. Nó giống cuốn sổ chính của cả chương trình.

Trong hình trên, hình chữ nhật nghĩa là Environment Record (bộ lưu trữ biến), mũi tên nghĩa là tham chiếu ra ngoài. Môi trường từ vựng toàn cục không có chỗ "ngoài" để trỏ tới, nên mũi tên trỏ đến `null`.

Khi mã bắt đầu thực thi và tiếp tục, Môi trường từ vựng thay đổi. Cuốn sổ được ghi thêm và xóa đi theo tiến độ chạy.

Đây là một mã dài hơn một chút:

![](/article/closure/closure-variable-phrase.svg)

Các hình chữ nhật ở bên phải minh họa cách Môi trường từ vựng toàn cục thay đổi trong quá trình thực thi:

1. Khi kịch bản bắt đầu, Môi trường từ vựng được điền sẵn với tất cả các biến đã khai báo.
   - Ban đầu, chúng ở trạng thái "Chưa khởi tạo" (Uninitialized). Đó là một trạng thái nội bộ đặc biệt, có nghĩa là engine biết về biến nhưng không thể tham chiếu đến nó cho đến khi nó được khai báo với `let`. Nó gần như giống hệt như biến không tồn tại.
2. Sau đó định nghĩa `let phrase` xuất hiện. Chưa có phép gán, vì vậy giá trị của nó là `undefined`. Chúng ta có thể sử dụng biến từ thời điểm này trở đi.
3. `phrase` được gán một giá trị.
4. `phrase` thay đổi giá trị.

Tất cả trông rất đơn giản cho đến giờ, phải không?

- Biến là một thuộc tính của một đối tượng nội bộ, gắn với khối/hàm/kịch bản đang chạy.
- Làm việc với biến thực chất là làm việc với các dòng ghi trong "cuốn sổ" đó.

Môi trường từ vựng là một đối tượng đặc tả

"Môi trường từ vựng" là một đối tượng đặc tả: nó chỉ tồn tại "trên giấy" trong [đặc tả ngôn ngữ](https://tc39.es/ecma262/#sec-lexical-environments) để mô tả cách mọi thứ hoạt động. Giống như bản vẽ kỹ thuật của ngôi nhà: bản vẽ có, nhưng bạn không cầm bản vẽ lên ở được. Chúng ta không thể lấy đối tượng này trong mã và thao tác trực tiếp.

Các engine JavaScript có thể tối ưu hóa nó, bỏ đi biến không dùng để tiết kiệm bộ nhớ và làm các thủ thuật nội bộ khác, miễn là hành vi hiển thị vẫn giống như mô tả.

> **Tóm gọn 1 câu:** Biến chỉ là dòng ghi trong "cuốn sổ" (Environment Record) của khối/hàm đang chạy, và cuốn sổ này là khái niệm đặc tả chứ không phải đối tượng thật trong mã.

### [Bước 2. Khai báo hàm](#step-2-function-declarations)

Mục này giải thích tại sao có hàm dùng được trước cả lúc khai báo, còn biến thì không. Nó giúp bạn tránh lỗi "biến chưa tồn tại".

Hàm cũng là một giá trị, giống như biến.

**Sự khác biệt là Function Declaration được khởi tạo đầy đủ ngay lập tức.**

Khi một Môi trường từ vựng được tạo, Function Declaration ngay lập tức trở thành hàm sẵn sàng dùng (khác với `let`, phải đợi tới dòng khai báo). Như khi dọn vào nhà: Function Declaration là đồ đã lắp sẵn trong hộp, còn `let` là đồ cần tự lắp rồi mới dùng được.

Đó là lý do chúng ta dùng được hàm khai báo theo kiểu Function Declaration ngay cả trước dòng khai báo nó.

Ví dụ, đây là trạng thái ban đầu của Môi trường từ vựng toàn cục khi chúng ta thêm một hàm:

![](/article/closure/closure-function-declaration.svg)

Tất nhiên, hành vi này chỉ áp dụng cho Function Declarations, không áp dụng cho Function Expressions (khi ta gán hàm vào biến, kiểu `let say = function(name)...`).

> **Tóm gọn 1 câu:** Function Declaration được "lắp sẵn" ngay khi môi trường từ vựng tạo ra, nên gọi được trước dòng khai báo; Function Expression thì không.

### [Bước 3. Môi trường từ vựng trong và ngoài](#step-3-inner-and-outer-lexical-environment)

Mục này giải thích JavaScript tìm biến ở đâu khi code chạy. Đây là chìa khóa để hiểu vì sao hàm con đọc được biến của hàm cha.

Khi một hàm chạy, ở đầu lời gọi, một Môi trường từ vựng mới được tạo tự động để lưu biến cục bộ và tham số của lời gọi. Hãy tưởng tượng mỗi lần gọi hàm là mở một "cuốn sổ con" mới, và cuốn sổ con này có đường dẫn chỉ về "cuốn sổ cha" bên ngoài.

Ví dụ, với `say("John")`, nó trông như thế này (thực thi đang ở dòng gắn mũi tên):

![](/article/closure/lexical-environment-simple.svg)

Trong lúc gọi hàm, chúng ta có hai Môi trường từ vựng: môi trường trong (cho lời gọi hàm) và môi trường ngoài (toàn cục):

- Môi trường từ vựng trong tương ứng với lần chạy hiện tại của `say`. Nó có một thuộc tính: `name`, đối số của hàm. Ta gọi `say("John")`, nên `name` là `"John"`.
- Môi trường từ vựng ngoài là Môi trường từ vựng toàn cục. Nó có biến `phrase` và chính hàm đó.

Môi trường từ vựng trong có một tham chiếu đến môi trường `ngoài`. Cuốn sổ con được "khâu" vào cuốn sổ cha.

**Khi mã muốn truy cập một biến – Môi trường từ vựng trong được tìm trước, sau đó đến môi trường ngoài, rồi môi trường ngoài hơn nữa, cứ thế cho đến toàn cục.** Giống như tìm một cây bút: xem bàn làm việc trước, rồi tủ phòng, rồi cả nhà.

Nếu không tìm thấy biến ở bất kỳ đâu, đó là lỗi trong chế độ strict (không có `use strict`, gán cho biến không tồn tại sẽ tạo ra biến toàn cục mới, để tương thích với mã cũ).

Trong ví dụ này, việc tìm kiếm diễn ra như sau:

- Với biến `name`, `alert` bên trong `say` tìm thấy ngay trong Môi trường từ vựng trong.
- Khi muốn truy cập `phrase`, không có `phrase` cục bộ, nên nó đi theo tham chiếu ra Môi trường từ vựng ngoài và tìm thấy ở đó.

![](/article/closure/lexical-environment-simple-lookup.svg)

> **Tóm gọn 1 câu:** Khi chạy, mỗi lời gọi hàm có "cuốn sổ" riêng, và việc tìm biến đi từ sổ trong ra sổ ngoài, tới tận toàn cục mới dừng.

### [Bước 4. Trả về một hàm](#step-4-returning-a-function)

Mục này là nơi closure chính thức xuất hiện: vì sao hàm được trả ra ngoài vẫn nhớ biến cũ. Đây là phần quan trọng nhất của bài.

Hãy quay lại ví dụ `makeCounter`.

```
function makeCounter() {
  let count = 0;

  return function() {
    return count++;
  };
}

let counter = makeCounter();
```

Ở đầu mỗi lần gọi `makeCounter()`, một đối tượng Môi trường từ vựng mới được tạo, để lưu biến cho lần chạy `makeCounter` này.

Vì vậy, chúng ta có hai Môi trường từ vựng lồng nhau, giống như ví dụ trên:

![](/article/closure/closure-makecounter.svg)

Điều khác biệt là, trong lúc chạy `makeCounter()`, một hàm nhỏ lồng nhau chỉ một dòng được tạo: `return count++`. Ta chưa chạy nó, chỉ mới tạo ra.

Tất cả các hàm đều ghi nhớ Môi trường từ vựng nơi chúng được tạo. Về mặt kỹ thuật, không có phép màu: mọi hàm có thuộc tính ẩn tên `[[Environment]]`, lưu tham chiếu đến Môi trường từ vựng nơi hàm được tạo. Hãy coi `[[Environment]]` như tờ giấy nhớ "nhà của tôi" đính kèm theo hàm: dù đem hàm đi đâu, tờ giấy nhớ vẫn chỉ về chỗ cũ.

![](/article/closure/closure-makecounter-environment.svg)

Vì vậy, `counter.[[Environment]]` có tham chiếu đến Môi trường từ vựng `{count: 0}`. Đó là cách hàm ghi nhớ nơi nó được tạo, bất kể nó được gọi ở đâu. Tham chiếu `[[Environment]]` được đặt một lần và mãi mãi ngay lúc tạo hàm.

Sau đó, khi `counter()` được gọi, một Môi trường từ vựng mới được tạo cho lời gọi, và tham chiếu Môi trường từ vựng ngoài của nó được lấy từ `counter.[[Environment]]`:

![](/article/closure/closure-makecounter-nested-call.svg)

Bây giờ khi mã bên trong `counter()` tìm biến `count`, nó tìm trước trong Môi trường từ vựng của chính nó (trống, vì không có biến cục bộ), rồi tìm trong Môi trường từ vựng của lời gọi `makeCounter()` ngoài, nơi nó tìm thấy và thay đổi biến.

**Biến được cập nhật trong Môi trường từ vựng nơi nó sống.**

Đây là trạng thái sau khi thực thi:

![](/article/closure/closure-makecounter-nested-call-2.svg)

Nếu gọi `counter()` nhiều lần, biến `count` sẽ tăng lên `2`, `3` và cứ thế, tại cùng một vị trí. Mỗi lần gọi hàm là một "lượt vào phòng", nhưng biến `count` vẫn là dòng ghi cũ trong sổ — ai vào cũng thấy cùng một giá trị.

Closure

Có một thuật ngữ lập trình tổng quát "closure", mà các nhà phát triển nói chung nên biết.

[Một closure](https://en.wikipedia.org/wiki/Closure_(computer_programming)) là một hàm ghi nhớ các biến ngoài của nó và truy cập được chúng. Hãy nghĩ như thế này: closure giống như bạn mang theo vé xe buýt đã mua từ nhà — ra khỏi nhà rồi mà vé vẫn còn dùng được. Trong một số ngôn ngữ, điều đó không khả thi, hoặc hàm phải viết theo cách đặc biệt mới được vậy. Nhưng như đã giải thích ở trên, trong JavaScript, tất cả các hàm đều là closures (có một ngoại lệ duy nhất, sẽ đề cập trong [Cú pháp "new Function"](/new-function)).

Điều đó nghĩa là: chúng tự động ghi nhớ nơi mình được tạo bằng thuộc tính `[[Environment]]` ẩn, và sau đó mã của chúng truy cập được các biến ngoài.

Khi phỏng vấn, nếu nhà phát triển frontend được hỏi "closure là gì?", câu trả lời hợp lệ gồm: định nghĩa closure, giải thích rằng tất cả hàm trong JavaScript đều là closures, và vài chi tiết kỹ thuật như thuộc tính `[[Environment]]` cùng cách Môi trường từ vựng hoạt động.

> **Tóm gọn 1 câu:** Closure là hàm "mang theo" Môi trường từ vựng nơi nó sinh ra qua thuộc tính `[[Environment]]`, nên luôn đọc và sửa được biến ngoài dù được gọi ở đâu.

## [Thu gom rác](#garbage-collection)

Mục này trả lời câu hỏi: biến của hàm đã chạy xong bị dọn đi khi nào? Hiểu nó giúp bạn tránh "rò rỉ bộ nhớ" khi dùng closure.

Thông thường, Môi trường từ vựng bị xoá khỏi bộ nhớ cùng tất cả biến sau khi lời gọi hàm kết thúc. Lý do: không còn tham chiếu nào trỏ tới nó. Giống như bất kỳ đối tượng JavaScript nào, nó chỉ được giữ trong bộ nhớ khi còn ai đó "giữ tay" vào nó.

Tuy nhiên, nếu có một hàm lồng nhau vẫn truy cập được sau khi hàm kết thúc, thì nó có thuộc tính `[[Environment]]` trỏ đến Môi trường từ vựng.

Trong trường hợp đó, Môi trường từ vựng vẫn truy cập được sau khi hàm hoàn tất, nên nó vẫn sống. Như người dọn nhà thấy còn ai giữ chìa khóa phòng thì không dọn phòng đó.

Ví dụ:

```
function f() {
  let value = 123;

  return function() {
    alert(value);
  }
}

let g = f(); // g.[[Environment]] lưu trữ một tham chiếu đến Môi trường từ vựng
// của lời gọi f() tương ứng
```

Xin lưu ý: nếu `f()` được gọi nhiều lần, và các hàm kết quả được lưu lại, thì tất cả các đối tượng Môi trường từ vựng tương ứng cũng sẽ được giữ trong bộ nhớ. Trong mã dưới đây, cả 3 cái:

```
function f() {
  let value = Math.random();

  return function() { alert(value); };
}

// 3 hàm trong mảng, mỗi hàm đều trỏ đến Môi trường từ vựng
// từ lần chạy f() tương ứng
let arr = [f(), f(), f()];
```

Một đối tượng Môi trường từ vựng chết khi nó không truy cập được nữa (giống bất kỳ đối tượng nào khác). Nói cách khác, nó chỉ tồn tại khi còn ít nhất một hàm lồng nhau trỏ đến nó.

Trong mã dưới đây, sau khi hàm lồng nhau bị xoá, Môi trường từ vựng bao quanh nó (và do đó là `value`) được dọn khỏi bộ nhớ:

```
function f() {
  let value = 123;

  return function() {
    alert(value);
  }
}

let g = f(); // trong khi hàm g tồn tại, giá trị vẫn tồn tại trong bộ nhớ

g = null; // ...và bây giờ bộ nhớ được dọn dẹp
```

> **Tóm gọn 1 câu:** Môi trường từ vựng chỉ sống trong bộ nhớ chừng nào còn hàm lồng nào đó "giữ" nó; không ai trỏ tới nữa là bị dọn đi.

### [Tối ưu hoá trong thực tế](#real-life-optimizations)

Mục này cảnh báo một hành vi thật của engine V8 mà lý thuyết không nói tới: biến ngoài có thể bị xoá trước khi bạn ngờ tới. Biết trước sẽ đỡ mất thời gian gỡ lỗi.

Như chúng ta đã thấy, về lý thuyết, chừng nào hàm còn sống thì tất cả biến ngoài cũng được giữ lại.

Nhưng thực tế, các engine JavaScript cố tối ưu hóa điều đó. Chúng phân tích việc dùng biến, và nếu rõ ràng từ mã rằng một biến ngoài không được dùng – nó sẽ bị xoá.

**Một hiệu ứng phụ quan trọng trong V8 (Chrome, Edge, Opera) là biến đó sẽ trở nên không khả dụng trong quá trình gỡ lỗi.**

Hãy thử chạy ví dụ dưới đây trong Chrome với Developer Tools đang mở.

Khi nó tạm dừng, trong console gõ `alert(value)`.

```
function f() {
  let value = Math.random();

  function g() {
    debugger; // trong console: gõ alert(value); Không có biến đó!
  }

  return g;
}

let g = f();
g();
```

Như bạn thấy – không có biến đó! Về lý thuyết, nó phải truy cập được, nhưng engine đã tối ưu hóa nó ra khỏi bộ nhớ.

Điều đó có thể gây ra các vấn đề gỡ lỗi kỳ lạ (thậm chí tốn thời gian). Một trong số đó – ta có thể thấy một biến ngoài cùng tên thay vì biến mong đợi:

```
let value = "Surprise!";

function f() {
  let value = "the closest value";

  function g() {
    debugger; // trong console: gõ alert(value); Surprise!
  }

  return g;
}

let g = f();
g();
```

Tính năng này của V8 là điều đáng biết. Nếu bạn gỡ lỗi với Chrome/Edge/Opera, sớm hay muộn bạn sẽ gặp nó.

Đó không phải là lỗi của trình gỡ lỗi, mà là một tính năng đặc biệt của V8. Có lẽ nó sẽ được thay đổi vào lúc nào đó. Bạn luôn có thể kiểm chứng bằng cách chạy các ví dụ trên trang này.

> **Tóm gọn 1 câu:** Engine V8 có thể xoá biến ngoài không được dùng, nên khi gỡ lỗi trên Chrome/Edge/Opera biến có thể "biến mất" hoặc hiện nhầm giá trị.

---

---

## Bài tập

## [Bài tập](#tasks)

### [Hàm có lấy thay đổi mới nhất không?](#does-a-function-pickup-latest-changes)

độ quan trọng: 5

Hàm sayHi sử dụng biến ngoài name. Khi hàm chạy, nó sẽ dùng giá trị nào?

```
let name = "John";

function sayHi() {
  alert("Hi, " + name);
}

name = "Pete";

sayHi(); // nó sẽ hiển thị: "John" hay "Pete"?
```

Những tình huống như vậy rất phổ biến, cả khi phát triển trình duyệt lẫn server-side. Một hàm có thể được hẹn chạy sau khi nó được tạo, ví dụ sau khi người dùng bấm nút hoặc sau một yêu cầu mạng.

Vậy câu hỏi là: nó có lấy thay đổi mới nhất không?

solution

Câu trả lời là: **Pete**.

Hàm nhận các biến ngoài theo trạng thái hiện tại của chúng, tức là dùng giá trị mới nhất.

Giá trị cũ của biến không được lưu ở đâu cả. Khi hàm cần một biến, nó lấy giá trị hiện tại từ Môi trường từ vựng của chính nó hoặc từ môi trường ngoài.

> **Tóm gọn 1 câu:** Hàm luôn đọc giá trị mới nhất của biến ngoài tại thời điểm chạy, không "chụp ảnh" giá trị cũ lúc hàm được tạo.

### [Các biến nào có sẵn?](#which-variables-are-available)

độ quan trọng: 5

Hàm `makeWorker` bên dưới tạo ra một hàm khác và trả về nó. Hàm mới đó có thể được gọi từ nơi khác.

Vậy nó truy cập được biến ngoài từ nơi nó được tạo, hay từ nơi nó được gọi, hay cả hai?

```
function makeWorker() {
  let name = "Pete";

  return function() {
    alert(name);
  };
}

let name = "John";

// tạo một hàm
let work = makeWorker();

// gọi nó
work(); // nó sẽ hiển thị gì?
```

Nó sẽ hiển thị giá trị nào? "Pete" hay "John"?

solution

Câu trả lời là: **Pete**.

Hàm `work()` trong mã dưới đây lấy `name` từ nơi khởi nguồn của nó, thông qua tham chiếu môi trường từ vựng ngoài. Hàm luôn "quay về chỗ cũ" để tìm biến, không phụ thuộc nơi nó được gọi:

![](/task/closure-variable-access/lexenv-nested-work.svg)

Vì vậy, kết quả là `"Pete"` ở đây.

Nhưng nếu không có `let name` trong `makeWorker()`, việc tìm kiếm sẽ đi ra ngoài và lấy biến toàn cục, như ta thấy từ chuỗi trên. Khi đó kết quả sẽ là `"John"`.

> **Tóm gọn 1 câu:** Hàm lấy biến từ Môi trường từ vựng nơi nó được tạo ra, chứ không phải từ nơi nó được gọi.

### [Các bộ đếm có độc lập không?](#are-counters-independent)

độ quan trọng: 5

Ở đây chúng ta tạo hai bộ đếm: `counter` và `counter2` từ cùng hàm `makeCounter`.

Chúng có độc lập không? Bộ đếm thứ hai sẽ hiển thị gì? `0,1` hay `2,3` hay cái gì khác?

```
function makeCounter() {
  let count = 0;

  return function() {
    return count++;
  };
}

let counter = makeCounter();
let counter2 = makeCounter();

alert( counter() ); // 0
alert( counter() ); // 1

alert( counter2() ); // ?
alert( counter2() ); // ?
```

solution

Câu trả lời: **0,1.**

Hàm `counter` và `counter2` được tạo bởi các lời gọi khác nhau của `makeCounter`.

Vì vậy, chúng có Môi trường từ vựng ngoài độc lập, mỗi cái có `count` riêng. Hai bộ đếm như hai người cùng dùng chung một kiểu cuốn sổ, nhưng mỗi người một cuốn riêng.

> **Tóm gọn 1 câu:** Mỗi lời gọi `makeCounter()` tạo một Môi trường từ vựng riêng, nên các bộ đếm đếm độc lập với nhau.

### [Đối tượng bộ đếm](#counter-object)

độ quan trọng: 5

Ở đây một đối tượng bộ đếm được tạo ra với sự trợ giúp của hàm khởi tạo.

Nó có hoạt động không? Nó sẽ hiển thị gì?

```
function Counter() {
  let count = 0;

  this.up = function() {
    return ++count;
  };
  this.down = function() {
    return --count;
  };
}

let counter = new Counter();

alert( counter.up() ); // ?
alert( counter.up() ); // ?
alert( counter.down() ); // ?
```

solution

Chắc chắn nó sẽ hoạt động tốt.

Cả hai hàm lồng nhau được tạo trong cùng một Môi trường từ vựng ngoài, nên chúng dùng chung biến `count`. Cũng như hai người cùng ghi lên một cuốn sổ: người cộng, người trừ, nhưng dòng ghi thì chỉ một.

```
function Counter() {
  let count = 0;

  this.up = function() {
    return ++count;
  };

  this.down = function() {
    return --count;
  };
}

let counter = new Counter();

alert( counter.up() ); // 1
alert( counter.up() ); // 2
alert( counter.down() ); // 1
```

> **Tóm gọn 1 câu:** Các hàm lồng nhau tạo trong cùng một lời gọi hàm cha dùng chung biến của lời gọi đó, nên `up` và `down` cùng cộng trừ một biến `count`.

### [Hàm trong if](#function-in-if)

độ quan trọng: 5

Hãy xem mã. Kết quả của lời gọi ở dòng cuối cùng là gì?

```
let phrase = "Hello";

if (true) {
  let user = "John";

  function sayHi() {
    alert(`${phrase}, ${user}`);
  }
}

sayHi();
```

solution

Kết quả là **lỗi**.

Hàm `sayHi` được khai báo bên trong `if`, nên nó chỉ sống trong khối đó. Ra ngoài thì không có `sayHi` nào cả.

> **Tóm gọn 1 câu:** Hàm khai báo trong khối `if` chỉ tồn tại trong khối đó, gọi từ bên ngoài là lỗi ngay.

### [Phép cộng với closures](#sum-with-closures)

độ quan trọng: 4

Viết hàm `sum` hoạt động như thế này: `sum(a)(b) = a+b`.

Đúng vậy, chính xác như thế này, có hai cặp ngoặc (không phải lỗi đánh máy). Giống như gọi điện hai lần liên tiếp: lần một "giao nhiệm vụ", lần hai "thực thi".

Ví dụ:

```
sum(1)(2) = 3
sum(5)(-1) = 4
```

solution

Để cặp ngoặc thứ hai hoạt động, cặp ngoặc đầu tiên phải trả về một hàm. Còn hàm trả về đó "nhớ" giá trị `a` nhờ closure.

Như thế này:

```
function sum(a) {

  return function(b) {
    return a + b; // lấy "a" từ môi trường từ vựng ngoài
  };

}

alert( sum(1)(2) ); // 3
alert( sum(5)(-1) ); // 4
```

> **Tóm gọn 1 câu:** `sum(a)(b)` hoạt động được vì lần gọi đầu trả về một hàm closure, hàm đó nhớ `a` và đợi `b` để tính tổng.

### [Biến có hiển thị không?](#is-variable-visible)

độ quan trọng: 4

Kết quả của mã này là gì?

```
let x = 1;

function func() {
  console.log(x); // ?

  let x = 2;
}

func();
```

P.S. Có một cạm bẫy trong nhiệm vụ này. Lời giải không rõ ràng đâu.

solution

Kết quả là: **lỗi**.

Hãy thử chạy nó:

```
let x = 1;

function func() {
  console.log(x); // ReferenceError: Cannot access 'x' before initialization
  let x = 2;
}

func();
```

Trong ví dụ này ta thấy được sự khác biệt lạ giữa biến "không tồn tại" và biến "chưa khởi tạo". Giống như khách mời chưa vào tiệc: người ta biết tên anh ta trong danh sách, nhưng chưa được phép ngồi xuống bàn.

Như bạn có thể đã đọc trong bài viết [Phạm vi biến, closure](/closure), một biến bắt đầu ở trạng thái "chưa khởi tạo" kể từ khi việc thực thi bước vào một khối mã (hoặc một hàm). Và nó vẫn chưa khởi tạo cho đến khi đến câu lệnh `let` tương ứng.

Nói cách khác, về mặt kỹ thuật biến đã tồn tại, nhưng không dùng được trước `let`.

Mã ở trên minh chứng cho điều đó.

```
function func() {
  // biến cục bộ x được engine biết từ đầu hàm,
  // nhưng "chưa khởi tạo" (không thể sử dụng) cho đến let (vùng chết)
  // do đó gây ra lỗi

  console.log(x); // ReferenceError: Cannot access 'x' before initialization

  let x = 2;
}
```

Vùng không thể dùng tạm thời này của biến (từ đầu khối mã đến `let`) đôi khi được gọi là "vùng chết" (dead zone).

> **Tóm gọn 1 câu:** Biến `let` "tồn tại trong danh sách" ngay từ đầu khối nhưng bị phong ấn cho tới dòng `let`, dùng sớm là lỗi ReferenceError.

### [Lọc qua hàm](#filter-through-function)

độ quan trọng: 5

Mục này tập cho bạn một kiểu dùng closure rất thực tế: tạo sẵn các "bộ lọc đóng gói" để dùng lại. Biết cách này, code lọc mảng của bạn gọn hơn nhiều.

Chúng ta có phương thức có sẵn `arr.filter(f)` cho mảng. Nó lọc tất cả phần tử qua hàm `f`. Nếu hàm trả về `true`, phần tử đó được giữ lại trong mảng kết quả.

Tạo một bộ "sẵn sàng sử dụng" cho các bộ lọc:

- `inBetween(a, b)` – chọn phần tử nằm giữa `a` và `b` (bao gồm cả hai đầu).
- `inArray([...])` – chọn phần tử có trong mảng đã cho.

Cách dùng phải như thế này:

- `arr.filter(inBetween(3,6))` – chỉ chọn các giá trị giữa 3 và 6.
- `arr.filter(inArray([1,2,3]))` – chỉ chọn phần tử khớp với một trong các thành viên của `[1,2,3]`.

Ví dụ:

```
/* .. mã của bạn cho inBetween và inArray */
let arr = [1, 2, 3, 4, 5, 6, 7];

alert( arr.filter(inBetween(3, 6)) ); // 3,4,5,6

alert( arr.filter(inArray([1, 2, 10])) ); // 1,2
```

[Mở sandbox với các bài kiểm tra.](https://plnkr.co/edit/VjHggNnmZjJqoUyY?p=preview)

solution

Lọc inBetween

#### Lọc inBetween

```
function inBetween(a, b) {
  return function(x) {
    return x >= a && x <= b;
  };
}

let arr = [1, 2, 3, 4, 5, 6, 7];
alert( arr.filter(inBetween(3, 6)) ); // 3,4,5,6
```

Lọc inArray

#### Lọc inArray

```
function inArray(arr) {
  return function(x) {
    return arr.includes(x);
  };
}

let arr = [1, 2, 3, 4, 5, 6, 7];
alert( arr.filter(inArray([1, 2, 10])) ); // 1,2
```

[Mở lời giải với các bài kiểm tra trong sandbox.](https://plnkr.co/edit/t3Y0JoreWEhO5nED?p=preview)

> **Tóm gọn 1 câu:** `inBetween` và `inArray` là hàm trả về hàm — hàm con dùng closure để nhớ tham số (`a`, `b` hay mảng) và chọn phần tử theo tiêu chí đó.

### [Sắp xếp theo trường](#sort-by-field)

độ quan trọng: 5

Chúng ta có một mảng các đối tượng cần sắp xếp. Bài này tập cho bạn cách "đóng gói" hàm so sánh bằng closure để đỡ viết lại mã:

```
let users = [
  { name: "John", age: 20, surname: "Johnson" },
  { name: "Pete", age: 18, surname: "Peterson" },
  { name: "Ann", age: 19, surname: "Hathaway" }
];
```

Cách thông thường để làm là:

```
// theo tên (Ann, John, Pete)
users.sort((a, b) => a.name > b.name ? 1 : -1);

// theo tuổi (Pete, Ann, John)
users.sort((a, b) => a.age > b.age ? 1 : -1);
```

Có thể làm cho nó gọn hơn, như thế này?

```
users.sort(byField('name'));
users.sort(byField('age'));
```

Vậy là thay vì viết hàm so sánh thủ công mỗi lần, chỉ cần đặt `byField(fieldName)`.

Viết hàm `byField` để dùng được cho mục đích đó.

[Mở sandbox với các bài kiểm tra.](https://plnkr.co/edit/NVcpKrKxSrM51sLP?p=preview)

solution

```
function byField(fieldName){
  return (a, b) => a[fieldName] > b[fieldName] ? 1 : -1;
}
```

[Mở lời giải với các bài kiểm tra trong sandbox.](https://plnkr.co/edit/fM9R72meB79VtlBx?p=preview)

> **Tóm gọn 1 câu:** `byField(fieldName)` trả về một hàm so sánh nhớ tên trường qua closure, nên một hàm dùng được để sắp xếp theo bất kỳ trường nào.

### [Đội quân các hàm](#army-of-functions)

độ quan trọng: 5

Mã sau tạo ra một mảng `shooters`. Đây là bài kinh điển về "bẫy closure" — làm xong bạn sẽ hiểu thật sâu biến trong vòng lặp hoạt động ra sao.

Mỗi hàm được thiết kế để in ra số của nó. Nhưng có gì đó sai...

```
function makeArmy() {
  let shooters = [];

  let i = 0;
  while (i < 10) {
    let shooter = function() { // tạo một hàm shooter,
      alert( i ); // sẽ hiển thị số của nó
    };
    shooters.push(shooter); // và thêm nó vào mảng
    i++;
  }

  // ...và trả về mảng các shooter
  return shooters;
}

let army = makeArmy();

// tất cả shooters đều hiển thị 10 thay vì số của chúng 0, 1, 2, 3...
army[0](); // 10 từ shooter số 0
army[1](); // 10 từ shooter số 1
army[2](); // 10 ...và cứ thế.
```

Tại sao tất cả shooters đều in ra cùng một giá trị?

Sửa mã sao cho chúng hoạt động như dự định.

[Mở sandbox với các bài kiểm tra.](https://plnkr.co/edit/HpB8vhw3UAlD3wEI?p=preview)

solution

Hãy lần theo từng bước trong `makeArmy`, và lời giải sẽ tự rõ.

1. Nó tạo một mảng rỗng `shooters`:

   ```
   let shooters = [];
   ```
2. Điền nó bằng các hàm qua `shooters.push(function)` trong vòng lặp.

   Mỗi phần tử là một hàm, nên mảng kết quả trông như thế này:

   ```
   shooters = [
     function () { alert(i); },
     function () { alert(i); },
     function () { alert(i); },
     function () { alert(i); },
     function () { alert(i); },
     function () { alert(i); },
     function () { alert(i); },
     function () { alert(i); },
     function () { alert(i); },
     function () { alert(i); }
   ];
   ```
3. Mảng được trả về từ hàm.

   Sau đó, lời gọi bất kỳ thành viên nào, ví dụ `army[5]()` sẽ lấy phần tử `army[5]` từ mảng (là một hàm) và gọi nó.

   Bây giờ tại sao tất cả các hàm như vậy lại in ra cùng một giá trị, `10`?

   Vì không có biến cục bộ `i` bên trong các hàm `shooter`. Khi hàm như vậy được gọi, nó lấy `i` từ môi trường từ vựng ngoài của nó. Tất cả shooters cùng trỏ về một cuốn sổ duy nhất, nên cùng thấy một giá trị `i`.

   Sau đó, giá trị của `i` sẽ là gì?

   Nếu nhìn lại mã nguồn:

   ```
   function makeArmy() {
     ...
     let i = 0;
     while (i < 10) {
       let shooter = function() { // hàm shooter
         alert( i ); // sẽ hiển thị số của nó
       };
       shooters.push(shooter); // thêm hàm vào mảng
       i++;
     }
     ...
   }
   ```

   Ta có thể thấy tất cả các hàm `shooter` được tạo trong môi trường từ vựng của hàm `makeArmy()`. Nhưng khi `army[5]()` được gọi, `makeArmy` đã xong việc từ lâu, và giá trị cuối cùng của `i` là `10` (`while` dừng lại ở `i=10`).

   Kết quả là, tất cả các hàm `shooter` cùng lấy một giá trị từ môi trường từ vựng ngoài, và đó là giá trị cuối cùng, `i=10`. Tưởng tượng như 10 người cùng chụp ảnh một tấm bảng số: bảng cuối cùng ghi số mấy, tất cả đều thấy số đó.

   ![](/task/make-army/lexenv-makearmy-empty.svg)

   Như bạn có thể thấy ở trên, mỗi lần lặp của khối `while {...}` tạo ra một môi trường từ vựng mới. Vậy để sửa lỗi này, ta có thể sao chép giá trị của `i` vào một biến trong khối `while {...}`, như thế này:

   ```
   function makeArmy() {
     let shooters = [];

     let i = 0;
     while (i < 10) {
         let j = i;
         let shooter = function() { // hàm shooter
           alert( j ); // sẽ hiển thị số của nó
         };
       shooters.push(shooter);
       i++;
     }

     return shooters;
   }

   let army = makeArmy();

   // Bây giờ mã hoạt động đúng
   army[0](); // 0
   army[5](); // 5
   ```

   Ở đây `let j = i` khai báo biến `j` "theo từng lần lặp" và sao chép `i` vào nó. Các giá trị nguyên thủy được sao chép "bằng giá trị", nên ta có một bản sao độc lập của `i`, thuộc về lần lặp hiện tại.

   Các shooter giờ hoạt động đúng, vì giá trị của `i` bây giờ sống gần hơn. Không phải trong Môi trường từ vựng `makeArmy()`, mà trong Môi trường từ vựng của từng lần lặp vòng lặp:

   ![](/task/make-army/lexenv-makearmy-while-fixed.svg)

   Vấn đề tương tự cũng được tránh nếu dùng `for` ngay từ đầu, như thế này:

   ```
   function makeArmy() {

     let shooters = [];

     for(let i = 0; i < 10; i++) {
       let shooter = function() { // hàm shooter
         alert( i ); // sẽ hiển thị số của nó
       };
       shooters.push(shooter);
     }

     return shooters;
   }

   let army = makeArmy();

   army[0](); // 0
   army[5](); // 5
   ```

   Về cơ bản giống nhau, vì `for` tạo một môi trường từ vựng mới cho mỗi lần lặp, với biến `i` riêng. Nên `shooter` tạo trong mỗi lần lặp trỏ đến `i` riêng của nó, từ chính lần lặp đó.

   ![](/task/make-army/lexenv-makearmy-for-fixed.svg)

Bây giờ, vì bạn đã bỏ nhiều công đọc tới đây, mà công thức cuối cùng đơn giản chỉ là – dùng `for`, bạn có thể tự hỏi – liệu có đáng không?

Thật ra, nếu bạn dễ dàng trả lời được câu hỏi ban đầu, bạn đã không cần đọc lời giải. Vậy hy vọng bài này đã giúp bạn hiểu closure sâu hơn một chút.

Ngoài ra, vẫn có trường hợp người ta thích `while` hơn `for`, và các kịch bản khác, nơi những vấn đề như vậy là có thật.

[Mở lời giải với các bài kiểm tra trong sandbox.](https://plnkr.co/edit/71PUiPA2uT028lWJ?p=preview)

> **Tóm gọn 1 câu:** Mọi hàm shooter đều trỏ về cùng một `i` cuối cùng là 10 vì chúng dùng chung môi trường từ vựng của `makeArmy`; cho `for` tự tạo `i` riêng mỗi vòng lặp (hoặc sao chép `i` sang biến trong khối) là sửa được.
