# Mảng (Arrays)

> Nguồn: [https://javascript.info/array](https://javascript.info/array)

<!-- fetched: 2026-09-14 -->

Mục này nói về mảng — cấu trúc dữ liệu để lưu danh sách có thứ tự. Bạn sẽ dùng mảng gần như mỗi ngày khi viết JavaScript.

Object cho phép bạn lưu các cặp key–value. Hãy hình dung nó như chiếc tủ nhiều ngăn kéo: mỗi ngăn có dán một nhãn riêng.

Nhưng đôi khi bạn cần một *danh sách có thứ tự*: phần tử thứ nhất, thứ hai, thứ ba… Ví dụ: danh sách users, danh sách hàng hóa, hay danh sách phần tử HTML.

Object không phù hợp cho việc này. Nó không có sẵn phương thức để quản lý thứ tự. Bạn cũng không thể chèn phần tử mới "vào giữa" các phần tử cũ. Object giống hộp đựng đồ linh tinh — có nhãn nhưng không có số thứ tự.

May mắn là có một cấu trúc dữ liệu chuyên dụng tên là `Array`, sinh ra để lưu các danh sách có thứ tự.

> **Tóm gọn 1 câu:** Mảng là cấu trúc dữ liệu lưu danh sách có thứ tự — việc mà object không làm tốt.

## [Declaration](#declaration)

Phần này cho biết cách khai báo một mảng — bước đầu tiên trước khi dùng nó.

Có hai cách tạo một mảng rỗng:

```
let arr = new Array();
let arr = [];
```

Hầu như lúc nào người ta cũng dùng cách thứ hai, vì nó ngắn gọn hơn. Bạn có thể đưa sẵn các phần tử vào trong ngoặc vuông:

```
let fruits = ["Táo", "Cam", "Mơ"];
```

Mỗi phần tử trong mảng có số thứ tự, đếm bắt đầu từ 0. Hãy hình dung dãy ghế rạp phim: ghế đầu tiên mang số 0 chứ không phải số 1.

Chúng ta lấy một phần tử bằng cách ghi số thứ tự của nó trong ngoặc vuông:

```
let fruits = ["Táo", "Cam", "Mơ"];

alert( fruits[0] ); // Táo
alert( fruits[1] ); // Cam
alert( fruits[2] ); // Mơ
```

Chúng ta cũng có thể thay thế một phần tử:

```
fruits[2] = 'Lê'; // giờ ["Táo", "Cam", "Lê"]
```

…Hoặc thêm một phần tử mới vào mảng:

```
fruits[3] = 'Chanh'; // giờ ["Táo", "Cam", "Lê", "Chanh"]
```

Tổng số phần tử trong mảng chính là `length` của nó:

```
let fruits = ["Táo", "Cam", "Mơ"];

alert( fruits.length ); // 3
```

Chúng ta cũng có thể dùng `alert` để in cả mảng ra một lượt:

```
let fruits = ["Táo", "Cam", "Mơ"];

alert( fruits ); // Táo,Cam,Mơ
```

Mảng có thể chứa các phần tử thuộc bất kỳ kiểu dữ liệu nào. Nó giống chiếc balo: đựng được quần áo, hộp cơm, thậm chí cả chìa khóa cùng lúc.

Ví dụ:

```
// mix của values
let arr = [ 'Táo', { name: 'John' }, true, function() { alert('Xin chào'); } ];

// get object tại index 1 và sau đó show name của nó
alert( arr[1].name ); // John

// get function tại index 3 và run nó
arr[3](); // Xin chào
```

Trailing comma là dấu phẩy đặt ở cuối danh sách. Giống khi bạn viết "táo, cam, mơ," — thừa một dấu phẩy nhưng ai đọc cũng hiểu. Mảng cho phép điều đó:

```
let fruits = [
  "Táo",
  "Cam",
  "Mơ",
];
```

Kiểu "trailing comma" giúp thêm hoặc bớt phần tử dễ hơn. Vì mọi dòng giờ đều giống hệt nhau, bạn chỉ cần copy nguyên một dòng.

> **Tóm gọn 1 câu:** Dùng `[]` để tạo mảng, phần tử đếm từ 0, lấy bằng `arr[i]`, và mảng chấp nhận cả dấu phẩy cuối danh sách.

## [Get last elements với "at"](#get-last-elements-with-at)

Mục này dạy cách lấy phần tử cuối mảng — một nhu cầu cực kỳ thường gặp.

Tính năng mới

Đây là một tính năng mới đây.
Các browsers cũ có thể cần [polyfills](https://javascript.info/polyfills).

Giả sử bạn muốn lấy phần tử cuối của mảng. Hãy hình dung mảng như dãy ghế xe buýt: phần tử "cuối cùng" là ghế gần cửa sau nhất.

Một số ngôn ngữ cho phép dùng số âm, như `fruits[-1]`, để đếm ngược từ cuối.

Tuy nhiên, JavaScript không hoạt động vậy. Kết quả sẽ là `undefined`, vì số trong ngoặc vuông được hiểu theo nghĩa đen — như số nhà vậy, không có khái niệm "số âm".

Chúng ta có thể tự tính chỉ số của phần tử cuối: `fruits[fruits.length - 1]`.

```
let fruits = ["Táo", "Cam", "Mơ"];

alert( fruits[fruits.length-1] ); // Mơ
```

Cách này hơi rườm rà, phải không? Bạn phải viết tên biến hai lần.

May là có cú pháp gọn hơn: `fruits.at(-1)`:

```
let fruits = ["Táo", "Cam", "Mơ"];

// same như fruits[fruits.length-1]
alert( fruits.at(-1) ); // Mơ
```

Nói cách khác, `arr.at(i)`:
- giống hệt `arr[i]`, nếu `i >= 0`.
- với số âm, nó đếm lùi từ cuối mảng. `at(-1)` là phần tử cuối, `at(-2)` là áp chót.

> **Tóm gọn 1 câu:** Dùng `arr.at(-1)` để lấy phần tử cuối mảng — ngắn gọn hơn nhiều so với `arr[arr.length - 1]`.

## [Methods pop/push, shift/unshift](#methods-pop-push-shift-unshift)

Mục này giới thiệu bốn phương thức thêm và bỏ phần tử: `push`, `pop`, `shift`, `unshift`. Đây là bộ công cụ bạn sẽ dùng hằng ngày với mảng.

Một [queue](https://en.wikipedia.org/wiki/Queue_(abstract_data_type)) (hàng đợi) là một trong những cách dùng mảng phổ biến nhất. Trong khoa học máy tính, nó là một danh sách có thứ tự, hỗ trợ hai thao tác:

- `push` thêm một phần tử vào cuối.
- `shift` lấy một phần tử từ đầu, hàng đợi dồn lên, vì vậy phần tử thứ 2 trở thành thứ 1.

![](/article/array/queue.svg)

Hãy tưởng tượng xếp hàng mua bánh mì: người đến trước được phục vụ trước, người mới xếp vào cuối hàng.

Mảng hỗ trợ cả hai thao tác này.

Trong thực tế chúng ta cần nó rất thường. Ví dụ: một hàng đợi các thông tin cần hiển thị lên màn hình.

Có một cách dùng mảng khác — cấu trúc dữ liệu tên là [stack](https://en.wikipedia.org/wiki/Stack_(abstract_data_type)) (ngăn xếp).

Nó hỗ trợ hai thao tác:

- `push` thêm một phần tử vào cuối.
- `pop` lấy một phần tử từ cuối.

Vì vậy phần tử mới luôn được thêm hoặc lấy ở "cuối".

Stack giống chồng đĩa: bạn đặt đĩa mới lên trên cùng, và lấy đĩa ra cũng từ trên cùng:

![](/article/array/stack.svg)

Với stack, phần tử thêm vào sau cùng được lấy ra trước. Cách này gọi là LIFO (Last-In-First-Out — vào sau, ra trước). Với queue, chúng ta có FIFO (First-In-First-Out — vào trước, ra trước).

Mảng trong JavaScript làm được cả queue lẫn stack. Bạn có thể thêm/xóa phần tử ở cả đầu lẫn cuối.

Trong computer science, cấu trúc dữ liệu cho phép điều đó được gọi là [deque](https://en.wikipedia.org/wiki/Double-ended_queue) (hàng đợi hai đầu).

**Các phương thức làm việc với cuối mảng:**

`pop`
:   Lấy phần tử cuối cùng ra khỏi mảng và trả về nó:

    ```
    let fruits = ["Táo", "Cam", "Lê"];

    alert( fruits.pop() ); // remove "Lê" và alert nó

    alert( fruits ); // Táo, Cam
    ```

    Cả `fruits.pop()` và `fruits.at(-1)` đều trả về phần tử cuối của mảng. Nhưng `fruits.pop()` còn xóa luôn phần tử đó khỏi mảng — giống lấy chiếc đĩa trên cùng khỏi chồng đĩa.

`push`
:   Thêm phần tử vào cuối mảng:

    ```
    let fruits = ["Táo", "Cam"];

    fruits.push("Lê");

    alert( fruits ); // Táo, Cam, Lê
    ```

    Gọi `fruits.push(...)` thì tương đương với `fruits[fruits.length] = ...`.

**Các phương thức làm việc với đầu mảng:**

`shift`
:   Lấy phần tử đầu tiên ra khỏi mảng và trả về nó:

    ```
    let fruits = ["Táo", "Cam", "Lê"];

    alert( fruits.shift() ); // remove Táo và alert nó

    alert( fruits ); // Cam, Lê
    ```

`unshift`
:   Thêm phần tử vào đầu mảng:

    ```
    let fruits = ["Cam", "Lê"];

    fruits.unshift('Táo');

    alert( fruits ); // Táo, Cam, Lê
    ```

Methods `push` và `unshift` có thể add nhiều elements tại một time:

```
let fruits = ["Táo"];

fruits.push("Cam", "Lê");
fruits.unshift("Dứa", "Chanh");

// ["Dứa", "Chanh", "Táo", "Cam", "Lê"]
alert( fruits );
```

> **Tóm gọn 1 câu:** `push`/`pop` làm việc với cuối mảng, `shift`/`unshift` làm việc với đầu mảng — và cả bốn đều thay đổi mảng gốc.

## [Internals](#internals)

Mục này giải thích bên trong mảng hoạt động ra sao. Hiểu được điều này giúp bạn tránh dùng mảng sai cách.

Mảng thực chất là một kiểu object đặc biệt. Cách viết `arr[0]` với ngoặc vuông cũng chính là cú pháp của object. Nó giống hệt `obj[key]`, nhưng `arr` là object còn các con số đóng vai trò key.

JavaScript mở rộng object để tạo ra mảng: thêm các phương thức riêng cho danh sách có thứ tự, cùng thuộc tính `length`. Nhưng ở phần lõi, mảng vẫn là object.

Hãy nhớ: JavaScript chỉ có tám kiểu dữ liệu cơ bản (xem chương [Data types](/types) để biết thêm chi tiết). Mảng là một object, nên nó cũng hành xử như object.

Ví dụ, nó được sao chép theo tham chiếu (by reference) — giống đưa cho ai đó chìa khóa nhà chứ không phải xây cho họ một căn nhà mới:

```
let fruits = ["Chuối"]

let arr = fruits; // copy by reference (hai variables reference cùng array)

alert( arr === fruits ); // true

arr.push("Lê"); // modify array by reference

alert( fruits ); // Chuối, Lê - 2 items giờ
```

…Nhưng điều làm mảng thực sự đặc biệt là cách nó được lưu bên trong. Engine cố gắng xếp các phần tử vào một vùng nhớ liền mạch, nằm cạnh nhau như dãy phòng khách sạn. Nhờ vậy mảng chạy rất nhanh.

Tuy nhiên, những tối ưu đó đều vỡ nếu bạn dùng mảng như một object bình thường.

Ví dụ, về mặt kỹ thuật bạn có thể làm thế này:

```
let fruits = []; // make một array

fruits[99999] = 5; // assign một property với index far greater hơn length

fruits.age = 25; // create một property với arbitrary name
```

Việc này là hợp lệ, vì mảng vốn dĩ là object. Bạn có thể gắn thuộc tính gì cũng được.

Nhưng engine sẽ nhận ra bạn đang dùng mảng như một object thường. Các tối ưu đặc biệt cho mảng không phù hợp với trường hợp này nên sẽ bị tắt, và lợi ích của chúng mất sạch.

Các cách "lạm dụng" mảng:

- Gắn thuộc tính không phải số, như `arr.test = 5`.
- Tạo "lỗ hổng", như: gán `arr[0]` rồi `arr[1000]` (mà bỏ trống khoảng giữa).
- Gán phần tử theo thứ tự ngược, như `arr[1000]`, `arr[999]` rồi trở xuống.

Hãy coi mảng như cấu trúc chuyên dụng cho *dữ liệu có thứ tự*. Nó có các phương thức riêng cho mục đích đó, và đã được tối ưu kỹ bên trong engine. Nếu bạn cần các key tùy ý, khả năng cao bạn thực sự cần một object thường `{}`.

> **Tóm gọn 1 câu:** Mảng là object được tối ưu riêng cho dữ liệu có thứ tự — dùng sai cách là mất hết tốc độ.

## [Performance](#performance)

Mục này giải thích vì sao một số thao tác mảng nhanh, một số chậm. Biết điều đó giúp bạn chọn đúng phương thức khi dữ liệu lớn.

Methods `push/pop` chạy nhanh, trong khi `shift/unshift` chậm.

![](/article/array/array-speed.svg)

Tại sao làm việc với cuối mảng lại nhanh hơn đầu mảng? Hãy xem chuyện gì xảy ra khi chạy:

```
fruits.shift(); // take 1 element từ beginning
```

Không chỉ cần xóa phần tử có index `0` là xong. Các phần tử còn lại phải được đánh số lại.

Thao tác `shift` phải làm 3 việc:

1. Xóa phần tử có index `0`.
2. Dời toàn bộ phần tử sang trái, đánh số lại từ `1` thành `0`, từ `2` thành `1` v.v.
3. Cập nhật thuộc tính `length`.

![](/article/array/array-shift.svg)

**Mảng càng nhiều phần tử thì phải dời càng lâu, tốn càng nhiều thao tác trong bộ nhớ.**

Hãy tưởng tượng chồng tài liệu: rút tờ giấy ở đáy ra thì mọi tờ phía trên phải dời xuống một nấc. Mảng nghìn phần tử thì phải dời nghìn lần.

`unshift` cũng tương tự: thêm phần tử vào đầu mảng nghĩa là phải đẩy toàn bộ phần tử cũ sang phải một nấc.

Vậy còn `push/pop`? Chúng không phải di chuyển gì cả. Để lấy phần tử cuối, `pop` chỉ cần xóa index đó và giảm `length`.

Các bước của `pop`:

```
fruits.pop(); // take 1 element từ end
```

![](/article/array/array-pop.svg)

**`pop` method không cần di chuyển gì cả, vì các phần tử khác giữ nguyên vị trí của chúng. Đó là lý do nó cực nhanh.**

`push` cũng vậy.

> **Tóm gọn 1 câu:** `push`/`pop` nhanh vì chỉ đụng tới cuối mảng; `shift`/`unshift` chậm vì phải dồn lại toàn bộ phần tử.

## [Loops](#loops)

Mục này liệt kê các cách duyệt qua phần tử của mảng, và chỉ ra cách nào nên dùng.

Một trong những cách cổ điển nhất là vòng lặp `for` chạy qua các index:

```
let arr = ["Táo", "Cam", "Lê"];

for (let i = 0; i < arr.length; i++) {
  alert( arr[i] );
}
```

Nhưng với mảng còn có một dạng loop khác, `for..of`:

```
let fruits = ["Táo", "Cam", "Mơ"];

// iterates qua array elements
for (let fruit of fruits) {
  alert( fruit );
}
```

`for..of` không cho biết phần tử đang ở vị trí số mấy, chỉ đưa ra giá trị thôi. Nhưng đa số trường hợp chỉ cần vậy, và cú pháp thì ngắn hơn.

Về mặt kỹ thuật, vì mảng là object, bạn cũng có thể dùng `for..in`:

```
let arr = ["Táo", "Cam", "Lê"];

for (let key in arr) {
  alert( arr[key] ); // Táo, Cam, Lê
}
```

Nhưng đây là ý tồi. Có hai rắc rối tiềm ẩn:

1. Vòng lặp `for..in` duyệt qua *tất cả thuộc tính*, không chỉ các thuộc tính dạng số.

   Trong trình duyệt có những object kiểu "array-like" (giống mảng): chúng có `length` và các index, nhưng cũng có thêm các thuộc tính và phương thức không phải số. `for..in` sẽ liệt kê cả những thứ thừa đó. Nếu bạn cần làm việc với array-like objects, những thuộc tính "thừa" này có thể gây lỗi.
2. `for..in` được tối ưu cho object nói chung, không phải mảng, nên nó chậm hơn 10-100 lần. Đương nhiên nó vẫn nhanh, và chênh lệch chỉ đáng kể ở các điểm nghẽn. Nhưng bạn vẫn nên biết điều đó.

Nói chung, đừng dùng `for..in` cho mảng.

> **Tóm gọn 1 câu:** Dùng `for..of` để duyệt giá trị, `for` cổ điển khi cần index, và tránh tuyệt đối `for..in` với mảng.

## [Một word về "length"](#a-word-about-length)

Mục này nói về thuộc tính `length` — vài hành vi của nó gây bất ngờ nếu bạn chưa biết.

`length` tự động cập nhật khi bạn thay đổi mảng. Chính xác hơn, nó không phải là số phần tử thực có, mà là chỉ số lớn nhất cộng thêm một.

Ví dụ, chỉ một phần tử với chỉ số lớn cũng tạo ra một `length` lớn:

```
let fruits = [];
fruits[123] = "Táo";

alert( fruits.length ); // 124
```

Hãy tưởng tượng tòa nhà 124 tầng nhưng chỉ tầng trên cùng có người ở. `length` đếm số tầng, không đếm số người.

Chúng ta thường không dùng mảng kiểu này.

Một điều thú vị khác: `length` là thuộc tính có thể gán giá trị (writable).

Nếu bạn tăng nó lên, chẳng có gì thú vị xảy ra. Nhưng nếu bạn giảm nó xuống, mảng bị cắt cụt. Và việc cắt này không thể hoàn tác, xem ví dụ:

```
let arr = [1, 2, 3, 4, 5];

arr.length = 2; // truncate to 2 elements
alert( arr ); // [1, 2]

arr.length = 5; // return length back
alert( arr[3] ); // undefined: values không return
```

Vì vậy, cách đơn giản nhất để xóa sạch mảng là: `arr.length = 0;`.

> **Tóm gọn 1 câu:** `length` là chỉ số lớn nhất cộng một, và giảm `length` sẽ cắt cụt mảng một cách không thể hoàn tác.

## [new Array()](#new-array)

Mục này trình bày một cú pháp tạo mảng ít người dùng, kèm một cái bẫy cần tránh.

Còn một cách khác để tạo mảng:

```
let arr = new Array("Táo", "Cam", "v.v.");
```

Nó hiếm khi được dùng, vì ngoặc vuông `[]` ngắn gọn hơn. Và nó còn có một tính năng "gài bẫy".

Nếu `new Array` được gọi với đúng một tham số là số, nó sẽ tạo một mảng *không có phần tử nào, nhưng với `length` bằng con số đó*.

Hãy xem chuyện "bắn vào chân mình" xảy ra thế nào:

```
let arr = new Array(2); // sẽ create một array của [2] ?

alert( arr[0] ); // undefined! không có elements.

alert( arr.length ); // length 2
```

Để tránh những bất ngờ kiểu này, hãy dùng ngoặc vuông, trừ khi bạn thực sự biết mình đang làm gì.

> **Tóm gọn 1 câu:** Tránh `new Array(n)` — với một tham số số, nó tạo mảng rỗng dài `n` chứ không phải mảng `[n]`.

## [Multidimensional arrays](#multidimensional-arrays)

Mục này cho thấy mảng có thể lồng nhau, dùng để biểu diễn dữ liệu nhiều chiều như bảng số.

Phần tử của mảng hoàn toàn có thể là một mảng khác. Ta dùng cách này cho mảng nhiều chiều, ví dụ để lưu ma trận:

```
let matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

alert( matrix[0][1] ); // 2, second value của first inner array
```

Hãy hình dung ma trận như bảng cờ vua: `matrix[0][1]` nghĩa là "hàng 0, cột 1".

> **Tóm gọn 1 câu:** Mảng lồng trong mảng tạo ra dữ liệu nhiều chiều, truy cập bằng nhiều cặp ngoặc vuông nối tiếp.

## [toString](#tostring)

Mục này giải thích mảng chuyển sang chuỗi như thế nào — hành vi có vẻ lạ nếu bạn không biết quy tắc.

Mảng có phiên bản `toString` riêng, trả về danh sách các phần tử ngăn cách bằng dấu phẩy.

Ví dụ:

```
let arr = [1, 2, 3];

alert( arr ); // 1,2,3
alert( String(arr) === '1,2,3' ); // true
```

Thử thêm cái này:

```
alert( [] + 1 ); // "1"
alert( [1] + 1 ); // "11"
alert( [1,2] + 1 ); // "1,21"
```

Mảng không có `Symbol.toPrimitive`, cũng không có `valueOf` dùng được; chúng chỉ cài đặt chuyển đổi `toString`. Vì vậy `[]` thành chuỗi rỗng, `[1]` thành `"1"`, còn `[1,2]` thành `"1,2"`.

Khi toán tử cộng `"+"` gặp chuỗi, nó chuyển cả hai vế sang chuỗi, nên các bước tiếp theo trông như thế này:

```
alert( "" + 1 ); // "1"
alert( "1" + 1 ); // "11"
alert( "1,2" + 1 ); // "1,21"
```

> **Tóm gọn 1 câu:** Mảng chuyển sang chuỗi bằng cách nối các phần tử bằng dấu phẩy, vì vậy `[] + 1` ra `"1"` chứ không phải số học.

## [Don't compare arrays với `==`](#don-t-compare-arrays-with)

Mục này cảnh báo một lỗi rất phổ biến: so sánh mảng bằng `==`. Đọc xong bạn sẽ biết vì sao không nên và phải làm thay thế bằng gì.

Khác với một số ngôn ngữ khác, mảng trong JavaScript không nên so sánh bằng toán tử `==`.

Toán tử này không có cách xử lý riêng cho mảng. Nó coi mảng như bất kỳ object nào khác.

Hãy nhớ lại các quy tắc:

- Hai object chỉ bằng nhau theo `==` khi chúng trỏ tới cùng một object.
- Nếu một vế của `==` là object và vế kia là giá trị nguyên thủy, object sẽ được chuyển sang nguyên thủy, như đã giải thích ở chương [Object to primitive conversion](/object-toprimitive).
- …Trừ `null` và `undefined` — chúng bằng nhau theo `==` và không bằng bất kỳ giá trị nào khác.

So sánh chặt `===` còn đơn giản hơn nữa, vì nó không chuyển kiểu.

Vì vậy, nếu so sánh hai mảng bằng `==`, kết quả luôn là khác nhau — trừ khi bạn so hai biến cùng trỏ tới đúng một mảng.

Ví dụ:

```
alert( [] == [] ); // false
alert( [0] == [0] ); // false
```

Giống như hai ngôi nhà xây y hệt nhau vẫn là hai nhà khác nhau. Hai mảng này là hai object khác nhau, nên không bằng nhau. Toán tử `==` không hề so từng phần tử một.

So sánh mảng với giá trị nguyên thủy còn cho kết quả tưởng như kỳ quái hơn:

```
alert( 0 == [] ); // true

alert('0' == [] ); // false
```

Trong cả hai trường hợp, ta đang so một giá trị nguyên thủy với một object mảng. Mảng `[]` được chuyển sang nguyên thủy để so sánh, và thành chuỗi rỗng `''`.

Sau đó quá trình so sánh tiếp diễn với các giá trị nguyên thủy, như đã mô tả trong chương [Type Conversions](/type-conversions):

```
// sau khi [] được converted đến ''
alert( 0 == '' ); // true, vì '' được converted đến number 0

alert('0' == '' ); // false, không có type conversion, different strings
```

Vậy làm thế nào để so sánh hai mảng?

Đơn giản: đừng dùng `==`. Hãy so từng phần tử một trong vòng lặp, hoặc dùng các phương thức duyệt được giới thiệu ở chương sau.

> **Tóm gọn 1 câu:** `==` chỉ so "địa chỉ" của mảng chứ không so nội dung, vì vậy hãy tự so từng phần tử khi cần.

## [Tổng kết](#summary)

Mục này gom lại mọi điều quan trọng trong chương, để bạn tra nhanh mà không đọc lại toàn bộ.

Mảng là một kiểu object đặc biệt, dành riêng để lưu và quản lý dữ liệu có thứ tự.

Declaration:

```
// square brackets (usual)
let arr = [item1, item2...];

// new Array (exceptionally rare)
let arr = new Array(item1, item2...);
```

Gọi `new Array(number)` tạo ra một mảng với độ dài cho trước, nhưng không có phần tử nào.

- Thuộc tính `length` là độ dài mảng hoặc, chính xác hơn, chỉ số số lớn nhất cộng một. Nó được tự động điều chỉnh bởi các phương thức mảng.
- Nếu chúng ta giảm `length` bằng tay, mảng bị cắt cụt.

Lấy phần tử:

- lấy phần tử theo index, như `arr[0]`
- hoặc dùng phương thức `at(i)`, cho phép chỉ số âm. Với `i` âm, nó đếm lùi từ cuối mảng. Nếu `i >= 0`, nó hoạt động giống `arr[i]`.

Chúng ta có thể dùng mảng như một deque với các thao tác sau:

- `push(...items)` thêm `items` vào cuối.
- `pop()` xóa phần tử cuối và trả về nó.
- `shift()` xóa phần tử đầu và trả về nó.
- `unshift(...items)` thêm `items` vào đầu.

Để duyệt qua các phần tử của mảng:

- `for (let i=0; i<arr.length; i++)` – chạy nhanh nhất, tương thích cả trình duyệt cũ.
- `for (let item of arr)` – cú pháp hiện đại, chỉ lấy từng phần tử,
- `for (let i in arr)` – đừng bao giờ dùng.

Để so sánh mảng, đừng dùng `==` (cũng như `>`, `<` và các toán tử khác), vì chúng không có cách xử lý riêng cho mảng. Chúng coi mảng như mọi object khác — không phải điều ta thường muốn.

Thay vào đó, bạn có thể dùng vòng lặp `for..of` để so sánh mảng theo từng phần tử.

Chúng ta sẽ tiếp tục với mảng và học thêm nhiều phương thức để thêm, xóa, trích xuất phần tử và sắp xếp mảng ở chương sau [Array methods](/array-methods).

> **Tóm gọn 1 câu:** Mảng là object chuyên lưu dữ liệu có thứ tự: tạo bằng `[]`, lấy phần tử bằng `arr[i]` hoặc `at(i)`, sửa bằng push/pop/shift/unshift, duyệt bằng `for..of`.

---

---

## Các bài tập

## [Các bài tập](#tasks)

### [Is array copied?](#is-array-copied)

mức độ quan trọng: 3

Câu hỏi: kết quả đoạn code dưới đây là gì?

```
let fruits = ["Táo", "Quýt", "Chanh"];

// push một new value vào "copy"
let shoppingCart = fruits;
shoppingCart.push("Chuối");

// what's in fruits?
alert( fruits.length ); // ?
```

lời giải

Result là `4`:

```
let fruits = ["Táo", "Quýt", "Chanh"];

let shoppingCart = fruits;

shoppingCart.push("Chuối");

alert( fruits.length ); // 4
```

Vì mảng là object nên phép gán chỉ sao chép tham chiếu. Hai biến `shoppingCart` và `fruits` trỏ tới cùng một mảng — như hai chìa khóa mở cùng một căn nhà.

> **Tóm gọn 1 câu:** Gán mảng cho biến mới không tạo bản sao — cả hai biến vẫn cùng trỏ tới một mảng duy nhất.

### [Array operations.](#array-operations)

mức độ quan trọng: 5

Câu hỏi: hãy thử thực hiện 5 thao tác với mảng.

1. Tạo mảng `styles` với hai phần tử "Jazz" và "Blues".
2. Thêm "Rock-n-Roll" vào cuối.
3. Thay giá trị ở giữa bằng "Classics". Code tìm giá trị giữa phải hoạt động với mọi mảng có độ dài lẻ.
4. Bỏ phần tử đầu tiên của mảng và hiển thị nó.
5. Chèn `Rap` và `Reggae` vào đầu mảng.

Array trong quá trình:

```
Jazz, Blues
Jazz, Blues, Rock-n-Roll
Jazz, Classics, Rock-n-Roll
Classics, Rock-n-Roll
Rap, Reggae, Classics, Rock-n-Roll
```

lời giải

```
let styles = ["Jazz", "Blues"];
styles.push("Rock-n-Roll");
styles[Math.floor((styles.length - 1) / 2)] = "Classics";
alert( styles.shift() );
styles.unshift("Rap", "Reggae");
```

> **Tóm gọn 1 câu:** Bài này luyện đủ bốn thao tác cơ bản: push để thêm cuối, tính chỉ số giữa để thay, shift để lấy đầu, unshift để chèn đầu.

### [Calling trong một array context](#calling-in-an-array-context)

mức độ quan trọng: 5

Câu hỏi: kết quả là gì? Và tại sao?

```
let arr = ["a", "b"];

arr.push(function() {
  alert( this );
});

arr[2](); // ?
```

lời giải

Câu gọi `arr[2]()` nhìn cấu trúc thì chính là `obj[method]()`. Ở vai `obj` là `arr`, còn ở vai `method` là `2`.

Vì vậy đây là một lời gọi hàm `arr[2]` như một phương thức của object. Dĩ nhiên, hàm này nhận `this` trỏ tới object `arr` và in ra mảng:

```
let arr = ["a", "b"];

arr.push(function() {
  alert( this );
})

arr[2](); // a,b,function(){...}
```

Mảng có 3 giá trị: ban đầu nó có hai, cộng thêm một hàm.

> **Tóm gọn 1 câu:** Gọi `arr[2]()` là gọi hàm như phương thức của mảng, nên `this` bên trong hàm chính là mảng đó.

### [Sum input numbers](#sum-input-numbers)

mức độ quan trọng: 4

Đề bài: viết hàm `sumInput()` mà:

- Hỏi người dùng nhập số bằng `prompt` và lưu các giá trị vào mảng.
- Dừng hỏi khi user nhập giá trị không phải số, chuỗi rỗng, hoặc bấm "Cancel".
- Tính và trả về tổng của các phần tử trong mảng.

P.S. Số `0` vẫn là số hợp lệ, đừng dừng nhập khi gặp số không.

[Chạy demo](#)

lời giải

Lưu ý một chi tiết tinh tế nhưng quan trọng trong lời giải. Chúng ta không đổi `value` thành số ngay sau `prompt`. Vì nếu đổi ngay bằng `value = +value`, ta sẽ không phân biệt được chuỗi rỗng (dấu hiệu dừng) với số không (số hợp lệ). Việc chuyển đổi được thực hiện sau.

```
function sumInput() {

  let numbers = [];

  while (true) {

    let value = prompt("Một số please?", 0);

    // should we cancel?
    if (value === "" || value === null || !isFinite(value)) break;

    numbers.push(+value);
  }

  let sum = 0;
  for (let number of numbers) {
    sum += number;
  }
  return sum;
}

alert( sumInput() );
```

> **Tóm gọn 1 câu:** Đừng chuyển chuỗi sang số ngay sau `prompt` — nếu không bạn sẽ không phân biệt được chuỗi rỗng (dừng) với số 0 (hợp lệ).

### [Một maximal subarray](#a-maximal-subarray)

mức độ quan trọng: 2

Đề bài: input là một mảng các số, ví dụ `arr = [1, -2, 3, 4, -9, 6]`.

Yêu cầu: tìm đoạn con liền kề (contiguous subarray) của `arr` có tổng các phần tử lớn nhất.

Viết hàm `getMaxSubSum(arr)` trả về tổng đó.

Giống như đi chợ: bạn mua liên tiếp vài món trong danh sách, không được nhảy cóc. Đoạn nào cho "tổng tiền" lớn nhất thì chọn đoạn đó.

Ví dụ:

```
getMaxSubSum([-1, 2, 3, -9]) == 5 (sum của highlighted items)
getMaxSubSum([2, -1, 2, 3, -9]) == 6
getMaxSubSum([-1, 2, 3, -9, 11]) == 11
getMaxSubSum([-2, -1, 1, 2]) == 3
getMaxSubSum([100, -9, 2, -3, 5]) == 100
getMaxSubSum([1, 2, 3]) == 6 (take all)
```

Nếu tất cả các phần tử đều âm, nghĩa là ta không chọn đoạn nào (đoạn con rỗng), nên tổng bằng không:

```
getMaxSubSum([-1, -2, -3]) = 0
```

Hãy thử nghĩ ra một giải pháp nhanh: [O(n2)](https://en.wikipedia.org/wiki/Big_O_notation) hoặc thậm chí O(n) nếu bạn có thể.

[Mở một sandbox với tests.](https://plnkr.co/edit/39Z6ipw79WjiEIVP?p=preview)

lời giải

Cách 1: giải chậm.

#### Slow solution

Ý tưởng: tính hết mọi tổng có thể có.

Cách đơn giản nhất là lấy từng phần tử làm mốc đầu, rồi tính tổng của mọi đoạn con bắt đầu từ đó.

Ví dụ cho `[-1, 2, 3, -9, 11]`:

```
// Bắt đầu từ -1:
-1
-1 + 2
-1 + 2 + 3
-1 + 2 + 3 + (-9)
-1 + 2 + 3 + (-9) + 11

// Bắt đầu từ 2:
2
2 + 3
2 + 3 + (-9)
2 + 3 + (-9) + 11

// Bắt đầu từ 3:
3
3 + (-9)
3 + (-9) + 11

// Bắt đầu từ -9
-9
-9 + 11

// Bắt đầu từ 11
11
```

Code thực tế là một vòng lặp lồng nhau: vòng ngoài chạy qua từng phần tử, vòng trong đếm các tổng bắt đầu từ phần tử hiện tại.

```
function getMaxSubSum(arr) {
  let maxSum = 0; // nếu chúng ta take no elements, zero sẽ được returned

  for (let i = 0; i < arr.length; i++) {
    let sumFixedStart = 0;
    for (let j = i; j < arr.length; j++) {
      sumFixedStart += arr[j];
      maxSum = Math.max(maxSum, sumFixedStart);
    }
  }

  return maxSum;
}

alert( getMaxSubSum([-1, 2, 3, -9]) ); // 5
alert( getMaxSubSum([-1, 2, 3, -9, 11]) ); // 11
alert( getMaxSubSum([-2, -1, 1, 2]) ); // 3
alert( getMaxSubSum([1, 2, 3]) ); // 6
alert( getMaxSubSum([100, -9, 2, -3, 5]) ); // 100
```

Lời giải này có độ phức tạp [O(n2)](https://en.wikipedia.org/wiki/Big_O_notation). Nói cách khác, mảng gấp đôi kích thước thì thuật toán chậm gấp bốn.

Với mảng lớn (1000, 10000 phần tử hoặc hơn), các thuật toán kiểu này có thể gây chậm nghiêm trọng.

Cách 2: giải nhanh.

#### Fast solution

Cách này đi một lượt qua mảng, giữ tổng riêng (partial sum) của các phần tử trong biến `s`. Bất kể lúc nào `s` thành số âm, cứ gán `s=0`. Giá trị lớn nhất trong số các `s` đó chính là đáp án.

Hãy hình dung ví tiền của bạn: cộng tiền từng ngày vào túi. Cả ngày chỉ mất tiền thì bỏ quách số âm đi, bắt đầu lại từ 0. Mức giàu nhất từng đạt được là kết quả.

Nếu mô tả còn mơ hồ, xem code nhé, nó ngắn thôi:

```
function getMaxSubSum(arr) {
  let maxSum = 0;
  let partialSum = 0;

  for (let item of arr) { // cho mỗi item của arr
    partialSum += item; // add nó vào partialSum
    maxSum = Math.max(maxSum, partialSum); // remember maximum
    if (partialSum < 0) partialSum = 0; // zero nếu negative
  }

  return maxSum;
}

alert( getMaxSubSum([-1, 2, 3, -9]) ); // 5
alert( getMaxSubSum([-1, 2, 3, -9, 11]) ); // 11
alert( getMaxSubSum([-2, -1, 1, 2]) ); // 3
alert( getMaxSubSum([100, -9, 2, -3, 5]) ); // 100
alert( getMaxSubSum([1, 2, 3]) ); // 6
alert( getMaxSubSum([-1, -2, -3]) ); // 0
```

Thuật toán chỉ cần đúng một lượt duyệt mảng, nên độ phức tạp là O(n).

Bạn có thể đọc chi tiết hơn về thuật toán ở đây: [Maximum subarray problem](http://en.wikipedia.org/wiki/Maximum_subarray_problem). Nếu vẫn thấy chưa rõ vì sao nó chạy đúng, hãy tự vẽ lại thuật toán trên các ví dụ ở trên — nhìn code chạy còn hơn ngàn lời nói.

[Mở solution với tests trong một sandbox.](https://plnkr.co/edit/aAxNECP2CQce5mkf?p=preview)

> **Tóm gọn 1 câu:** Giải chậm so mọi đoạn con mất O(n²), còn giải nhanh chỉ duyệt một lượt, reset tổng khi âm, đạt O(n).
