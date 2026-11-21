# Các phương thức mảng (Array methods)

> Nguồn: [https://javascript.info/array-methods](https://javascript.info/array-methods)

<!-- fetched: 2026-09-14 -->

Mảng có rất nhiều phương thức. Để đỡ choáng, chương này chia chúng thành từng nhóm nhỏ, đi từ nhóm đơn giản đến nhóm phức tạp.

## [Add/remove items](#add-remove-items)

Mục này nói về các cách thêm và bớt phần tử trong mảng. Chúng ta đã biết 4 phương thức làm việc với đầu và cuối mảng:

- `arr.push(...items)` – thêm items vào cuối mảng,
- `arr.pop()` – lấy ra một phần tử từ cuối,
- `arr.shift()` – lấy ra một phần tử từ đầu,
- `arr.unshift(...items)` – thêm items vào đầu.

Dưới đây là một vài phương thức khác.

### [splice](#splice)

Muốn xóa một phần tử khỏi mảng thì làm thế nào?

Mảng vốn là object, nên ta có thể thử dùng `delete`. Hãy xem chuyện gì xảy ra:

```
let arr = ["Tôi", "study", "JavaScript"];

delete arr[1]; // remove "study"

alert( arr[1] ); // undefined

// giờ arr = ["Tôi",  , "JavaScript"]
alert( arr.length ); // 3
```

Phần tử đã bị xóa, nhưng mảng vẫn còn 3 phần tử — bạn thấy `arr.length == 3` đấy chứ?

Chuyện đó cũng dễ hiểu. `delete obj.key` chỉ xóa giá trị theo key, hết. Dùng cho object thì ổn. Nhưng với mảng, ta thường muốn các phần tử phía sau dồn lên lấp chỗ trống, để có một mảng ngắn gọn hơn.

Vì vậy, ta cần dùng các phương thức chuyên biệt.

[arr.splice](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice) giống như con dao đa năng của mảng: chèn, xóa, thay thế phần tử đều làm được.

Cú pháp:

```
arr.splice(start[, deleteCount, elem1, ..., elemN])
```

Nó sửa `arr` bắt đầu từ vị trí `start`: xóa `deleteCount` phần tử, rồi chèn `elem1, ..., elemN` vào chỗ đó. Hàm trả về mảng gồm các phần tử đã bị xóa.

Cách dễ hiểu nhất là nhìn qua từng ví dụ.

Trước tiên là xóa phần tử:

```
let arr = ["Tôi", "study", "JavaScript"];

arr.splice(1, 1); // từ index 1 remove 1 element

alert( arr ); // ["Tôi", "JavaScript"]
```

Đơn giản vậy thôi: từ index `1`, nó xóa đi `1` phần tử.

Ví dụ tiếp theo, ta xóa 3 phần tử và thay bằng 2 phần tử mới:

```
let arr = ["Tôi", "study", "JavaScript", "right", "now"];

// remove 3 first elements và replace chúng với another
arr.splice(0, 3, "Let's", "dance");

alert( arr ) // giờ ["Let's", "dance", "right", "now"]
```

Ở đây bạn thấy `splice` trả về mảng các phần tử đã bị xóa:

```
let arr = ["Tôi", "study", "JavaScript", "right", "now"];

// remove 2 first elements
let removed = arr.splice(0, 2);

alert( removed ); // "Tôi", "study" <-- array của removed elements
```

`splice` cũng chèn được phần tử mà không xóa gì. Muốn vậy, đặt `deleteCount` bằng `0`:

```
let arr = ["Tôi", "study", "JavaScript"];

// từ index 2
// delete 0
// sau đó insert "complex" và "language"
arr.splice(2, 0, "complex", "language");

alert( arr ); // "Tôi", "study", "complex", "language", "JavaScript"
```

Cho phép dùng index âm

Ở đây cũng như ở nhiều phương thức mảng khác, bạn được phép dùng index âm. Index âm đếm từ cuối mảng, ví dụ `-1` là phần tử cuối cùng:

```
let arr = [1, 2, 5];

// từ index -1 (một step từ end)
// delete 0 elements,
// sau đó insert 3 và 4
arr.splice(-1, 0, 3, 4);

alert( arr ); // 1,2,3,4,5
```

> **Tóm gọn 1 câu:** `splice` là "dao đa năng" của mảng — xóa, chèn, thay thế phần tử ngay tại chỗ, và trả về mảng gồm các phần tử đã bị xóa.

### [slice](#slice)

[arr.slice](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice) đơn giản hơn `arr.splice` trông giống nó rất nhiều. Nó chỉ "photocopy" một đoạn mảng ra mảng mới, không đụng vào mảng gốc.

Cú pháp:

```
arr.slice([start], [end])
```

Nó trả về mảng mới chứa các phần tử từ index `start` đến trước `end` (không bao gồm `end`). `start` và `end` đều dùng được số âm, khi đó đếm từ cuối mảng.

Nó giống `str.slice` của chuỗi, nhưng cắt ra mảng con thay vì chuỗi con.

Ví dụ:

```
let arr = ["t", "e", "s", "t"];

alert( arr.slice(1, 3) ); // e,s (copy từ 1 đến 3)

alert( arr.slice(-2) ); // s,t (copy từ -2 till end)
```

Gọi `arr.slice()` không cần đối số nào thì bạn nhận về một bản copy của `arr`. Mẹo này hữu ích khi bạn muốn biến đổi dữ liệu mà không làm ảnh hưởng mảng gốc.

> **Tóm gọn 1 câu:** `slice` photocopy một đoạn mảng (hoặc cả mảng) ra mảng mới, giữ nguyên mảng gốc.

### [concat](#concat)

[arr.concat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/concat) ghép mảng hiện tại với các mảng hoặc giá trị khác, rồi trả về một mảng mới.

Cú pháp:

```
arr.concat(arg1, arg2...)
```

Nó nhận bao nhiêu đối số cũng được: mảng hoặc giá trị rời đều dùng được.

Kết quả là mảng mới gồm: các phần tử của `arr`, rồi đến `arg1`, `arg2`…

Nếu `argN` là một mảng, mọi phần tử của nó được sao chép vào. Còn nếu là giá trị thường, bản thân giá trị đó được thêm vào.

Ví dụ:

```
let arr = [1, 2];

// create một array từ: arr và [3,4]
alert( arr.concat([3, 4]) ); // 1,2,3,4

// create một array từ: arr và [3,4] và [5,6]
alert( arr.concat([3, 4], [5, 6]) ); // 1,2,3,4,5,6

// create một array từ: arr và [3,4], sau đó add values 5 và 6
alert( arr.concat([3, 4], 5, 6) ); // 1,2,3,4,5,6
```

Mặc định, `concat` chỉ "xé" các mảng ra để lấy phần tử. Object khác, dù trông giống mảng, vẫn được thêm vào như một khối nguyên:

```
let arr = [1, 2];

let arrayLike = {
  0: "something",
  length: 1
};

alert( arr.concat(arrayLike) ); // 1,2,[object Object]
```

…Nhưng nếu object có thuộc tính đặc biệt `Symbol.isConcatSpreadable`, `concat` sẽ coi nó như mảng thật và thêm từng phần tử vào:

```
let arr = [1, 2];

let arrayLike = {
  0: "something",
  1: "else",
  [Symbol.isConcatSpreadable]: true,
  length: 2
};

alert( arr.concat(arrayLike) ); // 1,2,something,else
```

> **Tóm gọn 1 câu:** `concat` ghép mảng với các mảng/giá trị khác thành một mảng mới, không sửa mảng cũ.

## [Iterate: forEach](#iterate-foreach)

Mục này nói về cách duyệt qua từng phần tử của mảng. [arr.forEach](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach) chạy một hàm trên mọi phần tử.

Cú pháp:

```
arr.forEach(function(item, index, array) {
  // ... do something với一个 item
});
```

Ví dụ, in ra từng phần tử của mảng:

```
// cho mỗi element call alert
["Bilbo", "Gandalf", "Nazgul"].forEach(alert);
```

Còn ví dụ này cho biết thêm vị trí của từng phần tử trong mảng:

```
["Bilbo", "Gandalf", "Nazgul"].forEach((item, index, array) => {
  alert(`${item} is at index ${index} trong ${array}`);
});
```

Hàm bạn truyền vào trả về gì thì `forEach` cũng bỏ qua, không dùng đến.

> **Tóm gọn 1 câu:** `forEach` chạy một hàm trên từng phần tử của mảng, chỉ để "làm việc gì đó", không trả về kết quả.

## [Searching trong array](#searching-in-array)

Mục này giới thiệu các phương thức tìm kiếm trong mảng — thứ bạn sẽ dùng rất thường xuyên khi cần biết một giá trị có nằm trong dữ liệu hay không.

### [indexOf/lastIndexOf và includes](#indexof-lastindexof-and-includes)

[arr.indexOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/indexOf) và [arr.includes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes) dùng giống các hàm cùng tên của chuỗi, nhưng tìm giữa các phần tử thay vì ký tự:

- `arr.indexOf(item, from)` – tìm `item` bắt đầu từ index `from`, trả về index tìm thấy, không có thì trả về `-1`.
- `arr.includes(item, from)` – tìm `item` bắt đầu từ index `from`, trả về `true` nếu có.

Thực tế ta thường chỉ truyền một đối số duy nhất là `item` cần tìm. Mặc định là tìm từ đầu mảng.

Ví dụ:

```
let arr = [1, 0, false];

alert( arr.indexOf(0) ); // 1
alert( arr.indexOf(false) ); // 2
alert( arr.indexOf(null) ); // -1

alert( arr.includes(1) ); // true
```

Lưu ý: `indexOf` so sánh bằng `===` (so sánh nghiêm ngặt). Nên tìm `false` thì nó chỉ nhận đúng `false`, không nhận số `0`.

Chỉ cần biết phần tử có tồn tại, không cần index? Hãy dùng `arr.includes`.

[arr.lastIndexOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/lastIndexOf) giống hệt `indexOf`, nhưng tìm từ phải sang trái.

```
let fruits = ['Táo', 'Cam', 'Táo']

alert( fruits.indexOf('Táo') ); // 0 (first Táo)
alert( fruits.lastIndexOf('Táo') ); // 2 (last Táo)
```

Điểm cộng của `includes`: xử lý đúng `NaN`

Một chi tiết nhỏ nhưng đáng nhớ: `includes` tìm được `NaN`, còn `indexOf` thì không:

```
const arr = [NaN];
alert( arr.indexOf(NaN) ); // -1 (wrong, should be 0)
alert( arr.includes(NaN) );// true (correct)
```

Vì `includes` ra đời muộn hơn nên nó dùng thuật toán so sánh hiện đại hơn bên trong.

> **Tóm gọn 1 câu:** Muốn tìm vị trí dùng `indexOf`/`lastIndexOf`, chỉ muốn biết có hay không thì dùng `includes` — và `includes` mới xử lý đúng `NaN`.

### [find và findIndex/findLastIndex](#find-and-findindex-findlastindex)

Giả sử bạn có một mảng các object. Làm sao tìm một object thỏa điều kiện cụ thể? [arr.find(fn)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find) sinh ra cho việc đó.

Cú pháp:

```
let result = arr.find(function(item, index, array) {
  // nếu true được returned, item được returned và iteration được stopped
  // cho falsy scenario trả về undefined
});
```

Hàm được gọi lần lượt với từng phần tử của mảng:
- `item` là phần tử hiện tại.
- `index` là vị trí của nó.
- `array` là mảng gốc.

Hàm trả về `true` thì tìm kiếm dừng lại và phần tử đó được trả về. Không tìm thấy gì thì kết quả là `undefined`.

Ví dụ: tìm user có `id == 1` trong danh sách:

```
let users = [
  {id: 1, name: "John"},
  {id: 2, name: "Pete"},
  {id: 3, name: "Mary"}
];

let user = users.find(item => item.id == 1);

alert(user.name); // John
```

Trong dự án thật, mảng các object xuất hiện khắp nơi, nên `find` rất hay được dùng.

Trong ví dụ, ta chỉ truyền cho `find` một hàm với một đối số `item`. Đây là cách dùng phổ biến; hai đối số còn lại ít khi cần.

[arr.findIndex](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/findIndex) có cú pháp giống hệt, nhưng trả về index thay vì phần tử. Không tìm thấy thì trả về `-1`.

[arr.findLastIndex](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/findLastIndex) cũng vậy, nhưng tìm từ phải sang trái, giống `lastIndexOf`.

Đây là một ví dụ:

```
let users = [
  {id: 1, name: "John"},
  {id: 2, name: "Pete"},
  {id: 3, name: "Mary"},
  {id: 4, name: "John"}
];

// Find index của first John
alert(users.findIndex(user => user.name == 'John')); // 0

// Find index của last John
alert(users.findLastIndex(user => user.name == 'John')); // 3
```

> **Tóm gọn 1 câu:** `find` trả về phần tử đầu tiên thỏa điều kiện, `findIndex`/`findLastIndex` trả về vị trí của nó.

### [filter](#filter)

`find` chỉ trả về một phần tử đầu tiên làm hàm trả về `true`.

Nếu có thể có nhiều phần tử thỏa điều kiện, hãy dùng [arr.filter(fn)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter).

Cú pháp giống `find`, nhưng `filter` trả về mảng gồm tất cả phần tử khớp:

```
let results = arr.filter(function(item, index, array) {
  // nếu true item được push vào results và iteration continues
  // trả về empty array nếu không found gì
});
```

Ví dụ:

```
let users = [
  {id: 1, name: "John"},
  {id: 2, name: "Pete"},
  {id: 3, name: "Mary"}
];

// returns array của first two users
let someUsers = users.filter(item => item.id < 3);

alert(someUsers.length); // 2
```

> **Tóm gọn 1 câu:** `filter` lọc ra tất cả phần tử thỏa điều kiện và trả về một mảng mới.

## [Transform một array](#transform-an-array)

Mục này nói về các phương thức biến đổi và sắp xếp lại mảng — nhóm công cụ bạn sẽ dùng nhiều nhất khi xử lý dữ liệu.

### [map](#map)

[arr.map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map) là một trong những phương thức hữu ích và được dùng nhiều nhất. Nó gọi hàm trên từng phần tử và trả về mảng gồm các kết quả.

Cú pháp:

```
let result = arr.map(function(item, index, array) {
  // trả về new value thay vì item
});
```

Ví dụ, đổi mỗi phần tử thành độ dài của nó:

```
let lengths = ["Bilbo", "Gandalf", "Nazgul"].map(item => item.length);
alert(lengths); // 5,7,6
```

> **Tóm gọn 1 câu:** `map` biến mỗi phần tử thành giá trị mới theo công thức bạn đưa ra, rồi gom thành một mảng mới.

### [sort(fn)](#sort-fn)

[arr.sort()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort) sắp xếp mảng ngay tại chỗ, thay đổi thứ tự phần tử.

Nó cũng trả về mảng đã sắp xếp, nhưng người ta thường bỏ qua giá trị này, vì `arr` đã bị sửa trực tiếp.

Ví dụ:

```
let arr = [ 1, 2, 15 ];

// method reorders content của arr
arr.sort();

alert( arr );  // 1, 15, 2
```

Bạn có thấy kết quả lạ không?

Thứ tự thành `1, 15, 2`. Sai rồi. Tại sao?

**Mặc định, items được sắp như chuỗi.**

Nghĩa là mọi phần tử bị đổi thành chuỗi trước khi so sánh. Với chuỗi, thứ tự là theo "từ điển", nên `"2" > "15"`.

Muốn sắp theo kiểu của riêng mình, ta truyền vào `arr.sort()` một hàm so sánh.

Hàm này nhận hai giá trị bất kỳ và trả về:

```
function compare(a, b) {
  if (a > b) return 1; // nếu first value greater hơn second
  if (a == b) return 0; // nếu values bằng nhau
  if (a < b) return -1; // nếu first value less hơn second
}
```

Ví dụ, sắp xếp theo số:

```
function compareNumeric(a, b) {
  if (a > b) return 1;
  if (a == b) return 0;
  if (a < b) return -1;
}

let arr = [ 1, 2, 15 ];

arr.sort(compareNumeric);

alert(arr);  // 1, 2, 15
```

Giờ thì kết quả đúng như mong đợi.

Dừng lại một chút để suy nghĩ. `arr` có thể chứa numbers, strings hay objects gì cũng được. Ta có một đống *một vài phần tử*. Muốn sắp nó, ta cần một *hàm so sánh* biết cách so giữa các phần tử. Mặc định là thứ tự chuỗi.

`arr.sort(fn)` là một thuật toán sắp xếp viết sẵn. Ta không cần quan tâm nó chạy bên trong thế nào (thường là [quicksort](https://en.wikipedia.org/wiki/Quicksort) hoặc [Timsort](https://en.wikipedia.org/wiki/Timsort) đã tối ưu). Nó đi qua mảng, so các phần tử bằng hàm bạn đưa, rồi sắp lại. Việc của ta chỉ là cung cấp `fn`.

Nhân tiện, nếu bạn muốn biết những phần tử nào đang được so với nhau — cứ alert chúng ra:

```
[1, -2, 15, 2, 0, 8].sort(function(a, b) {
  alert( a + " <> " + b );
  return a - b;
});
```

Trong quá trình chạy, một phần tử có thể bị so với nhiều phần tử khác, nhưng thuật toán cố gắng so ít lần nhất có thể.

Hàm so sánh chỉ cần trả về số dương

Thực ra, hàm so sánh chỉ cần trả về số dương để nói "lớn hơn" và số âm để nói "nhỏ hơn".

Nhờ vậy, ta có thể viết hàm ngắn gọn hơn:

```
let arr = [ 1, 2, 15 ];

arr.sort(function(a, b) { return a - b; });

alert(arr);  // 1, 2, 15
```

Arrow functions viết gọn hơn

Nhớ lại [arrow functions](/arrow-functions-basics)? Ta dùng chúng để sắp xếp gọn gàng hơn:

```
arr.sort( (a, b) => a - b );
```

Cách viết trên chạy y hệt bản dài hơn ở trên.

Dùng `localeCompare` cho chuỗi

Nhớ lại cách so sánh [chuỗi](/string#correct-comparisons)? Mặc định nó so chữ theo mã ký tự.

Với nhiều bảng chữ cái, nên dùng `str.localeCompare` để sắp đúng, ví dụ chữ `Ö`.

Ví dụ, sắp vài tên nước theo tiếng Đức:

```
let countries = ['Österreich', 'Andorra', 'Vietnam'];

alert( countries.sort( (a, b) => a > b ? 1 : -1) ); // Andorra, Vietnam, Österreich (wrong)

alert( countries.sort( (a, b) => a.localeCompare(b) ) ); // Andorra,Österreich,Vietnam (correct!)
```

> **Tóm gọn 1 câu:** `sort` sắp mảng ngay tại chỗ, mặc định so như chuỗi; muốn sắp đúng số hay tiếng Việt thì truyền vào một hàm so sánh riêng.

### [reverse](#reverse)

[arr.reverse](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reverse) đảo ngược thứ tự các phần tử trong `arr`.

Ví dụ:

```
let arr = [1, 2, 3, 4, 5];
arr.reverse();

alert( arr ); // 5,4,3,2,1
```

Nó cũng trả về mảng `arr` sau khi đã đảo.

> **Tóm gọn 1 câu:** `reverse` lật ngược thứ tự mảng ngay tại chỗ.

### [split và join](#split-and-join)

Mục này nói về hai phương thức đổi qua lại giữa chuỗi và mảng — cặp bài trùng khi xử lý dữ liệu dạng văn bản.

Đây là tình huống đời thường. Bạn viết một app nhắn tin, người dùng nhập danh sách người nhận ngăn cách bằng dấu phẩy: `John, Pete, Mary`. Nhưng thay vì một chuỗi dài, một mảng các tên sẽ dễ làm việc hơn nhiều. Lấy nó bằng cách nào?

[str.split(delim)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split) làm đúng việc đó. Nó cắt chuỗi thành mảng theo ký tự phân cách `delim`.

Trong ví dụ dưới đây, ta cắt tại mỗi dấu phẩy kèm một khoảng trắng:

```
let names = 'Bilbo, Gandalf, Nazgul';

let arr = names.split(', ');

for (let name of arr) {
  alert( `Một message đến ${name}.` ); // Một message đến Bilbo  (và các tên khác)
}
```

`split` có một đối số thứ hai tùy chọn: số lượng phần tử tối đa của mảng kết quả. Nếu truyền vào, các phần tử dư bị bỏ qua. Thực tế nó ít khi được dùng:

```
let arr = 'Bilbo, Gandalf, Nazgul, Saruman'.split(', ', 2);

alert(arr); // Bilbo, Gandalf
```

Cắt thành từng ký tự

Gọi `split(s)` với chuỗi rỗng `s` sẽ cắt chuỗi thành mảng các ký tự:

```
let str = "test";

alert( str.split('') ); // t,e,s,t
```

[arr.join(glue)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/join) làm việc ngược lại với `split`. Nó ghép các phần tử của `arr` thành một chuỗi, có `glue` ở giữa.

Ví dụ:

```
let arr = ['Bilbo', 'Gandalf', 'Nazgul'];

let str = arr.join(';'); // glue array vào một string sử dụng ;

alert( str ); // Bilbo;Gandalf;Nazgul
```

> **Tóm gọn 1 câu:** `split` cắt chuỗi thành mảng, `join` dán mảng lại thành chuỗi — hai chiều ngược nhau.

### [reduce/reduceRight](#reduce-reduceright)

Mục này nói về `reduce` — phương thức "gom" cả mảng thành một giá trị duy nhất, ví dụ tính tổng hay tìm giá trị lớn nhất.

Khi chỉ cần duyệt qua mảng – ta có thể dùng `forEach`, `for` hoặc `for..of`.

Khi cần duyệt và trả về dữ liệu mới cho từng phần tử – ta dùng `map`.

[arr.reduce](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce) và [arr.reduceRight](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduceRight) cùng nhóm đó, nhưng rắc rối hơn một chút. Chúng dùng để tính ra một giá trị duy nhất từ cả mảng.

Cú pháp:

```
let value = arr.reduce(function(accumulator, item, index, array) {
  // ...
}, [initial]);
```

Hàm được chạy lần lượt trên mọi phần tử, và kết quả của lần chạy trước được "mang theo" sang lần chạy sau.

Các đối số:
- `accumulator` – kết quả của lần gọi hàm trước, bằng `initial` ở lần đầu (nếu `initial` được cung cấp).
- `item` – phần tử hiện tại.
- `index` – vị trí của nó.
- `array` – mảng gốc.

Kết quả của mỗi lần gọi được truyền sang lần gọi kế tiếp như đối số đầu tiên.

Vì vậy, đối số đầu tiên đóng vai "sổ ghi chép": nó tích lũy kết quả của mọi lần chạy trước. Đến cuối cùng, nó chính là kết quả của `reduce`.

Nghe khó hiểu?

Cách dễ hiểu nhất là nhìn ví dụ.

Ở đây ta tính tổng của một mảng chỉ trong một dòng:

```
let arr = [1, 2, 3, 4, 5];

let result = arr.reduce((sum, current) => sum + current, 0);

alert(result); // 15
```

Hàm truyền vào `reduce` chỉ dùng 2 đối số, và như vậy là đủ cho phần lớn trường hợp.

Xem chi tiết chuyện gì xảy ra:

1. Lần chạy đầu, `sum` bằng `initial` (đối số cuối của `reduce`), tức `0`, còn `current` là phần tử đầu tiên, tức `1`. Kết quả hàm là `1`.
2. Lần thứ hai, `sum = 1`, ta cộng thêm phần tử thứ hai (`2`) rồi trả về.
3. Lần thứ ba, `sum = 3`, lại cộng thêm một phần tử nữa, và cứ thế…

Calculation flow:

![](/article/array-methods/reduce.svg)

Hoặc dưới dạng bảng, mỗi dòng là một lần gọi hàm trên phần tử tiếp theo của mảng:

|  | `sum` | `current` | result |
| --- | --- | --- | --- |
| first call | `0` | `1` | `1` |
| second call | `1` | `2` | `3` |
| third call | `3` | `3` | `6` |
| fourth call | `6` | `4` | `10` |
| fifth call | `10` | `5` | `15` |

> **Cách đọc bảng này:** mỗi dòng là một lần gọi hàm. Cột `sum` là kết quả tích lũy từ trước, cột `current` là phần tử đang xét, cột `result` là kết quả lần này.

Ở đây bạn thấy rõ kết quả của lần gọi trước thành đối số đầu tiên của lần gọi sau.

Ta cũng có thể bỏ qua giá trị khởi đầu:

```
let arr = [1, 2, 3, 4, 5];

// removed initial value từ reduce (không có 0)
let result = arr.reduce((sum, current) => sum + current);

alert( result ); // 15
```

Result là same. Vì nếu không có giá trị khởi đầu, `reduce` lấy phần tử đầu tiên của mảng làm giá trị khởi đầu và bắt đầu duyệt từ phần tử thứ hai.

Bảng tính toán cũng giống trên, chỉ thiếu dòng đầu tiên.

Nhưng cách dùng này phải hết sức cẩn thận. Nếu mảng rỗng, gọi `reduce` không có giá trị khởi đầu sẽ báo lỗi.

Đây là một ví例:

```
let arr = [];

// Error: Reduce của empty array không có initial value
// nếu initial value existed, reduce sẽ trả về nó cho empty arr.
arr.reduce((sum, current) => sum + current);
```

Vì vậy, nên luôn luôn chỉ định giá trị khởi đầu.

[arr.reduceRight](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduceRight) làm giống hệt, nhưng duyệt từ phải sang trái.

> **Tóm gọn 1 câu:** `reduce` gom cả mảng thành một giá trị duy nhất bằng cách "mang theo" kết quả qua từng lần gọi — và nên luôn truyền giá trị khởi đầu.

## [Array.isArray](#array-isarray)

Mục này trả lời câu hỏi: làm sao biết một giá trị có phải là mảng hay không?

Mảng không phải một kiểu dữ liệu riêng của ngôn ngữ. Chúng vốn được xây trên object.

Vì vậy `typeof` không phân biệt được object thường với mảng:

```
alert(typeof {}); // object
alert(typeof []); // object (same)
```

…Nhưng mảng được dùng quá thường xuyên, nên có hàm riêng cho việc này: [Array.isArray(value)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray). Nó trả về `true` nếu `value` là mảng, ngược lại trả về `false`.

```
alert(Array.isArray({})); // false

alert(Array.isArray([])); // true
```

> **Tóm gọn 1 câu:** `typeof` không phân biệt được mảng với object; hãy dùng `Array.isArray` khi cần kiểm tra.

## [Most methods support "thisArg"](#most-methods-support-thisarg)

Mục này nói về một tham số phụ ít người biết của gần như mọi phương thức mảng. Bạn có thể bỏ qua nếu chưa cần, nhưng biết trước sẽ không hại gì.

Hầu hết các phương thức mảng có gọi hàm – như `find`, `filter`, `map`, riêng `sort` thì không – đều nhận thêm một tham số tùy chọn `thisArg`.

Tham số này không được nói tới ở các mục trên, vì nó ít khi được dùng. Nhưng cho đủ, ta cần nhắc đến.

Đây là cú pháp đầy đủ của các phương thức này:

```
arr.find(func, thisArg);
arr.filter(func, thisArg);
arr.map(func, thisArg);
// ...
// thisArg là optional last argument
```

Giá trị của `thisArg` trở thành `this` bên trong `func`.

Ví dụ, ta dùng một phương thức của object `army` làm hàm lọc, và `thisArg` mang ngữ cảnh vào:

```
let army = {
  minAge: 18,
  maxAge: 27,
  canJoin(user) {
    return user.age >= this.minAge && user.age < this.maxAge;
  }
};

let users = [
  {age: 16},
  {age: 20},
  {age: 23},
  {age: 30}
];

// find users, cho who army.canJoin trả về true
let soldiers = users.filter(army.canJoin, army);

alert(soldiers.length); // 2
alert(soldiers[0].age); // 20
alert(soldiers[1].age); // 23
```

Nếu trong ví例 trên chúng ta sử dụng `users.filter(army.canJoin)`, sau đó `army.canJoin` sẽ được called như một standalone function, với `this=undefined`, do đó leading đến instant error.

Nếu trong ví dụ trên ta dùng `users.filter(army.canJoin)`, thì `army.canJoin` bị gọi như một hàm đứng riêng, với `this=undefined`, và sẽ lỗi ngay lập tức.

Có thể thay `users.filter(army.canJoin, army)` bằng `users.filter(user => army.canJoin(user))` — kết quả như nhau. Cách sau phổ biến hơn, vì đa số mọi người thấy dễ hiểu hơn.

> **Tóm gọn 1 câu:** Tham số `thisArg` cho phép bạn quyết định `this` bên trong hàm lọc/ánh xạ, nhưng đa số người dùng thích arrow function hơn.

## [Tổng kết](#summary)

Một "tấm danh sách gian lận" về các phương thức mảng — liếc qua là nhớ ngay cần dùng gì:

- Để thêm/bớt phần tử:

  - `push(...items)` – thêm items vào cuối mảng,
  - `pop()` – lấy ra một phần tử từ cuối,
  - `shift()` – lấy ra một phần tử từ đầu,
  - `unshift(...items)` – thêm items vào đầu.
  - `splice(pos, deleteCount, ...items)` – tại index `pos`, xóa `deleteCount` phần tử và chèn `items` vào.
  - `slice(start, end)` – tạo mảng mới, sao chép các phần tử từ index `start` đến trước `end` vào đó.
  - `concat(...items)` – trả về mảng mới: sao chép toàn bộ phần tử hiện tại rồi thêm `items`. Nếu `items` nào là mảng thì lấy các phần tử của nó.
- Để tìm kiếm trong mảng:

  - `indexOf/lastIndexOf(item, pos)` – tìm `item` từ vị trí `pos`, trả về index hoặc `-1` nếu không thấy.
  - `includes(value)` – trả về `true` nếu mảng có `value`, ngược lại `false`.
  - `find/filter(func)` – lọc phần tử qua hàm, trả về giá trị đầu tiên/tất cả giá trị làm hàm trả về `true`.
  - `findIndex` giống `find`, nhưng trả về index thay vì giá trị.
- Để duyệt qua các phần tử:

  - `forEach(func)` – gọi `func` cho từng phần tử, không trả về gì.
- Để biến đổi mảng:

  - `map(func)` – tạo mảng mới từ kết quả của việc gọi `func` trên từng phần tử.
  - `sort(func)` – sắp xếp mảng tại chỗ, rồi trả về nó.
  - `reverse()` – đảo ngược mảng tại chỗ, rồi trả về nó.
  - `split/join` – đổi chuỗi sang mảng và ngược lại.
  - `reduce/reduceRight(func, initial)` – tính ra một giá trị duy nhất bằng cách gọi `func` trên từng phần tử, truyền kết quả trung gian giữa các lần gọi.
- Ngoài ra:

  - `Array.isArray(value)` kiểm tra `value` có phải mảng không, đúng thì trả về `true`, sai thì `false`.

Lưu ý: `sort`, `reverse` và `splice` sửa mảng gốc trực tiếp.

Những phương thức trên là các phương thức được dùng nhiều nhất, che phủ 99% các trường hợp. Nhưng còn một vài phương thức khác:

- [arr.some(fn)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/some)/[arr.every(fn)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every) kiểm tra mảng.

  Hàm `fn` được chạy trên từng phần tử, giống `map`. Nếu có (some) hoặc tất cả (every) kết quả là `true`, trả về `true`, ngược lại `false`.

  Hai phương thức này hành xử giống toán tử `||` và `&&`: nếu `fn` trả về giá trị truthy, `arr.some()` trả về `true` ngay và ngừng duyệt phần còn lại; nếu `fn` trả về giá trị falsy, `arr.every()` trả về `false` ngay và cũng ngừng duyệt.

  Ta có thể dùng `every` để so sánh hai mảng:

  ```
  function arraysEqual(arr1, arr2) {
    return arr1.length === arr2.length && arr1.every((value, index) => value === arr2[index]);
  }

  alert( arraysEqual([1, 2], [1, 2])); // true
  ```
- [arr.fill(value, start, end)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fill) – lấp đầy mảng bằng `value` lặp lại, từ index `start` đến `end`.
- [arr.copyWithin(target, start, end)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/copyWithin) – sao chép các phần tử từ vị trí `start` đến `end` vào *chính mảng đó*, tại vị trí `target` (ghi đè phần tử cũ).
- [arr.flat(depth)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/flat)/[arr.flatMap(fn)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/flatMap) tạo một mảng phẳng mới từ mảng nhiều chiều.

Danh sách đầy đủ nằm trong [manual](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array).

Nhìn qua có vẻ phương thức nhiều quá, khó nhớ hết. Nhưng thực ra dễ hơn bạn nghĩ.

Chỉ cần lướt qua danh sách trên để biết có gì. Sau đó làm các bài tập của chương để luyện tay, cho bạn có cảm giác thực với array methods.

Sau đó, bất cứ lúc nào cần làm gì đó với mảng mà không nhớ phương thức – quay lại đây, nhìn vào danh sách và tìm đúng phương thức. Các ví dụ sẽ giúp bạn viết đúng. Chẳng bao lâu bạn sẽ tự thuộc các phương thức mà không cần cố nhớ.

> **Tóm gọn 1 câu:** Học thuộc lòng từng phương thức là không cần thiết — hãy nhớ đến "danh sách gian lận" này và tra khi cần dùng.

---

---

## Các bài tập

## [Các bài tập](#tasks)

### [Translate border-left-width sang borderLeftWidth](#translate-border-left-width-to-borderleftwidth)

mức độ quan trọng: 5

Viết hàm `camelize(str)` đổi các từ nối bằng gạch ngang như "my-short-string" thành dạng camelCase "myShortString".

Tức là: bỏ hết gạch ngang, mỗi từ sau gạch ngang được viết hoa chữ cái đầu.

Các ví dụ:

```
camelize("background-color") == 'backgroundColor';
camelize("list-style-image") == 'listStyleImage';
camelize("-webkit-transition") == 'WebkitTransition';
```

P.S. Gợi ý: dùng `split` để cắt chuỗi thành mảng, biến đổi mảng rồi `join` lại.

[Mở một sandbox với tests.](https://plnkr.co/edit/dAF0dZ4YJPWUo1fa?p=preview)

lời giải

```
function camelize(str) {
  return str
    .split('-') // splits 'my-long-word' vào array ['my', 'long', 'word']
    .map(
      // capitalizes first letters của tất cả array items trừ first one
      // converts ['my', 'long', 'word'] vào ['my', 'Long', 'Word']
      (word, index) => index == 0 ? word : word[0].toUpperCase() + word.slice(1)
    )
    .join(''); // joins ['my', 'Long', 'Word'] vào 'myLongWord'
}
```

[Mở solution với tests trong một sandbox.](https://plnkr.co/edit/g0rn2sRMwfr1CM0a?p=preview)

> **Tóm gọn 1 câu:** Kết hợp `split` → `map` → `join` để cắt chuỗi, viết hoa từng từ rồi ghép lại.

### [Filter range](#filter-range)

mức độ quan trọng: 4

Viết hàm `filterRange(arr, a, b)` nhận mảng `arr`, tìm các phần tử có giá trị từ `a` đến `b` (bao gồm cả hai đầu) và trả về kết quả dưới dạng mảng.

Hàm không được sửa mảng gốc. Nó phải trả về mảng mới.

Ví dụ:

```
let arr = [5, 3, 8, 1];

let filtered = filterRange(arr, 1, 4);

alert( filtered ); // 3,1 (matching values)

alert( arr ); // 5,3,8,1 (not modified)
```

[Mở một sandbox với tests.](https://plnkr.co/edit/qw1z3b5aNgvbQOMQ?p=preview)

lời giải

```
function filterRange(arr, a, b) {
  // added brackets quanh expression cho better readability
  return arr.filter(item => (a <= item && item <= b));
}

let arr = [5, 3, 8, 1];

let filtered = filterRange(arr, 1, 4);

alert( filtered ); // 3,1 (matching values)

alert( arr ); // 5,3,8,1 (not modified)
```

[Mở solution với tests trong một sandbox.](https://plnkr.co/edit/laSpPelqqxEKI5n3?p=preview)

> **Tóm gọn 1 câu:** Dùng `filter` với điều kiện `a <= item <= b` để lấy mảng mới, không đụng mảng gốc.

### [Filter range "in place"]( #filter-range-in-place)

mức độ quan trọng: 4

Viết hàm `filterRangeInPlace(arr, a, b)` nhận mảng `arr` và xóa khỏi nó mọi giá trị nằm ngoài khoảng từ `a` đến `b`. Điều kiện kiểm tra: `a ≤ arr[i] ≤ b`.

Hàm chỉ được sửa mảng gốc. Nó không trả về gì cả.

Ví dụ:

```
let arr = [5, 3, 8, 1];

filterRangeInPlace(arr, 1, 4); // removed numbers ngoại trừ từ 1 đến 4

alert( arr ); // [3, 1]
```

[Mở một sandbox với tests.](https://plnkr.co/edit/34AaQvUB4VBEpPu1?p=preview)

lời giải

```
function filterRangeInPlace(arr, a, b) {

  for (let i = 0; i < arr.length; i++) {
    let val = arr[i];

    // remove nếu outside của interval
    if (val < a || val > b) {
      arr.splice(i, 1);
      i--;
    }
  }

}

let arr = [5, 3, 8, 1];

filterRangeInPlace(arr, 1, 4); // removed numbers ngoại trừ từ 1 đến 4

alert( arr ); // [3, 1]
```

[Mở solution với tests trong một sandbox.](https://plnkr.co/edit/j80aBKHMgBo6i5SE?p=preview)

> **Tóm gọn 1 câu:** Duyệt mảng, gặp phần tử ngoài khoảng `a..b` thì `splice` xóa ngay tại chỗ (và lùi `i` lại một bước).

### [Sort trong decreasing order](#sort-in-decreasing-order)

mức độ quan trọng: 4

Sắp mảng theo thứ tự giảm dần:

```
let arr = [5, 2, 1, -10, 8];

// ... your code để sort nó trong decreasing order

alert( arr ); // 8, 5, 2, 1, -10
```

lời giải

```
let arr = [5, 2, 1, -10, 8];

arr.sort((a, b) => b - a);

alert( arr );
```

> **Tóm gọn 1 câu:** Truyền hàm so sánh `(a, b) => b - a` cho `sort` là mảng được sắp giảm dần.

### [Copy và sort array](#copy-and-sort-array)

mức độ quan trọng: 5

Ta có một mảng các chuỗi `arr`. Ta muốn có một bản sao đã sắp xếp, nhưng giữ nguyên `arr`.

Viết hàm `copySorted(arr)` trả về bản sao đó.

```
let arr = ["HTML", "JavaScript", "CSS"];

let sorted = copySorted(arr);

alert( sorted ); // CSS, HTML, JavaScript
alert( arr ); // HTML, JavaScript, CSS (no changes)
```

lời giải

Ta có thể dùng `slice()` để tạo bản copy rồi sort trên bản copy đó:

```
function copySorted(arr) {
  return arr.slice().sort();
}

let arr = ["HTML", "JavaScript", "CSS"];

let sorted = copySorted(arr);

alert( sorted );
alert( arr );
```

> **Tóm gọn 1 câu:** `arr.slice().sort()` cho ra bản sắp xếp mà mảng gốc vẫn nguyên vẹn.

### [Tạo một extendable calculator](#create-an-extendable-calculator)

mức độ quan trọng: 5

Viết hàm tạo `Calculator` tạo ra các object máy tính "mở rộng được".

Bài gồm hai phần.

1. Trước tiên, viết phương thức `calculate(str)` nhận chuỗi như `"1 + 2"` theo định dạng "SỐ toán_tử SỐ" (ngăn cách bởi khoảng trắng) và trả về kết quả. Chỉ cần hiểu phép cộng `+` và trừ `-`.

   Ví dụ cách dùng:

   ```
   let calc = new Calculator;

   alert( calc.calculate("3 + 7") ); // 10
   ```
2. Sau đó thêm phương thức `addMethod(name, func)` dạy máy tính một phép toán mới. Nó nhận tên phép toán `name` và hàm hai đối số `func(a, b)` thực hiện phép toán đó.

   Ví dụ, thêm nhân `*`, chia `/` và lũy thừa `**`:

   ```
   let powerCalc = new Calculator;
   powerCalc.addMethod("*", (a, b) => a * b);
   powerCalc.addMethod("/", (a, b) => a / b);
   powerCalc.addMethod("**", (a, b) => a ** b);

   let result = powerCalc.calculate("2 ** 3");
   alert( result ); // 8
   ```

- Không có ngoặc đơn hay biểu thức phức tạp trong bài này.
- Số và toán tử được ngăn cách bởi đúng một khoảng trắng.
- Có thể thêm xử lý lỗi nếu bạn muốn.

[Mở một sandbox với tests.](https://plnkr.co/edit/A5OT4UUNYiIOziiQ?p=preview)

lời giải

- Lưu ý cách các phép toán được lưu: chúng được thêm thẳng vào thuộc tính `this.methods`.
- Mọi phép kiểm tra và chuyển đổi số được làm trong phương thức `calculate`. Sau này có thể mở rộng nó để xử lý biểu thức phức tạp hơn.

```
function Calculator() {

  this.methods = {
    "-": (a, b) => a - b,
    "+": (a, b) => a + b
  };

  this.calculate = function(str) {

    let split = str.split(' '),
      a = +split[0],
      op = split[1],
      b = +split[2];

    if (!this.methods[op] || isNaN(a) || isNaN(b)) {
      return NaN;
    }

    return this.methods[op](a, b);
  };

  this.addMethod = function(name, func) {
    this.methods[name] = func;
  };
}
```

[Mở solution với tests trong một sandbox.](https://plnkr.co/edit/ITgICzRf4STvCgso?p=preview)

> **Tóm gọn 1 câu:** Cất các phép toán vào một object `this.methods`, `calculate` tra và gọi, còn `addMethod` chỉ thêm mục mới vào object đó.

### [Map to names](#map-to-names)

mức độ quan trọng: 5

Bạn có một mảng các object `user`, mỗi object có `user.name`. Viết code chuyển nó thành mảng các tên.

Ví dụ:

```
let john = { name: "John", age: 25 };
let pete = { name: "Pete", age: 30 };
let mary = { name: "Mary", age: 28 };

let users = [ john, pete, mary ];

let names = /* ... your code */

alert( names ); // John, Pete, Mary
```

lời giải

```
let john = { name: "John", age: 25 };
let pete = { name: "Pete", age: 30 };
let mary = { name: "Mary", age: 28 };

let users = [ john, pete, mary ];

let names = users.map(item => item.name);

alert( names ); // John, Pete, Mary
```

> **Tóm gọn 1 câu:** `users.map(item => item.name)` là tất cả những gì bài này cần.

### [Map to objects](#map-to-objects)

mức độ quan trọng: 5

Bạn có một mảng các object `user`, mỗi object có `name`, `surname` và `id`.

Viết code tạo từ nó một mảng khác, gồm các object có `id` và `fullName`, trong đó `fullName` được ghép từ `name` và `surname`.

Ví dụ:

```
let john = { name: "John", surname: "Smith", id: 1 };
let pete = { name: "Pete", surname: "Hunt", id: 2 };
let mary = { name: "Mary", surname: "Key", id: 3 };

let users = [ john, pete, mary ];

let usersMapped = /* ... your code ... */

/*
usersMapped = [
  { fullName: "John Smith", id: 1 },
  { fullName: "Pete Hunt", id: 2 },
  { fullName: "Mary Key", id: 3 }
]
*/

alert( usersMapped[0].id ) // 1
alert( usersMapped[0].fullName ) // John Smith
```

Nói cách khác, bạn cần map một mảng object sang một mảng object khác. Thử dùng `=>` nhé. Có một "bẫy" nhỏ ở đây.

lời giải

```
let john = { name: "John", surname: "Smith", id: 1 };
let pete = { name: "Pete", surname: "Hunt", id: 2 };
let mary = { name: "Mary", surname: "Key", id: 3 };

let users = [ john, pete, mary ];

let usersMapped = users.map(user => ({
  fullName: `${user.name} ${user.surname}`,
  id: user.id
}));

/*
usersMapped = [
  { fullName: "John Smith", id: 1 },
  { fullName: "Pete Hunt", id: 2 },
  { fullName: "Mary Key", id: 3 }
]
*/

alert( usersMapped[0].id ); // 1
alert( usersMapped[0].fullName ); // John Smith
```

Lưu ý rằng trong arrow function ta cần thêm cặp ngoặc thường.

Không thể viết như thế này:

```
let usersMapped = users.map(user => {
  fullName: `${user.name} ${user.surname}`,
  id: user.id
});
```

Như ta đã biết, arrow function có hai dạng: không có body `value => expr` và có body `value => {...}`.

Ở đây JavaScript hiểu `{` là mở đầu thân hàm, chứ không phải mở đầu object. Cách khắc phục là bọc object trong ngoặc thường:

```
let usersMapped = users.map(user => ({
  fullName: `${user.name} ${user.surname}`,
  id: user.id
}));
```

Giờ thì ổn rồi.

> **Tóm gọn 1 câu:** Khi trả về object từ arrow function, bọc object trong ngoặc thường `=> ({...})` để JavaScript không nhầm với thân hàm.

### [Sort users bởi age](#sort-users-by-age)

mức độ quan trọng: 5

Viết hàm `sortByAge(users)` nhận mảng các object có thuộc tính `age` và sắp xếp chúng theo `age`.

Ví dụ:

```
let john = { name: "John", age: 25 };
let pete = { name: "Pete", age: 30 };
let mary = { name: "Mary", age: 28 };

let arr = [ pete, john, mary ];

sortByAge(arr);

// giờ: [john, mary, pete]
alert(arr[0].name); // John
alert(arr[1].name); // Mary
alert(arr[2].name); // Pete
```

lời giải

```
function sortByAge(arr) {
  arr.sort((a, b) => a.age - b.age);
}

let john = { name: "John", age: 25 };
let pete = { name: "Pete", age: 30 };
let mary = { name: "Mary", age: 28 };

let arr = [ pete, john, mary ];

sortByAge(arr);

// giờ sorted là: [john, mary, pete]
alert(arr[0].name); // John
alert(arr[1].name); // Mary
alert(arr[2].name); // Pete
```

### [Shuffle một array](#shuffle-an-array)

mức độ quan trọng: 3

Viết hàm `shuffle(array)` trộn (xáo trộn ngẫu nhiên) các phần tử của mảng.

Chạy `shuffle` nhiều lần có thể cho ra thứ tự phần tử khác nhau. Ví dụ:

```
let arr = [1, 2, 3];

shuffle(arr);
// arr = [3, 2, 1]

shuffle(arr);
// arr = [2, 1, 3]

shuffle(arr);
// arr = [3, 1, 2]
// ...
```

Mọi thứ tự của phần tử phải có xác suất như nhau. Ví dụ, `[1,2,3]` có thể được xáo thành `[1,2,3]` hoặc `[1,3,2]` hoặc `[3,1,2]` v.v., mỗi khả năng có xác suất bằng nhau.

lời giải

Một lời giải đơn giản có thể là:

```
function shuffle(array) {
  array.sort(() => Math.random() - 0.5);
}

let arr = [1, 2, 3];
shuffle(arr);
alert(arr);
```

Cách này "hơi hoạt động": `Math.random() - 0.5` là một số ngẫu nhiên, dương hoặc âm, nên hàm so sánh xáo trộn phần tử một cách ngẫu nhiên.

Nhưng vì hàm so sánh vốn không được thiết kế để dùng kiểu này, các hoán vị không có xác suất như nhau.

Ví dụ, hãy xem code dưới đây. Nó chạy `shuffle` 1.000.000 lần và đếm số lần xuất hiện của mỗi kết quả:

```
function shuffle(array) {
  array.sort(() => Math.random() - 0.5);
}

// counts của appearances cho tất cả possible permutations
let count = {
  '123': 0,
  '132': 0,
  '213': 0,
  '231': 0,
  '321': 0,
  '312': 0
};

for (let i = 0; i < 1000000; i++) {
  let array = [1, 2, 3];
  shuffle(array);
  count[array.join('')]++;
}

// show counts của tất cả possible permutations
for (let key in count) {
  alert(`${key}: ${count[key]}`);
}
```

Một ví dụ kết quả:

```
123: 250706
132: 124425
213: 249618
231: 124880
312: 125148
321: 125223
```

Thử nghiệm cho thấy độ lệch rõ rệt: `123` và `213` xuất hiện nhiều hơn hẳn các kết quả khác.

Kết quả có thể khác nhau giữa các JavaScript engine, nhưng đủ thấy cách tiếp cận này không đáng tin.

Tại sao nó không hoạt động? Nói chung, `sort` là một "hộp đen": ta ném vào mảng và một hàm so sánh, rồi chờ mảng được sắp. Nhưng khi hàm so sánh trả về kết quả hoàn toàn ngẫu nhiên, hộp đen "điên lên" — và nó điên kiểu gì còn tùy cách cài đặt của từng engine.

Có những cách làm tốt hơn. Ví dụ, có một thuật toán nổi tiếng tên là [Fisher-Yates shuffle](https://en.wikipedia.org/wiki/Fisher%E2%80%93Yates_shuffle). Ý tưởng: đi ngược từ cuối mảng, và hoán đổi mỗi phần tử với một phần tử ngẫu nhiên đứng trước nó:

```
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1)); // random index từ 0 đến i

    // swap elements array[i] và array[j]
    // chúng ta sử dụng "destructuring assignment" syntax để achieve điều đó
    // bạn sẽ find more details về syntax đó trong các chapters sau
    // same có thể được viết như:
    // let t = array[i]; array[i] = array[j]; array[j] = t
    [array[i], array[j]] = [array[j], array[i]];
  }
}
```

Hãy thử nghiệm tương tự với thuật toán mới:

```
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// counts của appearances cho tất cả possible permutations
let count = {
  '123': 0,
  '132': 0,
  '213': 0,
  '231': 0,
  '321': 0,
  '312': 0
};

for (let i = 0; i < 1000000; i++) {
  let array = [1, 2, 3];
  shuffle(array);
  count[array.join('')]++;
}

// show counts của tất cả possible permutations
for (let key in count) {
  alert(`${key}: ${count[key]}`);
}
```

Example output:

```
123: 166693
132: 166647
213: 166628
231: 167517
312: 166199
321: 166316
```

Kết quả trông ổn rồi. Mọi hoán vị xuất hiện với xác suất như nhau.

Ngoài ra, về mặt hiệu năng, Fisher-Yates cũng nhanh hơn hẳn vì không có chi phí "sắp xếp".

> **Tóm gọn 1 câu:** Đừng dùng `sort` với hàm so sánh ngẫu nhiên để xáo mảng — thuật toán Fisher-Yates mới cho kết quả công bằng và nhanh hơn.

### [Get average age](#get-average-age)

mức độ quan trọng: 4

Viết hàm `getAverageAge(users)` nhận mảng các object có thuộc tính `age` và trả về tuổi trung bình.

Công thức trung bình cộng là `(age1 + age2 + ... + ageN) / N`.

Ví dụ:

```
let john = { name: "John", age: 25 };
let pete = { name: "Pete", age: 30 };
let mary = { name: "Mary", age: 29 };

let arr = [ john, pete, mary ];

alert( getAverageAge(arr) ); // (25 + 30 + 29) / 3 = 28
```

lời giải

```
function getAverageAge(users) {
  return users.reduce((prev, user) => prev + user.age, 0) / users.length;
}

let john = { name: "John", age: 25 };
let pete = { name: "Pete", age: 30 };
let mary = { name: "Mary", age: 29 };

let arr = [ john, pete, mary ];

alert( getAverageAge(arr) ); // 28
```

> **Tóm gọn 1 câu:** Dùng `reduce` để cộng hết tuổi lại rồi chia cho số người.

### [Filter unique array members](#filter-unique-array-members)

mức độ quan trọng: 4

Gọi `arr` là một mảng.

Viết hàm `unique(arr)` trả về một mảng chỉ gồm các phần tử không trùng lặp của `arr`.

Ví dụ:

```
function unique(arr) {
  /* your code */
}

let strings = ["Hare", "Krishna", "Hare", "Krishna",
  "Krishna", "Krishna", "Hare", "Hare", ":-O"
];

alert( unique(strings) ); // Hare, Krishna, :-O
```

[Mở một sandbox với tests.](https://plnkr.co/edit/mFMUjLrwRvMtnn3X?p=preview)

lời giải

Hãy đi qua từng phần tử của mảng:

- Với mỗi phần tử, ta kiểm tra xem mảng kết quả đã chứa nó chưa.
- Nếu rồi thì bỏ qua, chưa thì thêm vào kết quả.

```
function unique(arr) {
  let result = [];

  for (let str of arr) {
    if (!result.includes(str)) {
      result.push(str);
    }
  }

  return result;
}

let strings = ["Hare", "Krishna", "Hare", "Krishna",
  "Krishna", "Krishna", "Hare", "Hare", ":-O"
];

alert( unique(strings) ); // Hare, Krishna, :-O
```

Code chạy được, nhưng có một vấn đề tiềm ẩn về hiệu năng.

Phương thức `result.includes(str)` bên trong phải đi hết mảng `result` và so từng phần tử với `str` để tìm match.

Vậy nếu `result` có `100` phần tử mà không phần tử nào khớp, nó đi hết mảng và làm đúng `100` phép so sánh. Nếu `result` lớn, ví dụ `10000`, sẽ có `10000` phép so sánh.

Điều đó bản thân nó không phải vấn đề, vì JavaScript engine rất nhanh — duyệt mảng `10000` phần tử chỉ tốn vài phần nghìn giây.

Nhưng ta làm phép kiểm tra đó cho từng phần tử của `arr`, trong vòng `for`.

Vậy nếu `arr.length` là `10000` thì tổng cộng khoảng `10000*10000` = 100 triệu phép so sánh. Quá nhiều.

Nên lời giải này chỉ tốt cho mảng nhỏ.

Ở chương [Map và Set](/map-set) ta sẽ thấy cách tối ưu hơn.

[Mở solution với tests trong một sandbox.](https://plnkr.co/edit/OzceFOlUD2uLSUkZ?p=preview)

> **Tóm gọn 1 câu:** Lọc trùng bằng cách duyệt và kiểm tra `includes` — ổn cho mảng nhỏ, mảng lớn cần Map/Set (sẽ học sau).

### [Create keyed object từ array](#create-keyed-object-from-array)

mức độ quan trọng: 4

Giả sử ta nhận được một mảng users dạng `{id:..., name:..., age:... }`.

Viết hàm `groupById(arr)` tạo từ nó một object, lấy `id` làm key, và các phần tử mảng làm value.

Ví dụ:

```
let users = [
  {id: 'john', name: "John Smith", age: 20},
  {id: 'ann', name: "Ann Smith", age: 24},
  {id: 'pete', name: "Pete Peterson", age: 31},
];

let usersById = groupById(users);

/*
// sau khi call chúng ta nên have:

usersById = {
  john: {id: 'john', name: "John Smith", age: 20},
  ann: {id: 'ann', name: "Ann Smith", age: 24},
  pete: {id: 'pete', name: "Pete Peterson", age: 31},
}
*/
```

Hàm kiểu này rất tiện khi làm việc với dữ liệu từ server.

Trong bài này, ta coi như `id` là duy nhất. Không có hai phần tử nào cùng `id`.

Hãy dùng phương thức mảng `.reduce` trong lời giải.

[Mở một sandbox với tests.](https://plnkr.co/edit/ShPqltMuCH00bAlM?p=preview)

lời giải

```
function groupById(array) {
  return array.reduce((obj, value) => {
    obj[value.id] = value;
    return obj;
  }, {})
}
```

[Mở solution với tests trong một sandbox.](https://plnkr.co/edit/PRYORtEl1Sm930JM?p=preview)

> **Tóm gọn 1 câu:** `reduce` với object rỗng làm giá trị khởi đầu là cách gọn nhất để nhóm dữ liệu theo `id`.
