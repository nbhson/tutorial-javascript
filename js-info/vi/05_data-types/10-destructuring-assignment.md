# Destructuring assignment

> Nguồn: [https://javascript.info/destructuring-assignment](https://javascript.info/destructuring-assignment)

<!-- fetched: 2026-09-14 -->

Trong JavaScript, `Object` và `Array` là hai cấu trúc dữ liệu được dùng thường xuyên nhất.

- Object giúp bạn gom nhiều dữ liệu vào một chỗ, rồi đánh dấu từng món bằng key — như tủ có nhiều ngăn, mỗi ngăn dán nhãn.
- Array xếp dữ liệu thành một danh sách có thứ tự — như hàng đợi xếp hàng theo thứ tự.

Tuy nhiên, khi truyền chúng vào function, đôi khi bạn chỉ cần một vài phần tử chứ không cần hết.

*Destructuring assignment* là cú pháp đặc biệt giúp "bóc tách" array hoặc object thành nhiều biến riêng lẻ. Ví dụ đời thường: như xé túi quà ra và chia từng món cho từng người.

Destructuring cũng rất tiện khi làm việc với function có nhiều parameters, default values, vân vân. Chúng ta sẽ thấy ngay.

## [Array destructuring](#array-destructuring)

Mục này nói về cách bóc tách một array thành nhiều biến — thao tác bạn sẽ dùng thường xuyên nhất. Hãy xem ví dụ:

```
// chúng ta có một array với name và surname
let arr = ["John", "Smith"]

// destructuring assignment
// sets firstName = arr[0]
// và surname = arr[1]
let [firstName, surname] = arr;

alert(firstName); // John
alert(surname);  // Smith
```

Giờ bạn làm việc với các biến tên rõ ràng thay vì phải nhớ `arr[0]`, `arr[1]` là gì.

Kết hợp với `split` hoặc các method trả về array khác thì càng gọn:

```
let [firstName, surname] = "John Smith".split(' ');
alert(firstName); // John
alert(surname);  // Smith
```

Như bạn thấy, cú pháp rất đơn giản. Nhưng có vài chi tiết nhỏ đáng lưu ý. Hãy xem thêm ví dụ.

"Destructuring" không có nghĩa "destructive" — tức là không phá hủy gì cả.

Nó được gọi vậy vì nó "bóc cấu trúc" bằng cách copy các phần tử vào biến. Còn array gốc vẫn nguyên vẹn, như bạn photo tờ giấy chứ không xé nó.

Nó chỉ là cách viết ngắn gọn hơn cho:

```
// let [firstName, surname] = arr;
let firstName = arr[0];
let surname = arr[1];
```

Bỏ qua phần tử bằng dấu phẩy

Có phần tử bạn không cần? Đặt thêm một dấu phẩy để "nhảy cóc" qua nó:

```
// second element không needed
let [firstName, , title] = ["Julius", "Caesar", "Consul", "of the Roman Republic"];

alert( title ); // Consul
```

Trong code trên, phần tử thứ hai bị bỏ qua, phần tử thứ ba được gán cho `title`, còn các phần tử sau cũng bị bỏ (vì không còn biến nào nhận chúng).

Dùng được với mọi iterable, không chỉ array

Thực ra, bạn có thể dùng destructuring với bất kỳ iterable nào — tức bất kỳ thứ gì có thể duyệt tuần tự, như chuỗi hay `Set`:

```
let [a, b, c] = "abc"; // ["a", "b", "c"]
let [one, two, three] = new Set([1, 2, 3]);
```

Điều này hoạt động vì destructuring bên trong cứ duyệt (iterate) qua giá trị bên phải rồi gán lần lượt. Nói nôm na, nó chỉ là "đường" (syntax sugar) cho việc chạy `for..of` qua vế phải của `=` và gán giá trị.

Gán vào bất kỳ thứ gì ở vế trái

Vế trái không nhất thiết là biến thường. Bất kỳ thứ gì gán được đều dùng được.

Ví dụ, property của object:

```
let user = {};
[user.name, user.surname] = "John Smith".split(' ');

alert(user.name); // John
alert(user.surname); // Smith
```

Vòng lặp với .entries()

Ở chương trước, chúng ta đã gặp [Object.entries(obj)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/entries) — method trả về cặp key-value của object.

Kết hợp nó với destructuring, bạn có thể vừa duyệt vừa tách key và value ra hai biến riêng:

```
let user = {
  name: "John",
  age: 30
};

// loop qua keys-and-values
for (let [key, value] of Object.entries(user)) {
  alert(`${key}:${value}`); // name:John, sau đó age:30
}
```

Với `Map` thì code còn gọn hơn, vì `Map` sẵn là iterable:

```
let user = new Map();
user.set("name", "John");
user.set("age", "30");

// Map iterates như [key, value] pairs, very convenient cho destructuring
for (let [key, value] of user) {
  alert(`${key}:${value}`); // name:John, sau đó age:30
}
```

Mẹo hoán đổi hai biến

Đây là trick kinh điển: hoán đổi giá trị của hai biến chỉ trong một dòng, không cần biến tạm:

```
let guest = "Jane";
let admin = "Pete";

// Hãy swap values: make guest=Pete, admin=Jane
[guest, admin] = [admin, guest];

alert(`${guest} ${admin}`); // Pete Jane (successfully swapped!)
```

Ở đây chúng ta tạo một array tạm gồm hai biến, rồi lập tức bóc tách nó theo thứ tự ngược lại.

Cách này dùng được cho nhiều hơn hai biến.

> **Tóm gọn 1 câu:** Destructuring array cho phép gán các phần tử vào biến theo thứ tự, bỏ qua phần tử không cần, dùng được với mọi iterable, và hỗ trợ cả mẹo hoán đổi biến.

### [The rest '…'](#the-rest)

Mục này giải quyết trường hợp array dài hơn số biến bạn có: phần thừa bỏ đi hay giữ lại? Thông thường, các phần tử "thừa" bị bỏ qua.

Ví dụ, ở đây chỉ lấy hai phần tử, phần còn lại bị bỏ:

```
let [name1, name2] = ["Julius", "Caesar", "Consul", "of the Roman Republic"];

alert(name1); // Julius
alert(name2); // Caesar
// Further items không được assigned ở đâu
```

Nếu bạn muốn gom hết phần còn lại vào một chỗ, thêm một parameter với ba dấu chấm `"..."` — giống như túi hứng phần thừa:

```
let [name1, name2, ...rest] = ["Julius", "Caesar", "Consul", "of the Roman Republic"];

// rest là một array của items, bắt đầu từ 3rd một
alert(rest[0]); // Consul
alert(rest[1]); // of the Roman Republic
alert(rest.length); // 2
```

`rest` là array chứa các phần tử còn lại.

Bạn có thể đặt tên bất kỳ thay vì `rest`, miễn là nó có ba dấu chấm phía trước và đứng cuối trong destructuring.

```
let [name1, name2, ...titles] = ["Julius", "Caesar", "Consul", "of the Roman Republic"];
// giờ titles = ["Consul", "of the Roman Republic"]
```

> **Tóm gọn 1 câu:** Dùng `...rest` ở vị trí cuối để gom mọi phần tử thừa của array vào một array duy nhất.

### [Default values](#default-values)

Nếu array ngắn hơn số biến ở vế trái thì sao? Không sao cả — sẽ không có lỗi. Biến thiếu giá trị sẽ là `undefined`:

```
let [firstName, surname] = [];

alert(firstName); // undefined
alert(surname); // undefined
```

Nếu muốn có giá trị dự phòng cho phần thiếu, dùng dấu `=` — giống như để sẵn chìa khóa dự phòng:

```
// default values
let [name = "Guest", surname = "Anonymous"] = ["Julius"];

alert(name);    // Julius (từ array)
alert(surname); // Anonymous (default được used)
```

Default values có thể là biểu thức phức tạp hoặc thậm chí lời gọi function. Chúng chỉ được chạy khi giá trị không được cung cấp.

Ví dụ, ở đây dùng `prompt` cho hai defaults:

```
// runs only prompt cho surname
let [name = prompt('name?'), surname = prompt('surname?')] = ["Julius"];

alert(name);    // Julius (từ array)
alert(surname); // whatever prompt gets
```

Lưu ý: `prompt` chỉ chạy cho giá trị thiếu (`surname`), không chạy cho `name`.

> **Tóm gọn 1 câu:** Biến không có giá trị tương ứng là `undefined`, trừ khi bạn đặt default bằng dấu `=` — và default chỉ được tính khi thật sự thiếu.

## [Object destructuring](#object-destructuring)

Mục này chuyển sang bóc tách object — nơi bạn lấy giá trị theo tên property thay vì theo vị trí. Destructuring assignment cũng work với objects.

Cú pháp cơ bản là:

```
let {var1, var2} = {var1:…, var2:…}
```

Ta cần có một object sẵn ở vế phải, muốn chia nó ra thành các biến. Vế trái là một "pattern" trông giống object, mô tả cách lấy từng property. Đơn giản nhất, pattern chỉ là danh sách tên biến trong `{...}`.

Ví dụ:

```
let options = {
  title: "Menu",
  width: 100,
  height: 200
};

let [title, width, height] = options;

alert(title);  // Menu
alert(width);  // 100
alert(height); // 200
```

Property `options.title`, `options.width` và `options.height` được gán vào các biến tương ứng.

Thứ tự không quan trọng. Cách này cũng chạy được:

```
// thay đổi order trong let {...}
let [height, width, title] = { title: "Menu", height: 200, width: 100 }
```

Pattern ở vế trái có thể phức tạp hơn, chỉ định rõ property nào vào biến nào.

Nếu muốn gán property vào biến có tên khác — ví dụ lấy `options.width` đưa vào biến tên `w` — dùng dấu hai chấm:

```
let options = {
  title: "Menu",
  width: 100,
  height: 200
};

// { sourceProperty: targetVariable }
let [width: w, height: h, title] = options;

// width -> w
// height -> h
// title -> title

alert(title);  // Menu
alert(w);      // 100
alert(h);      // 200
```

Dấu hai chấm nghĩa là "cái gì : đi vào đâu". Ở đây property `width` đi vào `w`, property `height` đi vào `h`, còn `title` giữ nguyên tên.

Với những property có thể không tồn tại, ta đặt giá trị mặc định bằng `"="`, như thế này:

```
let options = {
  title: "Menu"
};

let [width = 100, height = 200, title] = options;

alert(title);  // Menu
alert(width);  // 100
alert(height); // 200
```

Giống như với arrays hay function parameters, default values có thể là bất kỳ biểu thức nào, kể cả lời gọi function. Chúng chỉ được chạy khi giá trị thiếu.

Trong code dưới đây, `prompt` chỉ hỏi `width`, không hỏi `title`:

```
let options = {
  title: "Menu"
};

let [width = prompt("width?"), title = prompt("title?")] = options;

alert(title);  // Menu
alert(width);  // (whatever result của prompt là)
```

Có thể kết hợp cả dấu hai chấm và dấu bằng:

```
let options = {
  title: "Menu"
};

let [width: w = 100, height: h = 200, title] = options;

alert(title);  // Menu
alert(w);      // 100
alert(h);      // 200
```

Với object có nhiều property, bạn chỉ "múc" đúng phần mình cần:

```
let options = {
  title: "Menu",
  width: 100,
  height: 200
};

// chỉ extract title như một variable
let [title] = options;

alert(title); // Menu
```

> **Tóm gọn 1 câu:** Với object, vế trái là pattern `{...}`: gọi đúng tên property để lấy, dùng `:` để đổi tên biến và `=` để đặt giá trị mặc định.

### [The rest pattern """]( #the-rest-pattern)

Mục này trả lời: nếu object có nhiều property hơn số biến, lấy phần thừa bỏ vào đâu? Câu trả lời là rest pattern — y như với arrays.

Lưu ý: một số trình duyệt cũ (IE) không hỗ trợ, cần dùng Babel để polyfill, còn các trình duyệt hiện đại thì chạy tốt.

Nó trông như thế này:

```
let options = {
  title: "Menu",
  height: 200,
  width: 100
};

// title = property tên là title
// rest = object với rest của properties
let [title, ...rest] = options;

// giờ title="Menu", rest={height: 200, width: 100}
alert(rest.height);  // 200
alert(rest.width);   // 100
```

Lỗi nếu quên `let`

Các ví dụ trên khai báo biến ngay trong phép gán: `let {...} = {...}`. Tất nhiên bạn cũng có thể dùng biến có sẵn, không cần `let`. Nhưng có một cái bẫy.

Cách này sẽ báo lỗi:

```
let title, width, height;

// error trong dòng này
{title, width, height} = {title: "Menu", width: 200, height: 100};
```

Vấn đề là JavaScript coi `{...}` đứng một mình trong luồng code (không nằm trong biểu thức nào khác) là một code block. Code block dùng để gom các câu lệnh, như thế này:

```
{
  // một code block
  let message = "Hello";
  // ...
  alert( message );
}
```

Vì vậy JavaScript tưởng ta đang mở một code block, nên báo lỗi. Trong khi ta muốn destructuring.

Cách sửa: bọc biểu thức trong cặp ngoặc đơn `(...)` để JavaScript hiểu đây không phải code block:

```
let title, width, height;

// okay giờ
({title, width, height} = {title: "Menu", width: 200, height: 100});

alert( title ); // Menu
```

> **Tóm gọn 1 câu:** `...rest` gom phần thừa của object thành object mới; còn khi gán destructuring cho biến có sẵn, phải bọc trong `(...)` để JavaScript không nhầm với code block.

## [Nested destructuring](#nested-destructuring)

Mục này nói về cách bóc tách dữ liệu lồng nhau — khi object chứa object, array chứa array. Nếu object hoặc array chứa các tầng bên trong, ta viết pattern ở vế trái phức tạp hơn theo đúng cấu trúc đó để lấy được các giá trị nằm sâu.

Trong code dưới đây, `options` có một object con trong property `size` và một array trong property `items`. Pattern ở vế trái có cấu trúc y hệt để bóc từng tầng:

```
let options = {
  size: {
    width: 100,
    height: 200
  },
  items: ["Cake", "Donut"],
  extra: true
};

// destructuring assignment split trong multiple lines cho clarity
let {
  size: { // put size ở đây
    width,
    height
  },
  items: [item1, item2], // assign items ở đây
  title = "Menu" // không present trong object (default value được used)
} = options;

alert(title);  // Menu
alert(width);  // 100
alert(height); // 200
alert(item1);  // Cake
alert(item2);  // Donut
```

Hãy tưởng tượng như mở vali trong vali: pattern bên ngoài mở tầng đầu, rồi tiếp tục mở các tầng bên trong. Tất cả property của `options` (trừ `extra` vì không được liệt kê ở vế trái) được gán vào biến tương ứng:

![](/article/destructuring-assignment/destructuring-complex.svg)

Kết quả cuối: ta có `width`, `height`, `item1`, `item2` và `title` lấy từ default value.

Lưu ý: không có biến nào tên `size` hay `items`, vì ta lấy trực tiếp nội dung bên trong của chúng.

> **Tóm gọn 1 câu:** Với dữ liệu lồng nhau, hãy viết pattern ở vế trái có cấu trúc y hệt dữ liệu gốc, và từng tầng sẽ được bóc ra thành biến.

## [Smart function parameters](#smart-function-parameters)

Mục này cho thấy destructuring giúp function có nhiều parameters dễ đọc, dễ gọi hơn — đây là cách dùng phổ biến nhất trong thực tế. Có những function có rất nhiều parameters, phần lớn là tùy chọn. Trường hợp này hay gặp với giao diện người dùng. Hãy tưởng tượng function tạo menu: nó có width, height, title, danh sách items, vân vân.

Cách viết dưới đây là cách xấu:

```
function showMenu(title = "Untitled", width = 200, height = 100, items = []) {
  // ...
}
```

Vấn đề trong thực tế: làm sao nhớ nổi thứ tự các arguments? IDE có thể gợi ý nếu code được chú thích tốt, nhưng vẫn dễ nhầm. Một vấn đề nữa: làm sao gọi function khi muốn giữ default cho hầu hết parameters?

Gọi kiểu này?

```
// undefined nơi default values là fine
showMenu("My Menu", undefined, undefined, ["Item1", "Item2"])
```

Trông rất khó nhìn. Parameters càng nhiều thì càng khó đọc.

Destructuring giải cứu ta ở đây!

Ta truyền parameters như một object, và function lập tức bóc nó ra thành các biến:

```
// chúng ta pass object đến function
let options = {
  title: "My menu",
  items: ["Item1", "Item2"]
};

// ...và nó ngay lập tức expand nó vào variables
function showMenu({title = "Untitled", width = 200, height = 100, items = []}) {
  // title, items – taken từ options,
  // width, height – defaults được used
  alert( `${title} ${width} ${height}` ); // My Menu 200 100
  alert( items ); // Item1, Item2
}

showMenu(options);
```

Có thể dùng cả destructuring phức tạp hơn với object lồng nhau và dấu hai chấm:

```
let options = {
  title: "My menu",
  items: ["Item1", "Item2"]
};

function showMenu({
  title = "Untitled",
  width: w = 100,  // width goes đến w
  height: h = 200, // height goes đến h
  items: [item1, item2] // items first element goes đến item1, second đến item2
}) {
  alert( `${title} ${w} ${h}` ); // My Menu 100 200
  alert( item1 ); // Item1
  alert( item2 ); // Item2
}

showMenu(options);
```

Cú pháp đầy đủ giống hệt destructuring assignment:

```
function({
  incomingProperty: varName = defaultValue
  ...
})
```

Nghĩa là: với property `incomingProperty` của object truyền vào, sẽ có biến `varName` nhận giá trị, và nếu thiếu thì dùng `defaultValue`.

Lưu ý: kiểu destructuring này giả định `showMenu()` luôn nhận ít nhất một argument. Nếu muốn mọi giá trị dùng default, hãy truyền vào object rỗng:

```
showMenu({}); // ok, tất cả values là default

showMenu(); // điều đó sẽ give một error
```

Có thể sửa bằng cách đặt `{}` làm default value cho cả object parameters:

```
function showMenu({ title = "Menu", width = 100, height = 200 } = {}) {
  alert( `${title} ${width} ${height}` );
}

showMenu(); // Menu 100 200
```

Trong code trên, toàn bộ object arguments có default là `{}`, nên luôn có thứ để bóc tách.

> **Tóm gọn 1 câu:** Thay danh sách parameters dài bằng một object để destructuring trong function — dễ gọi, dễ đặt default, và nhớ đặt `= {}` nếu muốn gọi không cần argument.

## [Tổng kết](#summary)

- Destructuring assignment giúp gán nhanh một object hoặc array vào nhiều biến cùng lúc.
- Cú pháp đầy đủ cho object:

  ```
  let {prop : varName = defaultValue, ...rest} = object
  ```

  Nghĩa là property `prop` được đưa vào biến `varName`; nếu property không tồn tại thì dùng `default` value.

  Các property không được liệt kê sẽ được copy vào object `rest`.
- Cú pháp đầy đủ cho array:

  ```
  let [item1 = defaultValue, item2, ...rest] = array
  ```

  Phần tử đầu vào `item1`; phần tử hai vào `item2`; phần còn lại vào array `rest`.
- Có thể bóc tách dữ liệu từ arrays/objects lồng nhau, miễn là vế trái có cấu trúc giống vế phải.

> **Tóm gọn 1 câu:** Destructuring là cách viết ngắn gọn để chia dữ liệu từ array/object (kể cả lồng nhau) vào nhiều biến, với hỗ trợ đổi tên, giá trị mặc định và gom phần thừa vào `rest`.

---

---

## Các bài tập

## [Các bài tập](#tasks)

### [Destructuring assignment](#destructuring-assignment)

mức độ quan trọng: 5

Bài đầu tiên luyện destructuring object cơ bản kèm đổi tên và giá trị mặc định.

Chúng ta có một object:

```
let user = {
  name: "John",
  years: 30
};
```

Viết destructuring assignment để đọc:

- `name` property vào variable `name`.
- `years` property vào variable `age`.
- `isAdmin` property vào variable `isAdmin` (false, nếu không có property như vậy)

Đây là một ví dụ về values sau assignment của bạn:

```
let user = { name: "John", years: 30 };

// your code đến left side:
// ... = user

alert( name ); // John
alert( age ); // 30
alert( isAdmin ); // false
```

lời giải

```
let user = {
  name: "John",
  years: 30
};

let [name, years: age, isAdmin = false] = user;

alert( name ); // John
alert( age ); // 30
alert( isAdmin ); // false
```

### [Maximal salary](#the-maximal-salary)

mức độ quan trọng: 5

Bài cuối luyện kết hợp `Object.entries` với destructuring trong vòng lặp.

Có một `salaries` object:

```
let salaries = {
  "John": 100,
  "Pete": 300,
  "Mary": 250
};
```

Tạo function `topSalary(salaries)` mà trả về name của top-paid person.

- Nếu `salaries` là empty, nó nên trả về `null`.
- Nếu có nhiều top-paid persons, trả về bất kỳ trong số chúng.

P.S. Sử dụng `Object.entries` và destructuring để iterate qua key/value pairs.

[Mở một sandbox với tests.](https://plnkr.co/edit/mgJkWzDdbHZGdGhZ?p=preview)

lời giải

```
function topSalary(salaries) {

  let maxSalary = 0;
  let maxName = null;

  for(const [name, salary] of Object.entries(salaries)) {
    if (maxSalary < salary) {
      maxSalary = salary;
      maxName = name;
    }
  }

  return maxName;
}
```

[Mở solution với tests trong một sandbox.](https://plnkr.co/edit/wsYDW5HhZ4MzjtOb?p=preview)
